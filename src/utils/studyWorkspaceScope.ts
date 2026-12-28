export type StudyWorkspacePartition =
  | 'patient-support'
  | 'bhms-student'
  | 'doctor'
  | `role-${string}`;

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
