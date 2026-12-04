import test from 'node:test';
import assert from 'node:assert/strict';
import { decideAdaptiveDifficulty, preferredDifficulty, orderTasksByDifficulty, orderTasksForPreference, PERFORMANCE_MODEL_VERSION, orderTasksByTopicPreference } from '../src/engine/adaptiveDifficulty.js';
const TOPIC = 'nature.animals';
const make = (outcomes, topicId=TOPIC) => outcomes.map((outcome,i)=>({
 id:`r${i+1}`,taskId:`t${i+1}`,competenceId:'nature.animals.classification',topicId,difficulty:'easy',outcome,attemptCount:1,hintCount:0,
 completedAt:new Date(Date.UTC(2026,0,i+1)).toISOString()
}));
test('performance model is versioned',()=>assert.equal(PERFORMANCE_MODEL_VERSION,2));
test('new competence waits for eight events',()=>{const d=decideAdaptiveDifficulty('easy',make(Array(7).fill('correct_independent')),TOPIC);assert.equal(d.difficulty,'easy');assert.equal(d.reason,'insufficient-data');});
test('eight independent successes promote one level',()=>{const d=decideAdaptiveDifficulty('easy',make(Array(8).fill('correct_independent')),TOPIC);assert.equal(d.difficulty,'medium');assert.equal(d.reason,'promote');assert.equal(d.adjustmentResultId,'r8');});
test('five independent and three supported successes promote',()=>{const d=decideAdaptiveDifficulty('easy',make([...Array(5).fill('correct_independent'),...Array(3).fill('correct_supported')]),TOPIC);assert.equal(d.difficulty,'medium');});
test('four independent and four supported results hold',()=>{const d=decideAdaptiveDifficulty('easy',make([...Array(4).fill('correct_independent'),...Array(4).fill('correct_supported')]),TOPIC);assert.equal(d.difficulty,'easy');assert.equal(d.reason,'hold');});
test('weak eight-event window demotes one level',()=>{const d=decideAdaptiveDifficulty('hard',make(['incorrect','incorrect','incorrect','incorrect','correct_independent','correct_supported','correct_supported','correct_supported']),TOPIC);assert.equal(d.difficulty,'medium');assert.equal(d.reason,'demote');});
test('three latest errors after five events trigger relief',()=>{const d=decideAdaptiveDifficulty('medium',make(['correct_independent','correct_independent','incorrect','incorrect','incorrect']),TOPIC);assert.equal(d.difficulty,'easy');assert.equal(d.reason,'temporary-relief');});
test('four events do not trigger early relief',()=>{const d=decideAdaptiveDifficulty('medium',make(['correct_independent','incorrect','incorrect','incorrect']),TOPIC);assert.equal(d.difficulty,'medium');});
test('one wrong answer does not change level',()=>assert.equal(decideAdaptiveDifficulty('medium',make(['incorrect']),TOPIC).difficulty,'medium'));
test('same evidence window cannot promote twice',()=>{const all=make(Array(8).fill('correct_independent'));const first=decideAdaptiveDifficulty('easy',all,TOPIC);const second=decideAdaptiveDifficulty(first.difficulty,all,TOPIC,first.adjustmentResultId);assert.equal(second.difficulty,'medium');assert.equal(second.reason,'insufficient-data');});
test('new evidence after anchor can promote again',()=>{const old=make(Array(8).fill('correct_independent'));const fresh=make(Array(8).fill('correct_independent')).map((x,i)=>({...x,id:`n${i+1}`,taskId:`nt${i+1}`,completedAt:new Date(Date.UTC(2026,1,i+1)).toISOString()}));const d=decideAdaptiveDifficulty('medium',[...fresh,...old],TOPIC,'r8');assert.equal(d.difficulty,'hard');});
test('missing anchor fails closed',()=>assert.equal(decideAdaptiveDifficulty('medium',make(Array(8).fill('correct_independent')),TOPIC,'missing').reason,'insufficient-data'));
test('other competence does not affect this engine',()=>assert.equal(decideAdaptiveDifficulty('easy',make(Array(8).fill('correct_independent'),'nature.climate-weather'),TOPIC).reason,'insufficient-data'));
test('invalid level safely falls back to easy',()=>assert.equal(decideAdaptiveDifficulty('invalid',[],TOPIC).difficulty,'easy'));
test('retry events are excluded',()=>{const items=make(Array(8).fill('correct_independent'));items[0].retryOfResultId='origin';assert.equal(decideAdaptiveDifficulty('easy',items,TOPIC).reason,'insufficient-data');});
test('preference maps to target level',()=>{assert.equal(preferredDifficulty('easy','hard'),'easy');assert.equal(preferredDifficulty('balanced','easy'),'medium');assert.equal(preferredDifficulty('challenging','easy'),'hard');assert.equal(preferredDifficulty('adaptive','medium'),'medium');});
test('difficulty ordering prioritizes nearest level',()=>{const a=orderTasksByDifficulty([{difficulty:'easy'},{difficulty:'hard'},{difficulty:'medium'}],'medium');assert.equal(a[0].difficulty,'medium');});
test('easy preference excludes hard when lower tasks exist',()=>{const a=orderTasksForPreference([{difficulty:'easy'},{difficulty:'medium'},{difficulty:'hard'}],'easy','medium');assert.deepEqual(a.map(x=>x.difficulty).sort(),['easy','medium']);});
test('easy preference does not silently serve hard-only pool',()=>assert.deepEqual(orderTasksForPreference([{difficulty:'hard'}],'easy','easy'),[]));
test('balanced preference defers hard tasks until the eighth selection',()=>{const tasks=[{difficulty:'easy'},{difficulty:'medium'},{difficulty:'hard'}];const first=orderTasksForPreference(tasks,'balanced','medium',0);assert.deepEqual(first.slice(0,2).map(x=>x.difficulty).sort(),['easy','medium']);assert.equal(first[2].difficulty,'hard');const eighth=orderTasksForPreference(tasks,'balanced','medium',7);assert.equal(eighth[0].difficulty,'hard');});
test('challenging preference prioritizes medium and hard',()=>{const a=orderTasksForPreference([{difficulty:'easy'},{difficulty:'medium'},{difficulty:'hard'}],'challenging','medium');assert.ok(a.slice(0,2).every(x=>x.difficulty!=='easy'));});

test('topic isolation: results from another topic cannot promote this topic',()=>{const other=make(Array(8).fill('correct_independent'),'nature.climate-weather');const d=decideAdaptiveDifficulty('easy',other,TOPIC);assert.equal(d.reason,'insufficient-data');assert.equal(d.difficulty,'easy');});
test('mixed task selection uses each task topic level',()=>{const tasks=[{topicId:'nature.animals',difficulty:'hard'},{topicId:'nature.animals',difficulty:'easy'},{topicId:'nature.climate-weather',difficulty:'hard'},{topicId:'nature.climate-weather',difficulty:'easy'}];const ordered=orderTasksByTopicPreference(tasks,'adaptive',{'nature.animals':'hard','nature.climate-weather':'easy'});assert.deepEqual(new Set(ordered.slice(0,2).map(x=>x.difficulty)),new Set(['hard','easy']));});

test('topic-level easy preference serves only easy tasks when available',()=>{
 const tasks=[{topicId:TOPIC,difficulty:'easy'},{topicId:TOPIC,difficulty:'medium'},{topicId:TOPIC,difficulty:'hard'}];
 assert.deepEqual(new Set(orderTasksByTopicPreference(tasks,'easy',{}).map(x=>x.difficulty)),new Set(['easy']));
});
test('topic-level balanced preference serves easy and medium only',()=>{
 const tasks=[{topicId:TOPIC,difficulty:'easy'},{topicId:TOPIC,difficulty:'medium'},{topicId:TOPIC,difficulty:'hard'}];
 assert.deepEqual(new Set(orderTasksByTopicPreference(tasks,'balanced',{}).map(x=>x.difficulty)),new Set(['easy','medium']));
});
test('topic-level challenging preference serves medium and hard only',()=>{
 const tasks=[{topicId:TOPIC,difficulty:'easy'},{topicId:TOPIC,difficulty:'medium'},{topicId:TOPIC,difficulty:'hard'}];
 assert.deepEqual(new Set(orderTasksByTopicPreference(tasks,'challenging',{}).map(x=>x.difficulty)),new Set(['medium','hard']));
});
