/**
 * Canonical data contracts for Curiva's curriculum and published content.
 *
 * These contracts deliberately distinguish a discipline (Subject) from a
 * year-specific CourseOffering and keep publication, curriculum alignment,
 * academic review, evidence review and clinical-safety review independent.
 * They do not assert that any current record is officially mapped.
 */

export type ProfessionalYear = "1st BHMS" | "2nd BHMS" | "3rd BHMS" | "4th BHMS";

export type SubjectCategory =
  | "Pre-Clinical"
  | "Para-Clinical"
  | "Clinical"
  | "Homoeopathic Core"
  | "Interdisciplinary"
  | "Supplementary";

export type EntityLifecycle = "active" | "deprecated" | "archived";

export interface CanonicalSubject {
  id: string;
  preferredTitle: string;
  aliases: string[];
  category: SubjectCategory;
  description?: string;
  lifecycle: EntityLifecycle;
}

export type CurriculumAuthority =
  | "National Commission for Homoeopathy"
  | "University"
  | "Curiva"
  | "Other";

export type CurriculumVersionStatus = "draft" | "current" | "superseded" | "withdrawn";

export interface CurriculumVersion {
  id: string;
  authority: CurriculumAuthority;
  title: string;
  documentUrl?: string;
  edition?: string;
  approvedOn?: string;
  effectiveFrom?: string;
  effectiveTo?: string;
  sourceCheckedOn: string;
  status: CurriculumVersionStatus;
  notes?: string;
}

export interface CurriculumSourceReference {
  id: string;
  authority: CurriculumAuthority;
  title: string;
  url?: string;
  documentVersion?: string;
  pageOrSection?: string;
  sourceKind: "official-regulation" | "approved-curriculum" | "year-index" | "university-notice" | "textbook" | "research" | "curiva-authored" | "other";
  checkedOn: string;
  checksum?: string;
  note?: string;
}

export type CatalogueLinkStatus = "linked" | "catalogue-gap" | "needs-review";

export interface CourseOffering {
  /** Stable ID for this particular subject/year/curriculum offering. */
  id: string;
  subjectId?: string;
  professionalYear: ProfessionalYear;
  officialTitle: string;
  officialCode?: string;
  curriculumVersionId?: string;
  sourceReferenceIds: string[];
  catalogueLinkStatus: CatalogueLinkStatus;
  localUniversityTitle?: string;
  notes?: string;
}

export interface CurriculumNode {
  id: string;
  title: string;
  slug?: string;
  sortOrder: number;
  description?: string;
}

export interface CurriculumUnit extends CurriculumNode {
  courseOfferingId: string;
}

export interface CurriculumChapter extends CurriculumNode {
  unitId: string;
}

export interface CurriculumTopic extends CurriculumNode {
  chapterId: string;
  learningOutcomeIds: string[];
  prerequisiteTopicIds: string[];
}

export type PublicationStatus = "draft" | "in-review" | "approved" | "published" | "archived";
export type CurriculumAlignmentStatus = "not-mapped" | "year-index-verified" | "competency-verified";
export type AcademicReviewStatus = "not-recorded" | "requested" | "changes-requested" | "faculty-reviewed";
export type EvidenceReviewStatus = "not-recorded" | "requested" | "changes-requested" | "source-checked" | "evidence-reviewed";
export type ClinicalSafetyStatus = "not-applicable" | "pending" | "reviewed";

export interface ContentGovernance {
  publicationStatus: PublicationStatus;
  curriculumAlignmentStatus: CurriculumAlignmentStatus;
  academicReviewStatus: AcademicReviewStatus;
  evidenceReviewStatus: EvidenceReviewStatus;
  clinicalSafetyStatus: ClinicalSafetyStatus;
}

export interface LearningOutcome {
  id: string;
  statement: string;
  domain?: "cognitive" | "psychomotor" | "affective";
  taxonomyLevel?: string;
  sourceReferenceIds: string[];
}

export interface ContentAsset {
  id: string;
  mediaType: "image" | "video" | "audio" | "document" | "interactive";
  uri: string;
  title: string;
  altText?: string;
  caption?: string;
  creator?: string;
  rightsStatus: "original" | "licensed" | "public-domain" | "permission-granted" | "unknown";
  licenceName?: string;
  attribution?: string;
  checksum?: string;
}

export type ContentRelationshipKind =
  | "horizontal"
  | "vertical"
  | "spiral"
  | "applied"
  | "prerequisite"
  | "related-reading"
  | "assessment";

export interface ContentRelationship {
  id: string;
  fromEntityId: string;
  toEntityId: string;
  kind: ContentRelationshipKind;
  rationale: string;
  sourceReferenceIds: string[];
  governance: Pick<ContentGovernance, "academicReviewStatus" | "evidenceReviewStatus">;
}

export interface EditorialReviewerRecord {
  reviewerUid: string;
  reviewerRole: "academic-reviewer" | "evidence-reviewer" | "publisher";
  revisionId: string;
  reviewedAt: string;
  decision: "approved" | "changes-requested" | "rejected";
  comment?: string;
}

export interface PublishedContentRevision {
  id: string;
  entityId: string;
  revisionNumber: number;
  createdAt: string;
  createdByUid: string;
  contentChecksum: string;
  publicationStatus: PublicationStatus;
  publishedAt?: string;
  publishedByUid?: string;
  supersedesRevisionId?: string;
}

export type AssessmentItemType =
  | "mcq"
  | "single-best-answer"
  | "short-answer"
  | "long-answer"
  | "viva"
  | "diagram-labelling"
  | "spotter"
  | "practical-checklist"
  | "ospe-style"
  | "osce-style"
  | "case-discussion";

export interface AssessmentItem {
  id: string;
  type: AssessmentItemType;
  courseOfferingId: string;
  topicId: string;
  learningOutcomeIds: string[];
  prompt: string;
  choices?: { id: string; text: string }[];
  correctChoiceIds?: string[];
  answerGuide?: string;
  explanation?: string;
  difficulty?: "introductory" | "intermediate" | "advanced";
  sourceReferenceIds: string[];
  governance: ContentGovernance;
}

export interface ContentValidationIssue {
  code: string;
  message: string;
  entityId?: string;
  field?: string;
}

/** Checks stable IDs without imposing a new naming rule on legacy IDs. */
export function validateUniqueStableIds(
  records: readonly { id: string }[],
  entityLabel: string
): ContentValidationIssue[] {
  const seen = new Set<string>();
  const issues: ContentValidationIssue[] = [];

  for (const record of records) {
    const id = typeof record.id === "string" ? record.id.trim() : "";
    if (!id) {
      issues.push({
        code: "missing-id",
        message: `${entityLabel} record has an empty stable ID.`
      });
      continue;
    }
    if (seen.has(id)) {
      issues.push({
        code: "duplicate-id",
        message: `Duplicate ${entityLabel} ID: ${id}`,
        entityId: id,
        field: "id"
      });
    }
    seen.add(id);
  }

  return issues;
}

/** Checks foreign-key style references while allowing an explicitly empty collection. */
export function validateEntityReferences(
  records: readonly { id: string; [key: string]: unknown }[],
  field: string,
  allowedIds: ReadonlySet<string>,
  entityLabel: string
): ContentValidationIssue[] {
  const issues: ContentValidationIssue[] = [];

  for (const record of records) {
    const reference = record[field];
    if (typeof reference !== "string" || !reference.trim()) {
      issues.push({
        code: "missing-reference",
        message: `${entityLabel} ${record.id} is missing ${field}.`,
        entityId: record.id,
        field
      });
      continue;
    }
    if (!allowedIds.has(reference)) {
      issues.push({
        code: "orphan-reference",
        message: `${entityLabel} ${record.id} references unknown ${field} value ${reference}.`,
        entityId: record.id,
        field
      });
    }
  }

  return issues;
}
