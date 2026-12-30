import type { LessonConnection } from "./types";

/**
 * Curiva-curated study connections for lesson navigation.
 * These are educational suggestions, not verified official NCH integration codes.
 * Expand only when an academic editor has reviewed the target route and rationale.
 */
export const CURIVA_SUBJECT_CONNECTIONS: Record<string, LessonConnection[]> = {
  anatomy: [
    { targetSubjectId: "physiology", kind: "horizontal", rationale: "Connect anatomical structure with normal function in the same foundation year." },
    { targetSubjectId: "pathology", kind: "vertical", rationale: "Use normal tissue and organ structure as a basis for studying pathological change." }
  ],
  physiology: [
    { targetSubjectId: "anatomy", kind: "horizontal", rationale: "Relate physiological mechanisms to the structures that carry them out." },
    { targetSubjectId: "pathology", kind: "vertical", rationale: "Trace how altered regulation and homeostasis relate to mechanisms of disease." }
  ]
};

export function getCurivaSubjectConnections(subjectId: string): LessonConnection[] {
  return CURIVA_SUBJECT_CONNECTIONS[subjectId] ?? [];
}
