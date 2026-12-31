import type {
  ContentAsset,
  ContentGovernance,
  ContentValidationIssue,
  CurriculumSourceReference,
  LearningOutcome
} from "./contentModel";

export interface LessonBlockBase {
  id: string;
}

export interface LessonParagraphBlock extends LessonBlockBase {
  type: "paragraph";
  text: string;
}

export interface LessonHeadingBlock extends LessonBlockBase {
  type: "heading";
  level: 2 | 3 | 4;
  text: string;
}

export interface LessonListBlock extends LessonBlockBase {
  type: "list";
  ordered: boolean;
  items: string[];
}

export interface LessonTableBlock extends LessonBlockBase {
  type: "table";
  caption?: string;
  columns: string[];
  rows: string[][];
}

export interface LessonCalloutBlock extends LessonBlockBase {
  type: "callout";
  tone: "key-point" | "note" | "caution" | "evidence-limit" | "clinical-safety";
  title?: string;
  text: string;
}

export interface LessonImageBlock extends LessonBlockBase {
  type: "image";
  assetId: string;
  altText: string;
  caption?: string;
}

export interface LessonSequenceBlock extends LessonBlockBase {
  type: "sequence";
  title?: string;
  steps: { title: string; detail?: string }[];
}

export interface LessonComparisonBlock extends LessonBlockBase {
  type: "comparison";
  title?: string;
  columns: { title: string; items: string[] }[];
}

export interface LessonQuoteBlock extends LessonBlockBase {
  type: "quote";
  text: string;
  sourceReferenceId: string;
  pageOrSection?: string;
}

export type LessonContentBlock =
  | LessonParagraphBlock
  | LessonHeadingBlock
  | LessonListBlock
  | LessonTableBlock
  | LessonCalloutBlock
  | LessonImageBlock
  | LessonSequenceBlock
  | LessonComparisonBlock
  | LessonQuoteBlock;

/**
 * A lesson record is the canonical structured teaching document.
 * Published revisions are immutable snapshots; the authoring UI edits drafts.
 */
export interface LessonContentRecord {
  id: string;
  courseOfferingId: string;
  topicId: string;
  title: string;
  summary?: string;
  learningOutcomes: LearningOutcome[];
  prerequisiteTopicIds: string[];
  blocks: LessonContentBlock[];
  takeaways: string[];
  assetIds: string[];
  sourceReferenceIds: string[];
  governance: ContentGovernance;
}

export interface LessonValidationContext {
  courseOfferingIds: ReadonlySet<string>;
  topicIds: ReadonlySet<string>;
  sourceReferences: ReadonlySet<string>;
  assets: ReadonlyMap<string, ContentAsset>;
}

function issue(code: string, message: string, entityId?: string, field?: string): ContentValidationIssue {
  return { code, message, entityId, field };
}

function hasText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function validateLessonContent(
  lesson: LessonContentRecord,
  context: LessonValidationContext
): ContentValidationIssue[] {
  const issues: ContentValidationIssue[] = [];

  if (!hasText(lesson.id)) issues.push(issue("missing-id", "Lesson must have a stable ID.", lesson.id, "id"));
  if (!hasText(lesson.title)) issues.push(issue("missing-title", "Lesson title is required.", lesson.id, "title"));
  if (!context.courseOfferingIds.has(lesson.courseOfferingId)) {
    issues.push(issue("unknown-course-offering", `Unknown course offering: ${lesson.courseOfferingId}`, lesson.id, "courseOfferingId"));
  }
  if (!context.topicIds.has(lesson.topicId)) {
    issues.push(issue("unknown-topic", `Unknown topic: ${lesson.topicId}`, lesson.id, "topicId"));
  }

  const outcomeIds = new Set<string>();
  for (const outcome of lesson.learningOutcomes) {
    if (!hasText(outcome.id)) {
      issues.push(issue("missing-outcome-id", "Every learning outcome requires a stable ID.", lesson.id, "learningOutcomes"));
    } else if (outcomeIds.has(outcome.id)) {
      issues.push(issue("duplicate-outcome-id", `Duplicate learning outcome ID: ${outcome.id}`, lesson.id, "learningOutcomes"));
    }
    outcomeIds.add(outcome.id);
    if (!hasText(outcome.statement)) {
      issues.push(issue("missing-outcome-statement", `Learning outcome ${outcome.id} needs a statement.`, lesson.id, "learningOutcomes"));
    }
    for (const sourceId of outcome.sourceReferenceIds) {
      if (!context.sourceReferences.has(sourceId)) {
        issues.push(issue("unknown-outcome-source", `Unknown outcome source reference: ${sourceId}`, lesson.id, "learningOutcomes"));
      }
    }
  }

  for (const topicId of lesson.prerequisiteTopicIds) {
    if (!context.topicIds.has(topicId)) {
      issues.push(issue("unknown-prerequisite", `Unknown prerequisite topic: ${topicId}`, lesson.id, "prerequisiteTopicIds"));
    }
  }

  for (const sourceId of lesson.sourceReferenceIds) {
    if (!context.sourceReferences.has(sourceId)) {
      issues.push(issue("unknown-source", `Unknown source reference: ${sourceId}`, lesson.id, "sourceReferenceIds"));
    }
  }

  for (const assetId of lesson.assetIds) {
    if (!context.assets.has(assetId)) {
      issues.push(issue("unknown-asset", `Unknown content asset: ${assetId}`, lesson.id, "assetIds"));
    }
  }

  const blockIds = new Set<string>();
  for (const block of lesson.blocks) {
    if (!hasText(block.id)) {
      issues.push(issue("missing-block-id", "Every lesson block requires a stable ID.", lesson.id, "blocks"));
    } else if (blockIds.has(block.id)) {
      issues.push(issue("duplicate-block-id", `Duplicate lesson block ID: ${block.id}`, lesson.id, "blocks"));
    }
    blockIds.add(block.id);

    switch (block.type) {
      case "paragraph":
      case "heading":
      case "callout":
        if (!hasText(block.text)) {
          issues.push(issue("empty-block-text", `Block ${block.id} requires text.`, lesson.id, "blocks"));
        }
        break;
      case "list":
        if (!block.items.length || block.items.some((item) => !hasText(item))) {
          issues.push(issue("invalid-list", `List block ${block.id} must contain non-empty items.`, lesson.id, "blocks"));
        }
        break;
      case "table":
        if (!block.columns.length || block.rows.some((row) => row.length !== block.columns.length)) {
          issues.push(issue("invalid-table", `Table block ${block.id} has inconsistent columns and rows.`, lesson.id, "blocks"));
        }
        break;
      case "image": {
        const asset = context.assets.get(block.assetId);
        if (!asset || asset.mediaType !== "image") {
          issues.push(issue("invalid-image-asset", `Image block ${block.id} must reference an existing image asset.`, lesson.id, "blocks"));
        }
        if (!hasText(block.altText)) {
          issues.push(issue("missing-image-alt", `Image block ${block.id} needs meaningful alt text.`, lesson.id, "blocks"));
        }
        break;
      }
      case "sequence":
        if (block.steps.length === 0 || block.steps.some((step) => !hasText(step.title))) {
          issues.push(issue("invalid-sequence", `Sequence block ${block.id} needs one or more titled steps.`, lesson.id, "blocks"));
        }
        break;
      case "comparison":
        if (block.columns.length < 2 || block.columns.some((column) => !hasText(column.title))) {
          issues.push(issue("invalid-comparison", `Comparison block ${block.id} needs at least two titled columns.`, lesson.id, "blocks"));
        }
        break;
      case "quote":
        if (!hasText(block.text) || !context.sourceReferences.has(block.sourceReferenceId)) {
          issues.push(issue("invalid-quote-source", `Quote block ${block.id} needs text and a valid source reference.`, lesson.id, "blocks"));
        }
        break;
    }
  }

  return issues;
}

/** Published content must not refer to assets or sources missing from the content index. */
export function validateLessonPublicationReferences(
  lesson: LessonContentRecord,
  sourceReferences: readonly CurriculumSourceReference[],
  assets: readonly ContentAsset[]
): ContentValidationIssue[] {
  const sourceIds = new Set(sourceReferences.map((source) => source.id));
  const assetMap = new Map(assets.map((asset) => [asset.id, asset]));
  const issues: ContentValidationIssue[] = [];

  for (const sourceId of lesson.sourceReferenceIds) {
    if (!sourceIds.has(sourceId)) issues.push(issue("unresolved-source", `Lesson source ${sourceId} is not in the source index.`, lesson.id, "sourceReferenceIds"));
  }
  for (const assetId of lesson.assetIds) {
    if (!assetMap.has(assetId)) issues.push(issue("unresolved-asset", `Lesson asset ${assetId} is not in the asset index.`, lesson.id, "assetIds"));
  }
  return issues;
}
