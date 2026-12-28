import test from "node:test";
import assert from "node:assert/strict";
import { ALL_TOPICS } from "../src/pages/AnatomyLibrary";
import { getAllPhysiologyModules } from "../src/data/physiologyModulesData";
import { ANATOMY_DIAGRAMS, PHYSIOLOGY_DIAGRAMS } from "../src/data/curivaDiagramCatalog";

test("every Anatomy Library topic has two original Curiva diagram plates", () => {
  assert.equal(ALL_TOPICS.length, 31);
  for (const topic of ALL_TOPICS) {
    const diagrams = ANATOMY_DIAGRAMS[topic.id];
    assert.ok(diagrams, "Missing Anatomy diagrams for " + topic.id);
    assert.equal(diagrams.length, 2, topic.id + " should have two diagrams");
    assert.ok(diagrams.every(item => item.title && item.caption && item.labels.length >= 4 && item.drawingSteps.length >= 2));
    assert.equal(new Set(diagrams.map(item => item.id)).size, diagrams.length, "Duplicate diagram IDs in " + topic.id);
  }
  assert.equal(Object.keys(ANATOMY_DIAGRAMS).length, ALL_TOPICS.length, "Orphan or missing Anatomy diagram entries");
});

test("every core Physiology module has two original Curiva diagram plates", () => {
  const modules = getAllPhysiologyModules();
  assert.equal(modules.length, 9);
  for (const module of modules) {
    const diagrams = PHYSIOLOGY_DIAGRAMS[module.id];
    assert.ok(diagrams, "Missing Physiology diagrams for " + module.id);
    assert.equal(diagrams.length, 2, module.id + " should have two diagrams");
    assert.ok(diagrams.every(item => item.title && item.caption && item.labels.length >= 4 && item.drawingSteps.length >= 2));
    assert.equal(new Set(diagrams.map(item => item.id)).size, diagrams.length, "Duplicate diagram IDs in " + module.id);
  }
  assert.equal(Object.keys(PHYSIOLOGY_DIAGRAMS).length, modules.length, "Orphan or missing Physiology diagram entries");
});
