import test from 'node:test';
import assert from 'node:assert/strict';
import { orderTasksByDifficulty, orderTasksByTopicPreference } from '../src/engine/difficultyPreference.js';
const tasks=[{id:'e',difficulty:'easy',topicId:'t'},{id:'m',difficulty:'medium',topicId:'t'},{id:'h',difficulty:'hard',topicId:'t'}];
for (const level of ['easy','medium','hard']) {
 test(`${level} preference keeps every task and ranks selected difficulty first`,()=>{
  const ordered=orderTasksByTopicPreference(tasks,level);
  assert.equal(ordered.length,3); assert.equal(ordered[0].difficulty,level);
  assert.deepEqual(new Set(ordered.map(x=>x.id)),new Set(['e','m','h']));
 });
}
test('unknown and legacy adaptive preferences safely map to medium',()=>{
 assert.equal(orderTasksByTopicPreference(tasks,'adaptive')[0].difficulty,'medium');
});
test('difficulty ranking never filters out a level',()=>assert.equal(orderTasksByDifficulty(tasks,'easy').length,3));
