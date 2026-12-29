import type { TeachingTemplateId, TeachingTemplateProfile } from "./types";

export const SUBJECT_TEACHING_PROFILES: Record<TeachingTemplateId, TeachingTemplateProfile> = {
  "anatomy-regional": {
    id: "anatomy-regional",
    title: "Regional and structural learning",
    teachingSequence: ["Orientation and anatomical position", "Boundaries and extent", "Parts, attachments and relations", "Blood supply and innervation", "Surface and applied anatomy"],
    visualMethods: ["Labelled regional diagrams", "Cross-sections and anatomical relations", "Surface-marking exercises", "Specimen or model identification"],
    assessmentMethods: ["Diagram labelling", "Spotter or specimen identification", "Structured viva", "Short and long answers"],
    teachingNote: "Teach spatial relationships before isolated facts. Distinguish normal anatomy from clinical examples."
  },
  "physiology-mechanism": {
    id: "physiology-mechanism",
    title: "Mechanism and feedback learning",
    teachingSequence: ["Define the physiological question", "Identify stimulus and sensor", "Trace control centre and effector", "Explain response and feedback", "Interpret graphs and applied changes"],
    visualMethods: ["Mechanism flowcharts", "Time-series graphs", "Pressure-volume or dose-response curves", "Experiment and recording diagrams"],
    assessmentMethods: ["Mechanism explanation", "Graph interpretation", "Practical record", "Viva and case-based questions"],
    teachingNote: "Move from cell and organ mechanisms to whole-body regulation. State variables and direction of change explicitly."
  },
  "pharmacy-workflow": {
    id: "pharmacy-workflow",
    title: "Pharmaceutical workflow learning",
    teachingSequence: ["Source and identity", "Authentication and quality", "Preparation method", "Potentisation or formulation as prescribed", "Dispensing, storage and quality control"],
    visualMethods: ["Process flowcharts", "Equipment diagrams", "Label and packaging examples", "Quality-control checklists"],
    assessmentMethods: ["Practical demonstration", "Viva", "Preparation record", "Label and error-identification exercise"],
    teachingNote: "Separate historical or system-specific preparation concepts from established pharmaceutical quality and safety requirements."
  },
  "classical-doctrine": {
    id: "classical-doctrine",
    title: "Primary-text and philosophy learning",
    teachingSequence: ["Read the source passage", "Define key terms", "Establish historical context", "Explain the stated principle", "Compare interpretations and critically evaluate"],
    visualMethods: ["Aphorism maps", "Concept comparison tables", "Chronology and author maps", "Case discussion prompts"],
    assessmentMethods: ["Text interpretation", "Structured short answer", "Comparative essay", "Viva"],
    teachingNote: "Clearly label classical homoeopathic doctrine and historical interpretation; do not present doctrine as established biomedical fact."
  },
  "materia-medica-study": {
    id: "materia-medica-study",
    title: "Remedy-source and comparative learning",
    teachingSequence: ["Remedy identity and source", "Preparation and proving or historical records", "Characteristic reported features", "Modalities and concomitants", "Compare with related entries and assess the record critically"],
    visualMethods: ["Remedy comparison matrices", "Source and family tables", "Symptom organisation charts", "Recall maps"],
    assessmentMethods: ["Comparative viva", "Short notes", "Matching and differentiation exercises", "Critical-source appraisal"],
    teachingNote: "Distinguish proving reports, traditional Materia Medica descriptions and modern clinical evidence."
  },
  "case-analysis": {
    id: "case-analysis",
    title: "Structured case and reasoning learning",
    teachingSequence: ["Collect a structured history", "Clarify and evaluate findings", "Select and justify categories or rubrics", "Compare alternatives", "Review the result and plan follow-up"],
    visualMethods: ["Case maps", "Decision trees", "Rubric-selection tables", "Worked examples"],
    assessmentMethods: ["Observed case-taking", "Case-based viva", "Reasoning record", "Repertorisation exercise"],
    teachingNote: "A repertorial result is an aid to study, not a substitute for diagnosis, clinical judgement or appropriate referral."
  },
  "pathology-process": {
    id: "pathology-process",
    title: "Pathogenesis and morphology learning",
    teachingSequence: ["Establish normal structure and function", "Identify the cause", "Trace pathogenesis", "Describe gross and microscopic changes", "Connect findings with clinical features and investigations"],
    visualMethods: ["Pathogenesis flowcharts", "Gross and microscopic images", "Comparison tables", "Laboratory result interpretation"],
    assessmentMethods: ["Specimen and slide discussion", "Mechanism questions", "Viva", "Case-based interpretation"],
    teachingNote: "Use current diagnostic terminology and distinguish established disease mechanisms from illustrative teaching models."
  },
  "medico-legal-scenario": {
    id: "medico-legal-scenario",
    title: "Law, evidence and scenario learning",
    teachingSequence: ["Identify the legal question", "Check the current applicable law", "Establish the facts and examination requirements", "Explain documentation and procedure", "Evaluate ethical and professional implications"],
    visualMethods: ["Scenario timelines", "Documentation checklists", "Decision pathways", "Evidence tables"],
    assessmentMethods: ["Scenario-based viva", "Structured written answer", "Documentation exercise", "Legal provision recall"],
    teachingNote: "Verify the current statutory text and jurisdiction before presenting a legal rule as current."
  },
  "clinical-reasoning": {
    id: "clinical-reasoning",
    title: "Clinical reasoning and safe-care learning",
    teachingSequence: ["Presenting concern and history", "Focused examination", "Red flags and urgency", "Differential diagnosis", "Investigations and evidence-based management or referral"],
    visualMethods: ["Clinical pathways", "Differential tables", "Investigation algorithms", "Case summaries"],
    assessmentMethods: ["Case-based discussion", "Clinical viva", "OSCE-style station", "Written problem-solving"],
    teachingNote: "Teach recognition of limitations, emergency escalation, evidence-based care and referral alongside clinical reasoning."
  },
  "clinical-procedure": {
    id: "clinical-procedure",
    title: "Procedural principles and supervised practice",
    teachingSequence: ["Relevant anatomy", "Indication and contraindication", "Preparation and safety", "Procedural principles", "Aftercare and complications"],
    visualMethods: ["Procedure sequence diagrams", "Anatomy overlays", "Instrument identification", "Simulation checklists"],
    assessmentMethods: ["Simulation", "Observed structured station", "Viva", "Complication recognition"],
    teachingNote: "Online material prepares learners for supervised training; it does not authorise independent procedures."
  },
  "obg-timeline": {
    id: "obg-timeline",
    title: "Reproductive and pregnancy timeline learning",
    teachingSequence: ["Normal reproductive physiology", "Cycle or gestational timeline", "Normal development and care", "Recognise deviations and warning signs", "Emergency response, referral and follow-up"],
    visualMethods: ["Cycle diagrams", "Gestational timelines", "Foetal development illustrations", "Care pathway charts"],
    assessmentMethods: ["Timeline interpretation", "Case-based viva", "OSCE-style communication station", "Short and long answers"],
    teachingNote: "Emphasise maternal and foetal safety, timely escalation and current clinical guidance."
  },
  "population-health": {
    id: "population-health",
    title: "Population and prevention learning",
    teachingSequence: ["Define the population and health problem", "Measure frequency and distribution", "Identify determinants", "Apply prevention and screening principles", "Evaluate programme outcomes"],
    visualMethods: ["Epidemiological curves", "Study-design diagrams", "Screening pathways", "Public-health dashboards"],
    assessmentMethods: ["Data interpretation", "Field exercise", "Programme evaluation", "Short-answer problems"],
    teachingNote: "Explain denominators, bias, uncertainty and the limits of population-level conclusions."
  },
  "general-concept": {
    id: "general-concept",
    title: "Concept-first learning",
    teachingSequence: ["Introduce the question", "Define the essential terms", "Explain the core concept", "Apply it to an example", "Summarise and test understanding"],
    visualMethods: ["Concept maps", "Comparison tables", "Annotated diagrams", "Worked examples"],
    assessmentMethods: ["Retrieval questions", "Short answer", "Viva", "Application exercise"],
    teachingNote: "Use the simplest structure that accurately represents the topic; do not force an unsuitable subject template."
  }
};

export const SUBJECT_TEMPLATE_BY_ID: Record<string, TeachingTemplateId> = {
  anatomy: "anatomy-regional",
  physiology: "physiology-mechanism",
  pharmacy: "pharmacy-workflow",
  "organon-1": "classical-doctrine",
  "organon-2": "classical-doctrine",
  "organon-3": "classical-doctrine",
  "organon-4": "classical-doctrine",
  "materia-medica-1": "materia-medica-study",
  "materia-medica-2": "materia-medica-study",
  "materia-medica-3": "materia-medica-study",
  "materia-medica-4": "materia-medica-study",
  pathology: "pathology-process",
  fmt: "medico-legal-scenario",
  surgery: "clinical-procedure",
  "gynecology-obstetrics": "obg-timeline",
  "practice-of-medicine": "clinical-reasoning",
  repertory: "case-analysis"
};

export function getTeachingTemplateProfile(id: string): TeachingTemplateProfile {
  const templateId = SUBJECT_TEMPLATE_BY_ID[id] ?? "general-concept";
  return SUBJECT_TEACHING_PROFILES[templateId];
}
