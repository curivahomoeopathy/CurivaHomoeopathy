import type { CanonicalSubject } from "./contentModel";

/**
 * Curiva's canonical discipline identities.
 *
 * These IDs are editorial grouping for navigation and content reuse.
 * They are not NCH subject codes or competency mappings.
 */
export const CANONICAL_CURRICULUM_SUBJECTS: readonly CanonicalSubject[] = [
  { id: "anatomy", preferredTitle: "Anatomy, Histology and Embryology", aliases: ["Human Anatomy"], category: "Pre-Clinical", lifecycle: "active" },
  { id: "physiology", preferredTitle: "Physiology and Biochemistry", aliases: ["Human Physiology and Biochemistry"], category: "Pre-Clinical", lifecycle: "active" },
  { id: "pharmacy", preferredTitle: "Homoeopathic Pharmacy", aliases: [], category: "Homoeopathic Core", lifecycle: "active" },
  { id: "materia-medica", preferredTitle: "Homoeopathic Materia Medica", aliases: ["Materia Medica"], category: "Homoeopathic Core", lifecycle: "active" },
  { id: "organon", preferredTitle: "Organon of Medicine and Homoeopathic Philosophy", aliases: ["Organon of Medicine", "Fundamentals of Psychology"], category: "Homoeopathic Core", lifecycle: "active" },
  { id: "repertory-case-taking", preferredTitle: "Homoeopathic Repertory and Case Taking", aliases: ["Homoeopathic Repertory"], category: "Homoeopathic Core", lifecycle: "active" },
  { id: "pathology-microbiology", preferredTitle: "Pathology and Microbiology", aliases: ["Pathology"], category: "Para-Clinical", lifecycle: "active" },
  { id: "forensic-medicine-toxicology", preferredTitle: "Forensic Medicine and Toxicology", aliases: ["FMT", "Forensic Medicine"], category: "Para-Clinical", lifecycle: "active" },
  { id: "practice-of-medicine", preferredTitle: "Practice of Medicine", aliases: [], category: "Clinical", lifecycle: "active" },
  { id: "surgery", preferredTitle: "Surgery", aliases: [], category: "Clinical", lifecycle: "active" },
  { id: "obstetrics-gynaecology", preferredTitle: "Obstetrics and Gynaecology", aliases: ["Gynaecology and Obstetrics", "OBG"], category: "Clinical", lifecycle: "active" },
  { id: "pharmacology", preferredTitle: "Essentials of Pharmacology", aliases: [], category: "Interdisciplinary", lifecycle: "active" },
  { id: "community-medicine", preferredTitle: "Community Medicine", aliases: [], category: "Clinical", lifecycle: "active" },
  { id: "yoga-health-promotion", preferredTitle: "Yoga for Health Promotion", aliases: ["Yoga"], category: "Supplementary", lifecycle: "active" }
] as const;

export const LEGACY_CATALOGUE_SUBJECT_TO_CANONICAL_ID: Readonly<Record<string, string>> = {
  anatomy: "anatomy",
  physiology: "physiology",
  pharmacy: "pharmacy",
  "materia-medica-1": "materia-medica",
  "materia-medica-2": "materia-medica",
  "materia-medica-3": "materia-medica",
  "materia-medica-4": "materia-medica",
  "organon-1": "organon",
  "organon-2": "organon",
  "organon-3": "organon",
  "organon-4": "organon",
  pathology: "pathology-microbiology",
  fmt: "forensic-medicine-toxicology",
  "practice-of-medicine": "practice-of-medicine",
  surgery: "surgery",
  "gynecology-obstetrics": "obstetrics-gynaecology",
  repertory: "repertory-case-taking"
};
