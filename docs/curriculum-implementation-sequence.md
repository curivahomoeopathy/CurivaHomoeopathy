# Curiva CBDC lesson implementation sequence

This runbook records the intended merge order for the curriculum and teaching-layer PR stack.

## Already merged

- PR #130 — CBDC subject registry and reusable lesson foundation.
- PR #129 — original Anatomy and Physiology diagram atlas.

## Stacked implementation PRs

Merge and validate these in order. Each later PR is based on the preceding PR branch, so later PRs should not be merged ahead of their parent.

### How to merge the stack safely

1. Merge PR #131 into `main` only after its checks and preview are approved.
2. Change PR #132's base branch from `curriculum/131-anatomy-physiology-pilot` to `main`. Confirm GitHub now shows only the #132 stage diff.
3. Merge PR #132 after checks pass, then retarget PR #133 to `main`.
4. Repeat this parent-merge, child-retarget, diff-check and merge sequence through PR #137.
5. If a child PR shows earlier parent-stage files after retargeting, do not merge it; rebase the child branch onto the updated `main` and verify that its diff contains only its own milestone.

Do not merge a child PR into a parent feature branch as a substitute for merging it into `main`.

1. PR #131 — Anatomy and Physiology lesson-frame pilot; restores registry-test script.
2. PR #132 — subject-specific teaching approach panels.
3. PR #133 — accessible visual-learning components.
4. PR #134 — formative practice and recall panels.
5. PR #135 — Curiva-curated subject-integration navigation.
6. PR #136 — lesson source provenance and review-status controls.
7. PR #137 — curriculum coverage audit and accessibility contracts.

## Required checks at each stage

- TypeScript: `npm run lint`
- Production build: `npm run build`
- Curriculum registry and stage-specific tests from `package.json`
- Existing diagram-atlas, study-experience and Playwright checks.
- Netlify deploy preview review; no production deploy from these PRs.

## Accuracy rules

- The registry's `subject-index-only` status is not evidence of topic-level competency mapping.
- Add competency codes, learning hours, assessment weights, Miller/Guilbert levels and official integration links only from the applicable approved NCH curriculum documents.
- Curiva-authored study references and cross-subject links must not be labelled official NCH mappings unless verified.
- Lesson provenance must not invent reviewer names, review dates or source versions.
- Online OSPE/OSCE-style exercises are preparation; practical competence requires appropriate supervised teaching and assessment.

## Draft-chain status

The staged pull requests are created as drafts for review. Do not merge the stack until all checks are green and the source/content review is complete.
