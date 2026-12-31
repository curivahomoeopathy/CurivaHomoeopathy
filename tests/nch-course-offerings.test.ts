import assert from "node:assert/strict";
import test from "node:test";
import { CANONICAL_CURRICULUM_SUBJECTS } from "../src/data/curriculum/canonicalSubjects";
import {
  CURRICULUM_SOURCE_REFERENCES,
  NCH_COURSE_OFFERINGS,
  getNchCourseOfferingCoverage,
  getNchCourseOfferingsByYear
} from "../src/data/curriculum/nchCourseOfferings";

test("all NCH subject listings become exactly one course offering; orientation stays outside the course catalogue", () => {
  assert.equal(NCH_COURSE_OFFERINGS.length, 31);
  assert.equal(new Set(NCH_COURSE_OFFERINGS.map((offering) => offering.id)).size, 31);
  assert.equal(NCH_COURSE_OFFERINGS.some((offering) => offering.id === "first-cbdc-introduction"), false);
});

test("course offerings link to the Curiva canonical subject taxonomy without claiming official competency mapping", () => {
  const subjectIds = new Set(CANONICAL_CURRICULUM_SUBJECTS.map((subject) => subject.id));
  for (const offering of NCH_COURSE_OFFERINGS) {
    assert.ok(offering.subjectId);
    assert.ok(subjectIds.has(offering.subjectId));
    assert.equal(offering.catalogueLinkStatus, "linked");
  }
});

test("legacy catalogue gaps remain explicit instead of being hidden by the canonical crosswalk", () => {
  const coverage = getNchCourseOfferingCoverage();
  assert.equal(coverage.total, 31);
  assert.equal(coverage.canonicalLinked, 31);
  assert.equal(coverage.legacyCataloguePresent, 17);
  assert.equal(coverage.legacyCatalogueGaps, 14);
});

test("source references remain year-index only", () => {
  assert.equal(CURRICULUM_SOURCE_REFERENCES.length, 4);
  assert.ok(CURRICULUM_SOURCE_REFERENCES.every((source) => source.sourceKind === "year-index"));
});

test("year-specific review flags and notes are preserved", () => {
  const pharmacology = NCH_COURSE_OFFERINGS.find((offering) => offering.id === "third-essentials-pharmacology");
  assert.ok(pharmacology);
  assert.equal(pharmacology.placementReviewRequired, true);
  assert.match(pharmacology.reviewNote ?? "", /Verify the applicable approved curriculum/);
});

test("all four years expose their own course offerings", () => {
  assert.deepEqual(
    ["1st BHMS", "2nd BHMS", "3rd BHMS", "4th BHMS"].map((year) => getNchCourseOfferingsByYear(year as never).length),
    [7, 9, 9, 6]
  );
});
