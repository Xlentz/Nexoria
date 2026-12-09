import test from 'node:test';
import assert from 'node:assert/strict';
import { prioritizeLearningTasks, getOpenKnowledgeFailureCount, getLatestResultsForCompetence } from '../src/engine/taskSelection.js';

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


const richerResult = (id, taskId, competenceId, categoryId, outcome, completedAt) => ({
  id, taskId, competenceId, categoryId, outcome, completedAt,
});

test('knowledge retry count excludes thinking failures and resolved knowledge tasks', () => {
  const results = [
    richerResult('k-old', 'k1', 'knowledge.nature', 'knowledge.nature-environment', 'incorrect', '1'),
    richerResult('k-new', 'k1', 'knowledge.nature', 'knowledge.nature-environment', 'correct_independent', '2'),
    richerResult('k-open', 'k2', 'knowledge.nature', 'knowledge.nature-environment', 'incorrect', '3'),
    richerResult('t-open', 't1', 'thinking.logic', 'thinking.logic-reasoning', 'incorrect', '4'),
  ];
  assert.equal(getOpenKnowledgeFailureCount(results, latestPerTask), 1);
});

test('knowledge retry count still recognizes legacy nature results without categoryId', () => {
  const results = [
    { id: 'legacy-1', taskId: 'legacy-task', competenceId: 'nature.plants', topicId: 'nature.plants', outcome: 'incorrect', completedAt: '2020-01-01T00:00:00.000Z' },
    { id: 'legacy-2', taskId: 'legacy-resolved', competenceId: 'nature.animals', topicId: 'nature.animals', outcome: 'correct_independent', completedAt: '2020-01-02T00:00:00.000Z' },
    { id: 'thinking-1', taskId: 'thinking-task', competenceId: 'thinking.logic', topicId: 'thinking.logic.statements', outcome: 'incorrect', completedAt: '2020-01-03T00:00:00.000Z' },
  ];
  assert.equal(getOpenKnowledgeFailureCount(results, latestPerTask), 1);
});

test('competence history filters by competenceId before selecting latest task results', () => {
  const results = [
    richerResult('a-old', 'task-a', 'competence-a', 'knowledge.nature-environment', 'incorrect', '1'),
    richerResult('a-new', 'task-a', 'competence-a', 'knowledge.nature-environment', 'correct_independent', '2'),
    richerResult('b-new', 'task-b', 'competence-b', 'knowledge.nature-environment', 'incorrect', '3'),
  ];
  const selected = getLatestResultsForCompetence(results, 'competence-a', latestPerTask);
  assert.deepEqual(selected.map((item) => item.id), ['a-new']);
});

test('knowledge retry count ignores failures of tasks that are no longer published', () => {
  const results = [
    richerResult('live', 'k1', 'knowledge.nature', 'knowledge.nature-environment', 'incorrect', '1'),
    richerResult('retired', 'k2', 'knowledge.nature', 'knowledge.nature-environment', 'incorrect', '2'),
  ];
  assert.equal(getOpenKnowledgeFailureCount(results, latestPerTask), 2);
  assert.equal(getOpenKnowledgeFailureCount(results, latestPerTask, new Set(['k1'])), 1);
  assert.equal(getOpenKnowledgeFailureCount(results, latestPerTask, null), 2);
});
