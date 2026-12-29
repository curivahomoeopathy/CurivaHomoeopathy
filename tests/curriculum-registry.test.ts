import test from "node:test";
import assert from "node:assert/strict";
import { allBhmsSubjects } from "../src/data/bhmsSubjects";
import { NCH_YEAR_SOURCES } from "../src/data/curriculum/curriculumSources";
import { SUBJECT_TEACHING_PROFILES } from "../src/data/curriculum/subjectTeachingProfiles";
import {
  CURRICULUM_SUBJECTS,
  getCurriculumCoverageSummary,
  getCurriculumSubject,
  getCurriculumSubjectsByYear
} from "../src/data/curriculum/subjectRegistry";

test("curriculum registry mirrors the existing Curiva subject catalogue without duplicating it", () => {
  assert.equal(CURRICULUM_SUBJECTS.length, allBhmsSubjects.length);
  assert.equal(new Set(CURRICULUM_SUBJECTS.map((subject) => subject.id)).size, CURRICULUM_SUBJECTS.length);
  for (const catalogueSubject of allBhmsSubjects) {
    const registrySubject = getCurriculumSubject(catalogueSubject.id);
    assert.ok(registrySubject, `Missing registry record for ${catalogueSubject.id}`);
    assert.equal(registrySubject.name, catalogueSubject.title);
    assert.equal(registrySubject.professionalYear, catalogueSubject.year);
    assert.equal(registrySubject.route, catalogueSubject.mainRoute);
  }
});

test("every registry record links to a year-level NCH source and a teaching profile", () => {
  for (const subject of CURRICULUM_SUBJECTS) {
    const source = NCH_YEAR_SOURCES[subject.professionalYear];
    assert.ok(source.url.startsWith("https://nch.org.in/"));
    assert.equal(subject.sourceId, source.id);
    assert.ok(SUBJECT_TEACHING_PROFILES[subject.teachingTemplate], `Missing template for ${subject.id}`);
  }
});

test("catalogue records do not claim competency-level verification before source review", () => {
  for (const subject of CURRICULUM_SUBJECTS) {
    assert.equal(subject.mappingStatus, "subject-index-only");
    assert.equal(subject.competencyCount, 0);
  }
});

test("year filters and coverage summary expose all four professional years", () => {
  const summary = getCurriculumCoverageSummary();
  assert.equal(summary.length, 4);
  for (const { year, subjectCount, competencyMappedCount } of summary) {
    assert.equal(subjectCount, getCurriculumSubjectsByYear(year).length);
    assert.equal(competencyMappedCount, 0);
  }
});
