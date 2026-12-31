# Curiva Content Studio — security and Git-backed publishing contract

**Status:** Design contract for implementation; no GitHub App credentials or publishing endpoint is included in this change.  
**Depends on:** unified curriculum model and structured lesson contract (draft PRs #141–#146).

## 1. Purpose

Content Studio will allow authorised Curiva contributors to draft, revise, review, preview and submit academic content for publication. The production website continues to serve only content that has passed the publication pipeline.

This is an academic editorial system. It is not a patient-record or clinical consultation system.

## 2. Recommended storage and publication architecture

Use a hybrid Git-backed model:

1. **Public canonical content:** version-controlled structured content under an allowlisted `content/` directory in the Curiva repository. Public static reads are generated from the published revision selected on `main`.
2. **Private drafts and review workflow:** durable private draft/review records in a restricted backend (Firestore is a candidate), accessible only through authenticated server endpoints. These records are never bundled into the public website.
3. **Publication candidate:** after academic/evidence approval, a server-side GitHub App writes a content-only commit to a dedicated staging branch and opens a pull request. It never writes to `main` or merges the PR.
4. **Preview:** use an authenticated in-app renderer for private drafts. If a Netlify branch preview contains non-public or licensed material, protect the preview with Netlify access controls before sharing it. Do not assume a preview URL is private.
5. **Published content:** human-reviewed PR merge plus successful CI/preview checks updates `main`; Netlify builds the public content index from that commit.
6. **Rollback:** restore a previous immutable published revision by opening a revert PR. Never mutate a published revision in place.

This is preferable to browser-to-Firestore public content writes because content source, change history, review diffs and production publication remain auditable. Firestore is for private editorial workflow state, not the public content authority.

## 3. GitHub App installation contract

Repository owner must create/install a dedicated GitHub App before write endpoints are enabled.

Minimum proposed permissions:

| Permission | Level | Reason |
|---|---|---|
| Metadata | Read | Identify installed repository |
| Contents | Read and write | Create content-only commits on an approved staging branch |
| Pull requests | Read and write | Open and inspect content PRs |
| Checks | Read (optional) | Display required check state inside Content Studio |

Do not grant Actions write, Workflows write, Administration, Secrets, Deployments, or broad organisation permissions. The App must not bypass branch protection or merge PRs.

Installation must be restricted to `curivahomoeopathy/CurivaHomoeopathy`. If the connector/app cannot be restricted to content paths, server-side code must enforce an explicit allowlist before creating Git trees/commits.

Credentials:
- Store the App private key and installation ID only in server-side Netlify environment variables/secret storage.
- Never expose App private keys, installation tokens, Firebase service-account JSON or repository write tokens in browser bundles or `VITE_*` variables.
- Mint short-lived installation tokens server-side only when needed; never log token values.
- Rotate/revoke credentials through the owner-controlled App settings.

## 4. Trusted editor roles

A user profile profession or selected workspace role is not an editorial permission.

| Role | Draft access | Review | Publish candidate | Merge |
|---|---|---|---|---|
| Author | Create/edit own drafts; see assigned drafts | Cannot approve own academic review | No | No |
| Academic Reviewer | Read assigned submissions; comment | Approve or request changes | No | No |
| Evidence Reviewer | Read assigned submissions; comment | Approve source/evidence check or request changes | No | No |
| Publisher | Read approved submissions | Confirm required approvals | Request GitHub PR creation | No |
| Repository maintainer | Repository-level review | May perform independent code/content review | May approve PR | Human GitHub merge under normal protection |

Roles may be combined for a person only through an explicit server-verified grant. A user must not approve their own authored revision in the same review dimension.

### Role storage

Use a private server-authoritative membership record such as `contentRoles/{uid}`, managed only by an administrator through a trusted backend. Store explicit role grants, grantor, date and scope. The server verifies Firebase ID token UID, token validity, role membership and assignment on every operation.

Do not use:
- profile.profession,
- localStorage role,
- hidden admin routes,
- a client-submitted reviewerRole,
- an unsigned reviewer name,
as authorisation evidence.

The CMS roles are separate from the existing `admins/{uid}` membership and must be tested with signed-out, owner, non-owner, non-reviewer and admin accounts.

## 5. Editorial state machine

Publication, curriculum alignment, academic review, evidence review and clinical-safety review are separate state fields. The state machine is:

```text
draft
  └─ submit for review
       └─ in-review
            ├─ academic changes requested ─> draft
            ├─ evidence changes requested ─> draft
            └─ required approvals recorded
                 └─ approved
                      └─ publisher requests content PR
                           └─ publication-candidate
                                ├─ PR rejected/closed ─> approved
                                └─ PR merged ─> published
                                     └─ superseded by later revision
                                          └─ archived (history retained)
```

Publication readiness rules:
- Stable entity ID and revision ID.
- Schema and foreign-key validation pass.
- All linked assets/sources resolve.
- Required academic review is approved by a trusted reviewer who did not author the revision.
- Evidence review is approved where evidence/source checks apply.
- Clinical-safety review is complete for clinical/procedural/legal content, or explicitly not applicable.
- Competency status is never elevated merely because an editor selects a dropdown; competency-verified requires a source/page/section record and reviewer evidence.
- A publish action creates a new immutable revision and a new content PR. It never modifies a previous published revision.

## 6. Proposed API contract

All endpoints are same-origin `/api/content/*` Netlify Function routes. Every mutating request:
- requires a valid Firebase ID token;
- resolves role and assignment server-side;
- validates CSRF/origin policy and content size;
- uses schema and relationship validators;
- applies a rate limit;
- records an audit event;
- returns structured errors without exposing secrets or private drafts to unauthorised users.

| Method and path | Permission | Purpose |
|---|---|---|
| GET `/api/content/catalogue` | Authenticated CMS role | Read canonical subject/offering tree |
| GET `/api/content/drafts` | Author/Reviewer/Publisher, scoped | List drafts visible to this user |
| POST `/api/content/drafts` | Author | Create draft revision |
| GET `/api/content/drafts/:id` | Owner or assigned reviewer | Read permitted draft |
| PUT `/api/content/drafts/:id` | Draft owner while editable | Save revision with optimistic concurrency |
| POST `/api/content/drafts/:id/submit-review` | Author | Freeze revision and request reviews |
| POST `/api/content/reviews/:id/decision` | Assigned Academic/Evidence Reviewer | Approve or request changes with reason |
| POST `/api/content/drafts/:id/approve` | Publisher after required approvals | Mark publication candidate ready |
| POST `/api/content/drafts/:id/open-pr` | Publisher | Create content-only branch/commit/PR via GitHub App |
| GET `/api/content/publications/:id/status` | Assigned CMS role | Read PR/check/merge status |
| POST `/api/content/publications/:id/restore` | Publisher | Open revert PR for a previously published revision |

Do not enable a generic path-based file write API. The server resolves entity IDs to allowed files; callers cannot supply arbitrary repository paths. The server must reject writes outside content directories, symbolic links, `.github/`, workflow files, package manifests, lockfiles, source code, configuration or Firestore rules.

### Draft payload (conceptual)

```json
{
  "entityId": "lesson-brachial-plexus",
  "expectedRevision": 3,
  "courseOfferingId": "first-anatomy",
  "topicId": "an-brachial-plexus",
  "title": "Brachial plexus",
  "blocks": [],
  "learningOutcomes": [],
  "assetIds": [],
  "sourceReferenceIds": [],
  "governance": {
    "publicationStatus": "draft",
    "curriculumAlignmentStatus": "not-mapped",
    "academicReviewStatus": "not-recorded",
    "evidenceReviewStatus": "not-recorded",
    "clinicalSafetyStatus": "not-applicable"
  }
}
```

This is an example contract only, not a production endpoint. The server derives `createdByUid`, reviewer identity, revision timestamps and publication status; it ignores or rejects client attempts to set privileged fields.

## 7. Audit model

Record append-only events for:
- draft creation and edits;
- submission and reviewer assignment;
- approval, rejection and requested changes;
- asset attachment/removal;
- content PR creation, check changes and merge;
- publish, archive, restore and role grant/revocation.

Minimum audit fields:
`eventId`, `entityId`, `revisionId`, `actorUid`, `actorRole`, `action`, `occurredAt`, `priorRevision`, `newRevision`, `decision`, `commentReference`, `githubPrNumber` (when applicable).

Do not place patient/student personal health details or full private user records into audit notes. Store content bodies in the draft revision store, not in general logs.

## 8. Asset handling and licensing

- Validate MIME type, extension, file size and image dimensions server-side.
- Record creator, rights status, licence, attribution and alt text for every media asset.
- Keep draft/unreleased assets private until the associated content PR is approved/published.
- Reject unknown rights status for publication unless an authorised reviewer records an explicit exception.
- Do not embed textbook scans, full copyrighted chapters, question banks or third-party diagrams without permitted rights.
- Remove EXIF/location metadata from uploaded images where appropriate.
- Never store uploaded assets in a publicly readable bucket before publication approval.

## 9. Content security requirements

- Treat lesson text, markdown, filenames, image metadata and reviewer comments as untrusted input.
- Use structured content blocks; do not render arbitrary raw HTML.
- If markdown support is later added, disable raw HTML and sanitise links/URLs.
- Prevent stored XSS and unsafe `javascript:` or data URLs.
- Enforce optimistic concurrency using expected revision/checksum to prevent overwriting a newer edit.
- Default deny for Firestore draft/review/audit collections; the server uses privileged access after validating identity and role.
- Protect preview environments before including non-public content.
- Use synthetic teaching examples only. Do not include identifiable student or patient records.
- Keep published public index restricted to merged `main` content.

## 10. Required security and functional tests

1. Signed-out requests cannot read or mutate drafts.
2. Author A cannot read or edit Author B's unassigned draft.
3. Author cannot approve their own revision.
4. Unassigned reviewer cannot review a draft.
5. Academic Reviewer cannot mark evidence review complete unless separately granted that role.
6. Publisher cannot bypass missing academic/evidence/safety approval.
7. Non-publisher cannot open a content PR.
8. GitHub App cannot write to `main`, `.github/`, workflows, source code, secrets, config, package files or Firestore rules.
9. Stale expected revision returns a conflict and preserves the latest draft.
10. Malformed block, broken topic/source/asset reference and missing asset rights fail validation.
11. Drafts and in-review revisions never appear in public content search or native export.
12. A failed GitHub API call leaves the draft intact and does not mark it published.
13. PR closed without merge returns publication candidate to approved/retry state.
14. Only merged `main` content appears in public indexes.
15. Revert creates a new revision/PR; it does not delete audit history.
16. Logs contain IDs and error categories, not tokens or sensitive user information.

## 11. Owner setup checklist

Before enabling the Content Studio:
- [ ] Owner creates the dedicated GitHub App.
- [ ] App is installed only on this repository with minimum permissions.
- [ ] A content staging branch naming policy and branch protection are confirmed.
- [ ] Netlify deploy-preview access controls are configured or private draft preview remains in-app only.
- [ ] Firebase editor-role grant model and default-deny rules are reviewed in an emulator.
- [ ] Server-only App credentials are provisioned in the deploy-preview environment.
- [ ] At least one independent academic reviewer and one evidence reviewer are named.
- [ ] Asset licensing policy and approved storage path are established.
- [ ] Preview threat model and rollback runbook are approved.
- [ ] All security tests pass before production enablement.

No production endpoint should be enabled merely because this design document has merged.
