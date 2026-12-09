import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { orderTasksByTopicPreference } from '../src/engine/difficultyPreference.js';
import { prioritizeLearningTasks } from '../src/engine/taskSelection.js';

const tasks = JSON.parse(fs.readFileSync(new URL('../public/content/knowledge/sprache-kommunikation/tasks.json', import.meta.url), 'utf8'));
// The knowledge-world catalogue lives in a shared module since RC14.
const knowledgePage = fs.readFileSync(new URL('../src/features/knowledge/knowledgeContent.ts', import.meta.url), 'utf8');
const serviceWorkerGenerator = fs.readFileSync(new URL('../scripts/generate-sw.mjs', import.meta.url), 'utf8');
const latest = (results) => {
  const map = new Map();
  for (const result of results) {
    const current = map.get(result.taskId);
    if (!current || result.completedAt > current.completedAt) map.set(result.taskId, result);
  }
  return [...map.values()];
};

test('Sprache & Kommunikation: 100 Single-Choice-Datensätze sind veröffentlicht oder ausgemustert', () => {
  assert.equal(tasks.length, 100);
  assert.ok(tasks.every((task) => task.contentType === 'single-choice' && ['published', 'retired'].includes(task.status)));
  assert.equal(tasks.filter((task) => task.status === 'published').length, 97);
  assert.equal(tasks.filter((task) => task.status === 'retired').length, 3);
});

test('Wissenskatalog enthält sieben eindeutige Wissenswelten', () => {
  const block = knowledgePage.split('const KNOWLEDGE_WORLDS: KnowledgeWorld[] = [')[1].split('];')[0];
  const keys = [...block.matchAll(/key: '([^']+)'/g)].map((match) => match[1]);
  const categoryIds = [...block.matchAll(/categoryId: '([^']+)'/g)].map((match) => match[1]);
  assert.equal(keys.length, 7);
  assert.equal(new Set(keys).size, 7);
  assert.equal(categoryIds.length, 7);
  assert.equal(new Set(categoryIds).size, 7);
});

test('Wissenswelt ist in der App genau einmal registriert', () => {
  assert.equal((knowledgePage.match(/key: 'language-communication'/g) ?? []).length, 1);
  assert.equal((knowledgePage.match(/categoryId: 'knowledge\.language-communication'/g) ?? []).length, 1);
});

test('Offline-Precache enthält die Sprachaufgaben-Datei genau einmal', () => {
  assert.equal((serviceWorkerGenerator.match(/\.\/content\/knowledge\/sprache-kommunikation\/tasks\.json/g) ?? []).length, 1);
});

for (const difficulty of ['easy', 'medium', 'hard']) {
  test(`${difficulty}-Präferenz sortiert Sprache-Aufgaben, ohne Aufgaben zu entfernen`, () => {
    const ordered = orderTasksByTopicPreference(tasks, difficulty);
    assert.equal(ordered.length, 100);
    assert.equal(ordered[0].difficulty, difficulty);
    assert.deepEqual(new Set(ordered.map((task) => task.id)), new Set(tasks.map((task) => task.id)));
  });
}

test('Lernpriorisierung erhält die vollständige 100-Aufgaben-Menge', () => {
  const ordered = prioritizeLearningTasks(tasks, [], latest);
  assert.equal(ordered.length, 100);
  assert.deepEqual(new Set(ordered.map((task) => task.id)), new Set(tasks.map((task) => task.id)));
});
