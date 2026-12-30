import React from "react";
import type { LessonPracticeItem, LessonPracticeKind } from "../../data/curriculum/types";

const KIND_LABELS: Record<LessonPracticeKind, string> = {
  mcq: "MCQ practice",
  "short-answer": "Short-answer practice",
  "long-answer": "Long-answer practice",
  viva: "Viva practice",
  "diagram-labelling": "Diagram labelling",
  "ospe-style": "OSPE-style learning station",
  "case-discussion": "Case discussion"
};

export function getLessonPracticeIssues(item: LessonPracticeItem): string[] {
  const issues: string[] = [];
  if (!item.id.trim()) issues.push("Practice item ID is required.");
  if (!item.prompt.trim()) issues.push("A practice prompt is required.");
  if (item.kind === "mcq" && (!item.choices || item.choices.length < 2)) {
    issues.push("MCQ practice needs at least two choices.");
  }
  if (item.choices?.some((choice) => !choice.trim())) {
    issues.push("MCQ choices cannot be blank.");
  }
  return issues;
}

export default function LessonPracticePanel({ items = [] }: { items?: LessonPracticeItem[] }) {
  if (!items.length) return null;

  return (
    <section aria-labelledby="lesson-practice-title" className="space-y-4">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">Retrieval and application</p>
        <h2 id="lesson-practice-title" className="mt-1 text-lg font-bold text-text-primary">Check your understanding</h2>
        <p className="mt-1 text-xs leading-5 text-text-secondary">These are formative learning activities. They do not record formal examination marks or certify practical competence.</p>
      </div>
      <div className="space-y-3">
        {items.map((item, index) => (
          <article key={item.id} className="rounded-2xl border border-border bg-bg-secondary p-4">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-[10px] font-semibold text-primary">{KIND_LABELS[item.kind]}</span>
              <span className="text-[10px] text-text-tertiary">Practice {index + 1}</span>
            </div>
            <h3 className="text-sm font-semibold leading-6 text-text-primary">{item.prompt}</h3>
            {item.choices && (
              <ol type="A" className="mt-3 list-[upper-alpha] space-y-1 pl-5 text-xs leading-5 text-text-secondary">
                {item.choices.map((choice) => <li key={choice}>{choice}</li>)}
              </ol>
            )}
            {(item.suggestedAnswer || item.explanation || item.examinerGuidance) && (
              <details className="mt-3 rounded-xl border border-border/70 bg-bg-primary p-3">
                <summary className="cursor-pointer text-xs font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Reveal suggested points</summary>
                {item.suggestedAnswer && <p className="mt-2 whitespace-pre-line text-xs leading-5 text-text-secondary">{item.suggestedAnswer}</p>}
                {item.explanation && <p className="mt-2 whitespace-pre-line text-xs leading-5 text-text-secondary"><strong className="text-text-primary">Explanation: </strong>{item.explanation}</p>}
                {item.examinerGuidance && <p className="mt-2 whitespace-pre-line text-xs leading-5 text-text-secondary"><strong className="text-text-primary">Practical guidance: </strong>{item.examinerGuidance}</p>}
              </details>
            )}
          </article>
        ))}
      </div>
      <p className="rounded-xl border border-amber-300/60 bg-amber-50/60 p-3 text-[11px] leading-5 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-100">
        OSPE/OSCE-style activities shown here are preparation prompts only. Demonstrated skills must be taught, observed and assessed in the appropriate supervised practical setting.
      </p>
    </section>
  );
}
