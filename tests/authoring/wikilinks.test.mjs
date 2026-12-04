import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveArticle } from '../../scripts/authoring/wikilinks.mjs';
const docs = [
  { id:'one/start',route:'/one/start/',file:'one/start.md',title:'Start',space:{id:'one',contentRoot:'one'},headings:[{title:'A heading',id:'a-heading'}] },
  { id:'two/start',route:'/two/start/',file:'two/start.md',title:'Start',space:{id:'two',contentRoot:'two'},headings:[] },
  { id:'unique',route:'/unique/',file:'unique.md',title:'Unique',headings:[] },
];
test('wikilinks prefer exact path, then current space, then unique public identity',()=>{
  assert.equal(resolveArticle('two/start','one/start.md',docs),'/two/start/');
  assert.equal(resolveArticle(' Start ','one/start.md',docs),'/one/start/');
  assert.equal(resolveArticle('ONE/START#A heading','unique.md',docs),'/one/start/#a-heading');
  assert.equal(resolveArticle('Unique','one/start.md',docs),'/unique/');
});
test('wikilinks reject ambiguous, unresolved and renamed heading references',()=>{
  for(const target of ['Start','Missing','one/start#Old heading','../private','one/start#A#B']) assert.throws(()=>resolveArticle(target,'unique.md',docs));
});
