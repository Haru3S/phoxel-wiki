import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
const official = new Set(['actions/checkout', 'actions/setup-node', 'actions/upload-pages-artifact', 'actions/deploy-pages']);
for (const file of ['validate', 'deploy']) {
  const config = parse(readFileSync(`.github/workflows/${file}.yml`, 'utf8'));
  assert.deepEqual(config.permissions, { contents: 'read' });
  for (const job of Object.values(config.jobs)) {
    assert.equal(job['runs-on'], 'ubuntu-24.04');
    for (const step of job.steps) if (step.uses) {
      const [repo, sha] = step.uses.split('@');
      assert(official.has(repo) && /^[a-f0-9]{40}$/.test(sha));
      if (repo === 'actions/checkout') assert.equal(step.with['persist-credentials'], false);
      if (repo === 'actions/upload-pages-artifact') assert.equal(step.with.path, 'dist');
    }
  }
  if (file === 'deploy') {
    assert.deepEqual(Object.keys(config.on), ['workflow_dispatch']);
    for (const job of Object.values(config.jobs)) assert(job.if.includes("github.ref == 'refs/heads/main'"));
    assert.deepEqual(config.jobs.deploy.permissions, { pages: 'write', 'id-token': 'write' });
    assert.equal(config.jobs.deploy.environment.name, 'github-pages');
    assert.equal(config.jobs.deploy.needs, 'build');
    assert.equal(config.concurrency['cancel-in-progress'], false);
  } else assert(!Object.values(config.jobs).some(j => j.permissions));
}
console.log('Workflow YAML and branch/permission/artifact/pinned-action invariants passed; remote execution remains unverified.');
