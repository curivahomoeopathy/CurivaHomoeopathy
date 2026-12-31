import type {
  CanonicalSubject,
  CourseOffering,
  ProfessionalYear
} from "./contentModel";
import type { LessonContentRecord } from "./lessonContent";
import {
  CANONICAL_CURRICULUM_SUBJECTS,
  LEGACY_CATALOGUE_SUBJECT_TO_CANONICAL_ID
} from "./canonicalSubjects";
import {
  NCH_COURSE_OFFERINGS,
  type NchCourseOfferingRecord
} from "./nchCourseOfferings";

export interface CourseOfferingDirectoryItem {
  offering: NchCourseOfferingRecord;
  subject: CanonicalSubject;
}

export interface CourseOfferingDirectoryFilters {
  professionalYear?: ProfessionalYear;
  category?: CanonicalSubject["category"];
  query?: string;
  includeLegacyCatalogueGaps?: boolean;
}

function normalizeQuery(value: string): string {
  return value.trim().toLocaleLowerCase();
}

function matchesQuery(values: readonly (string | undefined)[], query: string): boolean {
  if (!query) return true;
  return values.some((value) => value?.toLocaleLowerCase().includes(query));
}

/**
 * Shared read model for the canonical subject/course directory.
 * It intentionally returns catalogue gaps instead of hiding incomplete legacy
 * pages, unless a caller explicitly asks to filter them out.
 */
export function getCourseOfferingDirectory(
  filters: CourseOfferingDirectoryFilters = {}
): CourseOfferingDirectoryItem[] {
  const query = normalizeQuery(filters.query ?? "");

  return NCH_COURSE_OFFERINGS.flatMap((offering) => {
    if (filters.professionalYear && offering.professionalYear !== filters.professionalYear) return [];
    if (filters.includeLegacyCatalogueGaps === false && offering.legacyCatalogueLinkStatus === "missing") return [];

    const subject = CANONICAL_CURRICULUM_SUBJECTS.find((item) => item.id === offering.subjectId);
    if (!subject) return [];
    if (filters.category && subject.category !== filters.category) return [];

    const queryMatches = matchesQuery(
      [
        subject.preferredTitle,
        ...subject.aliases,
        offering.officialTitle,
        offering.officialCode,
        offering.professionalYear,
        offering.id
      ],
      query
    );
    return queryMatches ? [{ offering, subject }] : [];
  });
}

export function getCanonicalSubjectById(id: string): CanonicalSubject | undefined {
  return CANONICAL_CURRICULUM_SUBJECTS.find((subject) => subject.id === id);
}

export function getCourseOfferingById(id: string): NchCourseOfferingRecord | undefined {
  return NCH_COURSE_OFFERINGS.find((offering) => offering.id === id);
}

export function getCourseOfferingsForSubject(subjectId: string): NchCourseOfferingRecord[] {
  return NCH_COURSE_OFFERINGS.filter((offering) => offering.subjectId === subjectId);
}

/** Transitional lookup for existing components that still use the 17 legacy IDs. */
export function getCanonicalSubjectIdForLegacyCatalogueId(legacyId: string): string | undefined {
  return LEGACY_CATALOGUE_SUBJECT_TO_CANONICAL_ID[legacyId];
}

/**
 * Public lesson queries always exclude drafts, review submissions and archived
 * records. Callers must pass the validated published content snapshot.
 */
export function getPublishedLessonsForTopic(
  topicId: string,
  lessons: readonly LessonContentRecord[]
): LessonContentRecord[] {
  return lessons.filter((lesson) =>
    lesson.topicId === topicId && lesson.governance.publicationStatus === "published"
  );
}

export function getPublishedLessonById(
  lessonId: string,
  lessons: readonly LessonContentRecord[]
): LessonContentRecord | undefined {
  return lessons.find((lesson) =>
    lesson.id === lessonId && lesson.governance.publicationStatus === "published"
  );
}

/** Provides a compact read-only snapshot for dashboards and coverage widgets. */
export function getCurriculumContentIndexSnapshot() {
  return {
    subjects: CANONICAL_CURRICULUM_SUBJECTS,
    courseOfferings: NCH_COURSE_OFFERINGS,
    legacyCatalogueGaps: NCH_COURSE_OFFERINGS.filter(
      (offering) => offering.legacyCatalogueLinkStatus === "missing"
    ),
    totalSubjects: CANONICAL_CURRICULUM_SUBJECTS.length,
    totalCourseOfferings: NCH_COURSE_OFFERINGS.length
  };
}

export type { CourseOffering };
