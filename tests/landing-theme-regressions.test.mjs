import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const home = read('../src/pages/CurivaHome.tsx');
const app = read('../src/App.tsx');
const footer = read('../src/components/Footer.tsx');
const indexHtml = read('../index.html');
const themeInit = read('../public/theme-init.js');
const themeContext = read('../src/context/ThemeContext.tsx');
const bootCss = read('../public/boot.css');
const themeToggle = read('../src/components/ThemeToggle.tsx');

test('patient question shortcut opens the existing FAQ page rather than the academic subjects index', () => {
  assert.match(home, /title: 'Common questions'[\s\S]*?href: '\/faq'/);
  assert.match(app, /path="\/ask-Homoeopath" element=\{<Navigate to="\/faq" replace \/>\}/);
  assert.match(app, /path="\/ask-expert" element=\{<Navigate to="\/faq" replace \/>\}/);
});

test('five homepage shortcuts are arranged as a centered three-plus-two desktop grid', () => {
  assert.match(home, /dashboard\.features\.length === 5 \? 'xl:grid-cols-6' : 'xl:grid-cols-4'/);
  assert.match(home, /xl:col-start-2/);
  assert.match(home, /xl:col-start-4/);
  assert.match(home, /xl:col-span-2/);
});

test('the homepage does not render a second local footer before the shared site footer', () => {
  assert.doesNotMatch(home, /<footer className="mt-12 flex flex-col/);
  assert.match(app, /<Footer \/>/);
});

test('global footer uses valid integer grid spans and readable link typography', () => {
  assert.doesNotMatch(footer, /lg:col-span-2\.5/);
  assert.match(footer, /columnClass: 'lg:col-span-2'/);
  assert.match(footer, /columnClass: 'lg:col-span-3'/);
  assert.match(footer, /text-sm font-medium leading-6 font-sans/);
  assert.match(footer, /<details className="group rounded-2xl[^>]*md:hidden">/);
  assert.match(footer, /<summary className="flex min-h-14 cursor-pointer/);
  assert.match(footer, /<div className="hidden space-y-5 md:block">/);
  assert.doesNotMatch(footer, /clinical-grade intelligence tools|Built with Clinical Intelligence/);
  assert.match(footer, /Built for clinical learning/);
});

test('favicon uses the compressed app icon rather than the large legacy logo JPEG', () => {
  assert.match(indexHtml, /rel="icon" type="image\/jpeg" href="\/app_icon\.jpg"/);
  assert.doesNotMatch(indexHtml, /rel="icon"[^>]+curiva_logo\.jpg/);
});

test('early theme bootstrap and React context use the same system-preference fallback', () => {
  assert.match(themeInit, /matchMedia\('\(prefers-color-scheme: dark\)'\)/);
  assert.match(themeContext, /matchMedia\('\(prefers-color-scheme: dark\)'\)/);
  assert.doesNotMatch(themeInit, /getHours\(\)|hour >=/);
  assert.match(themeInit, /localStorage\.getItem\('theme'\)[\s\S]*?catch/);
  assert.match(themeContext, /function readStoredTheme\(\)[\s\S]*?catch/);
  assert.match(themeContext, /function persistTheme\([\s\S]*?catch/);
});

test('boot screen follows dark mode and retains reduced-motion handling', () => {
  assert.match(bootCss, /:root\[data-theme="dark"\] #curiva-boot-screen/);
  assert.match(bootCss, /prefers-reduced-motion:reduce/);
});

test('theme toggle exposes the current state and names the next action', () => {
  assert.match(themeToggle, /aria-pressed=\{theme === 'dark'\}/);
  assert.match(themeToggle, /Switch to light theme/);
  assert.match(themeToggle, /Switch to dark theme/);
});

test('mobile footer sections are native accessible disclosures while desktop keeps open columns', () => {
  assert.match(footer, /<details className="group rounded-2xl[^>]*md:hidden">/);
  assert.match(footer, /<summary className="flex min-h-14 cursor-pointer/);
  assert.match(footer, /<div className="hidden space-y-5 md:block">/);
  assert.match(footer, /group-open:rotate-180/);
  assert.match(footer, /focus-visible:outline-2/);
  assert.match(footer, /aria-hidden="true"/);
  assert.match(footer, /text-sm font-medium leading-6 font-sans/);
});
