import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const page = readFileSync("src/pages/AllSubjectsHub.tsx", "utf8");

test("BHMS directory derives year and subject identity from the shared offering query layer", () => {
  assert.match(page, /getCourseOfferingDirectory/);
  assert.match(page, /getCanonicalSubjectIdForLegacyCatalogueId/);
  assert.match(page, /getCanonicalSubjectById/);
  assert.match(page, /offering\.legacyCatalogueSubjectId === sub\.id/);
  assert.match(page, /offering\.professionalYear === selectedYear/);
});

test("BHMS directory retains detailed legacy teaching resources while filtering through canonical offerings", () => {
  assert.match(page, /allBhmsSubjects/);
  assert.match(page, /sub\.chapters/);
  assert.match(page, /sub\.highYieldTopics/);
  assert.match(page, /relatedOfferings\.length > 0/);
});

test("BHMS directory does not claim full curriculum or all competencies are already mapped", () => {
  assert.match(page, /official competency mapping is displayed only when verified/i);
  assert.doesNotMatch(page, /Explore the complete 4\.5-year BHMS academic curriculum/);
});
