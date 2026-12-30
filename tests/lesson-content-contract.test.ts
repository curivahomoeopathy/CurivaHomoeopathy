import assert from "node:assert/strict";
import test from "node:test";
import { validateLessonContent, type LessonContentRecord } from "../src/data/curriculum/lessonContent";
import type { ContentAsset } from "../src/data/curriculum/contentModel";

const image: ContentAsset = {
  id: "anatomy-diagram-1",
  mediaType: "image",
  uri: "/assets/anatomy/diagram-1.webp",
  title: "Brachial plexus diagram",
  altText: "Schematic of the brachial plexus",
  rightsStatus: "original"
};

function createLesson(overrides: Partial<LessonContentRecord> = {}): LessonContentRecord {
  return {
    id: "lesson-brachial-plexus",
    courseOfferingId: "first-anatomy",
    topicId: "an-brachial-plexus",
    title: "Brachial plexus",
    learningOutcomes: [{
      id: "outcome-identify-roots",
      statement: "Identify the roots and trunks of the brachial plexus.",
      domain: "cognitive",
      sourceReferenceIds: ["nch-first-index"]
    }],
    prerequisiteTopicIds: [],
    blocks: [
      { id: "intro", type: "paragraph", text: "An introductory explanation." },
      { id: "diagram", type: "image", assetId: image.id, altText: "Brachial plexus showing roots, trunks, divisions and cords." }
    ],
    takeaways: ["The plexus is formed by C5 to T1 ventral rami."],
    assetIds: [image.id],
    sourceReferenceIds: ["nch-first-index"],
    governance: {
      publicationStatus: "draft",
      curriculumAlignmentStatus: "not-mapped",
      academicReviewStatus: "not-recorded",
      evidenceReviewStatus: "not-recorded",
      clinicalSafetyStatus: "not-applicable"
    },
    ...overrides
  };
}

const context = {
  courseOfferingIds: new Set(["first-anatomy"]),
  topicIds: new Set(["an-brachial-plexus"]),
  sourceReferences: new Set(["nch-first-index"]),
  assets: new Map([[image.id, image]])
};

test("structured lesson contract accepts a valid lesson with an original accessible image", () => {
  assert.deepEqual(validateLessonContent(createLesson(), context), []);
});

test("lesson validator rejects unknown course, topic, source and asset relationships", () => {
  const lesson = createLesson({
    courseOfferingId: "missing-course",
    topicId: "missing-topic",
    sourceReferenceIds: ["missing-source"],
    assetIds: ["missing-asset"]
  });
  const codes = validateLessonContent(lesson, context).map((entry) => entry.code);
  assert.ok(codes.includes("unknown-course-offering"));
  assert.ok(codes.includes("unknown-topic"));
  assert.ok(codes.includes("unknown-source"));
  assert.ok(codes.includes("unknown-asset"));
});

test("lesson validator enforces unique block IDs and meaningful image alt text", () => {
  const lesson = createLesson({
    blocks: [
      { id: "same", type: "paragraph", text: "First block." },
      { id: "same", type: "image", assetId: image.id, altText: " " }
    ]
  });
  const codes = validateLessonContent(lesson, context).map((entry) => entry.code);
  assert.ok(codes.includes("duplicate-block-id"));
  assert.ok(codes.includes("missing-image-alt"));
});

test("lesson validator rejects malformed comparison and table blocks", () => {
  const lesson = createLesson({
    blocks: [
      { id: "compare", type: "comparison", columns: [{ title: "Only one", items: [] }] },
      { id: "table", type: "table", columns: ["A", "B"], rows: [["only one cell"]] }
    ]
  });
  const codes = validateLessonContent(lesson, context).map((entry) => entry.code);
  assert.ok(codes.includes("invalid-comparison"));
  assert.ok(codes.includes("invalid-table"));
});
