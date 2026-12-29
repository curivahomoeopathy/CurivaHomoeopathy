import { allBhmsSubjects } from "../bhmsSubjects";
import { NCH_YEAR_SOURCES } from "./curriculumSources";
import { SUBJECT_TEMPLATE_BY_ID } from "./subjectTeachingProfiles";
import type { CurriculumSubjectRecord, ProfessionalYear } from "./types";

/**
 * Curiva's canonical subject-navigation registry.
 *
 * Records are currently indexed against NCH's official year-wise CBDC pages.
 * They are deliberately marked "subject-index-only" until the applicable
 * approved curriculum PDF and exact competency table have been reviewed.
 * Do not infer competency codes, Miller levels, hours or marks from this index.
 */
export const CURRICULUM_SUBJECTS: CurriculumSubjectRecord[] = allBhmsSubjects.map((subject) => ({
  id: subject.id,
  code: subject.code,
  name: subject.title,
  professionalYear: subject.year as ProfessionalYear,
  category: subject.category,
  route: subject.mainRoute,
  teachingTemplate: SUBJECT_TEMPLATE_BY_ID[subject.id] ?? "general-concept",
  sourceId: NCH_YEAR_SOURCES[subject.year as ProfessionalYear].id,
  mappingStatus: "subject-index-only",
  competencyCount: 0
}));

export function getCurriculumSubject(subjectId: string): CurriculumSubjectRecord | undefined {
  return CURRICULUM_SUBJECTS.find((subject) => subject.id === subjectId);
}

export function getCurriculumSubjectsByYear(year: ProfessionalYear): CurriculumSubjectRecord[] {
  return CURRICULUM_SUBJECTS.filter((subject) => subject.professionalYear === year);
}

export function getCurriculumSourceForYear(year: ProfessionalYear) {
  return NCH_YEAR_SOURCES[year];
}

export function getCurriculumCoverageSummary() {
  return (Object.keys(NCH_YEAR_SOURCES) as ProfessionalYear[]).map((year) => ({
    year,
    subjectCount: getCurriculumSubjectsByYear(year).length,
    source: NCH_YEAR_SOURCES[year],
    competencyMappedCount: getCurriculumSubjectsByYear(year).filter(
      (subject) => subject.mappingStatus !== "subject-index-only"
    ).length
  }));
}
