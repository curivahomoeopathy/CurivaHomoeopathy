import React from "react";
import type { LessonVisualItem } from "../../data/curriculum/types";

export function getLessonVisualIssues(item: LessonVisualItem): string[] {
  const issues: string[] = [];
  if (!item.id.trim()) issues.push("Visual ID is required.");
  if (!item.title.trim()) issues.push("Visual title is required.");
  if (item.kind === "sequence" || item.kind === "timeline") {
    if (!item.steps || item.steps.length < 2) issues.push("Sequences and timelines need at least two steps.");
    if (item.steps?.some((step) => !step.label.trim())) issues.push("Every step needs a label.");
  }
  if (item.kind === "comparison") {
    if (!item.columns || item.columns.length < 2) issues.push("Comparisons need at least two columns.");
    if (item.columns?.some((column) => !column.title.trim() || column.items.length === 0)) {
      issues.push("Every comparison column needs a title and at least one item.");
    }
  }
  if (!item.altText?.trim() && !item.description?.trim()) {
    issues.push("Provide an accessible description or alternative text.");
  }
  return issues;
}

export default function LessonVisualGallery({ items = [] }: { items?: LessonVisualItem[] }) {
  if (!items.length) return null;

  return (
    <section aria-labelledby="lesson-visuals-title" className="space-y-4">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">Visual learning</p>
        <h2 id="lesson-visuals-title" className="mt-1 text-lg font-bold text-text-primary">See the concept</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <figure key={item.id} className="min-w-0 rounded-2xl border border-border bg-bg-secondary p-5">
            <h3 className="text-sm font-bold text-text-primary">{item.title}</h3>
            {item.description && <p className="mt-2 text-xs leading-5 text-text-secondary">{item.description}</p>}
            {item.kind === "sequence" && item.steps && (
              <ol aria-label={item.altText || item.title} className="mt-4 space-y-2">
                {item.steps.map((step, index) => (
                  <li key={`${item.id}-${index}`} className="flex gap-3 rounded-xl border border-border/70 bg-bg-primary p-3">
                    <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white">{index + 1}</span>
                    <span className="min-w-0 text-xs leading-5 text-text-secondary">
                      <strong className="block text-text-primary">{step.label}</strong>
                      {step.detail}
                    </span>
                  </li>
                ))}
              </ol>
            )}
            {item.kind === "timeline" && item.steps && (
              <ol aria-label={item.altText || item.title} className="mt-4 space-y-3 border-l-2 border-primary/30 pl-4">
                {item.steps.map((step, index) => (
                  <li key={`${item.id}-${index}`} className="relative text-xs leading-5 text-text-secondary">
                    <span aria-hidden="true" className="absolute -left-[1.32rem] top-1 h-2 w-2 rounded-full bg-primary" />
                    <strong className="block text-text-primary">{step.label}</strong>
                    {step.detail}
                  </li>
                ))}
              </ol>
            )}
            {item.kind === "comparison" && item.columns && (
              <div role="group" aria-label={item.altText || item.title} className="mt-4 grid gap-3 sm:grid-cols-2">
                {item.columns.map((column) => (
                  <div key={column.title} className="rounded-xl border border-border/70 bg-bg-primary p-3">
                    <h4 className="text-xs font-bold text-text-primary">{column.title}</h4>
                    <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-text-secondary">
                      {column.items.map((entry) => <li key={entry}>{entry}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {item.kind === "callout" && (
              <aside aria-label={item.altText || item.title} className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm leading-6 text-text-secondary">
                {item.description}
              </aside>
            )}
            {item.caption && <figcaption className="mt-3 border-t border-border/70 pt-3 text-[11px] leading-5 text-text-tertiary">{item.caption}</figcaption>}
            <p className="sr-only">{item.altText || item.description}</p>
          </figure>
        ))}
      </div>
    </section>
  );
}
