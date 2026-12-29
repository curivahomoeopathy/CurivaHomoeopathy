import React from "react";
import { ExternalLink, Info } from "lucide-react";
import { getCurriculumSubject, getCurriculumSourceForYear } from "../../data/curriculum/subjectRegistry";

interface CurriculumSourceNoticeProps {
  subjectId: string;
  compact?: boolean;
}

export default function CurriculumSourceNotice({ subjectId, compact = false }: CurriculumSourceNoticeProps) {
  const subject = getCurriculumSubject(subjectId);
  if (!subject) return null;

  const source = getCurriculumSourceForYear(subject.professionalYear);

  return (
    <aside
      aria-label="Curriculum source and mapping status"
      className={`rounded-2xl border border-amber-200 bg-amber-50/80 text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/20 dark:text-amber-100 ${compact ? "p-3" : "p-4"}`}
    >
      <div className="flex items-start gap-2.5">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div className="min-w-0">
          <p className="text-xs font-bold">Curriculum reference: {source.title}</p>
          <p className="mt-1 text-xs leading-5">
            This subject is currently linked to the official year-wise NCH subject index. Topic-level competency mapping has not yet been verified for this record.
          </p>
          {!compact && (
            <p className="mt-1 text-[11px] leading-5 opacity-80">{source.limitation}</p>
          )}
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
          >
            Open NCH reference <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}
