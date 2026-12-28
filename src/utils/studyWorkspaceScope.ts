export type StudyWorkspacePartition =
  | 'patient-support'
  | 'bhms-student'
  | 'doctor'
  | `role-${string}`;

export type StudyWorkspaceProgressKey =
  | 'curiva_physiology_progress'
  | 'curiva_anatomy_progress'
  | 'curiva_fmt_completed'
  | 'curiva_fmt_bookmarks'
  | 'curiva_study_progress_v1';

const PATIENT_SUPPORT_ROLES = ['Guest', 'Public', 'General Public'];
const BHMS_STUDENT_ROLES = [
  'BHMS Student',
  '1st BHMS',
  '2nd BHMS',
  '3rd BHMS',
  '4th BHMS',
  '1st Year Student',
  '2nd Year Student',
  '3rd Year Student',
  '4th Year Student',
];
const DOCTOR_ROLES = ['Internship Student', 'Intern', 'Practitioner', 'Doctor'];
const PROGRESS_LIST_KEYS: readonly StudyWorkspaceProgressKey[] = [
  'curiva_physiology_progress',
  'curiva_anatomy_progress',
  'curiva_fmt_completed',
  'curiva_fmt_bookmarks',
];

export function getStudyWorkspacePartition(role: string): StudyWorkspacePartition {
  const normalized = role.trim();
  if (PATIENT_SUPPORT_ROLES.includes(normalized)) return 'patient-support';
  if (BHMS_STUDENT_ROLES.includes(normalized)) return 'bhms-student';
  if (DOCTOR_ROLES.includes(normalized)) return 'doctor';
  const slug = normalized.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `role-${slug || 'unknown'}`;
}

export function isCloudStudyWorkspace(role: string): boolean {
  return getStudyWorkspacePartition(role) === 'bhms-student';
}

export function studyWorkspaceStorageKey(key: string, partition: StudyWorkspacePartition): string {
  return `curiva-workspace:${partition}:${key}`;
}

/**
 * Mastery storage accepts only catalogue IDs and a bounded numeric dashboard
 * percentage. Arbitrary notes, case text and other free-form values are not
 * valid workspace progress and must never be persisted through this helper.
 */
export function normalizeStudyWorkspaceProgressValue(key: StudyWorkspaceProgressKey, value: string): string | null {
  if (key === 'curiva_study_progress_v1') {
    const progress = Number(value);
    return Number.isFinite(progress) && Number.isInteger(progress) && progress >= 0 && progress <= 100
      ? String(progress)
      : null;
  }

  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed) || parsed.length > 1000) return null;
    const safeIds = parsed.filter((item): item is string =>
      typeof item === 'string'
      && item.length > 0
      && item.length <= 120
      && /^[A-Za-z][A-Za-z0-9._:-]*$/.test(item),
    );
    // Reject mixed or malformed arrays instead of silently saving arbitrary text.
    if (safeIds.length !== parsed.length) return null;
    return JSON.stringify([...new Set(safeIds)]);
  } catch {
    return null;
  }
}

/** Read bounded catalogue progress, importing a valid legacy value only for BHMS Student. */
export function readStudyWorkspaceValue(
  key: StudyWorkspaceProgressKey,
  partition: StudyWorkspacePartition,
): string | null {
  try {
    const scopedKey = studyWorkspaceStorageKey(key, partition);
    const scopedValue = localStorage.getItem(scopedKey);
    if (scopedValue !== null) return normalizeStudyWorkspaceProgressValue(key, scopedValue);

    if (partition === 'bhms-student') {
      const legacyValue = localStorage.getItem(key);
      if (legacyValue !== null) {
        const normalized = normalizeStudyWorkspaceProgressValue(key, legacyValue);
        if (normalized !== null) {
          localStorage.setItem(scopedKey, normalized);
          return normalized;
        }
      }
    }
  } catch {
    // Browser storage is optional; callers fall back to their in-memory defaults.
  }
  return null;
}

export function writeStudyWorkspaceValue(
  key: StudyWorkspaceProgressKey,
  partition: StudyWorkspacePartition,
  value: string,
): void {
  const normalized = normalizeStudyWorkspaceProgressValue(key, value);
  if (normalized === null) return;

  try {
    localStorage.setItem(studyWorkspaceStorageKey(key, partition), normalized);
  } catch {
    // Study progress remains in memory when browser storage is unavailable.
  }
}
