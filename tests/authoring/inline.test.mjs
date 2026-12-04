import { test } from 'node:test';
import assert from 'node:assert/strict';
import { markdownToHtml, mdxToJs } from '../../scripts/authoring/parser.mjs';
import { inlinePlugin } from '../../scripts/authoring/inline.mjs';
const options={features:{smartPunctuation:true},mdastPlugins:[inlinePlugin]};
test('inline extensions operate on text nodes, preserving code and escapes',()=>{
 const source='==mark ++underline++== and ||hidden||. `==code== ||code||` and \\==literal==. Emoji 🌦️ ==weather==.';
 const {html}=markdownToHtml(source,options);
 assert.match(html,/<mark>mark <u>underline<\/u><\/mark>/);assert.match(html,/popovertarget="spoiler-/);assert.match(html,/popover="auto"/);
 assert.match(html,/<code>==code== \|\|code\|\|<\/code>/);assert.match(html,/==literal==/);assert.match(html,/<mark>weather<\/mark>/);
 assert(JSON.stringify(mdxToJs(source,options)).includes('spoiler-'));
});
test('entities do not manufacture syntax, malformed markers stay literal, and spoilers cannot nest in links',()=>{
 const {html}=markdownToHtml('&#61;&#61;literal&#61;&#61; and ==unclosed and ++unclosed',options);
 assert(!html.includes('<mark>'));assert.match(html,/==unclosed/);
 assert.throws(()=>markdownToHtml('[||secret||](/)',options),/inside links/);
});
