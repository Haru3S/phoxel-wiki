// The consolidated notice is generated text, not the upstream package MIT license.
// Preserve notice content while writing deterministic UTF-8/LF bytes on any OS.
import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';

export function canonicalKatexLicense(text) {
  return Buffer.from(text.replace(/\r\n?/g,'\n'),'utf8');
}

if(process.argv[1] && pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const path='public/fonts/katex/LICENSE.txt';
  const bytes=canonicalKatexLicense(await readFile(path,'utf8'));
  await writeFile(path,bytes);
  console.log(`${path}: ${bytes.length} UTF-8/LF bytes; SHA-256 ${createHash('sha256').update(bytes).digest('hex')}`);
}
