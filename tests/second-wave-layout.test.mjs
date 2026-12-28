import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const rootCss = read('../src/index.css');
const guards = read('../src/styles/second-wave-guards.css');
const accordion = read('../src/components/ui/Accordion.tsx');
const homeAccordion = read('../src/components/home/AccordionSection.tsx');
const header = read('../src/components/Header.tsx');
const learningSidebar = read('../src/components/LearningSidebar.tsx');
const diseaseToc = read('../src/components/disease-page/DiseaseTOC.tsx');
const diseasePage = read('../src/pages/DiseasePage.tsx');
const flashcards = read('../src/pages/FlashcardsPage.tsx');
const floating = read('../src/components/FloatingQuickActions.tsx');
const scrollTop = read('../src/components/ScrollToTop.tsx');
const fmtBottomNav = read('../src/components/FmtBottomNav.tsx');
const pwaBanner = read('../src/components/PWAInstallBanner.tsx');
const postDetail = read('../src/components/PostDetail.tsx');
const roleModal = read('../src/components/RoleOnboardingModal.tsx');
const remedyDetail = read('../src/pages/RemedyDetail.tsx');
const hairFallGuide = read('../src/pages/HairFallGuide.tsx');
const shareButton = read('../src/components/ShareButton.tsx');
const quickReference = read('../src/components/StudyQuickReferenceModal.tsx');
const materiaSearch = read('../src/components/MateriaMedicaSearch.tsx');
const nativeOverrides = read('../src/native-app/native-v2.css');
const nativeLearningStyles = read('../src/native-app/native-learning.css');
const designSystemStyles = read('../src/styles/curiva-design-system.css');

test('legacy global sizing resets no longer constrain nav, root, media or tables', () => {
  assert.doesNotMatch(rootCss, /section,\s*main,\s*article,\s*aside,\s*nav,\s*footer\s*\{[^}]*?(?<!-)width:\s*100%/s);
  assert.doesNotMatch(rootCss, /#root\s*\{[^}]*overflow-x:\s*hidden/s);
  assert.doesNotMatch(rootCss, /min-width:\s*(?:600|500)px/);
  assert.match(rootCss, /@layer theme-overrides/);
  assert.match(rootCss, /@layer theme, base, components, utilities, theme-overrides/);
});

test('shared and native component styles use scoped layers without important arms races', () => {
  assert.doesNotMatch(rootCss, /!important/);
  assert.doesNotMatch(guards, /!important/);
  assert.doesNotMatch(nativeOverrides, /!important/);
  assert.match(designSystemStyles, /@layer theme/);
  assert.match(designSystemStyles, /@layer components/);
  assert.match(designSystemStyles, /@layer theme-overrides/);
  assert.doesNotMatch(designSystemStyles, /!important/);

  const flashcardRules = nativeLearningStyles.slice(
    nativeLearningStyles.indexOf('.native-flashcard-count'),
    nativeLearningStyles.indexOf('.native-bottom-nav'),
  );
  assert.doesNotMatch(flashcardRules, /!important/);
  const reducedMotion = nativeLearningStyles.slice(nativeLearningStyles.indexOf('@media (prefers-reduced-motion: reduce)'));
  assert.match(reducedMotion, /animation-duration: \.01ms !important/);
});

test('second-wave CSS layers embed containment, safe media sizing and print content rules', () => {
  assert.match(guards, /@layer base/);
  assert.match(guards, /@layer components/);
  assert.match(guards, /contain:\s*layout style/);
  assert.match(guards, /aspect-ratio:\s*4 \/ 3/);
  assert.match(guards, /object-fit:\s*cover/);
  assert.match(guards, /table-layout:\s*fixed/);
  assert.match(guards, /@media print[\s\S]*main\s*\{[\s\S]*visibility:\s*visible/s);
  assert.match(guards, /main h1,[\s\S]*break-after:\s*avoid/);
  assert.match(guards, /size-adjust:/);
  assert.match(guards, /ascent-override:/);
  assert.match(guards, /descent-override:/);
  assert.match(guards, /100svh[\s\S]*100dvh/);
});

test('primary header and mobile learning trees collapse on browser Back and Forward', () => {
  for (const source of [header, learningSidebar]) {
    assert.match(source, /addEventListener\('popstate'/);
    assert.match(source, /removeEventListener\('popstate'/);
    assert.match(source, /addEventListener\('hashchange'/);
  }
  assert.match(header, /setOpenMenu\(null\)/);
  assert.match(header, /setMobileGroup\(null\)/);
  assert.match(learningSidebar, /setMobileExpanded\(false\)/);
  assert.match(learningSidebar, /onClick=\{\(\) => setMobileExpanded\(false\)\}/);
});

test('accordion branches follow active hash and browser history; disease pages offer collapse-all', () => {
  for (const source of [accordion, homeAccordion]) {
    assert.match(source, /addEventListener\('hashchange'/);
    assert.match(source, /addEventListener\('popstate'/);
    assert.match(source, /aria-expanded=\{isOpen\}/);
    assert.match(source, /aria-controls=\{panelId\}/);
  }
  assert.match(diseaseToc, /window\.location\.hash = id/);
  assert.match(diseasePage, /Collapse all sections/);
  assert.match(diseasePage, /id="definition"|id="epidemiology"/);
});

test('flashcards use an accessible flip button and hide inactive faces from focus', () => {
  assert.match(flashcards, /data-testid="flashcard-flip"/);
  assert.match(flashcards, /aria-pressed=\{isFlipped\}/);
  assert.match(flashcards, /aria-hidden=\{isFlipped\}/);
  assert.match(flashcards, /inert=\{isFlipped\}/);
  assert.match(flashcards, /inert=\{!isFlipped\}/);
  assert.match(flashcards, /aria-live="polite"/);
  assert.match(guards, /transform-style:\s*preserve-3d/);
  assert.match(guards, /-webkit-backface-visibility:\s*hidden/);
  assert.match(guards, /overflow-y:\s*auto/);
  assert.match(guards, /prefers-reduced-motion:\s*reduce/);
});

test('secondary floating prompts and modal overlays are excluded from print and use safe-area offsets', () => {
  assert.match(pwaBanner, /data-print-hide/);
  assert.match(pwaBanner, /curiva-safe-bottom-floating/);
  assert.match(postDetail, /data-print-hide/);
  assert.match(postDetail, /curiva-safe-bottom-floating/);
  assert.match(roleModal, /data-print-hide/);
  assert.match(remedyDetail, /curiva-safe-bottom-floating/);
  assert.match(remedyDetail, /data-print-hide/);
  assert.match(hairFallGuide, /curiva-safe-bottom-floating/);
  assert.match(hairFallGuide, /data-print-hide/);
  for (const source of [shareButton, quickReference, materiaSearch]) {
    assert.match(source, /data-print-hide/);
  }
  assert.match(guards, /\.curiva-safe-bottom-floating\s*\{\s*bottom:\s*var\(--curiva-bottom-clearance\)/);
});

test('floating actions do not duplicate back-to-top and mobile FMT dock receives safe-area targets', () => {
  assert.doesNotMatch(floating, /Back To Top Button/);
  assert.match(floating, /data-print-hide="" className="flex fixed z-40/);
  assert.doesNotMatch(floating, /hidden xl:flex fixed/);
  assert.match(scrollTop, /curiva-scroll-to-top/);
  assert.match(fmtBottomNav, /curiva-mobile-bottom-nav/);
  assert.match(fmtBottomNav, /data-print-hide/);
  assert.match(fmtBottomNav, /min-h-11/);
  assert.match(guards, /env\(safe-area-inset-bottom, 0px\)/);
  assert.match(guards, /\.curiva-mobile-bottom-nav\s*\{[\s\S]*height:\s*calc\(4rem \+ env\(safe-area-inset-bottom/s);
});
