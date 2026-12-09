import test from 'node:test';
import assert from 'node:assert/strict';
import { isAcceptedAnswer, canonicalAnswer } from '../src/engine/answerMatching.js';
import { shuffleAwayFromSolution } from '../src/engine/shuffle.js';

const RULES = ['trim', 'case-insensitive', 'collapse-whitespace'];
const ok = (input, accepted) => isAcceptedAnswer(input, accepted, RULES);

test('declared rules still work', () => {
  assert.ok(ok('  mond ', ['Mond']));
  assert.ok(!ok('', ['Mond']));
});

test('leading articles, punctuation, hyphens and umlauts are tolerated', () => {
  assert.ok(ok('der Mond', ['Mond']));
  assert.ok(ok('Der Mond.', ['Mond']));
  assert.ok(ok('Kuiper-Gürtel', ['Kuipergürtel']));
  assert.ok(ok('Kuiper - Guertel', ['Kuipergürtel']));
  assert.ok(ok('Traegheit', ['Trägheit']));
  assert.ok(ok('die unabhängige Variable', ['Unabhängige Variable']));
  assert.ok(ok('„Nein“', ['Nein']));
});

test('number words map to digits', () => {
  assert.ok(ok('zwei', ['2']));
  assert.ok(ok('Neun', ['9']));
  assert.ok(ok('zwölf', ['12']));
});

test('different answers stay different', () => {
  assert.ok(!ok('3', ['-3']));
  assert.ok(ok('−3', ['-3']));
  assert.ok(!ok('Mars', ['Mond']));
  assert.ok(!ok('der', ['die']));
  assert.ok(!ok('Uranus', ['Saturn']));
  assert.ok(!ok('abhängige Variable', ['Unabhängige Variable']));
  assert.equal(canonicalAnswer('die'), 'die');
});

test('ordering never starts in the solved order', () => {
  const items = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  for (let i = 0; i < 300; i += 1) {
    const result = shuffleAwayFromSolution(items, ['a', 'b', 'c']);
    assert.notDeepEqual(result.map((x) => x.id), ['a', 'b', 'c']);
    assert.equal(result.length, 3);
  }
  // A random source that always returns the identity permutation falls back to rotation.
  const identity = () => 0.999999;
  assert.deepEqual(shuffleAwayFromSolution(items, ['a', 'b', 'c'], identity).map((x) => x.id), ['b', 'c', 'a']);
  const two = [{ id: 'x' }, { id: 'y' }];
  for (let i = 0; i < 50; i += 1) assert.deepEqual(shuffleAwayFromSolution(two, ['x', 'y']).map((x) => x.id), ['y', 'x']);
});
