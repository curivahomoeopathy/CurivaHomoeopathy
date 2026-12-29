import test from "node:test";
import assert from "node:assert/strict";
import { CURRICULUM_SUBJECTS, getCurriculumSubject } from "../src/data/curriculum/subjectRegistry";
import { CURIVA_SUBJECT_CONNECTIONS, getCurivaSubjectConnections } from "../src/data/curriculum/subjectConnections";

test("curated subject connections resolve to registered subjects and internal routes", () => {
  const registeredIds = new Set(CURRICULUM_SUBJECTS.map((subject) => subject.id));
  for (const [sourceId, connections] of Object.entries(CURIVA_SUBJECT_CONNECTIONS)) {
    assert.ok(registeredIds.has(sourceId), `Unknown source subject: ${sourceId}`);
    const seen = new Set<string>();
    for (const connection of connections) {
      assert.ok(registeredIds.has(connection.targetSubjectId), `Unknown target: ${connection.targetSubjectId}`);
      assert.ok(!seen.has(connection.targetSubjectId), `Duplicate target from ${sourceId}`);
      assert.ok(connection.rationale.trim().length > 0);
      const target = getCurriculumSubject(connection.targetSubjectId);
      assert.ok(target?.route.startsWith("/") && !target.route.startsWith("//"));
      seen.add(connection.targetSubjectId);
    }
  }
});

test("subjects without curated connections return an empty list", () => {
  assert.deepEqual(getCurivaSubjectConnections("not-mapped"), []);
});
