import React from "react";
import type { LessonProvenance, LessonReviewStatus } from "../../data/curriculum/types";

const STATUS_LABELS: Record<LessonReviewStatus, string> = {
  "not-recorded": "Review status not recorded",
  draft: "Draft teaching material",
  "faculty-reviewed": "Faculty reviewed",
  "evidence-reviewed": "Evidence reviewed"
};

function isValidDate(value?: string): boolean {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function getLessonProvenanceIssues(provenance: LessonProvenance): string[] {
  const issues: string[] = [];
  if (provenance.status !== "not-recorded" && !provenance.lastReviewedOn) {
    issues.push("A review date is required when a review status is declared.");
  }
  if ((provenance.status === "faculty-reviewed" || provenance.status === "evidence-reviewed") && !provenance.reviewerRole?.trim()) {
    issues.push("A reviewer role is required for reviewed content.");
  }
  if (provenance.lastReviewedOn && !isValidDate(provenance.lastReviewedOn)) {
    issues.push("Last-reviewed date must use a valid YYYY-MM-DD date.");
  }
  if (provenance.sourceCheckedOn && !isValidDate(provenance.sourceCheckedOn)) {
    issues.push("Source-check date must use a valid YYYY-MM-DD date.");
  }
  return issues;
}

export default function LessonProvenancePanel({ provenance }: { provenance?: LessonProvenance }) {
  const record = provenance ?? { status: "not-recorded" as const };
  return (
    <aside aria-label="Lesson source and review information" className="rounded-2xl border border-border bg-bg-secondary p-4">
      <h2 className="text-sm font-bold text-text-primary">Source and review information</h2>
      <dl className="mt-3 grid gap-3 text-xs sm:grid-cols-2">
        <div>
          <dt className="text-text-tertiary">Content review status</dt>
          <dd className="mt-1 font-semibold text-text-primary">{STATUS_LABELS[record.status]}</dd>
        </div>
        <div>
          <dt className="text-text-tertiary">Last reviewed</dt>
          <dd className="mt-1 font-semibold text-text-primary">{record.lastReviewedOn || "Not recorded"}</dd>
        </div>
        {record.reviewerRole && <div><dt className="text-text-tertiary">Reviewing role</dt><dd className="mt-1 font-semibold text-text-primary">{record.reviewerRole}</dd></div>}
        {record.curriculumVersion && <div><dt className="text-text-tertiary">Curriculum version</dt><dd className="mt-1 font-semibold text-text-primary">{record.curriculumVersion}</dd></div>}
        {record.sourceVersion && <div><dt className="text-text-tertiary">Source version</dt><dd className="mt-1 font-semibold text-text-primary">{record.sourceVersion}</dd></div>}
        {record.sourceCheckedOn && <div><dt className="text-text-tertiary">Source checked</dt><dd className="mt-1 font-semibold text-text-primary">{record.sourceCheckedOn}</dd></div>}
      </dl>
      {record.note && <p className="mt-3 border-t border-border/70 pt-3 text-xs leading-5 text-text-secondary">{record.note}</p>}
      {record.status === "not-recorded" && <p className="mt-3 text-[11px] leading-5 text-text-tertiary">No faculty or evidence-review details have been supplied for this lesson. This panel does not imply that review has occurred.</p>}
    </aside>
  );
}
