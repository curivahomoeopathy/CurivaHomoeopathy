import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const styles = read('../src/index.css');
const secondWaveStyles = read('../src/styles/second-wave-guards.css');
const studyDock = read('../src/components/StudyToolkitDock.tsx');
const quickActions = read('../src/components/FloatingQuickActions.tsx');
const disclaimer = read('../src/components/MedicalDisclaimerModal.tsx');
const materiaSearch = read('../src/components/MateriaMedicaSearch.tsx');
const fmtNavigation = read('../src/components/FmtBottomNav.tsx');
const app = read('../src/App.tsx');
const anatomy = read('../src/pages/AnatomyTopicDetail.tsx');

test('persistent floating controls use safe-area-aware position tokens', () => {
  assert.match(styles, /--curiva-floating-safe-bottom:\s*env\(safe-area-inset-bottom, 0px\)/);
  assert.match(styles, /--curiva-study-dock-bottom:\s*calc\(var\(--curiva-floating-safe-bottom\) \+ 4\.75rem\)/);
  assert.match(styles, /--curiva-quick-actions-bottom:\s*calc\(var\(--curiva-floating-safe-bottom\) \+ 6rem\)/);
  assert.match(studyDock, /curiva-study-dock-position/);
  assert.match(quickActions, /curiva-quick-actions-position/);
  assert.match(styles, /\.curiva-study-dock-position\s*\{[^}]*bottom:\s*var\(--curiva-study-dock-bottom\)/s);
  assert.match(styles, /\.curiva-quick-actions-position\s*\{[^}]*bottom:\s*var\(--curiva-quick-actions-bottom\)/s);
  assert.match(materiaSearch, /curiva-materia-search-position/);
  assert.match(styles, /right: max\(11rem, calc\(var\(--curiva-floating-safe-right\) \+ 10rem\)\)/);
});

test('desktop timer and quick actions remain on separate rails, with reader controls available on mobile', () => {
  const desktopRules = styles.slice(styles.indexOf('@media (min-width: 1280px) {\n  :root {'));
  assert.match(desktopRules, /--curiva-study-dock-bottom:\s*calc\(var\(--curiva-floating-safe-bottom\) \+ 1\.5rem\)/);
  assert.match(desktopRules, /--curiva-quick-actions-bottom:\s*calc\(var\(--curiva-floating-safe-bottom\) \+ 6rem\)/);
  assert.match(desktopRules, /--curiva-disclaimer-bottom:\s*calc\(var\(--curiva-floating-safe-bottom\) \+ 10rem\)/);
  assert.match(quickActions, /curiva-quick-actions-position/);
  assert.match(quickActions, /className="flex fixed z-40/);
  assert.doesNotMatch(quickActions, /hidden xl:flex fixed/);
  assert.match(styles, /@media \(max-width: 1279px\) \{\s*\.curiva-quick-actions-position \{\s*left: max\(0\.75rem, var\(--curiva-floating-safe-left\)\);\s*right: auto;/s);
});

test('the educational-use notice is in normal document flow, not a floating rail', () => {
  assert.match(disclaimer, /<aside[\s\S]*role="region"/);
  assert.match(disclaimer, /curiva-layout-notice/);
  assert.match(disclaimer, /Dismiss/);
  assert.doesNotMatch(disclaimer, /fixed|sticky|z-\[/);
  assert.doesNotMatch(styles, /curiva-disclaimer-position|--curiva-disclaimer-bottom/);
});

test('desktop timer and quick actions occupy distinct vertical rails', () => {
  const desktopStart = styles.indexOf('@media (min-width: 1280px) {\n  :root {');
  assert.notEqual(desktopStart, -1);
  const desktopRules = styles.slice(desktopStart, styles.indexOf('@layer components', desktopStart));
  assert.match(desktopRules, /--curiva-study-dock-bottom:\s*calc\(var\(--curiva-floating-safe-bottom\) \+ 1\.5rem\)/);
  assert.match(desktopRules, /--curiva-quick-actions-bottom:\s*calc\(var\(--curiva-floating-safe-bottom\) \+ 6rem\)/);
  assert.match(quickActions, /data-print-hide="" className="flex fixed z-40/);
});

test('mobile bottom navigation reserves the home-indicator safe area', () => {
  assert.match(fmtNavigation, /curiva-mobile-bottom-nav/);
  assert.match(fmtNavigation, /fixed bottom-0 left-0 right-0 z-\[60\]/);
  assert.match(secondWaveStyles, /\.curiva-mobile-bottom-nav\s*\{[\s\S]*height:\s*calc\(4rem \+ env\(safe-area-inset-bottom, 0px\)\)/);
  assert.match(secondWaveStyles, /\.curiva-mobile-bottom-clearance\s*\{[\s\S]*padding-bottom:\s*calc\(var\(--curiva-mobile-dock-height\)/);
});

test('expanded drawers and dialogs layer above their triggers', () => {
  assert.match(quickActions, /fixed inset-0 z-\[115\]/);
  assert.match(quickActions, /z-\[120\].*flex h-\[100dvh\]/);
  assert.match(studyDock, /z-\[80\]/);
  assert.match(studyDock, /fixed inset-0 z-\[95\].*role="dialog"/);
  assert.match(studyDock, /fixed inset-0 z-\[110\]/);
});


test('the acknowledgement banner yields while the study controls panel is expanded', () => {
  assert.match(studyDock, /dataset\.curivaStudyPanelOpen = 'true'/);
  assert.match(studyDock, /delete document\.body\.dataset\.curivaStudyPanelOpen/);
  assert.match(styles, /body\[data-curiva-study-panel-open="true"\] \.curiva-disclaimer-position\s*\{[^}]*visibility:\s*hidden;[^}]*pointer-events:\s*none;/s);
});


test('shared page wrapper clips horizontal overflow without trapping sticky subject navigation', () => {
  assert.match(app, /overflow-x-clip/);
  assert.doesNotMatch(app, /overflow-x-hidden transition-all duration-300/);
});



test('the shared floating trigger wrapper closes before the drawer begins', () => {
  const expected = [
    '</motion.button>',
    '      </div>',
    '',
    '      {/* QUICK ACTIONS PANEL DRAWER */}',
  ].join(String.fromCharCode(10));
  assert.ok(quickActions.includes(expected));
});

test('Anatomy pinned topic navigator wrappers close before the legacy tabs section', () => {
  const expected = [
    '</nav>',
    '        </div>',
    '      </div>',
    '      {/* Tabs Navigation */}',
  ].join(String.fromCharCode(10));
  assert.ok(anatomy.includes(expected));
});
