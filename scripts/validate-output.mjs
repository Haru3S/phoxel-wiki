import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('../dist/', import.meta.url);
const rootFiles = new Set(['index.html', 'development-status/index.html', '404.html', 'favicon.svg',
  ...['InterVariable.woff2', 'InterVariable-Italic.woff2', 'LICENSE.txt'].map(f => `fonts/inter/${f}`),
  ...['AdwaitaMono-Regular.ttf', 'AdwaitaMono-Italic.ttf', 'AdwaitaMono-Bold.ttf', 'AdwaitaMono-BoldItalic.ttf', 'LICENSE.txt'].map(f => `fonts/adwaita-mono/${f}`),
]);
const forbiddenPaths = /(^|\/)(?:AGENTS\.md|docs|\.git|\.env(?:\..*)?|node_modules|tests|scripts|foundation-validation[^/]*)(?:\/|$)/i;
const forbiddenText = [
  'Pre-Development Research', 'Agent Context', 'Project Identity',
  'pre-development-research.md', 'v0.1.0-foundation.md', 'docs/agents/context.md',
  'Foundation validation fixture', 'zxqinternal7f4d2b9c',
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
      assert(!/-----BEGIN (?:[A-Z ]*PRIVATE KEY|OPENSSH PRIVATE KEY)-----/.test(text), `Private-key marker emitted: ${name}`);
      for (const marker of forbiddenText) assert(!text.includes(marker), `Internal or fixture text emitted in ${name}: ${marker}`);
      count++;
    }
  }
}
await inspect(fileURLToPath(root));
for (const path of ['index.html', 'development-status/index.html', '404.html', 'favicon.svg', 'pagefind/pagefind.js']) {
  assert((await readFile(new URL(path, root))).length > 0, `Missing output: ${path}`);
}
console.log(`Output inspection passed: ${count} files; required pages/assets/search present; no internal or validation material found.`);
