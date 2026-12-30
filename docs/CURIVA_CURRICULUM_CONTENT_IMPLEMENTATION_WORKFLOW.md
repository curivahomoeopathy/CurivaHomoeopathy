# Curiva unified curriculum and content platform — implementation workflow

**Status:** Engineering roadmap; implementation must proceed through the ordered pull-request stack below.  
**Repository baseline reviewed:** `65fc1997658c38e53314f10724fb6c8fbd793113`  
**Scope:** Website curriculum, academic content, editorial workflow, assessments, search, student study surfaces and content governance.

## 1. Outcome

Build one curriculum-driven content platform for Curiva. Subject identity, year-specific course offerings, syllabus structure, lessons, learning resources, questions, references and publication metadata must have canonical identities and a shared read path.

The homepage, subject directory, professional-year portals, CBDC syllabus, subject/lesson pages, search, flashcards, MCQ practice, Exam Centre, My Study, blog/resources and the native learning export must consume the same published records or explicitly documented adapters. They must not maintain competing copies of subject names, year placement, chapter titles or review status.

This roadmap does not authorise merging, production deployment, Firebase rules publication, or claiming official NCH competency mappings without source verification.

## 2. Baseline findings

The following were confirmed by source inspection at the baseline commit:

- `src/data/bhmsSubjects.ts` exports 17 year-specific catalogue records and is consumed by the subject directory.
- `src/data/curriculum/subjectRegistry.ts` derives the current curriculum registry from that catalogue. Its records are deliberately `subject-index-only`, with `competencyCount: 0`.
- `src/data/curriculum/nchYearSubjectListings.ts` transcribes 32 year-wise NCH page entries: 31 subject entries plus the First BHMS CBDC orientation entry. Seventeen subject entries have a matching Curiva catalogue ID; fourteen do not. These are catalogue-link gaps, not fourteen missing official competencies.
- `src/data/curriculum/curriculumSources.ts` explicitly says year landing pages are not substitutes for approved subject curriculum PDFs and competency tables.
- `src/data/cbdc_subject_curriculum_data.ts`, `src/data/cbdc_topics_study_data.ts`, `src/data/anatomyModulesData.ts`, `src/data/physiologyModulesData.ts`, `src/data/fmtModulesData.ts`, `src/data/organonCurriculum.ts`, `src/data/materiaMedica.ts` and other files hold separate content structures.
- `CurriculumLessonFrame` and related learning components exist, but the detailed lesson-frame pilot currently covers Anatomy and Physiology pages.
- `LessonProvenancePanel` displays source/review metadata, but this is not a complete durable editorial workflow.
- `AdminLinkAudit` contains a keyword parser/preview labelled "Admin Content Editor"; it is not a persistent CMS.
- `server.ts` serves source-controlled blog posts using read-only GET routes. No durable blog write/publish API was found.
- Student progress uses existing workspace/local storage and native app data. Migration must preserve stable keys, completed work, bookmarks and existing offline data.

Re-run coverage audits against the live branch before treating any count as an invariant.

## 3. Architectural rules

1. **Separate discipline from course offering.** A canonical subject (for example, Materia Medica) is distinct from a professional-year offering (for example, Materia Medica I). A course offering belongs to one curriculum version and may have its own official title, code, teaching/assessment scope and year.
2. **Version the curriculum.** Never overwrite old mappings when NCH or a university changes a curriculum. Record authority, source URL, document title/version, effective period where known, page/section reference, checksum where available, and source verification date.
3. **Keep official, university-specific and Curiva-authored data separate.** A year-wise landing page proves only the listing on that page. It does not prove topic-level competencies, hours, marks, Miller/Guilbert levels or assessment weights.
4. **Use stable IDs.** URLs and display labels may change; learner progress and relationships attach to stable subject/course/topic/lesson IDs.
5. **One canonical content record, many renderers.** Every web surface uses a shared query/read layer. A page may have a different layout, but it may not independently redefine canonical content.
6. **Separate lifecycle states.** Publication, curriculum alignment, academic review, evidence review and clinical-safety review are separate dimensions.
7. **Preserve existing material during migration.** Do not delete or bulk-rewrite legacy content until content parity, links, search, native export and progress compatibility are tested.
8. **Fail closed on publishing.** The browser cannot publish directly to Firestore or write arbitrary repository content. Every publishing action must be authorised server-side and leave an audit record.
9. **No false completeness.** A topic being present in a subject catalogue is not proof that the topic is fully taught or officially competency-mapped.
10. **No medical-record CMS.** Academic content tools must not be used to store identifiable patient/student health data.

## 4. Target information model

```text
Curriculum authority/source
  └── CurriculumVersion
       └── CourseOffering (professional year + official course scope)
            └── Unit
                 └── Chapter
                      └── Topic
                           └── Lesson (versioned published content)
                                ├── Learning outcomes
                                ├── Lesson blocks
                                ├── Visual assets
                                ├── References and source citations
                                ├── Cross-subject relationships
                                └── Assessment items
                                     ├── MCQ / SBA
                                     ├── SAQ / LAQ
                                     ├── Viva
                                     ├── Diagram / spotter
                                     ├── Practical checklist
                                     └── OSPE/OSCE-style station

Canonical Subject
  └── one or more CourseOfferings
       └── existing legacy route and data adapters
```

Minimum entities:

- **Subject:** stable discipline identity, preferred title, aliases, category and visibility.
- **CourseOffering:** professional year, exact official title/code when verified, canonical subject link, curriculum version, official source links and catalogue-link status.
- **CurriculumVersion:** authority, document/version, effective status and evidence metadata.
- **Unit / Chapter / Topic:** stable IDs, parent IDs, ordering and display metadata.
- **Lesson:** stable lesson ID plus immutable published revision; structured content blocks, outcomes, prerequisites, takeaways and references.
- **ContentAsset:** media type, storage reference, alt text/caption, author/rights/licence/attribution and checksum.
- **AssessmentItem:** item type, prompt, choices/rubric, keyed answer where appropriate, explanation, difficulty, topic/outcome relationships, source and review state.
- **ContentRelationship:** typed and directional or bidirectional links with rationale, source/review status and target IDs.
- **EditorialRevision:** draft, reviewer decisions, comments, published revision pointer and audit metadata.

Do not merge assessment marks/hours or official competency fields into a generic subject object. Model them at the correct curriculum-version/course-offering/topic level and only when evidenced.

## 5. End-to-end editorial workflow

```mermaid
flowchart TD
  A["Author selects subject/course/topic"] --> B["Create or edit draft revision"]
  B --> C["Schema and relationship validation"]
  C --> D{"Validation passes?"}
  D -->|No| B
  D -->|Yes| E["Academic review"]
  E --> F{"Academic approval?"}
  F -->|Return| B
  F -->|Approve| G["Evidence/source review"]
  G --> H{"Evidence and safety checks pass?"}
  H -->|Return| B
  H -->|Pass| I["Preview all affected surfaces"]
  I --> J["Publisher approval"]
  J --> K["Publish immutable revision"]
  K --> L["Refresh shared index and cache"]
  L --> M["Audit event and review schedule"]
```

### Authoring states

- Draft: author editable; never public.
- In review: frozen submission or revision; reviewer comments are recorded.
- Changes requested: returned to author with required corrections.
- Approved: academic/evidence checks completed; not yet necessarily public.
- Published: immutable revision selected by the live content index.
- Archived: not discoverable as current content; retained for audit/rollback.

### Independent review dimensions

- Curriculum mapping: not mapped / year-index verified / competency verified.
- Academic review: not recorded / faculty review requested / faculty reviewed.
- Evidence review: not recorded / source checked / evidence reviewed.
- Clinical safety: not applicable / pending / reviewed.
- Publication: draft / in review / approved / published / archived.

A displayed "faculty reviewed" or "evidence reviewed" status requires a real authenticated reviewer, timestamp, revision ID and audit event. Do not seed fictitious reviewer identities or dates.

## 6. Complete delivery sequence and PR boundaries

The work must be split into independently reviewable pull requests. The first PRs establish architecture and shared contracts. Later feature PRs depend on their parent milestones. Retarget stacked child PRs to `main` only after the parent merges, then verify that the child diff contains only its own milestone.

| Order | Proposed PR / milestone | Deliverables | Depends on |
|---:|---|---|---|
| 1 | Workflow and architecture | This roadmap, ownership, release gates, migration and acceptance criteria | Current main |
| 2 | Canonical curriculum types | Subject/course-offering/version/unit/chapter/topic types; stable IDs; separate status dimensions | 1 |
| 3 | NCH offering registry and coverage | Typed adapter for every year listing; explicit 14 current catalogue-link gaps; coverage report | 2 |
| 4 | Structured lesson contract | Typed block schema, asset attribution, references, lesson validation and tests | 2 |
| 5 | Shared content query service | Read APIs for subjects, offerings, topics, lessons, relationships and coverage | 3, 4 |
| 6 | CMS security and repository integration | GitHub App/server-side auth design, role matrix, protected content branch, audit and webhook contract | 1, 4 |
| 7 | Content Studio authoring UI | Subject/course/topic tree, structured lesson editor, autosave drafts and validation feedback | 5, 6 |
| 8 | Editorial review and publication | Review assignments, comments, approvals, preview, publisher role, immutable versions and rollback | 6, 7 |
| 9 | Shared website surface migration | Directory, homepage, year portals, CBDC syllabus, subject pages and lesson pages consume shared query service | 5, 8 |
| 10 | Legacy content migration tooling | Inventory, ID mapping, duplicate detection, import preview, diff report and safe migration scripts | 4, 5 |
| 11 | Anatomy + Physiology migration pilot | Content parity, lesson revisions, diagrams, assessments, links and progress compatibility | 9, 10 |
| 12 | Remaining subject catalogue completion | Resolve 14 offering gaps, add missing canonical subjects and preserve unresolved/uncertain source status | 3, 10 |
| 13 | Homoeopathic core content migration | Pharmacy, Materia Medica, Organon, Repertory and Case Taking | 11, 12 |
| 14 | Para-clinical and clinical content migration | Pathology, FMT, Pharmacology, Practice of Medicine, Surgery, OBG and Community Medicine | 11, 12 |
| 15 | Yoga / research / general content | Yoga, research methodology and verified supplementary content; course-year assignment only from sources | 12 |
| 16 | Unified assessment bank | MCQ/SBA, SAQ, LAQ, viva, spotter, practical checklist, OSPE/OSCE-style station and mock papers | 5, 8, 11 |
| 17 | Unified search and navigation | Cross-content search, filters, breadcrumbs, related content, SEO and index refresh | 5, 9, 10 |
| 18 | Cross-subject knowledge graph | Horizontal, vertical, spiral and applied links with provenance and reviewer controls | 5, 11, 13, 14 |
| 19 | Student progress and revision integration | Stable-ID progress, bookmarks, spaced repetition, weak-area reports and year coverage | 5, 9, 16 |
| 20 | Native app content compatibility | Deterministic export from the published content index; offline bundle validation and progress preservation | 5, 11, 16 |
| 21 | Governance and analytics | Stale-source alerts, orphan/duplicate reports, review queue metrics, audit exports and archive/restore | 8, 9, 16, 17 |
| 22 | Full parity and release gate | Surface-by-surface content parity, performance/accessibility/SEO, security review and production runbook | 9–21 |

PRs 6–8 must not be implemented as an insecure browser-to-Firestore editor. Recommended initial publication model: Git-backed content with a restricted GitHub App/server-side integration; drafts/reviews in an authorised backend; protected branch and CI validation; Netlify preview; merge-based publication. Credentials remain server-side. The GitHub App must have the minimum repository and contents permissions needed, and its installation must be explicitly configured by the repository owner.

## 7. Subject content production standard

Every subject has the following minimum catalogue and teaching layers, adapted to the subject rather than forced into one template:

1. Official course identity and professional year, clearly separated from Curiva aliases.
2. Verified unit/chapter/topic hierarchy and stated scope.
3. Topic-level learning outcomes and prerequisites.
4. Detailed teaching notes with definitions, mechanisms or source interpretation as appropriate.
5. Visuals, tables, diagrams or flowcharts suited to the subject.
6. Applied/clinical correlation only where relevant and safely framed.
7. Common misconceptions, comparisons and key distinctions.
8. Practical, specimen, demonstration or simulation material where relevant.
9. Assessment questions linked to topic and learning outcome.
10. References with author/title/edition/year/page or official source section where possible.
11. Academic, evidence, curriculum and clinical-safety statuses.
12. Revision summary and student learning metadata.

### Subject-specific required structures

| Subject family | Required teaching structures |
|---|---|
| Anatomy, histology and embryology | regional/systemic anatomy, relations, blood/nerve/lymph supply, surface anatomy, embryology, histology slides, labelled diagrams, spotters and viva |
| Physiology and biochemistry | mechanisms, feedback loops, graphs, normal values with units/source, experiments, pathways, applied interpretation and viva |
| Homoeopathic Pharmacy | drug sources, identity/authentication, pharmacopoeias, preparation, vehicles, quality, dispensing, practical work and statutory source checks |
| Materia Medica | remedy identity/source, proving provenance, traditional descriptions, modalities, concomitants, comparisons and evidence limitations |
| Organon and philosophy | primary text/aphorism, edition, exact citation, historical context, interpretation and critical comparison |
| Repertory and case taking | case record, symptom evaluation, repertory structure, rubric selection, worked repertorisation and limitations |
| Pathology and microbiology | aetiology, pathogenesis, morphology, laboratory methods, organisms, interpretation and specimen/slide practice |
| FMT | current Indian law with effective date, medico-legal procedure, documentation, toxicology, ethics and scenario-based practice |
| Practice of Medicine | history, examination, differential diagnosis, investigations, red flags, current evidence-based care, referral and case discussion |
| Surgery | principles, indications/contraindications, anatomy, procedural sequence, complications, instruments and supervised simulation |
| Obstetrics and Gynaecology | reproductive physiology, gestational timelines, antenatal care, labour, puerperium, warning signs and escalation |
| Community Medicine | epidemiology, biostatistics, prevention, screening, national programmes, field work and population-health data |
| Essentials of Pharmacology | pharmacokinetics, pharmacodynamics, mechanisms, indications, adverse effects, interactions and rational use |
| Yoga for Health Promotion | concepts, safe technique, contraindications, demonstration, physiology and supervised practice |
| Research methodology | design, sampling, bias, statistics, ethics, appraisal and scientific writing; year/scope only after official verification |

Clinical and Homoeopathic content must distinguish established biomedical knowledge, current clinical evidence, historical source material and classical/traditional doctrine. Traditional remedy narratives must not be presented as proven treatment instructions. Online exercises do not certify practical or clinical competence.

## 8. Cross-site alignment contract

All public academic surfaces must resolve canonical IDs through the shared content query layer:

| Surface | Canonical records consumed |
|---|---|
| Homepage and study sprint | published subjects, offerings, featured lessons and study resources |
| All Subjects directory | canonical subjects and course offerings |
| Year-wise portals | course offerings filtered by professional year |
| CBDC syllabus | curriculum versions, official sources, topics and competency evidence |
| Subject pages | subject + offering metadata and topic hierarchy |
| Lesson pages | published lesson revision, assets, references and related topics |
| Search | published records across subjects, topics, lessons, assessments, remedies and resources |
| MCQ / flashcards / Exam Centre | assessment records and topic/outcome relationships |
| My Study | stable lesson/topic IDs and revision metadata |
| Blog and resources | publication metadata plus optional subject/topic relationship |
| Native app export | the same versioned published records in an offline-compatible form |

Changing a canonical title, year label or topic relationship must propagate through all surfaces from one record. Legacy IDs and routes must remain supported through explicit aliases/redirects until consumers are migrated. No migration may silently reset learner progress.

## 9. Migration strategy

1. Inventory every content file, route, data exporter, native JSON payload and consumer.
2. Build an explicit mapping file from legacy IDs to canonical IDs. Never infer mappings solely from a similar title.
3. Run duplicate-title/ID and route checks; report ambiguous matches for human resolution.
4. Import into a staging content tree and generate a side-by-side diff/preview.
5. Validate content counts, references, assets, route coverage, search results and assessments.
6. Verify student progress keys, offline JSON compatibility and bookmarks remain resolvable.
7. Migrate one pilot subject at a time. Anatomy and Physiology are the first pilot because the shared lesson frame and structured source material already exist.
8. Retain a reversible legacy adapter until parity sign-off.
9. Remove old data only after no consumer imports it, the full content inventory reconciles and rollback has been tested.

## 10. Security and operational requirements for the CMS

- Trusted, server-verified identities and role membership; never trust an editable profile profession.
- Roles: Author, Academic Reviewer, Evidence Reviewer, Publisher/Admin. A person may have multiple explicit grants.
- Separate create/edit, review, approve, publish, archive and restore permissions.
- Server-side validation for every mutation; deny direct public writes.
- GitHub App private key and installation token only in server-side secret storage; never use `VITE_*` variables for secrets.
- Least-privilege repository access, protected branch, required CI and auditable pull-request/merge publication.
- Durable revision/audit records: actor UID, role, action, entity, prior revision, new revision, time and decision/comments.
- Drafts and unpublished content must not be indexed or publicly accessible.
- Asset uploads must validate MIME/size and record rights/licence/attribution; private/unreleased assets must not become public accidentally.
- Rate limiting, CSRF/origin protections where applicable, input sanitisation and safe rich-text rendering.
- Backup and recovery for content plus a tested restore procedure.
- No patient-identifiable data in academic content, comments, examples or test fixtures.

## 11. Automated quality gates

Every content or schema PR should run:

- TypeScript and production build.
- Schema/type validation and stable-ID uniqueness tests.
- Parent/child relationship integrity and orphan detection.
- Curriculum source/version checks.
- Duplicate content and duplicate route checks.
- Internal-link and image asset validation.
- Accessibility checks (alt text, table headers, keyboard navigation, headings, colour contrast).
- Question validation (choices, correct answer, explanation, source, item type).
- Publication-gate tests proving that unreviewed/unapproved records cannot appear in public indexes.
- Search-index parity checks.
- Native export compatibility and existing progress-key preservation tests.
- Playwright smoke tests for directory, year portal, subject page, lesson, assessment and mobile navigation.
- Secret/dependency/security checks.

Content completeness reports must separately report: catalogue coverage, syllabus mapping, lesson coverage, reviewed content, assessment coverage, visual coverage and student progress. Never collapse them into a single percentage.

## 12. Release and acceptance criteria

A milestone can be marked complete only when:

1. Its pull request diff contains only the declared milestone.
2. All required checks for the exact head SHA pass (no queued, skipped-required or cancelled check treated as success).
3. A Netlify deploy preview points to that exact commit and has been reviewed.
4. Cross-surface canonical data and routes pass integration tests.
5. Existing student progress and native offline learning data remain intact.
6. Source, academic and safety claims are appropriately labelled.
7. Security and privacy controls are tested for the exact endpoints and roles.
8. The rollback plan is documented.
9. Human academic review is recorded for curriculum/content changes.
10. Production deployment or Firebase rule publication receives separate owner approval.

## 13. First implementation sprint

The first stack should contain only foundational, additive changes:

- PR 1: this roadmap and delivery contract.
- PR 2: canonical content/curriculum TypeScript types.
- PR 3: typed NCH course-offering registry and catalogue-gap report.
- PR 4: structured lesson block contract and validator tests.
- PR 5: shared read/query service over the new models and existing records.

Do not begin mass content migration, a browser-side CMS, or destructive removal of legacy datasets in this sprint. After these five PRs are reviewed and merged, implement the Git-backed Content Studio and then migrate the first two pilot subjects.

## 14. Owner decisions and external setup

These cannot be safely guessed or completed solely by code changes:

- Confirm whether initial publishing uses a GitHub App installation on this repository; create the App and grant minimum required permissions.
- Name trusted academic reviewers and evidence reviewers; do not invent reviewer identities.
- Obtain the exact approved NCH curriculum PDFs and relevant university notices for each course/version.
- Confirm which university-specific syllabus, PYQ and exam pattern data may be published.
- Confirm content licensing and rights to textbooks, diagrams, scans and question banks.
- Configure server-side GitHub App secrets and test with a restricted deploy preview.
- Confirm Firebase/App Check/Storage configuration before any Firestore-backed editorial storage is considered.

## 15. Definition of done

Curiva has one canonical, versioned curriculum and content system; every public learning surface reads from it; editors can create drafts and reviewers/publishers can safely approve and publish revisions; all published material carries accurate source/review status; all four BHMS years are mapped to the applicable official sources; assessment, search, progress and native export use stable IDs; and automated tests prevent data divergence. Anything short of this is a partial milestone, not "complete curriculum coverage".
