import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const app = read('../src/App.tsx');
const rootCss = read('../src/index.css');
const premiumCss = read('../src/styles/premium-experience.css');
const header = read('../src/components/Header.tsx');
const icons = read('../src/constants/curivaIconRegistry.ts');
const components = read('../src/components/premium/PremiumComponents.tsx');

test('the shared premium layer is loaded after layout guards', () => {
  assert.match(rootCss, /premium-experience\.css/);
  assert.match(premiumCss, /--curiva-premium-forest/);
  assert.match(premiumCss, /--curiva-premium-jade/);
  assert.match(premiumCss, /--curiva-premium-gold/);
  assert.match(premiumCss, /curiva-premium-header/);
  assert.match(premiumCss, /curiva-premium-empty-state/);
});

test('shared page wrapper preserves responsive reader layout and main content has a skip target', () => {
  assert.match(app, /className=\{\`w-full max-w-full min-h-\[100dvh\]/);
  assert.match(app, /overflow-x-clip/);
  assert.match(app, /curiva-shell-container min-w-0 flex-grow/);
  assert.match(app, /href="#curiva-main-content"/);
  assert.match(app, /id="curiva-main-content"/);
});

test('navigation uses consistent section icons and has keyboard search access', () => {
  assert.match(header, /getNavigationItemIcon\(item\.label\)/);
  assert.match(header, /aria-keyshortcuts="Control\+K Meta\+K \/"/);
  assert.match(header, /handleSearchShortcut/);
  assert.match(header, /Search articles/);
  assert.match(icons, /navigationIconByLabel/);
  assert.match(icons, /'Materia Medica': Pill/);
  assert.match(icons, /'Exam Centre': ClipboardList/);
});

test('shared page components provide headers, section headings and useful empty states', () => {
  assert.match(components, /export function PremiumPageHeader/);
  assert.match(components, /export function PremiumSectionHeading/);
  assert.match(components, /export function PremiumEmptyState/);
  assert.match(components, /role="status"/);
  assert.match(components, /aria-hidden="true"/);
});

test('premium templates are applied to core learning, reference and assessment routes', () => {
  for (const path of [
    '../src/pages/CurivaHome.tsx',
    '../src/pages/AllSubjectsHub.tsx',
    '../src/pages/FirstBhmsPortal.tsx',
    '../src/pages/SecondBhmsPortal.tsx',
    '../src/pages/ThirdBhmsPortal.tsx',
    '../src/pages/FourthBhmsPortal.tsx',
    '../src/pages/AnatomyLibrary.tsx',
    '../src/pages/MateriaMedicaSubject.tsx',
    '../src/pages/RepertorySubject.tsx',
    '../src/pages/DiseaseHub.tsx',
    '../src/pages/FlashcardsPage.tsx',
    '../src/pages/ExamCentre.tsx',
    '../src/pages/MyStudy.tsx',
    '../src/pages/StudyToolkit.tsx',
    '../src/pages/FreeBookLibrary.tsx',
  ]) {
    assert.match(read(path), /curiva-premium-page/, path);
  }
});

test('the premium layer preserves visible focus, responsive controls and reduced-motion preferences', () => {
  assert.match(premiumCss, /:focus-visible/);
  assert.match(premiumCss, /min-height:\s*2\.75rem/);
  assert.match(premiumCss, /@media \(max-width: 767px\)/);
  assert.match(premiumCss, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(premiumCss, /@media print/);
});
