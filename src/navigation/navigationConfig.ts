export type NavigationItem = { label: string; description: string; to: string };
export type NavigationGroup = { label: 'Learn' | 'Practice' | 'Library' | 'Guidance'; to: string; description: string; items: NavigationItem[] };

// Canonical source for the global desktop disclosures and mobile drawer.
export const navigationGroups: NavigationGroup[] = [
  {
    label: 'Learn',
    to: '/subjects',
    description: 'Follow your BHMS syllabus and continue where you left off.',
    items: [
      { label: 'All subjects', description: 'Browse the complete learning map', to: '/subjects' },
      { label: 'BHMS years', description: 'Open your professional-year portal', to: '/student-resources' },
      { label: 'My Study', description: 'Your personal study plan and saved progress', to: '/my-study' },
      { label: 'Study toolkit', description: 'Plan focused study sessions', to: '/study-toolkit' },
      { label: 'Free books', description: 'Read curated learning resources', to: '/free-books' }
    ]
  },
  {
    label: 'Practice',
    to: '/quizzes',
    description: 'Build recall through questions, flashcards and exam preparation.',
    items: [
      { label: 'Question practice', description: 'Test understanding by subject', to: '/quizzes' },
      { label: 'Exam Centre', description: 'Build timed papers and revise missed answers', to: '/exam-centre' },
      { label: 'MCQ simulator', description: 'Prepare with exam-style questions', to: '/aiapget-mcq-simulator' },
      { label: 'Flashcards', description: 'Review concepts with active recall', to: '/flashcards' },
      { label: 'Visual study maps', description: 'See relationships between topics', to: '/visualization' }
    ]
  },
  {
    label: 'Library',
    to: '/materia-medica',
    description: 'Search the reference library for structured academic learning.',
    items: [
      { label: 'Materia Medica', description: 'Explore remedy references and keynotes', to: '/materia-medica' },
      { label: 'Repertory', description: 'Study rubrics and symptom relationships', to: '/repertory' },
      { label: 'Public education', description: 'Read health-education guides', to: '/public-education' },
      { label: 'My library', description: 'Return to saved learning resources', to: '/library' }
    ]
  },
  {
    label: 'Guidance',
    to: '/about',
    description: 'Understand Curiva, its learning standards and support options.',
    items: [
      { label: 'About Curiva', description: 'Learn about the platform', to: '/about' },
      { label: 'Learning support', description: 'Find answers and study guidance', to: '/faq' },
      { label: 'Privacy', description: 'Review how account information is handled', to: '/privacy-policy' },
      { label: 'Medical disclaimer', description: 'Read the educational-use boundary', to: '/disclaimer' }
    ]
  }
];

export const quickNavigationItems: NavigationItem[] = [
  { label: 'Materia Medica', description: 'Classical remedy references', to: '/materia-medica' },
  { label: 'Repertory', description: 'Rubrics and repertory study', to: '/repertory' },
  { label: 'Clinical Guides', description: 'Structured learning references', to: '/clinical-guides' },
  { label: 'BHMS Syllabus', description: 'Professional-year study hubs', to: '/student-resources' },
  { label: 'Flashcards', description: 'Active-recall practice', to: '/flashcards' },
  { label: 'Study Toolkit', description: 'Organise focused study', to: '/study-toolkit' },
  { label: 'Anatomy', description: 'Build structural foundations', to: '/anatomy' },
  { label: 'Organon', description: 'Year-wise BHMS Organon syllabus pages', to: '/organon-philosophy' }
];
