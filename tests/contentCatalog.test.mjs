import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildCatalog } from '../scripts/generate-content-catalog.mjs';

test('catalog lists only published knowledge tasks per world', async () => {
  const root = await mkdtemp(join(tmpdir(), 'nexoria-catalog-'));
  await mkdir(join(root, 'knowledge', 'demo'), { recursive: true });
  const task = (id, status, contentType, difficulty) => ({ id, status, domain: 'knowledge', categoryId: 'knowledge.demo', contentType, difficulty });
  await writeFile(join(root, 'knowledge', 'demo', 'tasks.json'), JSON.stringify([
    task('a', 'published', 'single-choice', 'easy'),
    task('b', 'published', 'matching', 'hard'),
    task('c', 'retired', 'single-choice', 'easy'),
    task('d', 'reviewed', 'ordering', 'medium'),
  ]));
  const catalog = await buildCatalog(root);
  const entry = catalog.worlds['content/knowledge/demo/tasks.json']['knowledge.demo'];
  assert.equal(catalog.schema, 1);
  assert.equal(entry.count, 2);
  assert.deepEqual(entry.taskIds, ['a', 'b']);
  assert.deepEqual(entry.types, ['matching', 'single-choice']);
  assert.deepEqual(entry.difficulties, ['easy', 'hard']);
});
