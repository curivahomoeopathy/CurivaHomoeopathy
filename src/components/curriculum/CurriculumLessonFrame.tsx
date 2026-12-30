import React, { type ReactNode } from "react";
import { BookOpenCheck, Link2, ListChecks, Network, Sparkles } from "lucide-react";
import CurriculumSourceNotice from "./CurriculumSourceNotice";
import SubjectTeachingApproach from "./SubjectTeachingApproach";
import LessonVisualGallery from "./LessonVisualGallery";
import LessonPracticePanel from "./LessonPracticePanel";
import LessonIntegrationLinks from "./LessonIntegrationLinks";
import LessonProvenancePanel from "./LessonProvenancePanel";
import { getCurriculumSubject } from "../../data/curriculum/subjectRegistry";
import { getTeachingTemplateProfile } from "../../data/curriculum/subjectTeachingProfiles";
import type { LessonPracticeItem, LessonProvenance, LessonReference, LessonVisualItem } from "../../data/curriculum/types";

export interface CurriculumLessonFrameProps {
  subjectId: string;
  topicTitle: string;
  summary?: ReactNode;
  showHeader?: boolean;
  learningOutcomes?: string[];
  prerequisites?: string[];
  integrations?: string[];
  takeaways?: string[];
  references?: LessonReference[];
  visuals?: LessonVisualItem[];
  practiceItems?: LessonPracticeItem[];
  provenance?: LessonProvenance;
  children: ReactNode;
}

export function LessonLearningOutcomes({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="lesson-outcomes-title" className="rounded-2xl border border-border bg-bg-secondary p-5">
      <div className="mb-3 flex items-center gap-2">
        <ListChecks className="h-5 w-5 text-primary" aria-hidden="true" />
        <h2 id="lesson-outcomes-title" className="text-base font-bold text-text-primary">Learning outcomes</h2>
      </div>
      <ol className="list-decimal space-y-2 pl-5 text-sm leading-6 text-text-secondary">
        {items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
      </ol>
    </section>
  );
}

export function LessonSection({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-heading` : undefined} className="space-y-3 scroll-mt-24">
      <h2 id={id ? `${id}-heading` : undefined} className="text-xl font-bold tracking-tight text-text-primary">{title}</h2>
      <div className="text-sm leading-7 text-text-secondary">{children}</div>
    </section>
  );
}

export function LessonTakeaways({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="lesson-takeaways-title" className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/20">
      <div className="mb-3 flex items-center gap-2">
        <Sparkles className="h-5 w-5 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
        <h2 id="lesson-takeaways-title" className="text-base font-bold text-text-primary">Key takeaways</h2>
      </div>
      <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-text-secondary">
        {items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
      </ul>
    </section>
  );
}

export default function CurriculumLessonFrame({
  subjectId,
  topicTitle,
  summary,
  showHeader = true,
  learningOutcomes = [],
  prerequisites = [],
  integrations = [],
  takeaways = [],
  references = [],
  visuals = [],
  practiceItems = [],
  provenance,
  children
}: CurriculumLessonFrameProps) {
  const subject = getCurriculumSubject(subjectId);
  const profile = getTeachingTemplateProfile(subjectId);

  return (
    <article className="mx-auto w-full max-w-none space-y-7">
      {showHeader && <header className="space-y-3">
        {subject && (
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-text-tertiary">
            <span>{subject.professionalYear}</span>
            <span aria-hidden="true">·</span>
            <span>{subject.code}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.title}</span>
          </div>
        )}
        <h1 className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">{topicTitle}</h1>
        {summary && <div className="max-w-4xl text-sm leading-7 text-text-secondary">{summary}</div>}
      </header>}

      <CurriculumSourceNotice subjectId={subjectId} compact />
      <SubjectTeachingApproach subjectId={subjectId} />
      <LessonIntegrationLinks subjectId={subjectId} />

      <LessonLearningOutcomes items={learningOutcomes} />

      {prerequisites.length > 0 && (
        <section aria-labelledby="lesson-prerequisites-title" className="rounded-2xl border border-border bg-bg-secondary p-5">
          <h2 id="lesson-prerequisites-title" className="mb-2 text-base font-bold text-text-primary">Prerequisite knowledge</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-text-secondary">
            {prerequisites.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
          </ul>
        </section>
      )}

      <LessonVisualGallery items={visuals} />

      <div className="space-y-8">{children}</div>

      <LessonPracticePanel items={practiceItems} />

      {integrations.length > 0 && (
        <section aria-labelledby="lesson-integration-title" className="rounded-2xl border border-border bg-bg-secondary p-5">
          <div className="mb-3 flex items-center gap-2">
            <Network className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 id="lesson-integration-title" className="text-base font-bold text-text-primary">Subject integration</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {integrations.map((item) => <span key={item} className="rounded-full border border-border bg-bg-primary px-3 py-1.5 text-xs text-text-secondary">{item}</span>)}
          </div>
        </section>
      )}

      <LessonTakeaways items={takeaways} />

      <LessonProvenancePanel provenance={provenance} />

      {references.length > 0 && (
        <section aria-labelledby="lesson-references-title" className="border-t border-border pt-5">
          <div className="mb-3 flex items-center gap-2">
            <BookOpenCheck className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 id="lesson-references-title" className="text-base font-bold text-text-primary">References and further reading</h2>
          </div>
          <ul className="space-y-2 text-sm">
            {references.map((reference) => (
              <li key={reference.url}>
                <a href={reference.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary underline underline-offset-2">
                  {reference.title} <Link2 className="h-3 w-3" aria-hidden="true" />
                </a>
                {reference.sourceType && <span className="ml-2 text-xs text-text-tertiary">({reference.sourceType})</span>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

export { CurriculumSourceNotice };
