import test from 'node:test';
import assert from 'node:assert/strict';
import { prioritizeLearningTasks } from '../src/engine/taskSelection.js';

function latestPerTask(results) {
  const latest = new Map();
  for (const result of results) {
    const current = latest.get(result.taskId);
    if (!current || result.completedAt > current.completedAt ||
      (result.completedAt === current.completedAt && result.id > current.id)) latest.set(result.taskId, result);
  }
  return [...latest.values()];
}
const tasks=[{id:'a'},{id:'b'},{id:'c'}];
const r=(taskId,outcome,completedAt)=>({id:`${taskId}-${completedAt}`,taskId,outcome,completedAt});
const choose=(results)=>prioritizeLearningTasks(tasks,results,latestPerTask);
test('new tasks precede any repeats',()=>assert.deepEqual(choose([r('a','correct_independent','1'),r('b','incorrect','1')]).map(x=>x.id),['c']));
test('after all have been attempted, only not-yet-correct tasks repeat',()=>assert.deepEqual(choose([r('a','correct_independent','1'),r('b','incorrect','1'),r('c','correct_supported','1')]).map(x=>x.id),['b']));
test('after every task is correct, a new full cycle starts',()=>assert.deepEqual(choose([r('a','correct_independent','1'),r('b','correct_supported','1'),r('c','correct_independent','1')]).map(x=>x.id),['a','b','c']));
test('latest attempt determines whether task is still open',()=>assert.deepEqual(choose([r('a','incorrect','1'),r('a','correct_independent','2'),r('b','correct_independent','1'),r('c','correct_supported','1')]).map(x=>x.id),['a','b','c']));
