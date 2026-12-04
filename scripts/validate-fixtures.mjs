import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile, unlink, writeFile, mkdir, rmdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const files = [
  ['reading.mdx', 'foundation-validation.mdx'],
  ['draft.md', 'foundation-validation-draft.md'],
  ['search-excluded.md', 'foundation-validation-search-excluded.md'],
];
const created = [];
const directories = [];
function run(script, args = [], env = {}) {
  const result = spawnSync(process.execPath, [fileURLToPath(new URL(script, import.meta.url)), ...args], {
    cwd: fileURLToPath(root), stdio: 'inherit', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', ...env },
  });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `${script} ${args.join(' ')} failed`);
}

try {
  for (const dir of ['src/content/docs/temporary-space', 'src/content/docs/temporary-space/guides']) {
    const url = new URL(dir + '/', root);
    await mkdir(url); directories.push(url);
  }
  const space = { id: 'temporary', title: 'Temporary validation', description: 'Architecture validation sample', contentRoot: 'temporary-space', entry: '/temporary-space/', entryFile: 'index.md', icon: 'open-book', sidebar: [ { label: 'Temporary entry', slug: 'temporary-space' }, { label: 'Guides', items: [{ autogenerate: { directory: 'temporary-space/guides' } }] } ] };
  for (const [path, text] of [
    ['src/content/docs/temporary-space/index.md', await readFile(new URL('tests/fixtures/authoring.md', root), 'utf8')],
    ['src/content/docs/temporary-space/guides/sample.mdx', await readFile(new URL('tests/fixtures/authoring.mdx', root), 'utf8')],
    ['src/config/fixture-spaces.json', JSON.stringify([space])],
  ]) {
    const url = new URL(path, root); await writeFile(url, text, { flag: 'wx' }); created.push(url);
  }
  // Deliberately reject invalid registration before proceeding with owned valid fixtures.
  const config = new URL('src/config/fixture-spaces.json', root);
  const evidence = [];
  for (const [invalid, expected] of [ [{ ...space, id: 'phoxel' }, /Duplicate\/invalid space ID/], [{ ...space, entry: '/phoxel/' }, /Conflicting\/invalid entry route/], [{ ...space, contentRoot: '../escape' }, /Conflicting\/invalid content root/], [{ ...space, entryFile: 'missing.md' }, /Missing space entry/], [{ ...space, sidebar: [{ slug: 'missing-article' }] }, /Invalid navigation reference/] ]) {
    await writeFile(config, JSON.stringify([invalid]));
    const result = spawnSync(process.execPath, [fileURLToPath(new URL('./astro.mjs', import.meta.url)), 'build'], { cwd: fileURLToPath(root), encoding: 'utf8', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' } });
    assert.notEqual(result.status, 0, 'Invalid registry unexpectedly accepted');
    assert.match(result.stdout + result.stderr, expected);
    evidence.push({ check: String(expected), rejected: true });
  }
  await writeFile(config, JSON.stringify([space]));
  const broken = new URL('src/content/docs/foundation-validation-broken.md', root);
  await writeFile(broken, '---\ntitle: Broken link check\n---\n\n[Broken](/missing-article/)', { flag: 'wx' }); created.push(broken);
  for (const link of ['/missing-article/', '/development-status/#missing-heading']) {
    await writeFile(broken, `---\ntitle: Broken link check\n---\n\n[Broken](${link})`);
    const result = spawnSync(process.execPath, [fileURLToPath(new URL('./astro.mjs', import.meta.url)), 'build'], { cwd: fileURLToPath(root), encoding: 'utf8', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' } });
    assert.notEqual(result.status, 0, 'Broken article/anchor unexpectedly accepted');
    assert.match(result.stdout + result.stderr, /Links validation failed/);
    evidence.push({ check: link, rejected: true });
  }
  await unlink(broken); created.splice(created.indexOf(broken), 1);
  const invalidAuthoring = new URL('src/content/docs/foundation-validation-authoring.mdx', root);
  await writeFile(invalidAuthoring, '', { flag: 'wx' }); created.push(invalidAuthoring);
  const excludedAuthoring = new URL('src/content/docs/foundation-validation-unpublished.md', root);
  await writeFile(excludedAuthoring, '---\ntitle: Unpublished authoring example\ndraft: true\n---\nPrivate fixture.', { flag: 'wx' }); created.push(excludedAuthoring);
  for (const [body, expected, title='Invalid authoring fixture'] of [
    ['[[No such authoring article]]', /Unresolved wikilink/],
    ['[[Authoring reference]]', /Ambiguous wikilink/, 'Authoring reference'],
    ['[[Unpublished authoring example]]', /Unresolved wikilink/],
    ['[[docs/agents/context]]', /Unresolved wikilink/],
    ['[[Authoring reference#Renamed heading]]', /wikilink heading/],
    ['![[Authoring reference#Mathematics]]', /transclusion is deferred/],
    ['$\\href{https:\/\/example.com}{unsafe}$', /unsupported|forbidden/i],
    ['> [!NOTE]- Not qualified\n> Body', /Collapsible Obsidian/],
    ['import { Figure } from "@authoring";\n\n<Figure src="/media/example-a.svg" alt="" width={640} height={360} />', /Image alternative/],
    ['import { ColorScale } from "@authoring";\n\n<ColorScale title="Bad" units="example" stops={[{value:2,label:"A",color:"#112233"},{value:1,label:"B",color:"#445566"}]} />', /ascending finite/],
  ]) {
    await writeFile(invalidAuthoring, `---\ntitle: ${title}\n---\n\n${body}\n`);
    const result = spawnSync(process.execPath, [fileURLToPath(new URL('./astro.mjs', import.meta.url)), 'build'], { cwd: fileURLToPath(root), encoding: 'utf8', env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' } });
    assert.notEqual(result.status, 0, 'Invalid authoring unexpectedly accepted');
    assert.match(result.stdout + result.stderr, expected);
    evidence.push({ check: String(expected), rejected: true });
  }
  await unlink(invalidAuthoring); created.splice(created.indexOf(invalidAuthoring), 1);
  await unlink(excludedAuthoring); created.splice(created.indexOf(excludedAuthoring), 1);
  await writeFile(new URL(`docs/reports/v0.2.0-negative-${process.env.PHOXEL_PRODUCTION === '1' ? 'project' : 'root'}.json`, root), JSON.stringify(evidence, null, 2));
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
  for (const dir of directories.reverse()) await rmdir(dir);
  // Always restore an artifact containing only approved public documentation.
  run('./astro.mjs', ['build']);
  run('./validate-links.mjs');
  run('./validate-output.mjs');
}
