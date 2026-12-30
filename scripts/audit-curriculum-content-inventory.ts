import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

export type CurriculumContentDomain =
  | "catalogue"
  | "curriculum-index"
  | "lesson-content"
  | "subject-specific-content"
  | "assessment"
  | "reference-library"
  | "editorial"
  | "integration";

export interface CurriculumContentSourceDescriptor {
  path: string;
  domain: CurriculumContentDomain;
  description: string;
  migrationState: "canonical-foundation" | "pilot-source" | "legacy-source" | "legacy-assessment" | "legacy-editorial" | "curiva-curated";
  recordPattern?: string;
}

export interface CurriculumContentInventoryItem extends CurriculumContentSourceDescriptor {
  exists: boolean;
  bytes: number;
  sha256?: string;
  approximateRecordMarkers?: number;
  importedBy: string[];
  exportNames: string[];
}

export const CURRICULUM_CONTENT_SOURCE_MANIFEST: readonly CurriculumContentSourceDescriptor[] = [
  { path: "src/data/bhmsSubjects.ts", domain: "catalogue", description: "Legacy year-specific BHMS subject catalogue.", migrationState: "legacy-source", recordPattern: "\\bid\\s*:\\s*['\"][^'\"]+['\"]" },
  { path: "src/data/curriculum/subjectRegistry.ts", domain: "curriculum-index", description: "Existing subject navigation registry; currently subject-index-only.", migrationState: "canonical-foundation", recordPattern: "id:\\s*subject\\.id" },
  { path: "src/data/curriculum/nchYearSubjectListings.ts", domain: "curriculum-index", description: "Transcribed NCH year-wise subject listings and explicit placement flags.", migrationState: "canonical-foundation", recordPattern: "id:\\s*['\"][^'\"]+['\"]" },
  { path: "src/data/curriculum/curriculumSources.ts", domain: "curriculum-index", description: "Official NCH year-index source references and limitations.", migrationState: "canonical-foundation" },
  { path: "src/data/curriculum/subjectTeachingProfiles.ts", domain: "curriculum-index", description: "Subject-specific teaching sequence and method profiles.", migrationState: "canonical-foundation" },
  { path: "src/data/curriculum/subjectConnections.ts", domain: "integration", description: "Curiva-curated cross-subject relationships.", migrationState: "curiva-curated" },
  { path: "src/data/cbdc_subject_curriculum_data.ts", domain: "curriculum-index", description: "Legacy CBDC unit/chapter/topic hierarchy and route mapping.", migrationState: "legacy-source", recordPattern: "id:\\s*['\"][^'\"]+['\"]" },
  { path: "src/data/cbdc_topics_study_data.ts", domain: "lesson-content", description: "Legacy structured topic study notes and exam prompts.", migrationState: "legacy-source", recordPattern: "^\\s*['\"][^'\"]+['\"]\\s*:" },
  { path: "src/data/anatomyModulesData.ts", domain: "subject-specific-content", description: "Anatomy module content used by the visual learning pilot.", migrationState: "pilot-source", recordPattern: "^\\s*['\"][^'\"]+['\"]\\s*:" },
  { path: "src/data/anatomyAdditionalModules.ts", domain: "subject-specific-content", description: "Additional Anatomy module content.", migrationState: "pilot-source" },
  { path: "src/data/physiologyModulesData.ts", domain: "subject-specific-content", description: "Physiology mechanism and practical learning modules used by the pilot.", migrationState: "pilot-source", recordPattern: "^\\s*['\"][^'\"]+['\"]\\s*:" },
  { path: "src/data/fmtModulesData.ts", domain: "subject-specific-content", description: "FMT section/chapter hierarchy.", migrationState: "legacy-source", recordPattern: "id:\\s*['\"][^'\"]+['\"]" },
  { path: "src/data/fmtChaptersSectionA.ts", domain: "subject-specific-content", description: "FMT Section A chapter content, part one.", migrationState: "legacy-source" },
  { path: "src/data/fmtChaptersSectionA_Part2.ts", domain: "subject-specific-content", description: "FMT Section A chapter content, part two.", migrationState: "legacy-source" },
  { path: "src/data/fmtChaptersSectionA_Part3.ts", domain: "subject-specific-content", description: "FMT Section A chapter content, part three.", migrationState: "legacy-source" },
  { path: "src/data/fmtChaptersSectionB_Part1.ts", domain: "subject-specific-content", description: "FMT Section B chapter content, part one.", migrationState: "legacy-source" },
  { path: "src/data/fmtChaptersSectionB_Part2.ts", domain: "subject-specific-content", description: "FMT Section B chapter content, part two.", migrationState: "legacy-source" },
  { path: "src/data/materiaMedica.ts", domain: "subject-specific-content", description: "Legacy Materia Medica remedy profiles.", migrationState: "legacy-source", recordPattern: "id:\\s*['\"][^'\"]+['\"]" },
  { path: "src/data/organonCurriculum.ts", domain: "subject-specific-content", description: "Year-specific Organon curriculum records and aphorism ranges.", migrationState: "legacy-source", recordPattern: "slug:\\s*['\"][^'\"]+['\"]" },
  { path: "src/data/organonAuthoredContent.ts", domain: "subject-specific-content", description: "Curiva-authored Organon teaching material.", migrationState: "legacy-source" },
  { path: "src/data/organon_aphorism_text.lock.json", domain: "reference-library", description: "Locked Organon aphorism text reference dataset.", migrationState: "legacy-source" },
  { path: "src/data/organon_data.ts", domain: "subject-specific-content", description: "Legacy Organon lesson and aphorism data.", migrationState: "legacy-source" },
  { path: "src/data/cbdc_organon_syllabus.ts", domain: "curriculum-index", description: "Legacy Organon CBDC syllabus dataset.", migrationState: "legacy-source" },
  { path: "src/data/pathologyData.ts", domain: "subject-specific-content", description: "Legacy Pathology subject material.", migrationState: "legacy-source" },
  { path: "src/data/nchPathologyCurriculum.ts", domain: "curriculum-index", description: "Pathology-specific NCH curriculum material.", migrationState: "legacy-source" },
  { path: "src/data/nchGynecologyCurriculum.ts", domain: "curriculum-index", description: "OBG-specific NCH curriculum material.", migrationState: "legacy-source" },
  { path: "src/data/nchCurriculumGeneral.ts", domain: "curriculum-index", description: "Legacy NCH general curriculum dataset.", migrationState: "legacy-source" },
  { path: "src/data/nchCurriculumPractical.ts", domain: "curriculum-index", description: "Legacy NCH practical curriculum dataset.", migrationState: "legacy-source" },
  { path: "src/data/nchCurriculumSystemic.ts", domain: "curriculum-index", description: "Legacy NCH systemic curriculum dataset.", migrationState: "legacy-source" },
  { path: "src/data/clinicalHandbookData.ts", domain: "subject-specific-content", description: "Clinical handbook educational content.", migrationState: "legacy-source" },
  { path: "src/data/flashcards_data.ts", domain: "assessment", description: "Legacy flashcard data source.", migrationState: "legacy-assessment" },
  { path: "src/data/flashcards_data.json", domain: "assessment", description: "Legacy structured flashcard JSON dataset.", migrationState: "legacy-assessment" },
  { path: "src/data/medicalMcqBank.ts", domain: "assessment", description: "Legacy medical MCQ bank.", migrationState: "legacy-assessment" },
  { path: "src/data/aiapget_questions.ts", domain: "assessment", description: "AIAPGET question dataset.", migrationState: "legacy-assessment" },
  { path: "src/data/pyqs_data.ts", domain: "assessment", description: "Previous-year question dataset.", migrationState: "legacy-assessment" },
  { path: "src/data/fmtMcqs.ts", domain: "assessment", description: "FMT MCQ bank.", migrationState: "legacy-assessment" },
  { path: "src/data/blogPosts.ts", domain: "editorial", description: "Source-controlled public blog content; current API is read-only.", migrationState: "legacy-editorial", recordPattern: "id:\\s*['\"][^'\"]+['\"]" }
];

function walkSourceFiles(directory: string, root: string): string[] {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) return walkSourceFiles(absolute, root);
    if (!entry.isFile() || !/\\.(?:ts|tsx|js|jsx|mjs|cjs)$/.test(entry.name) || entry.name.endsWith(".d.ts")) return [];
    return [path.relative(root, absolute).split(path.sep).join("/")];
  });
}

function resolveImportTarget(importer: string, specifier: string, root: string): string | undefined {
  let base: string;
  if (specifier.startsWith(".")) {
    base = path.resolve(root, path.dirname(importer), specifier);
  } else if (specifier.startsWith("@/")) {
    base = path.resolve(root, specifier.slice(2));
  } else {
    return undefined;
  }

  const candidates = [
    base,
    ...[".ts", ".tsx", ".js", ".jsx", ".json"].map((extension) => base + extension),
    ...["index.ts", "index.tsx", "index.js", "index.jsx"].map((indexFile) => path.join(base, indexFile))
  ];
  const match = candidates.find((candidate) => existsSync(candidate) && statSync(candidate).isFile());
  return match ? path.relative(root, match).split(path.sep).join("/") : undefined;
}

function findImporters(root: string, sourcePath: string, sourceFiles: readonly string[]): string[] {
  const importPattern = /(?:from\\s*|import\\s*)["']([^"']+)["']/g;
  return sourceFiles.filter((importer) => {
    if (importer === sourcePath) return false;
    const content = readFileSync(path.join(root, importer), "utf8");
    for (const match of content.matchAll(importPattern)) {
      if (resolveImportTarget(importer, match[1], root) === sourcePath) return true;
    }
    return false;
  }).sort();
}

export function buildCurriculumContentInventory(root = process.cwd()): CurriculumContentInventoryItem[] {
  const absoluteRoot = path.resolve(root);
  const sourceFiles = walkSourceFiles(path.join(absoluteRoot, "src"), absoluteRoot);

  return CURRICULUM_CONTENT_SOURCE_MANIFEST.map((descriptor) => {
    const absolutePath = path.join(absoluteRoot, descriptor.path);
    const exists = existsSync(absolutePath);
    if (!exists) {
      return { ...descriptor, exists: false, bytes: 0, importedBy: [], exportNames: [] };
    }

    const content = readFileSync(absolutePath, "utf8");
    const recordPattern = descriptor.recordPattern ? new RegExp(descriptor.recordPattern, "gm") : undefined;
    const exportNames = [...content.matchAll(/export\\s+(?:const|function|interface|type|class)\\s+([A-Za-z0-9_]+)/g)]
      .map((match) => match[1]);
    const sha256 = createHash("sha256").update(content).digest("hex");

    return {
      ...descriptor,
      exists: true,
      bytes: Buffer.byteLength(content, "utf8"),
      sha256,
      approximateRecordMarkers: recordPattern ? [...content.matchAll(recordPattern)].length : undefined,
      importedBy: findImporters(absoluteRoot, descriptor.path, sourceFiles),
      exportNames
    };
  });
}

export function formatCurriculumContentInventory(items: readonly CurriculumContentInventoryItem[]): string {
  const lines = [
    "CURIVA LEGACY CURRICULUM AND CONTENT INVENTORY",
    "===============================================",
    "Counts are source-file/import metrics, not proof of syllabus or teaching-content completeness.",
    ""
  ];

  for (const item of items) {
    lines.push(`[${item.exists ? "FOUND" : "MISSING"}] ${item.path}`);
    lines.push(`  domain=${item.domain} state=${item.migrationState} bytes=${item.bytes}`);
    if (item.approximateRecordMarkers !== undefined) {
      lines.push(`  approximate record markers=${item.approximateRecordMarkers}`);
    }
    lines.push(`  imported by=${item.importedBy.length ? item.importedBy.join(", ") : "no static importer detected"}`);
    lines.push(`  exports=${item.exportNames.length ? item.exportNames.join(", ") : "none detected"}`);
  }

  const missing = items.filter((item) => !item.exists);
  lines.push("");
  lines.push(`TOTAL SOURCES: ${items.length} | FOUND: ${items.length - missing.length} | MISSING: ${missing.length}`);
  return lines.join("\\n");
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const inventory = buildCurriculumContentInventory();
  if (process.argv.includes("--json")) {
    process.stdout.write(JSON.stringify(inventory, null, 2) + "\\n");
  } else {
    process.stdout.write(formatCurriculumContentInventory(inventory) + "\\n");
  }
  if (inventory.some((item) => !item.exists)) process.exitCode = 1;
}
