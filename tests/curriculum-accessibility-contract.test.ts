import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const contracts = [
  ["src/components/curriculum/CurriculumLessonFrame.tsx", ["aria-labelledby"]],
  ["src/components/curriculum/SubjectTeachingApproach.tsx", ["aria-labelledby", "Recommended teaching sequence"]],
  ["src/components/curriculum/LessonVisualGallery.tsx", ["aria-label", "figcaption", "sr-only"]],
  ["src/components/curriculum/LessonPracticePanel.tsx", ["<details", "<summary", "formative"]],
  ["src/components/curriculum/LessonIntegrationLinks.tsx", ["focus-visible:outline", "Curiva study connections"]],
  ["src/components/curriculum/LessonProvenancePanel.tsx", ["aria-label", "Not recorded"]]
];

test("curriculum learning components retain accessible labels and disclosure semantics", () => {
  for (const [path, markers] of contracts) {
    const source = readFileSync(path, "utf8");
    for (const marker of markers) {
      assert.ok(source.includes(marker), `${path} is missing accessibility contract: ${marker}`);
    }
  }
});

test("pilot subject pages remain wired to the shared lesson framework", () => {
  for (const path of ["src/pages/AnatomyTopicDetail.tsx", "src/pages/PhysiologyTopicDetail.tsx"]) {
    assert.match(readFileSync(path, "utf8"), /<CurriculumLessonFrame/);
  }
});
