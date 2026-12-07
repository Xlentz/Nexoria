import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname, relative, sep } from 'node:path';

const repositoryRoot = resolve('.');
const testContentRoot = resolve('test-content');
const publicContentRoot = resolve('public/content');
const manifestPath = resolve('test-content/manifest.json');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
if (!Array.isArray(manifest.taskIds) || !Array.isArray(manifest.files) ||
    !Number.isInteger(manifest.expectedTaskCount) || manifest.taskIds.length !== manifest.expectedTaskCount) {
  throw new Error('Test-Content-Manifest ist ungültig: erwartete Anzahl und ID-Liste stimmen nicht überein.');
}
const expectedIds = new Set(manifest.taskIds);
if (expectedIds.size !== manifest.taskIds.length) throw new Error('Doppelte Test-IDs im Manifest.');
const seenIds = new Set();
let added = 0;
let alreadyPresent = 0;
for (const entry of manifest.files) {
  if (!entry || typeof entry.source !== 'string' || typeof entry.target !== 'string' ||
      !entry.source.startsWith('test-content/') || !entry.target.startsWith('public/content/')) {
    throw new Error('Ungültiger Test-Content-Dateipfad im Manifest.');
  }
  const sourcePath = resolve(entry.source);
  const targetPath = resolve(entry.target);
  if (!sourcePath.startsWith(`${testContentRoot}${sep}`) || !targetPath.startsWith(`${publicContentRoot}${sep}`)) {
    throw new Error('Test-Content-Manifest enthält einen Pfad außerhalb der erlaubten Verzeichnisse.');
  }
  const sourceRecords = JSON.parse(await readFile(sourcePath, 'utf8'));
  if (!Array.isArray(sourceRecords) || sourceRecords.length === 0) throw new Error(`Leere/ungültige Testdatei: ${entry.source}`);
  await mkdir(dirname(targetPath), { recursive: true });
  let current = [];
  try { current = JSON.parse(await readFile(targetPath, 'utf8')); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (!Array.isArray(current)) throw new Error(`Runtime-Content ist kein Array: ${entry.target}`);
  const existingById = new Map(current.filter((item) => item && typeof item.id === 'string').map((item) => [item.id, item]));
  for (const task of sourceRecords) {
    if (!expectedIds.has(task.id) || task.status !== 'draft' || !String(task.title ?? '').startsWith('[TEST] ')) {
      throw new Error(`Datensatz ist keine freigegebene Testfixture: ${task.id ?? 'ohne ID'}`);
    }
    if (seenIds.has(task.id)) throw new Error(`Doppelte Test-ID in Fixture-Dateien: ${task.id}`);
    seenIds.add(task.id);
    if (existingById.has(task.id)) {
      if (JSON.stringify(existingById.get(task.id)) !== JSON.stringify(task)) throw new Error(`Test-ID bereits mit anderem Inhalt vorhanden: ${task.id}`);
      alreadyPresent += 1;
    } else {
      current.push(task);
      existingById.set(task.id, task);
      added += 1;
    }
  }
  await writeFile(targetPath, `${JSON.stringify(current, null, 2)}\n`, 'utf8');
}
if (seenIds.size !== expectedIds.size || [...expectedIds].some((id) => !seenIds.has(id))) {
  throw new Error('Nicht alle im Manifest erwarteten Testaufgaben wurden geladen.');
}
console.log(`Nexoria-Testcontent vorbereitet: ${added} Testaufgabe(n) hinzugefügt, ${alreadyPresent} bereits vorhanden; Quelldaten unter content/ unverändert.`);
