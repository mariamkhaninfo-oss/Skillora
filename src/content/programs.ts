/**
 * Flagship SKILLORA Programs.
 * Edit prices, schedules, summaries, or add new cohorts here.
 * Note: Prices are set to "Price: To be announced" until finalized.
 */

export interface Program {
  id: string;
  slug: string;
  category: string;
  title: string;
  duration: string;
  format: string;
  level: string;
  summary: string;
  price: string; // Single editable price field per program
  cohortNote: string;
  imageAlt: string;
  visualVariant: 'spoken-english' | 'public-speaking' | 'professional-comm' | 'career-bootcamp';
  outcomes: string[];
  curriculumOutline: string[];
}

export const programsSection = {
  kicker: 'Structured Cohorts',
  title: 'Flagship Programs',
  description:
    'Practical, trainer-guided curricula focused on active practice and measurable improvement.',
  viewAllLabel: 'View All Programs',
  viewAllHref: '/programs',
};

export const flagshipPrograms: Program[] = [
  {
    id: 'beyond-spoken-english',
    slug: 'beyond-spoken-english',
    category: 'Communication & Language',
    title: 'Beyond Spoken English',
    duration: '2 Months',
    format: 'Live Online',
    level: 'Beginner & Elementary',
    summary:
      'Live cohort speaking practice, pronunciation and clarity guidance, and structured everyday workplace communication drills.',
    price: 'Price: To be announced',
    cohortNote: 'Live Online Cohort',
    imageAlt:
      'Illustration representing Beyond Spoken English live online speaking practice',
    visualVariant: 'spoken-english',
    outcomes: [
      'Speak more comfortably in everyday academic and workplace conversations',
      'Organize thoughts clearly before responding in discussions',
      'Build consistent spoken fluency through guided weekly practice',
    ],
    curriculumOutline: [
      'Diagnostic baseline & speaking confidence habits',
      'Everyday clarity, pacing, and active listening',
      'Workplace scenarios, meetings, and Q&A practice',
      'Final practical speaking evaluation & feedback plan',
    ],
  },
  {
    id: 'public-speaking-presentation',
    slug: 'public-speaking-and-presentation-skills',
    category: 'Communication & Leadership',
    title: 'Public Speaking & Presentation Skills',
    duration: '4 Weeks',
    format: 'Interactive Labs',
    level: 'Beginner to Intermediate',
    summary:
      'Build stage and camera composure, structure persuasive presentations, and deliver ideas clearly to diverse audiences.',
    price: 'Price: To be announced',
    cohortNote: 'Practical Speaking Labs',
    imageAlt:
      'Illustration representing Public Speaking and Presentation Skills workshops',
    visualVariant: 'public-speaking',
    outcomes: [
      'Manage presentation nerves with structured preparation routines',
      'Structure clear openings, core arguments, and memorable closings',
      'Respond calmly and concisely during audience Q&A',
    ],
    curriculumOutline: [
      'Audience framing & presentation architecture',
      'Vocal projection, pacing, and non-verbal presence',
      'Visual storytelling and slide clarity',
      'Live presentation delivery & rubric evaluation',
    ],
  },
  {
    id: 'professional-communication',
    slug: 'professional-communication',
    category: 'Workplace Skills',
    title: 'Professional Communication',
    duration: '4 Weeks',
    format: 'Applied Workshops',
    level: 'Beginner to Intermediate',
    summary:
      'Clear business writing, structured emails and briefs, meeting participation, and constructive workplace collaboration.',
    price: 'Price: To be announced',
    cohortNote: 'Applied Case Practice',
    imageAlt:
      'Illustration representing Professional Communication workplace scenarios',
    visualVariant: 'professional-comm',
    outcomes: [
      'Write concise, action-oriented emails, updates, and briefs',
      'Contribute constructively in team meetings and cross-functional syncs',
      'Handle feedback and difficult conversations professionally',
    ],
    curriculumOutline: [
      'Clarity-first professional writing principles',
      'Meeting preparation, updates, and active alignment',
      'Stakeholder communication & constructive feedback',
      'Workplace communication capstone simulation',
    ],
  },
  {
    id: 'career-readiness-bootcamp',
    slug: 'career-readiness-bootcamp',
    category: 'Career Readiness',
    title: 'Career Readiness Bootcamp',
    duration: '5 Days',
    format: 'Intensive Sprint',
    level: 'University Students & Graduates',
    summary:
      'Focused CV and profile refinement, structured interview practice, professional positioning, and career transition readiness.',
    price: 'Price: To be announced',
    cohortNote: '5-Day Intensive',
    imageAlt:
      'Illustration representing Career Readiness Bootcamp interview and portfolio preparation',
    visualVariant: 'career-bootcamp',
    outcomes: [
      'Present academic projects and experience clearly on a modern CV',
      'Answer behavioral and competency interview questions with structure',
      'Approach applications and employer outreach with greater confidence',
    ],
    curriculumOutline: [
      'Day 1: Career positioning & strength mapping',
      'Day 2: CV, portfolio & professional profile structure',
      'Day 3: Behavioral & structured interview frameworks',
      'Day 4: Mock interviews & live feedback',
      'Day 5: Action plan & evaluation review',
    ],
  },
];
