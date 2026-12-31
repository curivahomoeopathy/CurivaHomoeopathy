import assert from "node:assert/strict";
import test from "node:test";
import {
  validateEntityReferences,
  validateUniqueStableIds,
  type ContentGovernance,
  type CourseOffering
} from "../src/data/curriculum/contentModel";

test("canonical model keeps course offerings separate from subject identity", () => {
  const offering: CourseOffering = {
    id: "materia-medica-first-bhms",
    subjectId: "materia-medica",
    professionalYear: "1st BHMS",
    officialTitle: "Homoeopathic Materia Medica",
    sourceReferenceIds: ["nch-first-index"],
    catalogueLinkStatus: "linked"
  };
  assert.equal(offering.subjectId, "materia-medica");
  assert.equal(offering.professionalYear, "1st BHMS");
});

test("publication, curriculum, academic, evidence and safety statuses are independent", () => {
  const governance: ContentGovernance = {
    publicationStatus: "published",
    curriculumAlignmentStatus: "not-mapped",
    academicReviewStatus: "faculty-reviewed",
    evidenceReviewStatus: "source-checked",
    clinicalSafetyStatus: "not-applicable"
  };
  assert.equal(governance.publicationStatus, "published");
  assert.equal(governance.curriculumAlignmentStatus, "not-mapped");
  assert.equal(governance.academicReviewStatus, "faculty-reviewed");
});

test("stable ID validator reports blank and duplicate IDs without rejecting legacy formats", () => {
  const issues = validateUniqueStableIds(
    [{ id: "an_t1" }, { id: "an_t1" }, { id: "   " }, { id: "anatomy-topic-2" }],
    "topic"
  );
  assert.deepEqual(issues.map((issue) => issue.code), ["duplicate-id", "missing-id"]);
});

test("reference validator reports missing and orphan parent IDs", () => {
  const issues = validateEntityReferences(
    [{ id: "chapter-a", unitId: "unit-a" }, { id: "chapter-b", unitId: "missing-unit" }],
    "unitId",
    new Set(["unit-a"]),
    "chapter"
  );
  assert.deepEqual(issues.map((issue) => issue.code), ["orphan-reference"]);
});
