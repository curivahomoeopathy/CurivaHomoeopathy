import test from "node:test";
import assert from "node:assert/strict";
import { getLessonProvenanceIssues } from "../src/components/curriculum/LessonProvenancePanel";
import type { LessonProvenance } from "../src/data/curriculum/types";

test("missing review metadata is reported honestly without inventing a reviewer or date", () => {
  const record: LessonProvenance = { status: "not-recorded" };
  assert.deepEqual(getLessonProvenanceIssues(record), []);
  assert.equal(record.lastReviewedOn, undefined);
  assert.equal(record.reviewerRole, undefined);
});

test("faculty-reviewed content requires a date and reviewer role", () => {
  const incomplete: LessonProvenance = { status: "faculty-reviewed" };
  assert.ok(getLessonProvenanceIssues(incomplete).length >= 2);
  const complete: LessonProvenance = {
    status: "faculty-reviewed",
    lastReviewedOn: "2026-12-29",
    reviewerRole: "Subject faculty"
  };
  assert.deepEqual(getLessonProvenanceIssues(complete), []);
});

test("review and source-check dates must be valid ISO calendar dates", () => {
  const invalid: LessonProvenance = {
    status: "draft",
    lastReviewedOn: "2026-02-31",
    sourceCheckedOn: "29-12-2026"
  };
  assert.equal(getLessonProvenanceIssues(invalid).length, 2);
});
