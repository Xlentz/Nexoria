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

test('removes editorial batches and publishes only explicitly published tasks', async (t) => {
  const { root, content } = await makeFixture();
  t.after(() => rm(root, { recursive: true, force: true }));
  const publicTasks = join(content, 'knowledge', 'demo', 'tasks.json');
  const batchTasks = join(content, 'knowledge', 'demo', 'batches', 'batch-01', 'tasks.json');
  await mkdir(join(content, 'knowledge', 'demo', 'batches', 'batch-01'), { recursive: true });
  await writeFile(publicTasks, JSON.stringify([
    { id: 'published-1', status: 'published' },
    { id: 'demo-1', status: 'reviewed' },
    { id: 'retired-1', status: 'retired' },
  ]));
  await writeFile(batchTasks, JSON.stringify([{ id: 'draft-1', status: 'draft' }]));

  const result = runSanitizer(content);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  await assert.rejects(access(join(content, 'knowledge', 'demo', 'batches')));
  assert.deepEqual(JSON.parse(await readFile(publicTasks, 'utf8')), [{ id: 'published-1', status: 'published' }]);
  assert.match(result.stdout, /2 nicht freigegebene Datensätze entfernt/);
  assert.match(result.stdout, /1 veröffentlichte Datensätze verbleiben/);
});

test('strips draft tasks outside batch directories before deployment', async (t) => {
  const { root, content } = await makeFixture();
  t.after(() => rm(root, { recursive: true, force: true }));
  const publicTasks = join(content, 'logic', 'demo', 'tasks.json');
  await mkdir(join(content, 'logic', 'demo'), { recursive: true });
  await writeFile(publicTasks, JSON.stringify([{ id: 'draft-2', status: 'draft' }]));

  const result = runSanitizer(content);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.deepEqual(JSON.parse(await readFile(publicTasks, 'utf8')), []);
  assert.match(result.stdout, /1 nicht freigegebene Datensätze entfernt/);
});


test('removes standalone batch manifests and editorial sidecars while preserving runtime registry', async (t) => {
  const { root, content } = await makeFixture();
  t.after(() => rm(root, { recursive: true, force: true }));
  const category = join(content, 'knowledge', 'demo');
  const nested = join(category, 'editorial', 'history');
  await mkdir(nested, { recursive: true });

  const batchManifestPaths = [
    join(category, 'BATCH-MANIFESTS.json'),
    join(category, 'BATCH-02-MANIFEST.json'),
    join(nested, 'BATCH-04-MANIFEST.json'),
  ];
  for (const path of batchManifestPaths) {
    await writeFile(path, JSON.stringify({ status: 'draft', batchId: 'internal' }));
  }
  const contentManifest = join(category, 'CONTENT-PACKAGE-MANIFEST-V1.json');
  await writeFile(contentManifest, JSON.stringify({ status: 'active' }));
  const sourceRegister = join(category, 'SOURCE-REGISTER.json');
  await writeFile(sourceRegister, JSON.stringify({ internal: true }));
  const registry = join(content, 'registry', 'category-registry.json');
  await mkdir(join(content, 'registry'), { recursive: true });
  await writeFile(registry, JSON.stringify({ categories: [] }));
  await writeFile(join(category, 'tasks.json'), JSON.stringify([
    { id: 'reviewed-1', status: 'reviewed' },
    { id: 'published-1', status: 'published' },
  ]));

  const result = runSanitizer(content);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  for (const path of batchManifestPaths) await assert.rejects(access(path));
  await assert.rejects(access(contentManifest));
  await assert.rejects(access(sourceRegister));
  assert.deepEqual(JSON.parse(await readFile(registry, 'utf8')), { categories: [] });
  assert.match(result.stdout, /3 Batch-Manifest\(e\) entfernt/);
  assert.match(result.stdout, /2 redaktionelle Zusatzdatei\(en\) entfernt/);
  assert.deepEqual(JSON.parse(await readFile(join(category, 'tasks.json'), 'utf8')), [{ id: 'published-1', status: 'published' }]);
});
