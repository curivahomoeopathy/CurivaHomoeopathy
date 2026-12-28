import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const app = read('../src/App.tsx');
const footer = read('../src/components/Footer.tsx');
const portalSources = [
  '../src/pages/FirstBhmsPortal.tsx',
  '../src/pages/SecondBhmsPortal.tsx',
  '../src/pages/ThirdBhmsPortal.tsx',
  '../src/pages/FourthBhmsPortal.tsx',
].map(read);

const declaredRoutes = [...app.matchAll(/<Route\s+path=["']([^"']+)["']/g)]
  .map(match => match[1])
  .filter(path => path !== '*');

function routeMatches(routePattern, targetPath) {
  const pattern = routePattern.split('/').filter(Boolean);
  const target = targetPath.split('/').filter(Boolean);
  if (pattern.length !== target.length && pattern.at(-1) !== '*') return false;
  return pattern.every((segment, index) => {
    if (segment === '*') return true;
    if (segment.startsWith(':')) return Boolean(target[index]);
    return segment === target[index];
  });
}

function isDeclaredRoute(target) {
  const path = target.split(/[?#]/, 1)[0];
  return declaredRoutes.some(route => routeMatches(route, path));
}

function extractStaticTargets(source) {
  const objectTargets = [...source.matchAll(/\b(?:to|link):\s*['"]([^'"]+)['"]/g)]
    .map(match => match[1]);
  const jsxTargets = [...source.matchAll(/\bto=["']([^"']+)["']/g)]
    .map(match => match[1]);
  return [...new Set([...objectTargets, ...jsxTargets].filter(path => path.startsWith('/')))];
}

test('footer links resolve to declared routes, including supported dynamic paths', () => {
  const targets = extractStaticTargets(footer);
  const missing = targets.filter(target => !isDeclaredRoute(target));
  assert.deepEqual(missing, [], `Dead footer destinations: ${missing.join(', ')}`);
});

test('all four BHMS portal links resolve to declared routes', () => {
  const targets = [...new Set(portalSources.flatMap(extractStaticTargets))];
  const missing = targets.filter(target => !isDeclaredRoute(target));
  assert.deepEqual(missing, [], `Dead BHMS portal destinations: ${missing.join(', ')}`);
});

test('route manifest distinguishes the articles index from undeclared article detail URLs', () => {
  assert.equal(isDeclaredRoute('/articles'), true);
  assert.equal(isDeclaredRoute('/articles/example-article'), false);
  assert.equal(isDeclaredRoute('/read/example-article'), true);
});

test('requested responsive QA paths are backed by declared route patterns', () => {
  for (const target of [
    '/',
    '/portal/1st-bhms',
    '/portal/3rd-bhms',
    '/portal/4th-bhms',
    '/disease-hub/infectious/typhoid-fever',
    '/anatomy/wrist-joint',
    '/conditions/acidity',
    '/flashcards',
  ]) {
    assert.equal(isDeclaredRoute(target), true, `Missing route match for ${target}`);
  }
});
