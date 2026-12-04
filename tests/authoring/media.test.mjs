import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveMedia } from '../../scripts/authoring/media.mjs';
test('wiki media uses explicit alternatives and bounded, aspect-preserving sizing',()=>{
 const media=resolveMedia('EXAMPLE-A.SVG','600x400');assert.equal(media.alt,'A neutral square beside the label Sample A.');assert.equal(media.displayWidth,600);assert.equal(media.displayHeight,400);assert.equal(media.width,640);
});
test('wiki media rejects missing/ambiguous assets, missing alternatives and transclusion',()=>{
 for(const target of ['missing.svg','../private.svg','Article#Heading'])assert.throws(()=>resolveMedia(target));
 assert.throws(()=>resolveMedia('example-a.svg','5000'));assert.throws(()=>resolveMedia('example-a.svg','caption'));
 const m={id:'a',src:'/media/a.svg',alt:'',width:10,height:10};assert.throws(()=>resolveMedia('a','',[m]));assert.throws(()=>resolveMedia('a','',[{...m,alt:'A'}, {...m,alt:'B'}]));
});
