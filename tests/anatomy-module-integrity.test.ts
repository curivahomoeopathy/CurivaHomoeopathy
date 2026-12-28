import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_TOPICS } from '../src/pages/AnatomyLibrary';
import { anatomyModules, getAnatomyModule } from '../src/data/anatomyModulesData';

test('every Anatomy Library topic resolves to its own matching module', () => {
  assert.equal(ALL_TOPICS.length, 31, 'Unexpected change to the published topic inventory');
  const ids = ALL_TOPICS.map(topic => topic.id);
  assert.equal(new Set(ids).size, ids.length, 'Topic IDs must be unique');

  for (const topic of ALL_TOPICS) {
    const module = getAnatomyModule(topic.id);
    assert.ok(module, `Missing anatomy module for ${topic.id}`);
    assert.equal(module.id, topic.id, `Module ID does not match the requested topic: ${topic.id}`);
    assert.ok(module.title.trim(), `Module title is empty: ${topic.id}`);
    assert.ok(module.introduction.trim(), `Module introduction is empty: ${topic.id}`);
    assert.ok(module.grossAnatomy.parts.length > 0, `Gross anatomy is missing: ${topic.id}`);
    assert.ok(module.references.length > 0, `References are missing: ${topic.id}`);
  }
});

test('unknown topic IDs do not receive unrelated fallback notes', () => {
  assert.equal(getAnatomyModule('not-a-real-anatomy-topic'), null);
});

test('previously incomplete abdominal and lower-limb topics have dedicated content', () => {
  const required = ['stomach', 'liver', 'kidneys', 'femoral-triangle', 'popliteal-fossa'];
  for (const id of required) {
    assert.ok(Object.prototype.hasOwnProperty.call(anatomyModules, id), `${id} must be an explicit module`);
    const module = getAnatomyModule(id);
    assert.ok(module, `${id} should resolve`);
    assert.equal(module.id, id);
    assert.notEqual(module.title, 'Pectoral Region');
    assert.ok(module.learningObjectives.length >= 4);
    assert.ok(module.vivaQuestions.length >= 5);
    assert.ok(module.oneMinuteRevision.length >= 4);
  }
});
