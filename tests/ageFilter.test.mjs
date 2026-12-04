import test from 'node:test';
import assert from 'node:assert/strict';
import { filterTasksByAge } from '../src/engine/ageFilter.js';
const tasks = [
 {id:'junior', ageRange:{min:8,max:10}},
 {id:'senior', ageRange:{min:11,max:14}},
 {id:'expert', ageRange:{min:15}},
];
test('null age leaves the task pool unchanged',()=>assert.equal(filterTasksByAge(tasks,null).length,3));
test('age filter includes lower and upper boundaries',()=>{assert.deepEqual(filterTasksByAge(tasks,8).map(x=>x.id),['junior']);assert.deepEqual(filterTasksByAge(tasks,10).map(x=>x.id),['junior']);assert.deepEqual(filterTasksByAge(tasks,11).map(x=>x.id),['senior']);assert.deepEqual(filterTasksByAge(tasks,14).map(x=>x.id),['senior']);});
test('open-ended expert range includes all ages from minimum',()=>assert.deepEqual(filterTasksByAge(tasks,18).map(x=>x.id),['expert']));
test('invalid ages fail closed',()=>assert.deepEqual(filterTasksByAge(tasks,7),[]));
test('missing age metadata is not silently included when filtering is active',()=>assert.deepEqual(filterTasksByAge([...tasks,{id:'bad'}],12).map(x=>x.id),['senior']));
