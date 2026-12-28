import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const header = readFileSync(new URL('../src/components/Header.tsx', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
const navigation = readFileSync(new URL('../src/navigation/navigationConfig.ts', import.meta.url), 'utf8');
const breadcrumbs = readFileSync(new URL('../src/components/Breadcrumbs.tsx', import.meta.url), 'utf8');
const loaders = readFileSync(new URL('../src/components/LoadingStates.tsx', import.meta.url), 'utf8');
const fmtNavigation = readFileSync(new URL('../src/components/FmtBottomNav.tsx', import.meta.url), 'utf8');
const authButton = readFileSync(new URL('../src/components/AuthButton.tsx', import.meta.url), 'utf8');
const profileSwitch = readFileSync(new URL('../src/components/ProfileSwitch.tsx', import.meta.url), 'utf8');
const catalogue = readFileSync(new URL('../src/data/resources.ts', import.meta.url), 'utf8');
const organonHub = readFileSync(new URL('../src/pages/OrganonCurriculumHub.tsx', import.meta.url), 'utf8');
const curivaHome = readFileSync(new URL('../src/pages/CurivaHome.tsx', import.meta.url), 'utf8');
const capacitorConfig = readFileSync(new URL('../capacitor.config.ts', import.meta.url), 'utf8');
const serverSource = readFileSync(new URL('../server.ts', import.meta.url), 'utf8');

const routePathList = [...app.matchAll(/<Route\s+path=["']([^"']+)["']/g)].map(match => match[1]);
const routePaths = new Set(routePathList);
const navigationTargets = [
  ...navigation.matchAll(/\bto:\s*['"]([^'"]+)['"]/g),
]
  .map(match => match[1])
  .filter(target => target.startsWith('/') && !target.includes(':') && !target.includes('#'));
const missingRoutes = [...new Set(navigationTargets)].filter(target => !routePaths.has(target));

test('App route declarations are unique before Set normalization', () => {
  const duplicates = routePathList.filter((route, index) => routePathList.indexOf(route) !== index);
  assert.deepEqual(duplicates, []);
});

test('all shared navigation destinations resolve to an App route', () => {
  assert.deepEqual(missingRoutes, []);
});

test('desktop header and mobile drawer use separate responsive layouts', () => {
  assert.match(header, /hidden items-center gap-1 lg:flex/);
  assert.match(header, /fixed inset-0 z-\[var\(--curiva-z-backdrop\)\].*lg:hidden/s);
  assert.match(header, /aria-expanded=\{mobileOpen\}/);
  assert.match(header, /role="dialog"/);
  assert.match(header, /aria-modal=\{mobileOpen\}/);
  assert.match(header, /aria-controls="curiva-mobile-navigation"/);
  assert.doesNotMatch(header, /width:\s*'1200px'|width:\s*'1000px'|width:\s*'0px'/);
});

test('desktop navigation is a click-controlled accessible disclosure with responsive link cards', () => {
  const desktopMenuStart = header.indexOf('navigationGroups.map((group) => {');
  const desktopMenuEnd = header.indexOf('</nav>', desktopMenuStart);
  const desktopMenu = header.slice(desktopMenuStart, desktopMenuEnd);
  assert.match(desktopMenu, /role="region" aria-labelledby=\{triggerId\}/);
  assert.match(desktopMenu, /curiva-desktop-nav-panel/);
  assert.match(desktopMenu, /aria-controls=\{panelId\}/);
  assert.match(desktopMenu, /onClick=\{\(\) => setOpenMenu\(expanded \? null : group\.label\)\}/);
  assert.match(desktopMenu, /hidden=\{!expanded\}/);
  assert.match(desktopMenu, /grid grid-cols-2 gap-2/);
  assert.match(desktopMenu, /group\.items\.map/);
  assert.doesNotMatch(desktopMenu, /onMouseEnter=|onMouseLeave=/);
});

test('mobile drawer traps focus, closes on Escape and restores focus', () => {
  assert.match(header, /role="dialog"/);
  assert.match(header, /aria-modal=\{mobileOpen\}/);
  assert.match(header, /event\.key === 'Escape'/);
  assert.match(header, /querySelectorAll<HTMLElement>/);
  assert.match(header, /event\.key !== 'Tab'/);
  assert.match(header, /document\.body\.style\.overflow = 'hidden'/);
  assert.match(header, /previouslyFocused\?\.focus\(\)/);
  assert.match(header, /ref=\{mobileDialogRef\}/);
});

test('desktop and mobile search forms share the same navigation action', () => {
  assert.equal((header.match(/role="search"/g) || []).length, 2);
  assert.match(header, /id="curiva-search"/);
  assert.match(header, /id="curiva-mobile-search"/);
  assert.match(header, /const submitSearch =/);
  assert.match(header, /navigate\('\/articles\?search='/);
});

test('mobile navigation drawer exposes the current learning sections from shared config', () => {
  for (const label of ['Learn', 'Practice', 'Library', 'Guidance']) {
    assert.ok(navigation.includes("label: '" + label + "'"), 'missing mobile section: ' + label);
  }
  assert.match(header, /aria-label="Navigation menu"/);
  assert.match(header, /aria-controls=\{`curiva-mobile-panel-/);
  assert.match(header, /hidden=\{!expanded\}/);
});

test('FMT bottom navigation exposes its five current destinations', () => {
  for (const label of ['Home', 'Learn', 'Search', 'Revision', 'More']) {
    assert.ok(fmtNavigation.includes("label: '" + label + "'") || fmtNavigation.includes('>' + label + '</span>'), 'missing FMT destination: ' + label);
  }
  assert.match(fmtNavigation, /aria-label="FMT mobile navigation"/);
  assert.match(fmtNavigation, /aria-label="Open more FMT options"/);
});

test('breadcrumbs identify the current page without linking to itself', () => {
  assert.match(breadcrumbs, /aria-current="page"/);
  assert.match(breadcrumbs, /\{last \? \(/);
});

test('route fallback is an accessible skeleton without simulated progress', () => {
  assert.match(loaders, /role="status"/);
  assert.match(loaders, /aria-live="polite"/);
  assert.match(loaders, /aria-busy="true"/);
  assert.match(loaders, /curiva-shimmer/);
  assert.doesNotMatch(loaders, /[0-9]{1,3}%|estimated time/i);
  assert.match(app, /RouteLoadingScreen/);
  assert.doesNotMatch(app, /initiallyLoading|setInitiallyLoading/);
});

test('startup and route loading share the fresh, reduced-motion-aware loading treatment', () => {
  const bootCss = readFileSync(new URL('../public/boot.css', import.meta.url), 'utf8');
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const main = readFileSync(new URL('../src/main.tsx', import.meta.url), 'utf8');
  assert.match(bootCss, /prefers-reduced-motion:reduce/);
  assert.match(bootCss, /curiva-boot-track/);
  assert.match(html, /curiva-boot-status/);
  assert.match(main, /showBootError/);
  assert.match(main, /Reload Curiva/);
});

test('account access and authorized profile switching remain available', () => {
  assert.match(header, /import AuthButton from '\.\/AuthButton'/);
  assert.match(header, /<AuthButton \/>/);
  assert.match(header, /<AuthButton isMobile/);
  assert.match(authButton, /to="\/auth"/);
  assert.match(authButton, /to="\/profile"/);
  assert.match(profileSwitch, /authorizedRoles\.includes/);
  assert.match(profileSwitch, /setCurrentRole\(role\)/);
});

test('FMT More opens an accessible panel with Escape and focus handling', () => {
  assert.match(fmtNavigation, /onClick=\{\(\) => setMoreOpen\(true\)\}/);
  assert.match(fmtNavigation, /role="dialog"/);
  assert.match(fmtNavigation, /aria-modal="true"/);
  assert.match(fmtNavigation, /event\.key === 'Escape'/);
  assert.match(fmtNavigation, /querySelectorAll<HTMLElement>/);
  assert.match(fmtNavigation, /previouslyFocused\?\.focus\(\)/);
  for (const destination of ['/fmt/viva', '/fmt/mcq', '/student-resources', '/library']) {
    assert.ok(fmtNavigation.includes(destination), 'missing FMT More destination: ' + destination);
  }
});

test('Organon exposes a hub, four year-specific subject pages and a separate legacy reader', () => {
  for (const route of [
    '/organon-philosophy',
    '/organon/1st-bhms',
    '/organon/2nd-bhms',
    '/organon/3rd-bhms',
    '/organon/4th-bhms',
    '/organon-library'
  ]) {
    assert.ok(routePaths.has(route), 'missing Organon route: ' + route);
  }
  assert.match(app, /OrganonCurriculumHub/);
  assert.match(app, /OrganonYearPage yearSlug="1st-bhms"/);
  assert.match(app, /OrganonYearPage yearSlug="2nd-bhms"/);
  assert.match(app, /OrganonYearPage yearSlug="3rd-bhms"/);
  assert.match(app, /OrganonYearPage yearSlug="4th-bhms"/);
});

test('download URLs do not leak into the public resource catalogue', () => {
  assert.doesNotMatch(catalogue, /drive\.google\.com|fileUrl\s*:/);
});

test('Organon hub provides cross-year topic search, progress overview and direct study actions', () => {
  assert.match(organonHub, /searchOrganonCurriculum\(query\)/);
  assert.match(organonHub, /type="search"/);
  assert.match(organonHub, /aria-live="polite"/);
  assert.match(organonHub, /getOrganonProgressStorageKey/);
  assert.match(organonHub, /mode: 'flashcards'/);
  assert.match(organonHub, /mode: 'quiz'/);
  assert.match(organonHub, /Open official NCH curriculum PDF/);
});

test('BHMS student homepage links directly to the Organon year-wise portal', () => {
  assert.match(curivaHome, /title: 'Organon year-wise study'/);
  assert.match(curivaHome, /href: '\/organon-philosophy'/);
});


test('Capacitor config imports its CLI config contract as a type only', () => {
  assert.match(capacitorConfig, /^import type \{ CapacitorConfig \} from '@capacitor\/cli';/);
});

test('serverless Express app does not register the desktop SPA fallback', () => {
  assert.match(serverSource, /else if \(!isServerlessRuntime\) \{[\s\S]*?app\.get\("\/\{\*splat\}"[\s\S]*?\n  \}/);
  assert.doesNotMatch(serverSource, /app\.get\("\*"\s*,/);
});


const footer = readFileSync(new URL('../src/components/Footer.tsx', import.meta.url), 'utf8');

test('every internal footer destination resolves to a declared application route', () => {
  const footerTargets = [...footer.matchAll(/\bto:\s*['"]([^'"]+)['"]/g)]
    .map((match) => match[1])
    .filter((target) => target.startsWith('/'));
  assert.equal(footerTargets.length, 26, 'all configured academic and legal footer links must be checked');
  const missingFooterTargets = [...new Set(footerTargets)].filter((target) => !routePaths.has(target));
  assert.deepEqual(missingFooterTargets, []);
});

test('every homepage workspace shortcut destination resolves to a declared application route', () => {
  const featureTargets = [...curivaHome.matchAll(/href:\s*['"]([^'"]+)['"]/g)]
    .map((match) => match[1])
    .filter((target) => target.startsWith('/'));
  const missingFeatureTargets = [...new Set(featureTargets)].filter((target) => !routePaths.has(target));
  assert.deepEqual(missingFeatureTargets, []);
});


const myStudyPage = readFileSync(new URL('../src/pages/MyStudy.tsx', import.meta.url), 'utf8');
const studyToolkitPage = readFileSync(new URL('../src/pages/StudyToolkit.tsx', import.meta.url), 'utf8');

test('Examination Centre is discoverable from the primary practice and study-toolkit routes', () => {
  assert.ok(routePaths.has('/exam-centre'), 'Exam Centre route must be declared');
  assert.ok(routePaths.has('/exams'), 'short Exam Centre alias must redirect');
  assert.match(app, /const ExamCentre = lazyLoad\(\(\) => import\('\.\/pages\/ExamCentre'\)\)/);
  assert.match(app, /<Route path="\/exam-centre" element=\{<PageWrapper><ExamCentre \/><\/PageWrapper>\} \/>/);
  assert.match(navigation, /label: 'Exam Centre'/);
  assert.match(navigation, /to: '\/exam-centre'/);
  assert.match(navigation, /to: '\/exam-centre'/);
  assert.match(studyToolkitPage, /to="\/exam-centre"/);
  assert.match(footer, /to: '\/exam-centre'/);
});

test('My Study is a declared page and is placed in desktop, mobile and account navigation', () => {
  assert.ok(routePaths.has('/my-study'), 'My Study route must be declared');
  assert.match(app, /const MyStudy = lazyLoad\(\(\) => import\('\.\/pages\/MyStudy'\)\)/);
  assert.match(app, /<Route path="\/my-study" element=\{<PageWrapper><MyStudy \/><\/PageWrapper>\} \/>/);
  assert.match(navigation, /label: 'My Study'/);
  assert.match(header, /to="\/my-study"/);
  assert.match(authButton, /to="\/my-study"/);
  assert.match(studyToolkitPage, /to="\/my-study"/);
});

test('My Study exposes explicit sync state, data export, account clearing and the patient-data boundary', () => {
  assert.match(myStudyPage, /syncStatus/);
  assert.match(myStudyPage, /Export my data/);
  assert.match(myStudyPage, /clearWorkspace/);
  assert.match(myStudyPage, /patient names, contact details, record numbers/);
  assert.match(myStudyPage, /state=\{\{ from: '\/my-study' \}\}/);
});
