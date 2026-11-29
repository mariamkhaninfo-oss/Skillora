/**
 * Trainer & Mentor profiles.
 * Replace these clearly marked placeholders with confirmed trainer names, roles, and photos.
 */

export interface TrainerPlaceholder {
  id: string;
  name: string;
  roleOrQualification: string;
  summary: string;
  photoAlt: string;
}

export const trainersSection = {
  kicker: 'Facilitation & Mentorship',
  title: 'Learn from Practitioners, Not Just Lecturers',
  description:
    'SKILLORA sessions are designed around guided practice, clear rubrics, and direct feedback from experienced trainers.',
  highlights: [
    'Practical, feedback-driven cohort facilitation',
    '[Placeholder] Trainer selection criteria & qualifications to be added',
    '[Placeholder] Faculty bios and domain credentials to be added',
  ],
  ctaLabel: 'View Trainer Directory (Placeholders)',
  ctaHref: '/trainers',
};

export const trainerPlaceholders: TrainerPlaceholder[] = [
  {
    id: 'trainer-1',
    name: 'Trainer Name',
    roleOrQualification: 'Role / Qualification — to be added',
    summary:
      'Placeholder profile for a SKILLORA communication and spoken-language facilitator. Real biography and credentials to be added.',
    photoAlt: 'Placeholder portrait frame for SKILLORA Trainer 1',
  },
  {
    id: 'trainer-2',
    name: 'Trainer Name',
    roleOrQualification: 'Role / Qualification — to be added',
    summary:
      'Placeholder profile for a SKILLORA presentation and public speaking coach. Real biography and credentials to be added.',
    photoAlt: 'Placeholder portrait frame for SKILLORA Trainer 2',
  },
  {
    id: 'trainer-3',
    name: 'Trainer Name',
    roleOrQualification: 'Role / Qualification — to be added',
    summary:
      'Placeholder profile for a SKILLORA career readiness and workplace skills mentor. Real biography and credentials to be added.',
    photoAlt: 'Placeholder portrait frame for SKILLORA Trainer 3',
  },
];
