import {test} from 'node:test';
import assert from 'node:assert/strict';
import {markdownToHtml,mdxToJs} from '../../scripts/authoring/parser.mjs';
import {calloutsPlugin} from '../../scripts/authoring/callouts.mjs';
test('alert forms map to native directives in Markdown and MDX without touching code',()=>{
 for(const parse of [markdownToHtml,mdxToJs])for(const [category,variant]of Object.entries({NOTE:'note',TIP:'tip',IMPORTANT:'note',CAUTION:'caution',WARNING:'caution',DANGER:'danger'})){
  const seen=[];let code;
  parse(`> [!${category}] Example title\n> Body text.\n\n\`[!NOTE]\``,{mdastPlugins:[calloutsPlugin,()=>({name:'capture',containerDirective(node){seen.push({name:node.name,title:node.children[0].children[0].value});},inlineCode(node){code=node.value;}})]});
  assert.equal(seen.length,1);assert.equal(seen[0].name,variant);assert.equal(seen[0].title,'Example title');assert.equal(code,'[!NOTE]');
 }
});
test('unqualified callout categories, collapse markers and rich titles fail explicitly',()=>{
 for(const source of ['> [!UNKNOWN]\n> body','> [!NOTE]- Title\n> body','> [!NOTE] **Rich**\n> body'])assert.throws(()=>markdownToHtml(source,{mdastPlugins:[calloutsPlugin]}));
});
