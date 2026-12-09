import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

/**
 * Writes content/knowledge/catalog.json into the deployment copy.
 * The catalog holds, per knowledge world, the number of published tasks,
 * their content types and difficulty levels and the published task IDs.
 * The knowledge overview and the start page read this small file instead of
 * downloading every world's full task file.
 *
 * Run after sanitize-deployment.mjs, so only published tasks are listed.
 * Usage: node scripts/generate-content-catalog.mjs [content-directory]
 */
const contentRoot = resolve(process.argv[2] ?? 'dist/content');
const knowledgeRoot = join(contentRoot, 'knowledge');

export async function buildCatalog(root) {
  const worlds = {};
  const entries = await readdir(join(root, 'knowledge'), { withFileTypes: true });
  for (const entry of entries.filter((item) => item.isDirectory()).sort((a, b) => a.name.localeCompare(b.name))) {
    let data;
    try {
      data = JSON.parse(await readFile(join(root, 'knowledge', entry.name, 'tasks.json'), 'utf8'));
    } catch (error) {
      if (error.code === 'ENOENT') continue;
      throw error;
    }
    if (!Array.isArray(data)) throw new Error(`knowledge/${entry.name}/tasks.json ist keine Liste.`);
    const byCategory = {};
    for (const task of data) {
      if (!task || task.status !== 'published' || task.domain !== 'knowledge') continue;
      const bucket = byCategory[task.categoryId] ??= { count: 0, types: new Set(), difficulties: new Set(), taskIds: [] };
      bucket.count += 1;
      bucket.types.add(task.contentType);
      bucket.difficulties.add(task.difficulty);
      bucket.taskIds.push(task.id);
    }
    worlds[`content/knowledge/${entry.name}/tasks.json`] = Object.fromEntries(Object.entries(byCategory).map(([categoryId, bucket]) => [
      categoryId,
      { count: bucket.count, types: [...bucket.types].sort(), difficulties: [...bucket.difficulties].sort(), taskIds: bucket.taskIds },
    ]));
  }
  return { schema: 1, worlds };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const catalog = await buildCatalog(contentRoot);
  await writeFile(join(knowledgeRoot, 'catalog.json'), JSON.stringify(catalog), 'utf8');
  const total = Object.values(catalog.worlds).flatMap((world) => Object.values(world)).reduce((sum, item) => sum + item.count, 0);
  console.log(`Inhaltskatalog erzeugt: ${Object.keys(catalog.worlds).length} Wissenswelten, ${total} veröffentlichte Aufgaben.`);
}
