/**
 * Learner testimonials & perspectives.
 * Marked as sample placeholders until verified learner feedback is collected.
 */

export interface TestimonialItem {
  id: string;
  label: string;
  quote: string;
  authorName: string;
  authorRole: string;
}

export const testimonialsSection = {
  kicker: 'Learner Perspectives',
  title: 'Learner Experiences & Perspectives',
  description:
    'Sample feedback cards ready to be replaced with verified reviews from SKILLORA cohorts.',
};

export const testimonials: TestimonialItem[] = [
  {
    id: 'sample-1',
    label: 'Sample testimonial — replace with real feedback',
    quote:
      'Placeholder feedback describing how guided speaking practice and constructive trainer notes helped build confidence in workplace discussions.',
    authorName: 'Learner Name [Placeholder]',
    authorRole: 'Program Participant · Beyond Spoken English',
  },
  {
    id: 'sample-2',
    label: 'Sample testimonial — replace with real feedback',
    quote:
      'Placeholder feedback highlighting structured interview preparation, CV clarity, and mock interview coaching during the Career Readiness Bootcamp.',
    authorName: 'Learner Name [Placeholder]',
    authorRole: 'Graduate Cohort · Career Readiness Bootcamp',
  },
  {
    id: 'sample-3',
    label: 'Sample testimonial — replace with real feedback',
    quote:
      'Placeholder feedback sharing how rubric-based presentation reviews improved structure, pacing, and Q&A composure.',
    authorName: 'Learner Name [Placeholder]',
    authorRole: 'Cohort Member · Public Speaking & Presentation Skills',
  },
];
