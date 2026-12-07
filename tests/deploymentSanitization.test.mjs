import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const script = new URL('../scripts/sanitize-deployment.mjs', import.meta.url);

async function makeFixture() {
  const root = await mkdtemp(join(tmpdir(), 'nexoria-deploy-'));
  const content = join(root, 'content');
  return { root, content };
}

function runSanitizer(content) {
  return spawnSync(process.execPath, [script.pathname, content], { encoding: 'utf8' });
}

test('removes editorial batches and allows a clean deployment', async (t) => {
  const { root, content } = await makeFixture();
  t.after(() => rm(root, { recursive: true, force: true }));
  const publicTasks = join(content, 'knowledge', 'demo', 'tasks.json');
  const batchTasks = join(content, 'knowledge', 'demo', 'batches', 'batch-01', 'tasks.json');
  await mkdir(join(content, 'knowledge', 'demo', 'batches', 'batch-01'), { recursive: true });
  await writeFile(publicTasks, JSON.stringify([{ id: 'demo-1', status: 'reviewed' }]));
  await writeFile(batchTasks, JSON.stringify([{ id: 'draft-1', status: 'draft' }]));

  const result = runSanitizer(content);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  await assert.rejects(access(join(content, 'knowledge', 'demo', 'batches')));
  assert.deepEqual(JSON.parse(await readFile(publicTasks, 'utf8')), [{ id: 'demo-1', status: 'reviewed' }]);
  assert.match(result.stdout, /0 Draft-Datensätze/);
});

test('fails closed when a draft remains outside a batch directory', async (t) => {
  const { root, content } = await makeFixture();
  t.after(() => rm(root, { recursive: true, force: true }));
  const publicTasks = join(content, 'logic', 'demo', 'tasks.json');
  await mkdir(join(content, 'logic', 'demo'), { recursive: true });
  await writeFile(publicTasks, JSON.stringify([{ id: 'draft-2', status: 'draft' }]));

  const result = runSanitizer(content);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Deployment blockiert/);
  assert.match(result.stderr, /draft-2/);
});
