import assert from "node:assert/strict";
import test from "node:test";
import {
  buildCurriculumContentInventory,
  formatCurriculumContentInventory
} from "../scripts/audit-curriculum-content-inventory";

test("legacy curriculum and content inventory resolves every declared source file", () => {
  const items = buildCurriculumContentInventory();
  assert.ok(items.length >= 30);
  assert.ok(items.every((item) => item.exists), items.filter((item) => !item.exists).map((item) => item.path).join(", "));
  assert.ok(items.every((item) => /^[a-f0-9]{64}$/.test(item.sha256 ?? "")));
});

test("inventory detects known imports for the existing subject catalogue", () => {
  const item = buildCurriculumContentInventory().find((entry) => entry.path === "src/data/bhmsSubjects.ts");
  assert.ok(item);
  assert.ok(item.importedBy.includes("src/pages/AllSubjectsHub.tsx"));
  assert.ok(item.importedBy.includes("src/data/curriculum/subjectRegistry.ts"));
});

test("inventory identifies legacy and canonical foundation data as separate states", () => {
  const items = buildCurriculumContentInventory();
  const subjectRegistry = items.find((item) => item.path === "src/data/curriculum/subjectRegistry.ts");
  const oldTopicDb = items.find((item) => item.path === "src/data/cbdc_topics_study_data.ts");
  assert.equal(subjectRegistry?.migrationState, "canonical-foundation");
  assert.equal(oldTopicDb?.migrationState, "legacy-source");
});

test("report states that source counts are not a completeness claim", () => {
  const report = formatCurriculumContentInventory(buildCurriculumContentInventory());
  assert.match(report, /not proof of syllabus or teaching-content completeness/i);
  assert.match(report, /TOTAL SOURCES:/);
});
