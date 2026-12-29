import {
  CURRICULUM_SUBJECTS,
  getCurriculumCoverageSummary,
  getCurriculumSubjectsByYear
} from "../src/data/curriculum/subjectRegistry";

const yearSummaries = getCurriculumCoverageSummary();
const totalSubjectIndexEntries = CURRICULUM_SUBJECTS.length;
const totalMappedSubjects = CURRICULUM_SUBJECTS.filter(
  (subject) => subject.mappingStatus !== "subject-index-only"
).length;
const totalIndexOnly = totalSubjectIndexEntries - totalMappedSubjects;

console.log("CURIVA BHMS CURRICULUM COVERAGE AUDIT");
console.log("====================================");
console.log("This report counts subject-index and competency-mapping records in Curiva.");
console.log("It does not measure syllabus completeness, student progress or practical competence.");
console.log("");
for (const item of yearSummaries) {
  const subjects = getCurriculumSubjectsByYear(item.year);
  const indexOnly = subjects.filter((subject) => subject.mappingStatus === "subject-index-only").length;
  console.log(`${item.year}: ${item.subjectCount} subject index entries | ${item.competencyMappedCount} competency-mapped | ${indexOnly} index-only`);
  console.log(`  NCH reference: ${item.source.title} (${item.source.url})`);
}
console.log("");
console.log(`TOTAL: ${totalSubjectIndexEntries} subject index entries | ${totalMappedSubjects} competency-mapped | ${totalIndexOnly} index-only`);
console.log("Do not interpret subject index entries as mapped NCH competencies.");
