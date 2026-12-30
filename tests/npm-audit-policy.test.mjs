import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluateNpmAuditReport } from '../scripts/npm-audit-policy.mjs';

const report = (counts) => ({
  metadata: {
    vulnerabilities: {
      info: 0,
      low: 0,
      moderate: 0,
      high: 0,
      critical: 0,
      total: 0,
      ...counts,
    },
  },
});

test('npm audit policy allows zero findings and low/moderate findings', () => {
  assert.equal(evaluateNpmAuditReport(report({})).ok, true);
  assert.equal(evaluateNpmAuditReport(report({ low: 2, moderate: 1, total: 3 })).ok, true);
});

test('npm audit policy blocks high and critical findings', () => {
  const high = evaluateNpmAuditReport(report({ high: 1, total: 1 }));
  const critical = evaluateNpmAuditReport(report({ critical: 1, total: 1 }));

  assert.equal(high.ok, false);
  assert.match(high.reason, /high\/critical/);
  assert.equal(critical.ok, false);
  assert.match(critical.reason, /high\/critical/);
});

test('npm audit policy fails closed for malformed or incomplete reports', () => {
  assert.equal(evaluateNpmAuditReport(null).ok, false);
  assert.equal(evaluateNpmAuditReport({}).ok, false);
  assert.equal(evaluateNpmAuditReport({ error: { code: 'ECONNREFUSED' } }).ok, false);
  assert.equal(evaluateNpmAuditReport(report({ high: 'not-a-number' })).ok, false);
});
