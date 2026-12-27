import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { contentData } from './content-data.mjs';

const root = new URL('../dist/', import.meta.url);
const docs = contentData().filter(d => !d.draft);
const usedTags = new Set(docs.filter(d => d.pagefind !== false && d.space).flatMap(d => d.tags));
const katexAssets = JSON.parse(readFileSync(new URL('./authoring/katex-assets.json', import.meta.url), 'utf8'));
const rootFiles = new Set([...Object.keys(katexAssets.files).map(n => `fonts/katex/${n}`), 'notices/katex-LICENSE.txt', 'notices/expressive-code-LICENSE.txt', 'notices/mermaid-LICENSE.txt', 'fonts/katex/LICENSE.txt', 'media/example-a.svg', 'media/example-b.svg', 'media/silent-example.wav', 'media/silent-example.vtt',...docs.map(d => d.route.slice(1) + 'index.html'), 'tags/index.html', 'sitemap-index.xml', 'sitemap-0.xml', ...[...usedTags].map(t => `tags/${t}/index.html`), '404.html', 'favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'site.webmanifest', 'icons/phosphor/LICENSE.txt',
  ...['InterVariable.woff2', 'InterVariable-Italic.woff2', 'LICENSE.txt'].map(f => `fonts/inter/${f}`),
  ...['AdwaitaMono-Regular.woff2', 'AdwaitaMono-Italic.woff2', 'AdwaitaMono-Bold.woff2', 'AdwaitaMono-BoldItalic.woff2', 'LICENSE.txt'].map(f => `fonts/adwaita-mono/${f}`),
]);
rootFiles.add('notices/octicons-LICENSE.txt');
rootFiles.add('media/silent-example.webm');
const forbiddenPaths = /^templates(?:\/|$)|(^|\/)(?:AGENTS\.md|docs|\.git|\.env(?:\..*)?|node_modules|tests|scripts|foundation-validation[^/]*|temporary-space)(?:\/|$)/i;
const forbiddenText = [
  'Pre-Development Research', 'Agent Context', 'Project Identity',
  'pre-development-research.md', 'v0.1.0-foundation.md', 'docs/agents/context.md',
  'Foundation validation fixture', 'Architecture validation sample', 'zxqinternal7f4d2b9c',
  'zxqdraft7f4d2b9c', 'zxqexcluded7f4d2b9c',
];
let count = 0;
async function inspect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    const name = relative(fileURLToPath(root), path).replaceAll('\\', '/');
    assert(!forbiddenPaths.test(name), `Internal or fixture path emitted: ${name}`);
    assert(!entry.isSymbolicLink(), `Unexpected symlink: ${name}`);
    if (entry.isDirectory()) await inspect(path);
    else {
      // Expand deliberately when a later authorized scope adds public pages/assets.
      assert(rootFiles.has(name) || name.startsWith('_astro/') || name.startsWith('pagefind/'), `Unexpected foundation artifact: ${name}`);
      assert(!/\.(?:key|pem|p12|pfx)$/i.test(name), `Credential-like file emitted: ${name}`);
      const bytes = await readFile(path);
      const text = bytes.toString('utf8');
      if (name.startsWith('_astro/') && name.endsWith('.js')) {
        assert(!/mermaidAPI|KaTeX parse error|katex\.renderToString|mermaid\.initialize/.test(text), `Build-only rendering engine leaked into visitor JavaScript: ${name}`);
      }
      assert(!/-----BEGIN (?:[A-Z ]*PRIVATE KEY|OPENSSH PRIVATE KEY)-----/.test(text), `Private-key marker emitted: ${name}`);
      for (const marker of forbiddenText) assert(!text.includes(marker), `Internal or fixture text emitted in ${name}: ${marker}`);
      count++;
    }
  }
}
await inspect(fileURLToPath(root));
for (const path of ['index.html', 'development-status/index.html', '404.html', 'favicon.svg', 'favicon.ico', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'site.webmanifest', 'pagefind/pagefind.js']) {
  assert((await readFile(new URL(path, root))).length > 0, `Missing output: ${path}`);
}
console.log(`Output inspection passed: ${count} files; required pages/assets/search present; no internal or validation material found.`);
