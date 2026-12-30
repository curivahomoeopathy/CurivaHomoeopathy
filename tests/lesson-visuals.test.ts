import test from "node:test";
import assert from "node:assert/strict";
import { getLessonVisualIssues } from "../src/components/curriculum/LessonVisualGallery";
import type { LessonVisualItem } from "../src/data/curriculum/types";

test("a sequence visual requires two labelled steps and an accessible description", () => {
  const valid: LessonVisualItem = {
    id: "cardiac-cycle",
    title: "Cardiac cycle sequence",
    kind: "sequence",
    altText: "Ordered phases of one cardiac cycle",
    steps: [{ label: "Atrial systole" }, { label: "Ventricular systole" }]
  };
  assert.deepEqual(getLessonVisualIssues(valid), []);
  assert.ok(getLessonVisualIssues({ ...valid, steps: [{ label: "Only one" }] }).some((issue) => issue.includes("two steps")));
});

test("a comparison visual requires two populated columns", () => {
  const visual: LessonVisualItem = {
    id: "transport-comparison",
    title: "Transport comparison",
    kind: "comparison",
    description: "Compare passive and active transport.",
    columns: [
      { title: "Passive", items: ["No direct ATP requirement"] },
      { title: "Active", items: ["Energy-dependent transport"] }
    ]
  };
  assert.deepEqual(getLessonVisualIssues(visual), []);
  assert.ok(getLessonVisualIssues({ ...visual, columns: [{ title: "Only one", items: ["Entry"] }] }).length > 0);
});

test("a visual needs descriptive text for assistive technology", () => {
  const visual: LessonVisualItem = { id: "note", title: "Note", kind: "callout" };
  assert.ok(getLessonVisualIssues(visual).some((issue) => issue.includes("accessible description")));
});
