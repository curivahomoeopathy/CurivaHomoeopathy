# GitHub repository protection for Curiva

_Last verified: 31 December 2026 (main `875939240f8c8ece6e1829d6c7fbd156949a398c`, post-PR #148)_

This runbook covers GitHub controls that are repository/account settings, not source-code changes. The connected GitHub integration can read repository files and CI results but cannot administer branch protection, repository rulesets, secret-scanning settings, push protection, or account MFA. A repository owner must complete and verify those settings in GitHub.

## Current verified state

Repository and branch state was rechecked on 31 December 2026:

- The default branch is `main`, currently at `875939240f8c8ece6e1829d6c7fbd156949a398c` (PR #148 merge).
- GitHub reports `main` as protected, but its branch summary explicitly reports required-status-check enforcement **off** and empty `contexts` / `checks` arrays. The repository rulesets endpoint returns an empty list.
- The detailed `branches/main/protection` endpoint returns HTTP 403 to the connected integration. Therefore the exact approval, conversation-resolution, force-push, deletion and bypass settings cannot be inspected. Do not assume they are configured.
- The current-main Website verification run `52965843042` passed. Its job includes clean install, audit-policy tests, full and production-only npm audits (both zero findings), website typecheck/build, the Firestore emulator suite (11 passed, 0 failed), and the isolated Firestore test-tool audit (zero findings). The deploy-preview smoke-test step was **skipped**.
- Current-main CodeQL run `52965842986` passed all three analyses: `Analyze actions`, `Analyze java-kotlin`, and `Analyze javascript-typescript`.
- SonarQube workflow run `52965842946` completed successfully only because the configuration check passed; its actual scanner step was **skipped** because `SONAR_TOKEN`, `SONAR_HOST_URL`, and `SONAR_PROJECT_KEY` are absent. It is not a working quality gate.
- PR #140 added the high/critical npm audit blocker and fail-closed report policy. PR #149 safely refreshed the lockfile without `--force`; the current-main audit results are zero in all three reported scopes.
- Weekly npm and GitHub Actions update schedules exist in `.github/dependabot.yml`. This file does not prove repository-level Dependabot alerts/security updates, secret scanning, push protection, or private vulnerability reporting are enabled. The repository metadata response did not expose those settings.
- The current collaborator checks return `curivahomoeopathy=admin` and `premmore0552=write`. The owner has confirmed both usernames are operated by the same person; they are not independent reviewers.
- No `.github/CODEOWNERS` file exists. Do not require or count a second approval until a genuine second human maintainer is added.

The GitHub integration can read these settings only where the API grants access. It cannot create or activate branch rulesets, modify branch protection, enable repository security features, or inspect account MFA/passkeys. A repository owner must apply and verify those controls in GitHub Settings.

## Protect `main`

In the repository, open **Settings → Rules → Rulesets → New branch ruleset**.

Use the following baseline:

1. Name the ruleset **Protect main** and set enforcement to **Active**.
2. Target the branch name `main`.
3. Require a pull request before merging. Do not permit direct pushes to `main`.
4. Use **zero required approving reviews while this remains a single-human-maintainer repository**. A PR author cannot independently approve their own PR, and reviews from the owner's other account are not independent. Do not create a fake second reviewer or CODEOWNERS entry. When a second trusted human maintainer is added, change this to at least one approval by someone other than the PR author and dismiss stale approvals.
5. Require all review conversations to be resolved.
6. Block force pushes and branch deletion.
7. Require the following successful checks. The Android workflow has been adjusted to run on every pull request so its result is consistently available as a required check:
   - `Typecheck, build website, and validate free OTA bundle`
   - `Build installable Android debug APK`
   - `Analyze actions`
   - `Analyze java-kotlin`
   - `Analyze javascript-typescript`
8. Consider requiring the branch to be up to date before merging. This gives stronger integration confidence but can require more frequent CI reruns.
9. Keep the bypass list empty. The sole administrator must merge through the same PR and passing-check path; do not add a routine admin bypass.

Do not require a deployment environment as a status check. The production release must remain a separate, deliberate operator action.

## Enable repository security features

Open **Settings → Code security and analysis** and verify:

- Dependabot alerts are enabled.
- Dependabot security updates are enabled. The weekly version-update schedules already exist in `.github/dependabot.yml`.
- Secret scanning is enabled where available for this public repository.
- Push protection is enabled where available.
- Private vulnerability reporting remains enabled so reports are not posted publicly.

After enabling the controls, verify the page shows them as active. Do not infer their status from the presence of workflow files or a Dependabot configuration.

## Verify administrator access

In GitHub account security settings:

- Require a passkey or MFA for every account with repository administration access.
- Review collaborators and remove stale or unnecessary write/admin access.
- The owner has confirmed that `curivahomoeopathy` and `premmore0552` are two accounts operated by one person. Do not count them as two reviewers. `curivahomoeopathy` currently has admin; `premmore0552` currently has write access. If the legacy account is no longer needed, remove its write access or downgrade it to read after verifying recovery and access from the newer owner account. MFA/passkeys should be enabled on both accounts while both retain access.
- For meaningful peer review and continuity, recruit a second trusted human maintainer later. Until then, compensate with required CI, minimal access, external review of security-sensitive changes, and documented recovery procedures.
- Never place PATs, app private keys, provider credentials, service-account JSON, or signing keys in issues, PR comments, build logs, or repository files.

## Post-configuration verification

After saving the ruleset:

1. Open a small test PR against `main`.
2. Confirm GitHub blocks merging until all required jobs pass. With a sole human maintainer, no independent approval can be required; document this limitation rather than approving from the owner's second account.
3. Confirm unresolved review conversations block merging.
4. Confirm direct pushes, force pushes, and branch deletion are blocked by policy. Do not test force-push or deletion against the production branch; inspect the ruleset configuration instead.
5. Record the ruleset name, required checks, reviewer policy, security feature states, and verification date in the security audit document.

## Important distinction

These settings protect the repository from unsafe source changes. They do not configure Firebase App Check, Netlify environment secrets, payment/webhook credentials, email delivery, clinic calendar access, or production deployment. Those remain separate provider-console and release tasks documented in `docs/PRIVACY_SECURITY_CONTROLS.md` and `docs/PRODUCTION_INTEGRATION_VERIFICATION.md`.


## 12 November 2026 live verification

- main head after PR #84: fa14d6014662a127e4159acd0af06fe5183e1fc9. The earlier e65e6a82... reference is the parent commit and is superseded.
- main is flagged protected, but required status-check enforcement is off and no required check contexts are configured. Rulesets are empty. The integration receives 403 when requesting detailed branch protection.
- No CODEOWNERS file exists at repository root or under .github/. The owner has confirmed that both GitHub usernames belong to one person; do not count cross-account reviews as independent. The interim sole-maintainer policy uses zero required approvals.
- Weekly Dependabot schedules are configured; alert/security-update toggles, secret scanning, push protection and private vulnerability reporting cannot be verified through this integration.
- Administrator MFA/passkeys and collaborator permissions cannot be inspected through the available connection.
- Netlify's currently published production deploy is 6af2291dafedaeb655e0dbb2 for commit 32d8df7a2461993a3826b9b831d50e63a95f61fc, not current main. PR #83 and PR #84 merge commits both retained [skip netlify]; no deployment for current main was triggered during these audits. The latest published production deploy remains commit 32d8df7a2461993a3826b9b831d50e63a95f61fc.
- The App Check environment variable exists in Netlify Production but is marked secret and scoped to Builds, Functions and Runtime. Its value is masked, so it cannot be matched against Firebase Console. Recreate with the verified value as a non-secret, Builds-only Production variable after checking the Firebase registration; do not rotate/delete it blindly.
- Netlify team-level variables returned an empty inventory. The site inventory showed only the App Check variable; external provider/account scopes remain outside this evidence.
- Keep issue #46 open until the owner/provider controls and release gates above are verified.


## Post-PR #84 status correction — 12 November 2026

- The current main commit is `fa14d6014662a127e4159acd0af06fe5183e1fc9` (PR #84 merge). The website and CodeQL PR checks passed on PR #84 head; SonarQube itself was skipped because its token, host URL and project key are missing. The Netlify preview test was skipped intentionally.
- The exact names to select as required check runs should be taken from a current successful PR run: `Typecheck, build website, and validate free OTA bundle`, `Analyze actions`, `Analyze java-kotlin`, and `Analyze javascript-typescript`. The Android debug APK workflow must also be required by its exact check-run name from the successful Android PR workflow. Do not guess a display name in settings.
- Netlify currently publishes commit `32d8df7a2461993a3826b9b831d50e63a95f61fc`, not current main. No current-main production build was triggered.
- Site env inventory: only `VITE_FIREBASE_APPCHECK_ENTERPRISE_SITE_KEY` exists. It is marked secret and scoped to Builds/Functions/Runtime; do not change without verified replacement key. No other server-side integration variables were visible. Refer to `docs/PRIVACY_SECURITY_CONTROLS.md` for the exact absent variable list and gating instructions.
- Since the integration cannot manage rulesets/security toggles or inspect MFA/collaborators, the owner must apply and verify these settings in GitHub before issue closure. Keep CODEOWNERS disabled until a genuinely separate human maintainer is onboarded.


## Single-maintainer policy correction — 13 November 2026

The repository owner confirmed that `curivahomoeopathy` and `premmore0552` are both their own GitHub accounts. They are not separate humans and must never be used to simulate independent review. The newer `curivahomoeopathy` account currently has repository admin; the original `premmore0552` account currently has write access.

Until a second trusted human maintainer is added, the workable protection profile is: active main ruleset; require a pull request; require the website validation, Android debug APK and three CodeQL jobs; require resolved review conversations; prohibit force-push and deletion; bypass list empty; required approving reviews = 0. This removes direct pushes and enforces automated gates without creating a self-approval deadlock. It is intentionally weaker than independent human review. After a second person is added, change required approvals to one independent reviewer and revisit CODEOWNERS.

The Android workflow previously used path filters and could be skipped on documentation-only PRs. A required check that is not triggered can remain pending and prevent merging. Its PR trigger is therefore changed in the accompanying change to run on every PR targeting main. This makes the `Build installable Android debug APK` check consistently available, at the cost of extra CI minutes. The SonarQube scan is not a required check until the owner configures its token, host URL and project key.


## Latest repository state — 31 December 2026

- Current main: `875939240f8c8ece6e1829d6c7fbd156949a398c` (PR #148 merge). The refreshed search found no open PRs before this audit-refresh PR was created; documentation refresh PR [#150](https://github.com/curivahomoeopathy/CurivaHomoeopathy/pull/150) is now the open PR.
- The refreshed open-issue search returns only P0 issue [#46](https://github.com/curivahomoeopathy/CurivaHomoeopathy/issues/46). It remains open because provider/account/release controls are not complete.
- Current-main Website verification run `52965843042`: success. The full dependency tree, production-only tree and isolated Firestore test-tool tree each reported zero vulnerabilities; 11 Firestore emulator rules tests passed. The live Netlify Deploy Preview smoke-test step was skipped.
- Current-main CodeQL run `52965842986`: all three analyses passed. SonarQube run `52965842946`: scanner skipped because `SONAR_TOKEN`, `SONAR_HOST_URL` and `SONAR_PROJECT_KEY` are missing.
- The branch summary reports `protected: true`, but required status-check enforcement is `off` with no required contexts/checks; the rulesets endpoint is empty. Detailed protection remains inaccessible to the connected integration (403). Treat enforcement as **not configured / not verified**, not as compliant.
- The current Netlify deploy `6b364c60053525b18dfac55a` is ready for main commit `875939240f8c8ece6e1829d6c7fbd156949a398c`, with one `api` function and zero secret-scan matches across 2,069 files. Its `published_at` is empty. The published alias still points to deploy `6b32be9a53e4c652aab2eb97`, commit `07de4a76126f454614ae61fb6c9a42ae64eb490f`, published 28 December 2026.
- The site-level Netlify variable `VITE_FIREBASE_APPCHECK_ENTERPRISE_SITE_KEY` is still masked, marked secret, and scoped to Builds/Functions/Runtime; only Production has a value. Verify that exact value against Firebase Console before recreating it as non-secret, Production/Builds-only. Do not change or replace it blindly. Firebase Console key registration and enforcement remain unverified.
- PR #147 is a **design contract only** for a proposed Git-backed Content Studio. It explicitly contains no GitHub App credentials or publishing endpoint. PRs #142–#148 are curriculum/content-model and inventory work, not evidence that repository/provider security settings have been enabled.
- The repository owner must complete the manual GitHub settings, account-MFA, Firebase/App Check and controlled release actions listed above. Keep P0 #46 open until these are evidenced.
