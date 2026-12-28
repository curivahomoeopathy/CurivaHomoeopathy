import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const app = read('../src/App.tsx');
const header = read('../src/components/Header.tsx');
const navConfig = read('../src/navigation/navigationConfig.ts');
const breadcrumbs = read('../src/components/Breadcrumbs.tsx');
const styles = read('../src/index.css');
const notice = read('../src/components/MedicalDisclaimerModal.tsx');

test('all routes share exactly one application header, breadcrumb, and footer shell', () => {
  assert.equal([...app.matchAll(/<Header \/>/g)].length, 1);
  assert.equal([...app.matchAll(/<Breadcrumbs \/>/g)].length, 1);
  assert.equal([...app.matchAll(/<Footer \/>/g)].length, 1);
  assert.match(app, /overflow-x-clip/);
  assert.match(app, /curiva-shell-container/);
  assert.match(read('../src/index.css'), /overflow-x-clip w-full/);
  assert.doesNotMatch(read('../src/index.css'), /overflow-x-hidden w-full/);
});

test('desktop and mobile navigation use one config and closed-by-default disclosure panels', () => {
  assert.match(header, /import \{ navigationGroups/);
  assert.match(header, /navigationGroups\.map/);
  assert.doesNotMatch(header, /const navigation\s*:/);
  assert.match(navConfig, /export const navigationGroups/);
  assert.match(header, /const \[openMenu, setOpenMenu\] = useState<string \| null>\(null\)/);
  assert.match(header, /const \[mobileGroup, setMobileGroup\] = useState<string \| null>\(null\)/);
  assert.match(header, /const \[mobileOpen, setMobileOpen\] = useState\(false\)/);
  assert.match(header, /aria-controls=\{panelId\}/);
  assert.match(header, /aria-controls=\{`curiva-mobile-panel-/);
  assert.match(header, /hidden=\{!expanded\}/);
  assert.match(header, /id="curiva-mobile-navigation"/);
  assert.match(header, /hidden=\{!mobileOpen\}/);
  assert.doesNotMatch(header, /\{mobileOpen && \(/);
  assert.doesNotMatch(header, /onMouseEnter=|onMouseLeave=/);
});

test('disclosure navigation closes on Escape, outside interaction, and route changes', () => {
  assert.match(header, /event\.key !== 'Escape'/);
  assert.match(header, /addEventListener\('pointerdown'/);
  assert.match(header, /addEventListener\('focusin'/);
  assert.match(header, /setMobileOpen\(false\);\s*setMobileGroup\(null\);/);
  assert.match(header, /onClick=\{\(\) => setMobileOpen\(false\)\}/);
  assert.match(header, /document\.body\.style\.overflow = 'hidden'/);
});

test('route components do not render a second copy of the global breadcrumb', () => {
  const pages = [
    '../src/pages/FmtLibrary.tsx',
    '../src/pages/FmtModuleDetail.tsx',
    '../src/pages/FmtContentTracker.tsx',
    '../src/pages/FmtComparisonDetail.tsx',
    '../src/pages/FmtTopicDetail.tsx',
    '../src/pages/SecondBhmsPortal.tsx',
    '../src/pages/CbdcSyllabus.tsx',
    '../src/pages/DiseaseCategoryPage.tsx',
    '../src/pages/DiseaseDirectory.tsx',
    '../src/pages/DiseasePage.tsx'
  ];
  for (const path of pages) {
    const source = read(path);
    assert.doesNotMatch(source, /import Breadcrumbs/);
    assert.doesNotMatch(source, /<Breadcrumbs \/>/);
  }
  assert.match(breadcrumbs, /location\.pathname\.startsWith\('\/read\/'\)/);
  assert.match(breadcrumbs, /location\.pathname\.startsWith\('\/physiology\/'\)/);
});

test('shell layout tokens preserve container rhythm, sticky offsets and a defined layer scale', () => {
  assert.match(styles, /--curiva-header-height:/);
  assert.match(styles, /--curiva-container-max:/);
  assert.match(styles, /--curiva-sidebar-width:/);
  assert.match(styles, /--curiva-z-sticky-toc:/);
  assert.match(styles, /--curiva-z-header:/);
  assert.match(styles, /--curiva-z-dropdown:/);
  assert.match(notice, /curiva-layout-notice/);
  assert.match(styles, /scroll-padding-top: calc\(var\(--curiva-header-height\)/);
  assert.match(styles, /\.curiva-desktop-nav-panel[\s\S]*max-height:/);
});

test('sticky topic and clinical navigation clears the shared header and collapses on mobile', () => {
  const condition = read('../src/pages/ConditionDetail.tsx');
  const anatomy = read('../src/pages/AnatomyTopicDetail.tsx');
  const diseasePage = read('../src/pages/DiseasePage.tsx');
  const diseaseToc = read('../src/components/disease-page/DiseaseTOC.tsx');
  assert.match(condition, /curiva-sticky-panel/);
  assert.match(condition, /<details className="mb-8[\s\S]*lg:hidden/);
  assert.match(anatomy, /curiva-sticky-panel/);
  assert.match(diseasePage, /<DiseaseTOC mobileOnly \/>/);
  assert.match(diseasePage, /<DiseaseTOC desktopOnly \/>/);
  assert.match(diseaseToc, /<details className="mb-6[\s\S]*lg:hidden/);
  assert.match(styles, /top: calc\(var\(--curiva-header-height\) \+ 1\.5rem\)/);
  assert.match(styles, /@media \(max-width: 1023px\)[\s\S]*\.curiva-sticky-panel[\s\S]*position: static/s);
});
test('disease data errors remain inside the shared shell with retry and fallback navigation', () => {
  const diseasePage = read('../src/pages/DiseasePage.tsx');
  const diseaseCategory = read('../src/pages/DiseaseCategoryPage.tsx');
  for (const source of [diseasePage, diseaseCategory]) {
    assert.match(source, /role="alert"/);
    assert.match(source, /Technical details/);
    assert.match(source, /Retry loading this (guide|section)/);
  }
  assert.match(diseasePage, /to="\/disease-hub"/);
  assert.match(diseaseCategory, /to="\/disease-hub\/directory"/);
});
test('metadata labels, badges and values have wrapping behaviour on narrow layouts', () => {
  const glance = read('../src/components/disease-page/AtAGlance.tsx');
  const dna = read('../src/components/KnowledgeDNA.tsx');
  const anatomy = read('../src/pages/AnatomyLibrary.tsx');
  assert.match(glance, /<dt className=/);
  assert.match(glance, /<dd className="break-words/);
  assert.equal((dna.match(/gap-x-2 gap-y-1/g) || []).length, 3);
  assert.match(anatomy, /flex min-w-0 flex-wrap items-center gap-2 pr-12/);
  assert.match(anatomy, /max-w-full break-words/);
});

test('desktop dropdown navigation keeps its natural width and readable menu spacing', () => {
  assert.match(header, /className="curiva-primary-nav ml-3 hidden items-center gap-1 lg:flex"/);
  assert.match(header, /<span className="min-w-0 break-words">\{item\.label\}<\/span>/);
  assert.match(styles, /\.curiva-primary-nav\s*\{[^}]*width:\s*auto;[^}]*flex:\s*0 0 auto;/s);
  assert.match(styles, /\.curiva-desktop-nav-panel\s*\{[^}]*width:\s*min\(36rem, calc\(100vw - 2rem\)\)[^}]*min-width:\s*min\(28rem, calc\(100vw - 2rem\)\)/s);
  assert.match(styles, /\.curiva-primary-nav > div:last-child > \.curiva-desktop-nav-panel\s*\{[^}]*right:\s*0;[^}]*left:\s*auto;/s);
});
