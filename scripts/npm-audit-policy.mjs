import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function numericCount(value) {
  const count = Number(value ?? 0);
  return Number.isFinite(count) && count >= 0 ? count : null;
}

/**
 * Fail closed when an npm audit report is missing/invalid or contains
 * high/critical findings. Low and moderate findings remain visible in logs
 * and can be handled through normal dependency maintenance.
 */
export function evaluateNpmAuditReport(report) {
  if (!report || typeof report !== 'object' || Array.isArray(report)) {
    return { ok: false, reason: 'Audit output is not a JSON object.' };
  }

  if (report.error) {
    return { ok: false, reason: 'npm audit returned an error; the dependency state could not be verified.' };
  }

  const raw = report.metadata?.vulnerabilities;
  if (!raw || typeof raw !== 'object') {
    return { ok: false, reason: 'Audit report is missing vulnerability summary metadata.' };
  }

  const counts = {
    info: numericCount(raw.info),
    low: numericCount(raw.low),
    moderate: numericCount(raw.moderate),
    high: numericCount(raw.high),
    critical: numericCount(raw.critical),
    total: numericCount(raw.total),
  };

  if (Object.values(counts).some((value) => value === null)) {
    return { ok: false, reason: 'Audit report contains invalid vulnerability counts.' };
  }

  const blocking = counts.high + counts.critical;
  return {
    ok: blocking === 0,
    counts,
    reason: blocking === 0
      ? 'No high or critical dependency vulnerabilities were reported.'
      : `${blocking} high/critical dependency vulnerability finding(s) require remediation before merge.`,
  };
}

async function runCli() {
  const reportPath = process.argv[2];
  const scope = process.argv[3] || 'dependency tree';
  if (!reportPath) {
    process.stderr.write('Usage: node scripts/npm-audit-policy.mjs <audit-report.json> [scope]\n');
    process.exitCode = 1;
    return;
  }

  try {
    const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
    const result = evaluateNpmAuditReport(report);
    process.stdout.write(`NPM_AUDIT_POLICY ${scope}: ${JSON.stringify(result.counts || {})}\n`);
    process.stdout.write(`NPM_AUDIT_POLICY_RESULT ${result.ok ? 'PASS' : 'BLOCK'}: ${result.reason}\n`);
    if (!result.ok) process.exitCode = 1;
  } catch {
    process.stderr.write(`NPM_AUDIT_POLICY_RESULT BLOCK: unable to read or parse ${scope} audit report.\n`);
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await runCli();
}
