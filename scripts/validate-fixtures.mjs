import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile, unlink, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const files = [
  ['reading.mdx', 'foundation-validation.mdx'],
  ['draft.md', 'foundation-validation-draft.md'],
  ['search-excluded.md', 'foundation-validation-search-excluded.md'],
];
const created = [];
function run(script, args = [], env = {}) {
  const result = spawnSync(process.execPath, [fileURLToPath(new URL(script, import.meta.url)), ...args], {
    cwd: fileURLToPath(root), stdio: 'inherit', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', ...env },
  });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${script} ${args.join(' ')} failed`);
}

try {
  for (const [source, target] of files) {
    const destination = new URL(`src/content/docs/${target}`, root);
    // Never overwrite an existing owner's page, including after interrupted work.
    await writeFile(destination, await readFile(new URL(`tests/fixtures/${source}`, root)), { flag: 'wx' });
    created.push(destination);
  }
  await mkdir(new URL('docs/reports/', root), { recursive: true });
  const sentinel = new URL('docs/reports/validation-exclusion-sentinel.md', root);
  await writeFile(sentinel, 'zxqinternal7f4d2b9c', { flag: 'wx' });
  created.push(sentinel);
  run('./astro.mjs', ['build']);
  run('./playwright.mjs', ['test'], { PHOXEL_VALIDATION_FIXTURES: '1' });
} finally {
  for (const path of created.reverse()) await unlink(path);
  // Always restore an artifact containing only approved public documentation.
  run('./astro.mjs', ['build']);
  run('./validate-output.mjs');
}
