import { CURRICULUM_SUBJECTS } from "./subjectRegistry";
import { NCH_YEAR_SUBJECT_LISTINGS } from "./nchYearSubjectListings";
import { NCH_YEAR_SOURCES } from "./curriculumSources";
import {
  CANONICAL_CURRICULUM_SUBJECTS,
  LEGACY_CATALOGUE_SUBJECT_TO_CANONICAL_ID
} from "./canonicalSubjects";
import type {
  CourseOffering,
  CurriculumSourceReference,
  ProfessionalYear
} from "./contentModel";

export type LegacyCatalogueLinkStatus = "present" | "missing";

export interface NchCourseOfferingRecord extends CourseOffering {
  legacyCatalogueSubjectId?: string;
  legacyCatalogueLinkStatus: LegacyCatalogueLinkStatus;
  placementReviewRequired: boolean;
  reviewNote?: string;
  mappingBasis: "explicit-legacy-id" | "curiva-title-crosswalk";
}

export const CURRICULUM_SOURCE_REFERENCES: readonly CurriculumSourceReference[] = (
  Object.values(NCH_YEAR_SOURCES)
).map((source) => ({
  id: source.id,
  authority: "National Commission for Homoeopathy",
  title: source.title,
  url: source.url,
  sourceKind: "year-index",
  checkedOn: source.lastCheckedOn,
  note: source.limitation
}));

const LISTING_TO_CANONICAL_SUBJECT_ID: Readonly<Record<string, string>> = {
  "first-anatomy": "anatomy",
  "first-physiology": "physiology",
  "first-pharmacy": "pharmacy",
  "first-materia-medica": "materia-medica",
  "first-repertory-case-taking": "repertory-case-taking",
  "first-organon-psychology": "organon",
  "first-yoga": "yoga-health-promotion",
  "second-materia-medica": "materia-medica",
  "second-organon": "organon",
  "second-repertory-case-taking": "repertory-case-taking",
  "second-fmt": "forensic-medicine-toxicology",
  "second-pathology-microbiology": "pathology-microbiology",
  "second-practice-medicine": "practice-of-medicine",
  "second-surgery": "surgery",
  "second-obg": "obstetrics-gynaecology",
  "second-yoga": "yoga-health-promotion",
  "third-materia-medica": "materia-medica",
  "third-organon": "organon",
  "third-repertory-case-taking": "repertory-case-taking",
  "third-practice-medicine": "practice-of-medicine",
  "third-essentials-pharmacology": "pharmacology",
  "third-surgery": "surgery",
  "third-obg": "obstetrics-gynaecology",
  "third-community-medicine": "community-medicine",
  "third-yoga": "yoga-health-promotion",
  "fourth-materia-medica": "materia-medica",
  "fourth-organon": "organon",
  "fourth-repertory": "repertory-case-taking",
  "fourth-practice-medicine": "practice-of-medicine",
  "fourth-community-medicine": "community-medicine",
  "fourth-yoga": "yoga-health-promotion"
};

const LEGACY_SUBJECT_IDS = new Set(CURRICULUM_SUBJECTS.map((subject) => subject.id));

function getLegacyCatalogueId(listingId: string): string | undefined {
  const legacyId = NCH_YEAR_SUBJECT_LISTINGS[
    (Object.keys(NCH_YEAR_SUBJECT_LISTINGS) as ProfessionalYear[]).find((year) =>
      NCH_YEAR_SUBJECT_LISTINGS[year].some((entry) => entry.id === listingId)
    )!
  ].find((entry) => entry.id === listingId)?.curivaSubjectId;

  return legacyId && LEGACY_SUBJECT_IDS.has(legacyId) ? legacyId : undefined;
}

function getMappingBasis(listingId: string, legacyId?: string): NchCourseOfferingRecord["mappingBasis"] {
  return legacyId ? "explicit-legacy-id" : "curiva-title-crosswalk";
}

export const NCH_COURSE_OFFERINGS: readonly NchCourseOfferingRecord[] = (
  Object.values(NCH_YEAR_SUBJECT_LISTINGS).flat()
).filter((entry) => entry.entryType === "subject").map((entry) => {
  const legacyCatalogueSubjectId = getLegacyCatalogueId(entry.id);
  const subjectId = LISTING_TO_CANONICAL_SUBJECT_ID[entry.id];
  const source = NCH_YEAR_SOURCES[entry.professionalYear];

  return {
    id: entry.id,
    subjectId,
    professionalYear: entry.professionalYear,
    officialTitle: entry.title,
    sourceReferenceIds: [source.id],
    catalogueLinkStatus: subjectId ? "linked" : "needs-review",
    legacyCatalogueSubjectId,
    legacyCatalogueLinkStatus: legacyCatalogueSubjectId ? "present" : "missing",
    placementReviewRequired: Boolean(entry.placementReviewRequired),
    reviewNote: entry.reviewNote,
    mappingBasis: getMappingBasis(entry.id, legacyCatalogueSubjectId)
  };
});

export function getNchCourseOfferingsByYear(year: ProfessionalYear): NchCourseOfferingRecord[] {
  return NCH_COURSE_OFFERINGS.filter((offering) => offering.professionalYear === year);
}

export function getNchCourseOffering(id: string): NchCourseOfferingRecord | undefined {
  return NCH_COURSE_OFFERINGS.find((offering) => offering.id === id);
}

export function getNchCourseOfferingCoverage() {
  const total = NCH_COURSE_OFFERINGS.length;
  const canonicalLinked = NCH_COURSE_OFFERINGS.filter((offering) => offering.catalogueLinkStatus === "linked").length;
  const legacyCataloguePresent = NCH_COURSE_OFFERINGS.filter((offering) => offering.legacyCatalogueLinkStatus === "present").length;

  return {
    total,
    canonicalLinked,
    canonicalUnlinked: total - canonicalLinked,
    legacyCataloguePresent,
    legacyCatalogueGaps: total - legacyCataloguePresent,
    byYear: (Object.keys(NCH_YEAR_SOURCES) as ProfessionalYear[]).map((year) => {
      const offerings = getNchCourseOfferingsByYear(year);
      return {
        year,
        total: offerings.length,
        canonicalLinked: offerings.filter((offering) => offering.catalogueLinkStatus === "linked").length,
        legacyCataloguePresent: offerings.filter((offering) => offering.legacyCatalogueLinkStatus === "present").length,
        legacyCatalogueGaps: offerings.filter((offering) => offering.legacyCatalogueLinkStatus === "missing").length,
        placementReviewRequired: offerings.filter((offering) => offering.placementReviewRequired).length
      };
    })
  };
}

export function getCanonicalCurriculumSubject(id: string) {
  return CANONICAL_CURRICULUM_SUBJECTS.find((subject) => subject.id === id);
}

export function getCurriculumSourceReference(id: string) {
  return CURRICULUM_SOURCE_REFERENCES.find((source) => source.id === id);
}
