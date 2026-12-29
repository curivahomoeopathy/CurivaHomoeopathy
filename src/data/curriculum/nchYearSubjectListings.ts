import { NCH_YEAR_SOURCES } from "./curriculumSources";
import { CURRICULUM_SUBJECTS } from "./subjectRegistry";
import type { ProfessionalYear } from "./types";

export interface NchYearSubjectListing {
  id: string;
  professionalYear: ProfessionalYear;
  title: string;
  entryType: "subject" | "orientation";
  curivaSubjectId?: string;
  placementReviewRequired?: boolean;
  reviewNote?: string;
}

/**
 * Year-wise entries transcribed from the current NCH CBDC landing pages.
 * A Curiva subject ID is present only where the current Curiva catalogue has
 * a matching year-specific entry. Missing IDs are deliberate visibility gaps,
 * not permission to invent a route or competency mapping.
 */
export const NCH_YEAR_SUBJECT_LISTINGS: Record<ProfessionalYear, readonly NchYearSubjectListing[]> = {
  "1st BHMS": [
    { id: "first-cbdc-introduction", professionalYear: "1st BHMS", title: "Introduction to CBDC", entryType: "orientation" },
    { id: "first-anatomy", professionalYear: "1st BHMS", title: "Anatomy, Histology and Embryology", entryType: "subject", curivaSubjectId: "anatomy" },
    { id: "first-physiology", professionalYear: "1st BHMS", title: "Human Physiology and Biochemistry", entryType: "subject", curivaSubjectId: "physiology" },
    { id: "first-pharmacy", professionalYear: "1st BHMS", title: "Homoeopathic Pharmacy", entryType: "subject", curivaSubjectId: "pharmacy" },
    { id: "first-materia-medica", professionalYear: "1st BHMS", title: "Homoeopathic Materia Medica", entryType: "subject", curivaSubjectId: "materia-medica-1" },
    { id: "first-repertory-case-taking", professionalYear: "1st BHMS", title: "Homoeopathic Repertory and Case Taking", entryType: "subject" },
    { id: "first-organon-psychology", professionalYear: "1st BHMS", title: "Organon of Medicine and Homoeopathic Philosophy and Fundamentals of Psychology", entryType: "subject", curivaSubjectId: "organon-1" },
    { id: "first-yoga", professionalYear: "1st BHMS", title: "Yoga for Health Promotion", entryType: "subject" }
  ],
  "2nd BHMS": [
    { id: "second-materia-medica", professionalYear: "2nd BHMS", title: "Homoeopathic Materia Medica", entryType: "subject", curivaSubjectId: "materia-medica-2" },
    { id: "second-organon", professionalYear: "2nd BHMS", title: "Organon of Medicine and Homoeopathic Philosophy", entryType: "subject", curivaSubjectId: "organon-2" },
    { id: "second-repertory-case-taking", professionalYear: "2nd BHMS", title: "Homoeopathic Repertory and Case Taking", entryType: "subject" },
    { id: "second-fmt", professionalYear: "2nd BHMS", title: "Forensic Medicine and Toxicology", entryType: "subject", curivaSubjectId: "fmt" },
    { id: "second-pathology-microbiology", professionalYear: "2nd BHMS", title: "Pathology and Microbiology", entryType: "subject", curivaSubjectId: "pathology" },
    { id: "second-practice-medicine", professionalYear: "2nd BHMS", title: "Practice of Medicine", entryType: "subject" },
    { id: "second-surgery", professionalYear: "2nd BHMS", title: "Surgery", entryType: "subject" },
    { id: "second-obg", professionalYear: "2nd BHMS", title: "Gynaecology and Obstetrics", entryType: "subject" },
    { id: "second-yoga", professionalYear: "2nd BHMS", title: "Yoga for Health Promotion", entryType: "subject" }
  ],
  "3rd BHMS": [
    { id: "third-materia-medica", professionalYear: "3rd BHMS", title: "Homoeopathic Materia Medica", entryType: "subject", curivaSubjectId: "materia-medica-3" },
    { id: "third-organon", professionalYear: "3rd BHMS", title: "Organon of Medicine and Homoeopathic Philosophy", entryType: "subject", curivaSubjectId: "organon-3" },
    { id: "third-repertory-case-taking", professionalYear: "3rd BHMS", title: "Homoeopathic Repertory and Case Taking", entryType: "subject" },
    { id: "third-practice-medicine", professionalYear: "3rd BHMS", title: "Practice of Medicine", entryType: "subject" },
    {
      id: "third-essentials-pharmacology",
      professionalYear: "3rd BHMS",
      title: "Essentials of Pharmacology",
      entryType: "subject",
      placementReviewRequired: true,
      reviewNote: "The Third BHMS NCH page lists this subject, while a January 2026 NCH examiner-eligibility circular refers to IV BHMS. Verify the applicable approved curriculum and university implementation before assigning its year, hours or assessments."
    },
    { id: "third-surgery", professionalYear: "3rd BHMS", title: "Surgery", entryType: "subject", curivaSubjectId: "surgery" },
    { id: "third-obg", professionalYear: "3rd BHMS", title: "Gynaecology and Obstetrics", entryType: "subject", curivaSubjectId: "gynecology-obstetrics" },
    { id: "third-community-medicine", professionalYear: "3rd BHMS", title: "Community Medicine", entryType: "subject" },
    { id: "third-yoga", professionalYear: "3rd BHMS", title: "Yoga for Health Promotion", entryType: "subject" }
  ],
  "4th BHMS": [
    { id: "fourth-materia-medica", professionalYear: "4th BHMS", title: "Homoeopathic Materia Medica", entryType: "subject", curivaSubjectId: "materia-medica-4" },
    { id: "fourth-organon", professionalYear: "4th BHMS", title: "Organon of Medicine and Homoeopathic Philosophy", entryType: "subject", curivaSubjectId: "organon-4" },
    { id: "fourth-repertory", professionalYear: "4th BHMS", title: "Homoeopathic Repertory", entryType: "subject", curivaSubjectId: "repertory" },
    { id: "fourth-practice-medicine", professionalYear: "4th BHMS", title: "Practice of Medicine", entryType: "subject", curivaSubjectId: "practice-of-medicine" },
    { id: "fourth-community-medicine", professionalYear: "4th BHMS", title: "Community Medicine", entryType: "subject" },
    { id: "fourth-yoga", professionalYear: "4th BHMS", title: "Yoga for Health Promotion", entryType: "subject" }
  ]
};

export function getNchYearListingSummary() {
  return (Object.keys(NCH_YEAR_SUBJECT_LISTINGS) as ProfessionalYear[]).map((year) => {
    const entries = NCH_YEAR_SUBJECT_LISTINGS[year];
    const curivaMappedEntries = entries.filter((entry) =>
      entry.curivaSubjectId && CURRICULUM_SUBJECTS.some((subject) => subject.id === entry.curivaSubjectId)
    );
    return {
      year,
      source: NCH_YEAR_SOURCES[year],
      officialEntryCount: entries.length,
      curivaMappedCount: curivaMappedEntries.length,
      notInCurivaCatalogue: entries.filter((entry) => !entry.curivaSubjectId),
      unmappedSubjectCount: entries.filter((entry) => entry.entryType === "subject" && !entry.curivaSubjectId).length,
      reviewRequiredCount: entries.filter((entry) => entry.placementReviewRequired).length
    };
  });
}
