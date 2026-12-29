export type ProfessionalYear = "1st BHMS" | "2nd BHMS" | "3rd BHMS" | "4th BHMS";

export type TeachingTemplateId =
  | "anatomy-regional"
  | "physiology-mechanism"
  | "pharmacy-workflow"
  | "classical-doctrine"
  | "materia-medica-study"
  | "case-analysis"
  | "pathology-process"
  | "medico-legal-scenario"
  | "clinical-reasoning"
  | "clinical-procedure"
  | "obg-timeline"
  | "population-health"
  | "general-concept";

export type CurriculumMappingStatus =
  | "subject-index-only"
  | "competencies-mapped"
  | "faculty-reviewed";

export interface CurriculumSourceReference {
  id: string;
  authority: "National Commission for Homoeopathy";
  professionalYear: ProfessionalYear;
  title: string;
  url: string;
  sourceType: "official-year-index";
  lastCheckedOn: string;
  limitation: string;
}

export interface CurriculumSubjectRecord {
  id: string;
  code: string;
  name: string;
  professionalYear: ProfessionalYear;
  category: "Pre-Clinical" | "Para-Clinical" | "Clinical" | "Homoeopathic Core";
  route: string;
  teachingTemplate: TeachingTemplateId;
  sourceId: string;
  mappingStatus: CurriculumMappingStatus;
  competencyCount: number;
}

export interface TeachingTemplateProfile {
  id: TeachingTemplateId;
  title: string;
  teachingSequence: readonly string[];
  visualMethods: readonly string[];
  assessmentMethods: readonly string[];
  teachingNote: string;
}

export interface LessonReference {
  title: string;
  url: string;
  sourceType?: "official" | "textbook" | "research" | "supplementary";
}

export type LessonVisualKind = "sequence" | "timeline" | "comparison" | "callout";

export interface LessonVisualStep {
  label: string;
  detail?: string;
}

export interface LessonVisualColumn {
  title: string;
  items: string[];
}

export interface LessonVisualItem {
  id: string;
  title: string;
  kind: LessonVisualKind;
  description?: string;
  caption?: string;
  altText?: string;
  steps?: LessonVisualStep[];
  columns?: LessonVisualColumn[];
}

export type LessonPracticeKind =
  | "mcq"
  | "short-answer"
  | "long-answer"
  | "viva"
  | "diagram-labelling"
  | "ospe-style"
  | "case-discussion";

export interface LessonPracticeItem {
  id: string;
  kind: LessonPracticeKind;
  prompt: string;
  choices?: string[];
  suggestedAnswer?: string;
  explanation?: string;
  examinerGuidance?: string;
}

export type LessonConnectionKind = "horizontal" | "vertical" | "spiral" | "applied";

export interface LessonConnection {
  targetSubjectId: string;
  kind: LessonConnectionKind;
  rationale: string;
}

export type LessonReviewStatus = "not-recorded" | "draft" | "faculty-reviewed" | "evidence-reviewed";

export interface LessonProvenance {
  status: LessonReviewStatus;
  curriculumVersion?: string;
  sourceVersion?: string;
  lastReviewedOn?: string;
  reviewerRole?: string;
  sourceCheckedOn?: string;
  note?: string;
}
