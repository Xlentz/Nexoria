import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const sanitizer = new URL('../scripts/sanitize-deployment.mjs', import.meta.url).pathname;
const mergeScript = new URL('../scripts/merge-test-content.mjs', import.meta.url).pathname;

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'nexoria-test-mode-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}

test('test-content merge adds exactly the manifest fixtures without changing source content', async (t) => {
  const root = await fixture(t);
  const source = join(root, 'test-content', 'knowledge', 'demo', 'tasks.json');
  const target = join(root, 'public', 'content', 'knowledge', 'demo', 'tasks.json');
  await mkdir(join(root, 'test-content', 'knowledge', 'demo'), { recursive: true });
  await mkdir(join(root, 'public', 'content', 'knowledge', 'demo'), { recursive: true });
  const task = { id: 'test-1', title: '[TEST] Demo', status: 'draft' };
  await writeFile(source, JSON.stringify([task]));
  await writeFile(target, JSON.stringify([{ id: 'normal-1', status: 'reviewed' }]));
  await writeFile(join(root, 'test-content', 'manifest.json'), JSON.stringify({ expectedTaskCount: 1, taskIds: ['test-1'], files: [{ source: 'test-content/knowledge/demo/tasks.json', target: 'public/content/knowledge/demo/tasks.json' }] }));
  const result = spawnSync(process.execPath, [mergeScript], { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const merged = JSON.parse(await readFile(target, 'utf8'));
  assert.deepEqual(merged.map((item) => item.id), ['normal-1', 'test-1']);
  assert.deepEqual(JSON.parse(await readFile(source, 'utf8')), [task]);
});

test('sanitizer retains only manifest-listed test drafts when test mode is explicitly enabled', async (t) => {
  const root = await fixture(t);
  const content = join(root, 'dist', 'content');
  const taskPath = join(content, 'knowledge', 'demo', 'tasks.json');
  await mkdir(join(content, 'knowledge', 'demo'), { recursive: true });
  await mkdir(join(root, 'test-content'), { recursive: true });
  await writeFile(join(root, 'test-content', 'manifest.json'), JSON.stringify({ taskIds: ['test-1','test-2','test-3','test-4','test-5','test-6','test-7','test-8','test-9','test-10'] }));
  const testTasks = Array.from({ length: 10 }, (_, index) => ({ id: `test-${index + 1}`, status: 'draft', title: `[TEST] Fixture ${index + 1}` }));
  await writeFile(taskPath, JSON.stringify([{ id: 'published-1', status: 'published' }, { id: 'ordinary-draft', status: 'draft' }, ...testTasks]));
  const result = spawnSync(process.execPath, [sanitizer, content], { cwd: root, env: { ...process.env, NEXORIA_INCLUDE_TEST_CONTENT: 'true' }, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const remaining = JSON.parse(await readFile(taskPath, 'utf8'));
  assert.deepEqual(remaining.map((item) => item.id), ['published-1', ...testTasks.map((item) => item.id)]);
  assert.match(result.stdout, /10 ausdrücklich aktivierte Testaufgabe/);
});

test('sanitizer removes test drafts in normal production mode', async (t) => {
  const root = await fixture(t);
  const content = join(root, 'dist', 'content');
  const taskPath = join(content, 'logic', 'demo', 'tasks.json');
  await mkdir(join(content, 'logic', 'demo'), { recursive: true });
  await writeFile(taskPath, JSON.stringify([{ id: 'test-1', status: 'draft', title: '[TEST] Must not deploy' }]));
  const result = spawnSync(process.execPath, [sanitizer, content], { cwd: root, env: { ...process.env, NEXORIA_INCLUDE_TEST_CONTENT: 'false' }, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.deepEqual(JSON.parse(await readFile(taskPath, 'utf8')), []);
});
