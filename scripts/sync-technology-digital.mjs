import { readFile, writeFile, readdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';

// RC16: public/content/knowledge/technik-digitales/tasks.json ist der maßgebliche,
// redaktionell geprüfte Stand. Die Dateien unter batches/ sind historische
// Entwurfspakete. Ein normaler Lauf würde alle späteren Korrekturen überschreiben.
if (!process.argv.includes('--overwrite-from-batches')) {
  console.error('Abgebrochen: tasks.json ist maßgeblich; batches/ enthält nur historische Entwürfe.');
  console.error('Nur bewusst mit --overwrite-from-batches ausführen (überschreibt alle Korrekturen).');
  process.exit(1);
}

const base = resolve('public/content/knowledge/technik-digitales');
const batchesRoot = join(base, 'batches');
const batchDirs = (await readdir(batchesRoot, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

const tasks = [];
const sources = [];
const claimMappings = [];
const sourceIds = new Set();
for (const batchDir of batchDirs) {
  const dir = join(batchesRoot, batchDir);
  const batchTasks = JSON.parse(await readFile(join(dir, 'tasks.json'), 'utf8'));
  const mapping = JSON.parse(await readFile(join(dir, 'SOURCE-CLAIM-MAPPING.json'), 'utf8'));
  if (!Array.isArray(batchTasks) || !Array.isArray(mapping.sources) || !Array.isArray(mapping.claimMappings)) {
    throw new Error(`Ungültige Batch-Dateien: ${batchDir}`);
  }
  for (const task of batchTasks) {
    if (task.categoryId !== 'knowledge.technology-digital') throw new Error(`Falsche categoryId in ${task.id}`);
    tasks.push(task);
  }
  for (const source of mapping.sources) {
    if (sourceIds.has(source.sourceId)) throw new Error(`Doppelte sourceId: ${source.sourceId}`);
    sourceIds.add(source.sourceId);
    sources.push(source);
  }
  claimMappings.push(...mapping.claimMappings);
}
const taskIds = tasks.map((task) => task.id);
if (tasks.length !== 100) throw new Error(`Erwartet: 100 Aufgaben, gefunden: ${tasks.length}`);
if (new Set(taskIds).size !== taskIds.length) throw new Error('Doppelte Aufgaben-IDs gefunden.');
const mappedIds = new Set(claimMappings.map((claim) => claim.taskId));
if (taskIds.some((id) => !mappedIds.has(id))) throw new Error('Mindestens eine Aufgabe hat kein Claim-Mapping.');

await writeFile(join(base, 'tasks.json'), `${JSON.stringify(tasks, null, 2)}\n`);
await writeFile(join(base, 'SOURCE-REGISTER.json'), `${JSON.stringify({ sources }, null, 2)}\n`);
await writeFile(join(base, 'SOURCE-CLAIM-MAPPING.json'), `${JSON.stringify({ claimMappings }, null, 2)}\n`);
console.log(`Synchronisiert: ${tasks.length} Aufgaben, ${sources.length} Quellen, ${claimMappings.length} Claim-Mappings.`);
