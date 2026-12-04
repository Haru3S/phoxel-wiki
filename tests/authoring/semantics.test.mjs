import {test} from 'node:test';
import assert from 'node:assert/strict';
import {markdownToHtml,mdxToJs} from '../../scripts/authoring/parser.mjs';
import {taskLabels} from '../../scripts/authoring/task-labels.mjs';
import {localAsset,destination,isoDate} from '../../src/components/authoring/validation.ts';
import {ExpressiveCodeEngine} from '@expressive-code/core';
import {codeLabels} from '../../scripts/authoring/code-labels.mjs';
test('native GFM tasks have names and retain disabled checked semantics in both formats',()=>{
 const source='- [x] Completed example\n- [ ] **Pending** example';
 const options={hastPlugins:[taskLabels]};
 const {html}=markdownToHtml(source,options);
 assert.match(html,/aria-label="Completed example"/);assert.match(html,/aria-label="Pending example"/);assert.match(html,/checked/);assert.match(html,/disabled/);
 assert(JSON.stringify(mdxToJs(source,options)).includes('Completed example'));
});
test('local assets and references reject traversal, remote media and unsafe URL schemes',()=>{
 assert.equal(localAsset('/media/example-a.svg'),'/media/example-a.svg');
 for(const value of ['/media/../secret.txt','https://example.com/image.svg','//example.com/file.svg','/media/missing.svg'])assert.throws(()=>localAsset(value));
 for(const value of ['javascript:alert(1)','data:text/html,unsafe','//example.com','\\evil'])assert.throws(()=>destination(value));
 assert.equal(isoDate('2024-02-29'),'2024-02-29');for(const date of ['2025-02-29','2026-13-01','not a date'])assert.throws(()=>isoDate(date));
});
test('native subscript and superscript preserve code isolation',()=>{
 const {html}=markdownToHtml('H~2~O and x^2^; `H~2~O x^2^`',{features:{subscript:true,superscript:true}});
 assert.match(html,/H<sub>2<\/sub>O/);assert.match(html,/x<sup>2<\/sup>/);assert.match(html,/<code>H~2~O x\^2\^<\/code>/);
});
test('scrollable code regions receive native-hook names before runtime enhancement',async()=>{
 const engine=new ExpressiveCodeEngine({plugins:[codeLabels()]});
 const result=await engine.render({code:'example',language:'txt',parentDocument:{positionInDocument:{groupIndex:2}}});
 const names=[];const walk=n=>{if(n.tagName==='pre')names.push(n.properties.ariaLabel);for(const c of n.children??[])walk(c);};walk(result.renderedGroupAst);
 assert.deepEqual(names,['Code sample 3: txt']);
});
