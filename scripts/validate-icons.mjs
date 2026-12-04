import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
const root = new URL('../src/icons/phosphor/', import.meta.url);
const manifest = JSON.parse(readFileSync(new URL('provenance.json', root), 'utf8'));
assert.equal(manifest.version, '2.1.1');
assert.deepEqual(readdirSync(root).sort(), [...Object.keys(manifest.assets).map(n => n+'.svg'), 'provenance.json'].sort());
for (const [name, hash] of Object.entries(manifest.assets)) {
  const svg = readFileSync(new URL(name+'.svg', root), 'utf8');
  assert.equal(createHash('sha256').update(svg).digest('hex'), hash);
  assert.match(svg, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="0 0 256 256" fill="currentColor"><path d="[A-Za-z0-9.,\s-]+"\/><\/svg>\s*$/);
}
const license = readFileSync(new URL('../public/icons/phosphor/LICENSE.txt', import.meta.url), 'utf8');
assert(license.includes('Copyright (c) 2023 Phosphor Icons') && license.includes('MIT License'));
console.log('Six exact Phosphor 2.1.1 Regular SVGs: hashes, restricted SVG structure and redistribution notice passed.');
