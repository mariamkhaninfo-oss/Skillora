/**
 * The 6 core SKILLORA Learning Areas.
 * Edit titles, descriptions, or links here without modifying UI components.
 */

export interface LearningArea {
  id: string;
  slug: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  iconName: 'voice' | 'career' | 'workplace' | 'leadership' | 'business' | 'global';
  tone: 'green' | 'navy';
}

export const learningAreasSection = {
  kicker: 'Domain Competencies',
  title: 'Explore Learning Areas',
  description:
    'Six focused skill domains bridging academic study and real-world workplace readiness.',
};

export const learningAreas: LearningArea[] = [
  {
    id: 'communication-language',
    slug: 'communication-and-language-development',
    title: 'Communication & Language Development',
    description:
      'Build spoken English fluency, articulate ideas clearly, and communicate with poise across academic and workplace conversations.',
    ctaLabel: 'Explore Area',
    href: '/learning-areas#communication',
    iconName: 'voice',
    tone: 'green',
  },
  {
    id: 'career-readiness',
    slug: 'career-readiness-and-employability',
    title: 'Career Readiness & Employability',
    description:
      'Strengthen interview preparation, CV and portfolio presentation, and practical transition skills for competitive job markets.',
    ctaLabel: 'Explore Area',
    href: '/learning-areas#career-readiness',
    iconName: 'career',
    tone: 'navy',
  },
  {
    id: 'professional-workplace',
    slug: 'professional-and-workplace-skills',
    title: 'Professional & Workplace Skills',
    description:
      'Develop effective business writing, meeting etiquette, stakeholder collaboration, and day-to-day professional effectiveness.',
    ctaLabel: 'Explore Area',
    href: '/learning-areas#workplace',
    iconName: 'workplace',
    tone: 'green',
  },
  {
    id: 'leadership-personal',
    slug: 'leadership-and-personal-development',
    title: 'Leadership & Personal Development',
    description:
      'Cultivate self-awareness, structured decision-making, team accountability, and confident leadership presence.',
    ctaLabel: 'Explore Area',
    href: '/learning-areas#leadership',
    iconName: 'leadership',
    tone: 'navy',
  },
  {
    id: 'entrepreneurship-business',
    slug: 'entrepreneurship-and-business-skills',
    title: 'Entrepreneurship & Business Skills',
    description:
      'Practise structured pitching, practical problem framing, client communication, and foundational business execution.',
    ctaLabel: 'Explore Area',
    href: '/learning-areas#entrepreneurship',
    iconName: 'business',
    tone: 'green',
  },
  {
    id: 'global-readiness',
    slug: 'global-readiness-and-international-communication',
    title: 'Global Readiness & International Communication',
    description:
      'Prepare for cross-cultural collaboration, remote international teams, and clear professional expression across borders.',
    ctaLabel: 'Explore Area',
    href: '/learning-areas#global-readiness',
    iconName: 'global',
    tone: 'navy',
  },
];
