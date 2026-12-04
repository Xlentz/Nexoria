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
test('unseen tasks are prioritized, but answered tasks remain in the pool',()=>assert.deepEqual(choose([r('a','correct_independent','1'),r('b','incorrect','1')]).map(x=>x.id),['c','b','a']));
test('open failures precede previously answered tasks after all have been attempted',()=>assert.deepEqual(choose([r('a','correct_independent','1'),r('b','incorrect','1'),r('c','correct_supported','1')]).map(x=>x.id),['b','a','c']));
test('a completed cycle keeps the full task pool available',()=>assert.deepEqual(choose([r('a','correct_independent','1'),r('b','correct_supported','1'),r('c','correct_independent','1')]).map(x=>x.id),['a','b','c']));
test('latest attempt determines whether a task is an open failure',()=>assert.deepEqual(choose([r('a','incorrect','1'),r('a','correct_independent','2'),r('b','correct_independent','1'),r('c','correct_supported','1')]).map(x=>x.id),['a','b','c']));
test('22 correct and 3 incorrect tasks do not collapse selection to 3 tasks',()=>{
 const many=Array.from({length:25},(_,i)=>({id:`t${i+1}`}));
 const results=many.map((task,i)=>r(task.id,i<3?'incorrect':'correct_independent','1'));
 const selected=prioritizeLearningTasks(many,results,latestPerTask);
 assert.equal(selected.length,25);
 assert.deepEqual(selected.slice(0,3).map(x=>x.id),['t1','t2','t3']);
});
