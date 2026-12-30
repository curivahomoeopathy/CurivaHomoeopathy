import test from "node:test";
import assert from "node:assert/strict";
import { CURRICULUM_SUBJECTS } from "../src/data/curriculum/subjectRegistry";
import { getTeachingTemplateProfile } from "../src/data/curriculum/subjectTeachingProfiles";

test("every registered subject resolves to a non-empty teaching profile", () => {
  for (const subject of CURRICULUM_SUBJECTS) {
    const profile = getTeachingTemplateProfile(subject.id);
    assert.ok(profile, `Missing teaching profile for ${subject.id}`);
    assert.ok(profile.teachingSequence.length > 0, `Missing sequence for ${subject.id}`);
    assert.ok(profile.visualMethods.length > 0, `Missing visual methods for ${subject.id}`);
    assert.ok(profile.assessmentMethods.length > 0, `Missing practice methods for ${subject.id}`);
  }
});

test("unknown subject IDs use the generic teaching profile fallback", () => {
  assert.equal(getTeachingTemplateProfile("unknown-subject-id").id, "general-concept");
});
