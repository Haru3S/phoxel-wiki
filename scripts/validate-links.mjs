import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve, relative } from 'node:path';
const root = resolve('dist'), base = process.env.PHOXEL_PRODUCTION === '1' ? '/phoxel-wiki' : '';
const html = [];
function walk(dir) { for (const f of readdirSync(dir, { withFileTypes: true })) { const path = resolve(dir, f.name); if (f.isDirectory()) walk(path); else if (path.endsWith('.html')) html.push(path); } }
walk(root);
let count = 0;
for (const file of html) {
  const source = readFileSync(file, 'utf8');
  const page = 'https://haru3s.github.io' + base + '/' + relative(root,file).replaceAll('\\','/').replace(/index\.html$/, '');
  for (const match of source.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = new URL(match[1].replaceAll('&amp;', '&'), page);
    if (u.origin !== 'https://haru3s.github.io') continue;
    assert(!base || u.pathname.startsWith(base + '/'), `Base path missing: ${u} in ${file}`);
    const path = decodeURIComponent(u.pathname.slice(base.length)).replace(/^\//,'');
    const target = resolve(root, path.endsWith('/') || !path ? path + 'index.html' : path);
    assert(target.startsWith(root + '\\') || target.startsWith(root + '/'));
    assert(existsSync(target), `Missing rendered reference ${u} in ${file}`);
    if (u.hash && target.endsWith('.html')) {
      const id = decodeURIComponent(u.hash.slice(1));
      assert(readFileSync(target,'utf8').includes(`id="${id}"`), `Missing rendered anchor ${u}`);
    }
    count++;
  }
}
console.log(`Rendered links/assets/anchors passed: ${count} references, base ${base || '/'}.`);
