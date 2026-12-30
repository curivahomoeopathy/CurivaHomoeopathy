import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CURRICULUM_SUBJECTS } from "../src/data/curriculum/subjectRegistry";

test("Anatomy and Physiology are registered for the reusable lesson frame", () => {
  for (const id of ["anatomy", "physiology"]) {
    const subject = CURRICULUM_SUBJECTS.find((entry) => entry.id === id);
    assert.ok(subject, `Missing curriculum subject: ${id}`);
    assert.equal(subject.mappingStatus, "subject-index-only");
    assert.equal(subject.competencyCount, 0);
  }
});

test("pilot detail pages use the shared CBDC lesson frame", () => {
  for (const path of ["src/pages/AnatomyTopicDetail.tsx", "src/pages/PhysiologyTopicDetail.tsx"]) {
    const source = readFileSync(path, "utf8");
    assert.match(source, /CurriculumLessonFrame/);
    assert.match(source, /learningOutcomes=/);
    assert.match(source, /official NCH mapping not yet verified|Curriva topic reference/);
  }
});
