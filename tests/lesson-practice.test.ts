import test from "node:test";
import assert from "node:assert/strict";
import { getLessonPracticeIssues } from "../src/components/curriculum/LessonPracticePanel";
import type { LessonPracticeItem } from "../src/data/curriculum/types";

test("MCQ practice requires at least two non-empty choices", () => {
  const good: LessonPracticeItem = {
    id: "feedback-mcq",
    kind: "mcq",
    prompt: "Which response usually restores a regulated variable toward its set range?",
    choices: ["Negative feedback", "Positive feedback"]
  };
  assert.deepEqual(getLessonPracticeIssues(good), []);
  assert.ok(getLessonPracticeIssues({ ...good, choices: ["Only one"] }).length > 0);
});

test("viva, case and practical-preparation prompts can be formative without marks", () => {
  const kinds: LessonPracticeItem["kind"][] = ["viva", "case-discussion", "ospe-style", "diagram-labelling", "short-answer", "long-answer"];
  for (const kind of kinds) {
    assert.deepEqual(getLessonPracticeIssues({ id: kind, kind, prompt: "Explain the relevant learning steps." }), []);
  }
});
