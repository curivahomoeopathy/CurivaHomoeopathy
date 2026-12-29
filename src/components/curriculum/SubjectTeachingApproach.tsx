import React from "react";
import { getTeachingTemplateProfile } from "../../data/curriculum/subjectTeachingProfiles";

export default function SubjectTeachingApproach({ subjectId }: { subjectId: string }) {
  const profile = getTeachingTemplateProfile(subjectId);
  if (!profile) return null;

  const groups = [
    { title: "Recommended teaching sequence", items: profile.teachingSequence },
    { title: "Useful visual methods", items: profile.visualMethods },
    { title: "Ways to practise and assess", items: profile.assessmentMethods }
  ];

  return (
    <section aria-labelledby="subject-teaching-approach-title" className="rounded-2xl border border-border bg-bg-secondary p-5">
      <div className="mb-3">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-primary">Subject-specific learning method</p>
        <h2 id="subject-teaching-approach-title" className="mt-1 text-base font-bold text-text-primary">
          How to study: {profile.title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-text-secondary">{profile.teachingNote}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {groups.map((group) => (
          <div key={group.title} className="rounded-xl border border-border/70 bg-bg-primary p-4">
            <h3 className="mb-2 text-xs font-bold text-text-primary">{group.title}</h3>
            <ol className="list-decimal space-y-1.5 pl-4 text-xs leading-5 text-text-secondary">
              {group.items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
