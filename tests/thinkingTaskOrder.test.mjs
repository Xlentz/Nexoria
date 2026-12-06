import test from 'node:test';
import assert from 'node:assert/strict';
import { orderThinkingTasks } from '../src/engine/thinkingTaskOrder.js';

test('thinking tasks are ordered easy, medium, hard', () => {
  const tasks = [
    { id: 'h1', difficulty: 'hard' },
    { id: 'e1', difficulty: 'easy' },
    { id: 'm1', difficulty: 'medium' },
    { id: 'e2', difficulty: 'easy' },
  ];
  assert.deepEqual(orderThinkingTasks(tasks).map(x => x.id), ['e1', 'e2', 'm1', 'h1']);
});

test('difficulty ordering preserves authored order within each level', () => {
  const tasks = [
    { id: 'm1', difficulty: 'medium' },
    { id: 'm2', difficulty: 'medium' },
    { id: 'e1', difficulty: 'easy' },
    { id: 'e2', difficulty: 'easy' },
  ];
  assert.deepEqual(orderThinkingTasks(tasks).map(x => x.id), ['e1', 'e2', 'm1', 'm2']);
});

test('ordering does not mutate the source array', () => {
  const tasks = [{ id: 'h', difficulty: 'hard' }, { id: 'e', difficulty: 'easy' }];
  const ordered = orderThinkingTasks(tasks);
  assert.deepEqual(tasks.map(x => x.id), ['h', 'e']);
  assert.deepEqual(ordered.map(x => x.id), ['e', 'h']);
});
