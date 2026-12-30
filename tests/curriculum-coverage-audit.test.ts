import test from "node:test";
import assert from "node:assert/strict";
import {
  CURRICULUM_SUBJECTS,
  getCurriculumCoverageSummary,
  getCurriculumSubjectsByYear
} from "../src/data/curriculum/subjectRegistry";

test("coverage summary counts registry entries without overstating competency coverage", () => {
  const summary = getCurriculumCoverageSummary();
  assert.equal(summary.length, 4);
  for (const year of summary) {
    const subjects = getCurriculumSubjectsByYear(year.year);
    assert.equal(year.subjectCount, subjects.length);
    assert.ok(year.competencyMappedCount >= 0);
    assert.ok(year.competencyMappedCount <= year.subjectCount);
    assert.ok(year.source.url.startsWith("https://"));
  }
});

test("index-only records do not count as mapped competencies", () => {
  for (const subject of CURRICULUM_SUBJECTS) {
    if (subject.mappingStatus === "subject-index-only") {
      assert.equal(subject.competencyCount, 0);
    }
  }
});
