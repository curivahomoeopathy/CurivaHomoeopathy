import React from "react";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { getNchYearListingSummary } from "../../data/curriculum/nchYearSubjectListings";

/**
 * Year-level navigation to official NCH CBDC landing pages.
 * This panel intentionally distinguishes a subject listing from competency-level verification.
 */
export default function CurriculumYearSourcePanel() {
  const years = getNchYearListingSummary();

  return (
    <section
      aria-labelledby="curriculum-source-panel-title"
      className="rounded-3xl border border-border bg-bg-secondary p-5 shadow-sm space-y-4"
    >
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-emerald-100 p-2 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h2 id="curriculum-source-panel-title" className="text-base font-bold text-text-primary">
            Official NCH CBDC year-wise references
          </h2>
          <p className="mt-1 max-w-3xl text-xs leading-5 text-text-secondary">
            Use these NCH pages to check the professional-year subject listings. Curiva's current registry is a navigation index;
            The panel also shows which NCH entries do not yet have a matching Curiva catalogue record. A lesson is labelled competency-mapped only after its exact competency is checked against the applicable approved curriculum document.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {years.map(({ year, officialEntryCount, curivaMappedCount, unmappedSubjectCount, reviewRequiredCount, source }) => (
          <a
            key={year}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-border bg-bg-primary p-3 transition hover:border-primary/50 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={`Open official NCH ${source.title} reference`}
          >
            <span className="block text-xs font-bold text-text-primary">{year}</span>
            <span className="mt-1 block text-[11px] text-text-tertiary">
              {officialEntryCount} NCH entries · {curivaMappedCount} linked
            </span>
            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
              NCH source <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </span>
            <span className="mt-1 block text-[10px] text-text-tertiary">
              {unmappedSubjectCount} subjects not yet linked{reviewRequiredCount > 0 ? ` · ${reviewRequiredCount} year-placement review` : ""}
            </span>
          </a>
        ))}
      </div>

      <p className="text-[11px] leading-5 text-text-tertiary">
        Source links last checked: 29 December 2026. Always verify the latest approved NCH and university documents before relying on curriculum placement,
        teaching hours, assessment allocation or competency wording.
      </p>
    </section>
  );
}
