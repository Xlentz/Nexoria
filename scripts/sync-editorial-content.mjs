import { copyFile, readdir, readFile } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';

/**
 * public/content/ is the authoritative content state (it is what the app serves).
 * content/ holds a mirror of selected files for editorial work. This script
 * overwrites every file in content/ with its counterpart from public/content/.
 *
 *   node scripts/sync-editorial-content.mjs          copy public/content -> content
 *   node scripts/sync-editorial-content.mjs --check  only report differences (exit 1)
 */
const root = resolve('.');
const mirrorRoot = join(root, 'content');
const sourceRoot = join(root, 'public', 'content');
const checkOnly = process.argv.includes('--check');

async function walk(directory) {
  const out = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) out.push(...await walk(path));
    else if (entry.isFile()) out.push(path);
  }
  return out;
}

const differences = [];
for (const mirrorFile of await walk(mirrorRoot)) {
  const rel = relative(mirrorRoot, mirrorFile);
  const sourceFile = join(sourceRoot, rel);
  let source;
  try { source = await readFile(sourceFile); } catch { differences.push(`${rel}: fehlt in public/content`); continue; }
  const mirror = await readFile(mirrorFile);
  if (!source.equals(mirror)) {
    differences.push(rel);
    if (!checkOnly) await copyFile(sourceFile, mirrorFile);
  }
}

if (checkOnly) {
  if (differences.length) {
    console.error(`content/ weicht in ${differences.length} Datei(en) von public/content/ ab:`);
    for (const item of differences) console.error(`  ${item}`);
    console.error('Abgleich: node scripts/sync-editorial-content.mjs');
    process.exit(1);
  }
  console.log('content/ entspricht public/content/.');
} else {
  console.log(`${differences.length} Datei(en) in content/ aus public/content/ aktualisiert.`);
}
