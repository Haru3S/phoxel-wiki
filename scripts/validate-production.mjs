import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

for (const [file, args] of [['validate-authoring-assets.mjs', []], ['test-authoring.mjs', []], ['astro.mjs', ['build']], ['validate-links.mjs', []], ['validate-output.mjs', []], ['playwright.mjs', ['test']], ['validate-fixtures.mjs', []]]) {
  const result = spawnSync(process.execPath, [fileURLToPath(new URL(file, import.meta.url)), ...args], {
    stdio: 'inherit', env: { ...process.env, PHOXEL_PRODUCTION: '1', ASTRO_TELEMETRY_DISABLED: '1' },
  });
  assert.equal(result.status, 0, `Project-site qualification failed: ${file}`);
}
