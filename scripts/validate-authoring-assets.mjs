import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const digest=b=>createHash('sha256').update(b).digest('hex');
function requireDigest(path,bytes,expected,requirement){
 const actual=digest(bytes);
 assert.equal(actual,expected,`${path}: ${requirement}; SHA-256 expected ${expected}, actual ${actual}`);
}
const manifest=JSON.parse(await readFile('scripts/authoring/katex-assets.json','utf8'));
assert.equal(manifest.version,JSON.parse(await readFile('node_modules/katex/package.json','utf8')).version,'node_modules/katex/package.json: installed version must match the qualified asset manifest');
const names=Object.keys(manifest.files);
assert.deepEqual((await readdir('public/fonts/katex')).sort(),[...names,'LICENSE.txt'].sort(),'public/fonts/katex/: exact qualified asset inventory');
for(const name of names){const path='public/fonts/katex/'+name;const bytes=await readFile(path);requireDigest(path,bytes,manifest.files[name],'unmodified upstream WOFF2 integrity');assert.deepEqual(bytes,await readFile('node_modules/katex/dist/fonts/'+name),`${path}: bytes must equal the upstream package font`);}
const css=await readFile('src/styles/katex.css','utf8');
assert.equal((css.match(/@font-face/g)??[]).length,20,'src/styles/katex.css: preserve all 20 upstream font declarations');
const upstreamCssPath='node_modules/katex/dist/katex.min.css';
const upstreamCssBytes=await readFile(upstreamCssPath);
requireDigest(upstreamCssPath,upstreamCssBytes,manifest.upstreamStylesheetSha256,'byte-exact upstream stylesheet integrity');
const upstreamCss=upstreamCssBytes.toString('utf8');
assert.equal(css,upstreamCss.replace(/src:([^;}]+)/g,(_m,s)=>`src:url(/fonts/katex/${s.match(/url\([^)]*\/([^/()]+\.woff2)\)/)[1]}) format("woff2")`),'src/styles/katex.css: deterministic generation permits only local WOFF2 URL substitutions');
for(const name of names)assert(css.includes('/fonts/katex/'+name),`src/styles/katex.css: missing qualified local font ${name}`);
assert(!/https?:|\.woff["')]|\.ttf/.test(css),'src/styles/katex.css: font sources must be local WOFF2 only');
const oflPath='public/fonts/katex/LICENSE.txt';
const oflBytes=await readFile(oflPath);
requireDigest(oflPath,oflBytes,manifest.fontLicenseSha256,'generated font notice raw-byte integrity (canonical UTF-8/LF)');
assert(!oflBytes.includes(13),`${oflPath}: generated notice must use LF; run node scripts/authoring/canonical-katex-license.mjs before recording its hash`);
const ofl=oflBytes.toString('utf8');
assert(ofl.includes('SIL OPEN FONT LICENSE Version 1.1'),`${oflPath}: preserve the complete OFL 1.1 notice`);assert(ofl.includes('Reserved Font Name'),`${oflPath}: preserve upstream reserved-font-name notices`);
for(const [notice,upstream]of [['katex','katex/LICENSE'],['mermaid','mermaid/LICENSE'],['expressive-code','@expressive-code/plugin-line-numbers/LICENSE']]){const path=`public/notices/${notice}-LICENSE.txt`;assert.deepEqual(await readFile(path),await readFile('node_modules/'+upstream),`${path}: redistribution notice must equal node_modules/${upstream} byte for byte`);}
assert.match(await readFile('public/notices/octicons-LICENSE.txt','utf8'),/MIT License[\s\S]*GitHub/,'public/notices/octicons-LICENSE.txt: preserve the upstream MIT/GitHub notice');
console.log(`Authoring asset verification passed: ${names.length} unmodified local KaTeX WOFF2 fonts, OFL and third-party notices.`);
