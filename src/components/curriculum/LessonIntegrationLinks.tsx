import React from "react";
import { Link } from "react-router-dom";
import { getCurriculumSubject } from "../../data/curriculum/subjectRegistry";
import { getCurivaSubjectConnections } from "../../data/curriculum/subjectConnections";

const KIND_LABELS = {
  horizontal: "Horizontal study link",
  vertical: "Vertical study link",
  spiral: "Spiral revision link",
  applied: "Applied learning link"
} as const;

export default function LessonIntegrationLinks({ subjectId }: { subjectId: string }) {
  const connections = getCurivaSubjectConnections(subjectId)
    .map((connection) => ({ connection, subject: getCurriculumSubject(connection.targetSubjectId) }))
    .filter((entry) => entry.subject && entry.subject.route.startsWith("/") && !entry.subject.route.startsWith("//"));

  if (!connections.length) return null;

  return (
    <section aria-labelledby="lesson-curated-connections-title" className="rounded-2xl border border-border bg-bg-secondary p-5">
      <div className="mb-3">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">Curiva study connections</p>
        <h2 id="lesson-curated-connections-title" className="mt-1 text-base font-bold text-text-primary">Connect this topic with other subjects</h2>
        <p className="mt-1 text-[11px] leading-5 text-text-tertiary">These are curated learning links, not verified official NCH horizontal or vertical integration mappings.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {connections.map(({ connection, subject }) => (
          <Link key={connection.targetSubjectId} to={subject!.route} className="rounded-xl border border-border/70 bg-bg-primary p-3 transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-primary">{KIND_LABELS[connection.kind]}</span>
            <span className="mt-1 block text-sm font-bold text-text-primary">{subject!.name}</span>
            <span className="mt-1 block text-xs leading-5 text-text-secondary">{connection.rationale}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
