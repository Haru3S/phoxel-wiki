import { test } from 'node:test';
import assert from 'node:assert/strict';
import {readdir,unlink} from 'node:fs/promises';
import { renderDiagram,validateDiagramSource,validateDiagramSvg } from '../../scripts/authoring/diagrams.mjs';

export const examples={flowchart:'flowchart LR\n A[Input] --> B[Review]',sequence:'sequenceDiagram\n Reader->>Reference: Read\n Reference-->>Reader: Explain',state:'stateDiagram-v2\n [*] --> Draft\n Draft --> Reviewed',class:'classDiagram\n class Record {\n +String title\n }\n Record --> Source',er:'erDiagram\n RECORD ||--o{ SOURCE : cites\n RECORD {\n string title\n }'};
test('qualified diagram families produce isolated static SVG in both appearances',{timeout:180000},async()=>{
 for(const [type,source] of Object.entries(examples))for(const appearance of ['light','dark']){
  const svg=await renderDiagram(source,appearance,type);
  assert.match(svg,/^<svg/);assert.doesNotMatch(svg,/<foreignObject|<script|<image|https?:\/\/(?!www\.w3\.org)/i);
  assert.equal(await renderDiagram(source,appearance,type),svg);
  const prefix=svg.match(/id="d([a-f0-9]{16})-/)[1];
  const file=(await readdir('.cache/diagrams')).find(f=>f.startsWith(prefix));assert(file);await unlink('.cache/diagrams/'+file);
  assert.equal(await renderDiagram(source,appearance,type),svg,`${type}/${appearance}: independent cold rendering is reproducible`);
 }
 const a=await renderDiagram(examples.flowchart,'light','one'),b=await renderDiagram(examples.flowchart,'light','two');
 const ids=svg=>[...svg.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set([...ids(a),...ids(b)]).size,ids(a).length+ids(b).length);
 const prefix=a.match(/id="d([a-f0-9]{16})-/)[1];
 const matches=(await readdir('.cache/diagrams')).filter(f=>f.startsWith(prefix));assert.equal(matches.length,1);
 await unlink('.cache/diagrams/'+matches[0]);
 assert.equal(await renderDiagram(examples.flowchart,'light','one'),a,'Independent cold render must reproduce identical SVG');
});
test('unsafe sources and SVG are rejected',()=>{
 for(const source of ['graph LR; A-->B','flowchart LR\n click A "https://example.com"','flowchart LR\n A[<b>HTML</b>]','flowchart LR\n style A fill:red','---\nconfig: {}'])assert.throws(()=>validateDiagramSource(source));
 for(const svg of ['<svg><script/></svg>','<svg onload="x"/>','<svg><image href="/image.svg"/></svg>','<svg><style>@import "x";</style></svg>'])assert.throws(()=>validateDiagramSvg(svg));
});
