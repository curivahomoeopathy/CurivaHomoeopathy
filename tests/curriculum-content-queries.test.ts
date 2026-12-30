import assert from "node:assert/strict";
import test from "node:test";
import {
  getCanonicalSubjectIdForLegacyCatalogueId,
  getCanonicalSubjectById,
  getCourseOfferingById,
  getCourseOfferingDirectory,
  getCourseOfferingsForSubject,
  getCurriculumContentIndexSnapshot,
  getPublishedLessonById,
  getPublishedLessonsForTopic
} from "../src/data/curriculum/contentQueries";
import type { LessonContentRecord } from "../src/data/curriculum/lessonContent";

function lesson(id: string, publicationStatus: LessonContentRecord["governance"]["publicationStatus"]): LessonContentRecord {
  return {
    id,
    courseOfferingId: "first-anatomy",
    topicId: "an-brachial-plexus",
    title: id,
    learningOutcomes: [],
    prerequisiteTopicIds: [],
    blocks: [],
    takeaways: [],
    assetIds: [],
    sourceReferenceIds: [],
    governance: {
      publicationStatus,
      curriculumAlignmentStatus: "not-mapped",
      academicReviewStatus: "not-recorded",
      evidenceReviewStatus: "not-recorded",
      clinicalSafetyStatus: "not-applicable"
    }
  };
}

test("shared course directory includes all current year-wise offerings and preserves legacy gaps", () => {
  const index = getCurriculumContentIndexSnapshot();
  assert.equal(index.totalSubjects, 14);
  assert.equal(index.totalCourseOfferings, 31);
  assert.equal(getCourseOfferingDirectory().length, 31);
  assert.equal(getCourseOfferingDirectory({ includeLegacyCatalogueGaps: false }).length, 17);
});

test("course directory supports year and category filters", () => {
  assert.equal(getCourseOfferingDirectory({ professionalYear: "1st BHMS" }).length, 7);
  assert.equal(getCourseOfferingDirectory({ category: "Pre-Clinical" }).length, 2);
});

test("directory search matches course titles, canonical aliases and year", () => {
  assert.equal(getCourseOfferingDirectory({ query: "Yoga" }).length, 4);
  assert.equal(getCourseOfferingDirectory({ query: "2nd BHMS" }).length, 9);
  assert.equal(getCourseOfferingDirectory({ query: "FMT" }).length, 1);
});

test("canonical subject and course offering lookups use stable IDs", () => {
  assert.equal(getCanonicalSubjectById("materia-medica")?.preferredTitle, "Homoeopathic Materia Medica");
  assert.equal(getCourseOfferingById("third-essentials-pharmacology")?.subjectId, "pharmacology");
  assert.equal(getCourseOfferingsForSubject("materia-medica").length, 4);
  assert.equal(getCanonicalSubjectIdForLegacyCatalogueId("materia-medica-2"), "materia-medica");
});

test("public lesson readers never return draft, review or archived content", () => {
  const records = [
    lesson("lesson-published", "published"),
    lesson("lesson-draft", "draft"),
    lesson("lesson-review", "in-review"),
    lesson("lesson-archived", "archived")
  ];
  assert.deepEqual(
    getPublishedLessonsForTopic("an-brachial-plexus", records).map((item) => item.id),
    ["lesson-published"]
  );
  assert.equal(getPublishedLessonById("lesson-draft", records), undefined);
  assert.equal(getPublishedLessonById("lesson-published", records)?.id, "lesson-published");
});
