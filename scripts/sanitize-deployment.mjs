import { readdir, readFile, writeFile, rm } from 'node:fs/promises';
import { join, resolve, relative } from 'node:path';

/**
 * Remove editorial workspaces and publish only explicitly published tasks.
 * Source files stay untouched; this script operates on the dist deployment copy.
 *
 * Usage: node scripts/sanitize-deployment.mjs [content-directory]
 * Default: dist/content
 */
const contentRoot = resolve(process.argv[2] ?? 'dist/content');

const includeTestContent = process.env.NEXORIA_INCLUDE_TEST_CONTENT === 'true';
const testManifestPath = resolve(process.env.NEXORIA_TEST_CONTENT_MANIFEST ?? 'test-content/manifest.json');
let allowedTestTaskIds = new Set();
if (includeTestContent) {
  const manifest = JSON.parse(await readFile(testManifestPath, 'utf8'));
  if (!Array.isArray(manifest.taskIds) || manifest.taskIds.length !== 10 || new Set(manifest.taskIds).size !== 10) {
    throw new Error('Deployment blockiert: Test-Content-Manifest muss genau 10 eindeutige Test-IDs enthalten.');
  }
  allowedTestTaskIds = new Set(manifest.taskIds);
}
let retainedTestTaskIds = new Set();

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

// Only runtime content is allowed in the public build. Editorial reports,
// source registers, claim mappings, manifests and working documents stay in Git.
const filesBeforeAllowlist = await walk(contentRoot);
let removedEditorialFiles = 0;
for (const path of filesBeforeAllowlist) {
  const relativePath = relative(contentRoot, path).replaceAll('\\', '/');
  const isRuntimeTaskFile = relativePath.startsWith('knowledge/') || relativePath.startsWith('logic/');
  const isTaskFile = isRuntimeTaskFile && relativePath.endsWith('/tasks.json');
  const isRegistry = relativePath === 'registry/category-registry.json';
  if (!isTaskFile && !isRegistry) {
    await rm(path, { force: true });
    removedEditorialFiles += 1;
  }
}

const remainingBatchManifests = (await walk(contentRoot)).filter((path) => batchManifestName.test(path.split(/[\\/]/).at(-1)));
if (remainingBatchManifests.length > 0) {
  throw new Error(`Deployment blockiert: ${remainingBatchManifests.length} Batch-Manifest(e) verbleiben.\n${remainingBatchManifests.map((path) => relative(contentRoot, path)).join('\n')}`);
}
const taskFiles = (await walk(contentRoot)).filter((path) => path.endsWith('tasks.json'));
let retainedPublishedRecords = 0;
let removedUnpublishedRecords = 0;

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

  const published = [];
  records.forEach((record) => {
    const isPublished = record && typeof record === 'object' && record.status === 'published';
    const isAllowedTestDraft = includeTestContent && record && typeof record === 'object' &&
      record.status === 'draft' && allowedTestTaskIds.has(record.id) &&
      typeof record.title === 'string' && record.title.startsWith('[TEST] ');
    if (isPublished || isAllowedTestDraft) {
      published.push(record);
      if (isPublished) retainedPublishedRecords += 1;
      if (isAllowedTestDraft) retainedTestTaskIds.add(record.id);
    } else {
      removedUnpublishedRecords += 1;
    }
  });

  // Rewrite only the deployment copy. Original public/content remains unchanged.
  await writeFile(path, `${JSON.stringify(published, null, 2)}\n`, 'utf8');
}

// Fail closed if any record outside the explicit runtime allowlist survived.
for (const path of taskFiles) {
  const records = JSON.parse(await readFile(path, 'utf8'));
  if (records.some((record) => !record || typeof record !== 'object' ||
      !(record.status === 'published' || (includeTestContent && record.status === 'draft' &&
        allowedTestTaskIds.has(record.id) && typeof record.title === 'string' && record.title.startsWith('[TEST] '))))) {
    throw new Error(`Deployment blockiert: Nicht erlaubte Datensätze verbleiben in ${relative(contentRoot, path)}.`);
  }
}
if (includeTestContent) {
  const missingTestIds = [...allowedTestTaskIds].filter((id) => !retainedTestTaskIds.has(id));
  if (missingTestIds.length > 0) throw new Error(`Deployment blockiert: ${missingTestIds.length} erwartete Testaufgabe(n) fehlen: ${missingTestIds.join(', ')}`);
}

console.log(
  `Deployment bereinigt: ${removed.directories} Batch-Verzeichnis(se) und ` +
  `${removed.manifests} Batch-Manifest(e) entfernt; ${removedEditorialFiles} redaktionelle Zusatzdatei(en) entfernt; ` +
  `${taskFiles.length} tasks.json-Datei(en) geprüft; ` +
  `${removedUnpublishedRecords} nicht freigegebene Datensätze entfernt; ` +
  `${retainedPublishedRecords} veröffentlichte Datensätze verbleiben; ` +
  `${retainedTestTaskIds.size} ausdrücklich aktivierte Testaufgabe(n) verbleiben.`
);
