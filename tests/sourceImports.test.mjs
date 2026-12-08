import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, dirname, extname, resolve } from 'node:path';

const sourceRoot = resolve('src');
const extensions = ['', '.ts', '.tsx', '.js', '.jsx', '.d.ts'];

async function collect(directory) {
  const out = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) out.push(...await collect(path));
    else if (/\.(?:ts|tsx|js|jsx)$/.test(entry.name)) out.push(path);
  }
  return out;
}

async function resolves(base) {
  for (const suffix of extensions) {
    const candidate = `${base}${suffix}`;
    try { if ((await stat(candidate)).isFile()) return true; } catch {}
  }
  for (const suffix of ['/index.ts', '/index.tsx', '/index.js', '/index.jsx']) {
    try { if ((await stat(`${base}${suffix}`)).isFile()) return true; } catch {}
  }
  return false;
}

test('all relative source imports resolve to files in the repository', async () => {
  const files = await collect(sourceRoot);
  const missing = [];
  const pattern = /(?:import|export)\s+(?:[^'";]*?\s+from\s*)?['"](\.{1,2}\/[^'"]+)['"]/g;
  for (const file of files) {
    const source = await readFile(file, 'utf8');
    for (const match of source.matchAll(pattern)) {
      const specifier = match[1];
      if (specifier.includes('?')) continue;
      if (!await resolves(resolve(dirname(file), specifier))) missing.push(`${file}: ${specifier}`);
    }
  }
  assert.deepEqual(missing, [], `Unaufgelöste relative Imports:\n${missing.join('\n')}`);
});
