import { readdir, readFile, rm } from 'node:fs/promises';
import { join, resolve, relative } from 'node:path';

/**
 * Remove editorial batch workspaces from the deployable content tree and fail
 * closed if any draft task would remain publicly addressable.
 *
 * Usage: node scripts/sanitize-deployment.mjs [content-directory]
 * Default: dist/content
 */
const contentRoot = resolve(process.argv[2] ?? 'dist/content');

async function walk(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }

  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(path));
    else if (entry.isFile()) files.push(path);
  }
  return files;
}

const batchManifestName = /^BATCH(?:-[A-Z0-9_-]+)?-MANIFESTS?\.JSON$/i;

async function removeEditorialArtifacts(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return { directories: 0, manifests: 0 };
    throw error;
  }

  let removedDirectories = 0;
  let removedManifests = 0;
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name.toLowerCase() === 'batches') {
        await rm(path, { recursive: true, force: true });
        removedDirectories += 1;
      } else {
        const nested = await removeEditorialArtifacts(path);
        removedDirectories += nested.directories;
        removedManifests += nested.manifests;
      }
    } else if (entry.isFile() && batchManifestName.test(entry.name)) {
      await rm(path, { force: true });
      removedManifests += 1;
    }
  }
  return { directories: removedDirectories, manifests: removedManifests };
}

const removed = await removeEditorialArtifacts(contentRoot);
const remainingBatchManifests = (await walk(contentRoot)).filter((path) => batchManifestName.test(path.split(/[\\/]/).at(-1)));
if (remainingBatchManifests.length > 0) {
  throw new Error(`Deployment blockiert: ${remainingBatchManifests.length} Batch-Manifest(e) verbleiben.\n${remainingBatchManifests.map((path) => relative(contentRoot, path)).join('\n')}`);
}
const taskFiles = (await walk(contentRoot)).filter((path) => path.endsWith('tasks.json'));
const draftRecords = [];

for (const path of taskFiles) {
  let records;
  try {
    records = JSON.parse(await readFile(path, 'utf8'));
  } catch (error) {
    throw new Error(`Deployment-Content ist nicht lesbares JSON: ${relative(contentRoot, path)} (${error.message})`);
  }
  if (!Array.isArray(records)) {
    throw new Error(`Deployment-Content muss ein Array enthalten: ${relative(contentRoot, path)}`);
  }
  records.forEach((record, index) => {
    if (record && typeof record === 'object' && record.status === 'draft') {
      draftRecords.push(`${relative(contentRoot, path)} [Index ${index}, ID ${record.id ?? 'ohne ID'}]`);
    }
  });
}

if (draftRecords.length > 0) {
  throw new Error(
    `Deployment blockiert: ${draftRecords.length} Draft-Datensatz/-Datensätze verbleiben in öffentlichen tasks.json-Dateien.\n` +
    draftRecords.slice(0, 20).join('\n') +
    (draftRecords.length > 20 ? `\n… und ${draftRecords.length - 20} weitere.` : '')
  );
}

console.log(
  `Deployment bereinigt: ${removed.directories} Batch-Verzeichnis(se) und ` +
  `${removed.manifests} Batch-Manifest(e) entfernt; ${taskFiles.length} tasks.json-Datei(en) geprüft; ` +
  `0 Batch-Manifeste und 0 Draft-Datensätze verbleiben.`
);
