// Deliberate maintenance tool. Run only when an authorized KaTeX version changes.
// Preserve the upstream stylesheet; substitute only font src declarations.
import {readFile,writeFile} from 'node:fs/promises';
const upstream=await readFile('node_modules/katex/dist/katex.min.css','utf8');
let count=0;
const css=upstream.replace(/src:([^;}]+)/g,(_declaration,sources)=>{
 const name=sources.match(/url\([^)]*\/([^/()]+\.woff2)\)/)?.[1];
 if(!name)throw new Error('Unexpected KaTeX font declaration.');count++;
 return `src:url(/fonts/katex/${name}) format("woff2")`;
});
if(count!==20)throw new Error('Unexpected KaTeX font family count.');
await writeFile('src/styles/katex.css',css);
