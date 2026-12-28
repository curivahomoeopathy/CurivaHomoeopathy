import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  getStudyWorkspacePartition,
  isCloudStudyWorkspace,
  studyWorkspaceStorageKey,
  normalizeStudyWorkspaceProgressValue,
} from '../src/utils/studyWorkspaceScope';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');

test('patient-support, student and doctor roles resolve to distinct workspace partitions', () => {
  for (const role of ['Guest', 'Public', 'General Public']) {
    assert.equal(getStudyWorkspacePartition(role), 'patient-support');
  }
  for (const role of ['BHMS Student', '1st BHMS', '2nd BHMS', '3rd BHMS', '4th BHMS', '1st Year Student', '4th Year Student']) {
    assert.equal(getStudyWorkspacePartition(role), 'bhms-student');
  }
  for (const role of ['Internship Student', 'Intern', 'Practitioner', 'Doctor']) {
    assert.equal(getStudyWorkspacePartition(role), 'doctor');
  }
});

test('workspace storage keys cannot collide across audiences and only BHMS Student enables cloud sync', () => {
  const key = 'mastery-progress';
  const partitions = ['patient-support', 'bhms-student', 'doctor'] as const;
  const scoped = partitions.map(partition => studyWorkspaceStorageKey(key, partition));
  assert.equal(new Set(scoped).size, partitions.length);
  assert.equal(isCloudStudyWorkspace('BHMS Student'), true);
  assert.equal(isCloudStudyWorkspace('Practitioner'), false);
  assert.equal(isCloudStudyWorkspace('Public'), false);
});

test('cloud workspace writes include the role partition and keep Firestore scope unchanged', () => {
  const provider = read('../src/context/StudyToolkitContext.tsx');
  assert.match(provider, /const nextScope = user \? `account:\$\{user\.uid\}:\$\{workspacePartition\}`/);
  assert.match(provider, /const cloudAccountUid = user && workspacePartition === 'bhms-student' \? user\.uid : null/);
  assert.match(provider, /scopedSyncBaseStorageKey\(`account:\$\{uid\}:\$\{workspacePartition\}`\)/);
  assert.match(provider, /\}, \[workspacePartition\]\);/);
});

test('CBDC, crash-course and native mastery/streak stores use audience-scoped keys', () => {
  const cbdc = read('../src/pages/CbdcSyllabus.tsx');
  const crashCourse = read('../src/pages/FirstBhmsCrashCourse.tsx');
  const native = read('../src/native-app/NativeLearningApp.tsx');
  const nativeSync = read('../src/native-app/nativeProgressSync.ts');
  const nativePlanner = read('../src/native-app/NativeStudyPlanner.tsx');
  assert.match(cbdc, /studyWorkspaceStorageKey\('cbdc_completed_topics', workspacePartition\)/);
  assert.match(crashCourse, /studyWorkspaceStorageKey\(crashCourseProgressKeys\.completed, workspacePartition\)/);
  assert.match(native, /curiva-native:\$\{workspaceAudience\}:\$\{key\}/);
  assert.match(native, /recordStudyDay\(nativeProgressKey\('study-days'\)\)/);
  assert.match(nativePlanner, /curiva-native:\$\{workspaceName\}:study-plan/);
  assert.match(nativePlanner, /audience === 'student' \? 'curiva-native-study-plan' : undefined/);
  assert.match(nativeSync, /if \(uid && audience === 'student'\)/);
  assert.match(nativeSync, /const lockKey = audience === 'student' \? owner/);
});


test('Anatomy, Physiology, FMT and profile dashboard mastery use the active workspace partition', () => {
  const anatomy = read('../src/pages/AnatomyLibrary.tsx');
  const anatomyDetail = read('../src/pages/AnatomyTopicDetail.tsx');
  const physiology = read('../src/pages/PhysiologyLibrary.tsx');
  const physiologyDetail = read('../src/pages/PhysiologyTopicDetail.tsx');
  const fmt = read('../src/pages/FmtLibrary.tsx');
  const fmtDetail = read('../src/pages/FmtTopicDetail.tsx');
  const dashboard = read('../src/components/ProfileDashboard.tsx');

  for (const source of [anatomy, anatomyDetail]) {
    assert.match(source, /readStudyWorkspaceValue\('curiva_anatomy_progress', workspacePartition\)/);
    assert.match(source, /writeStudyWorkspaceValue\('curiva_anatomy_progress', workspacePartition/);
  }
  for (const source of [physiology, physiologyDetail]) {
    assert.match(source, /readStudyWorkspaceValue\('curiva_physiology_progress', workspacePartition\)/);
    assert.match(source, /writeStudyWorkspaceValue\('curiva_physiology_progress', workspacePartition/);
  }
  for (const source of [fmt, fmtDetail]) {
    assert.match(source, /readStudyWorkspaceValue\('curiva_fmt_completed', workspacePartition\)/);
    assert.match(source, /readStudyWorkspaceValue\('curiva_fmt_bookmarks', workspacePartition\)/);
  }
  assert.match(fmt, /writeStudyWorkspaceValue\('curiva_fmt_bookmarks', workspacePartition/);
  assert.match(fmtDetail, /writeStudyWorkspaceValue\('curiva_fmt_completed', workspacePartition/);
  assert.match(fmtDetail, /writeStudyWorkspaceValue\('curiva_fmt_bookmarks', workspacePartition/);
  assert.match(dashboard, /readStudyWorkspaceValue\('curiva_study_progress_v1', workspacePartition\)/);
  assert.match(dashboard, /writeStudyWorkspaceValue\('curiva_study_progress_v1', workspacePartition/);
  const notesWidget = dashboard.slice(dashboard.indexOf('function StudentNotesWidget'), dashboard.indexOf('// 7. Knowledge DNA Widget'));
  assert.doesNotMatch(notesWidget, /readStudyWorkspaceValue|writeStudyWorkspaceValue|localStorage\.setItem/);
  assert.match(notesWidget, /Temporary notes stay in this open dashboard view only/);
  assert.match(notesWidget, /localStorage\.removeItem/);
});


test('workspace storage accepts only bounded catalogue IDs or numeric mastery percentages', () => {
  assert.equal(
    normalizeStudyWorkspaceProgressValue('curiva_anatomy_progress', JSON.stringify(['wrist-joint', 'radius-01'])),
    JSON.stringify(['wrist-joint', 'radius-01']),
  );
  assert.equal(
    normalizeStudyWorkspaceProgressValue('curiva_anatomy_progress', JSON.stringify(['wrist-joint', 'wrist-joint'])),
    JSON.stringify(['wrist-joint']),
  );
  assert.equal(normalizeStudyWorkspaceProgressValue('curiva_anatomy_progress', JSON.stringify(['Patient case: John Doe'])), null);
  assert.equal(normalizeStudyWorkspaceProgressValue('curiva_anatomy_progress', JSON.stringify(['john@example.com'])), null);
  assert.equal(normalizeStudyWorkspaceProgressValue('curiva_anatomy_progress', JSON.stringify(['9876543210'])), null);
  assert.equal(normalizeStudyWorkspaceProgressValue('curiva_anatomy_progress', '"free text note"'), null);
  assert.equal(normalizeStudyWorkspaceProgressValue('curiva_study_progress_v1', '75'), '75');
  assert.equal(normalizeStudyWorkspaceProgressValue('curiva_study_progress_v1', '101'), null);
  assert.equal(normalizeStudyWorkspaceProgressValue('curiva_study_progress_v1', 'patient detail'), null);
});
