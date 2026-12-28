import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const banner = readFileSync(new URL('../src/components/MedicalDisclaimerModal.tsx', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');

test('educational-use notice is compact and remains in document flow below the shared header', () => {
  assert.match(banner, /curiva-layout-notice/);
  assert.doesNotMatch(banner, /position:\s*fixed|className="[^"]*fixed/);
  assert.doesNotMatch(banner, /setTimeout|aria-modal|role="dialog"/);
  assert.ok(app.indexOf('<Header />') < app.indexOf('<MedicalDisclaimerModal />'));
  assert.ok(app.indexOf('<MedicalDisclaimerModal />') < app.indexOf('<Breadcrumbs />'));
});

test('notice remains dismissible with the existing persistent acknowledgement preference', () => {
  assert.match(banner, /localStorage\.getItem\(DISCLAIMER_STORAGE_KEY\) !== 'true'/);
  assert.match(banner, /localStorage\.setItem\(DISCLAIMER_STORAGE_KEY, 'true'\)/);
  assert.match(banner, /setIsVisible\(false\)/);
  assert.match(banner, />\s*Dismiss\s*</);
});

test('notice keeps concise medical-safety copy and a full disclaimer link', () => {
  assert.match(banner, /role="region"/);
  assert.match(banner, /aria-labelledby="medical-disclaimer-title"/);
  assert.match(banner, /aria-describedby="medical-disclaimer-description"/);
  assert.match(banner, /BHMS student-led learning resource/);
  assert.match(banner, /Do not use it for diagnosis or self-treatment/);
  assert.match(banner, /to="\/disclaimer"/);
});

test('shared notice is mounted once outside the keyed route tree', () => {
  const mountIndex = app.indexOf('<MedicalDisclaimerModal />');
  const routeTreeIndex = app.indexOf('<Routes location={location}');
  assert.notEqual(mountIndex, -1);
  assert.ok(routeTreeIndex > mountIndex);
  assert.equal([...app.matchAll(/<MedicalDisclaimerModal \/>/g)].length, 1);
});
