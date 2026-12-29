import type { CurriculumSourceReference, ProfessionalYear } from "./types";

/**
 * Official NCH year-wise CBDC landing pages.
 *
 * These pages are suitable as year-level subject-listing references. They are
 * not substitutes for the approved subject curriculum PDFs or competency tables.
 */
export const NCH_YEAR_SOURCES: Record<ProfessionalYear, CurriculumSourceReference> = {
  "1st BHMS": {
    id: "nch-first-bhms-cbdc-index",
    authority: "National Commission for Homoeopathy",
    professionalYear: "1st BHMS",
    title: "First BHMS CBDC",
    url: "https://nch.org.in/first-bhms",
    sourceType: "official-year-index",
    lastCheckedOn: "2026-12-29",
    limitation: "Confirms the year-wise subject listing only. Topic-level competency alignment requires review of the applicable approved curriculum document."
  },
  "2nd BHMS": {
    id: "nch-second-bhms-cbdc-index",
    authority: "National Commission for Homoeopathy",
    professionalYear: "2nd BHMS",
    title: "Second BHMS CBDC",
    url: "https://nch.org.in/second-bhms",
    sourceType: "official-year-index",
    lastCheckedOn: "2026-12-29",
    limitation: "Confirms the year-wise subject listing only. Topic-level competency alignment requires review of the applicable approved curriculum document."
  },
  "3rd BHMS": {
    id: "nch-third-bhms-cbdc-index",
    authority: "National Commission for Homoeopathy",
    professionalYear: "3rd BHMS",
    title: "Third BHMS CBDC",
    url: "https://nch.org.in/Third-bhms",
    sourceType: "official-year-index",
    lastCheckedOn: "2026-12-29",
    limitation: "Confirms the year-wise subject listing only. Topic-level competency alignment requires review of the applicable approved curriculum document."
  },
  "4th BHMS": {
    id: "nch-fourth-bhms-cbdc-index",
    authority: "National Commission for Homoeopathy",
    professionalYear: "4th BHMS",
    title: "Fourth BHMS CBDC",
    url: "https://nch.org.in/fourth-bhms",
    sourceType: "official-year-index",
    lastCheckedOn: "2026-12-29",
    limitation: "Confirms the year-wise subject listing only. Topic-level competency alignment requires review of the applicable approved curriculum document."
  }
};

export const CURRICULUM_SOURCE_LAST_CHECKED = "2026-12-29";
