import test from 'node:test';
import assert from 'node:assert/strict';
import { decideAdaptiveDifficulty, preferredDifficulty, orderTasksByDifficulty } from '../src/engine/adaptiveDifficulty.js';

const results = (outcomes) => outcomes.map((outcome, index) => ({
  id: String(index), taskId: String(index), competenceId: 'knowledge.nature-environment',
  difficulty: 'easy', outcome, attemptCount: 1, hintCount: 0,
  completedAt: new Date(2026, 0, index + 1).toISOString(), modelVersion: 1,
}));

test('new competence remains easy until eight results exist', () => {
  const decision = decideAdaptiveDifficulty('easy', results(Array(7).fill('correct_independent')));
  assert.equal(decision.difficulty, 'easy');
  assert.equal(decision.reason, 'insufficient-data');
});

test('strong performance promotes by exactly one level', () => {
  const decision = decideAdaptiveDifficulty('easy', results(Array(8).fill('correct_independent')));
  assert.equal(decision.difficulty, 'medium');
  assert.equal(decision.reason, 'promote');
});

test('supported answers do not count as independent successes', () => {
  const decision = decideAdaptiveDifficulty('easy', results([
    'correct_supported','correct_supported','correct_supported','correct_supported',
    'correct_supported','correct_supported','correct_supported','correct_supported',
  ]));
  assert.equal(decision.difficulty, 'easy');
  assert.equal(decision.reason, 'hold');
});

test('weak performance demotes one level', () => {
  const decision = decideAdaptiveDifficulty('hard', results(['incorrect','correct_supported','incorrect','correct_supported','incorrect','correct_supported','incorrect','correct_supported']));
  assert.equal(decision.difficulty, 'medium');
  assert.equal(decision.reason, 'demote');
});

test('three consecutive errors after five results trigger temporary relief', () => {
  const decision = decideAdaptiveDifficulty('medium', results([
    'correct_independent','correct_independent','incorrect','incorrect','incorrect',
  ]));
  assert.equal(decision.difficulty, 'easy');
  assert.equal(decision.reason, 'temporary-relief');
});

test('manual preferences map to distinct target levels', () => {
  assert.equal(preferredDifficulty('easy', 'hard'), 'easy');
  assert.equal(preferredDifficulty('balanced', 'easy'), 'medium');
  assert.equal(preferredDifficulty('challenging', 'easy'), 'hard');
  assert.equal(preferredDifficulty('adaptive', 'medium'), 'medium');
});

test('task selection prefers target difficulty but retains fallback tasks', () => {
  const tasks = [{ id: 'a', difficulty: 'easy' }, { id: 'b', difficulty: 'hard' }, { id: 'c', difficulty: 'medium' }];
  const ordered = orderTasksByDifficulty(tasks, 'medium');
  assert.equal(ordered[0].difficulty, 'medium');
  assert.equal(ordered.length, 3);
});
