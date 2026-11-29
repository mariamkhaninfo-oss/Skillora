/**
 * Global site settings, navigation links, hero copy, and footer structure.
 * Edit text here to update brand copy across SKILLORA without modifying UI components.
 */

export interface NavLinkItem {
  label: string;
  href: string;
}

export const siteSettings = {
  brandName: 'SKILLORA',
  tagline: 'Learn Skills. Build Confidence. Shape Your Future.',
  hero: {
    kicker: 'Upcoming Cohorts · Details to be announced',
    headline: 'Your Skills Shape Your Future.',
    description:
      'Build communication confidence, develop professional skills, and prepare for real-world opportunities through practical, hands-on learning experiences designed for university students, graduates, young professionals, and organizations.',
    primaryCta: {
      label: 'Explore Programs',
      href: '/programs',
    },
    secondaryCta: {
      label: 'Discover SKILLORA',
      href: '/about',
    },
    partnerPlaceholderNote:
      '[Placeholder] Partner organizations & university collaborators — logos and endorsements to be added.',
    workspacePreview: {
      title: 'Live Cohort Workspace Preview',
      statusLabel: 'Sample Session View',
      sessionTitle: 'Guided Practice & Feedback Lab',
      sessionSubtitle: 'Facilitated by SKILLORA Trainer · [Placeholder Session]',
      metrics: [
        {
          label: 'Confidence Milestone',
          value: '[Placeholder]',
          note: 'Tracked across modules',
        },
        {
          label: 'Active Practice Labs',
          value: '[Placeholder]',
          note: 'Guided cohort sessions',
        },
      ],
      nextSession: {
        title: 'Next Cohort Schedule',
        subtitle: 'Dates & cohort timing to be announced',
        ctaLabel: 'View Programs',
        ctaHref: '/programs',
      },
    },
  },
  whySkillora: {
    kicker: 'The SKILLORA Standard',
    title: 'Why Choose SKILLORA',
    description:
      'Built for demonstrable real-world capability, combining guided practice with structured feedback rather than passive lectures.',
    pillars: [
      {
        id: 'experiential',
        iconName: 'psychology',
        title: 'Practical Experiential Learning',
        description:
          'Simulated workplace scenarios, live speaking drills, and practical exercises designed around real communication challenges.',
        footerNote: 'Active Application',
      },
      {
        id: 'structured',
        iconName: 'stairs',
        title: 'Structured Step-by-Step Development',
        description:
          'Carefully scaffolded curricula that guide learners from foundational confidence to workplace-ready execution.',
        footerNote: 'Scaffolded Progression',
      },
      {
        id: 'guidance',
        iconName: 'support',
        title: 'Direct Trainer Guidance',
        description:
          'Dedicated trainer review and constructive feedback loops to help each participant refine clarity and delivery.',
        footerNote: 'Guided Feedback',
      },
      {
        id: 'measurable',
        iconName: 'check',
        title: 'Measurable Growth & Structured Review',
        description:
          'Clear evaluation rubrics and practical deliverables so learners can track tangible progress across every stage.',
        footerNote: 'Rubric-Based Progress',
      },
    ],
  },
  finalCta: {
    kicker: 'Step Up Today',
    title: 'Ready to Build Skills that Define Your Career?',
    description:
      'Explore practical, trainer-led programs designed to strengthen communication, workplace readiness, and leadership confidence.',
    primaryCta: {
      label: 'Explore All Programs',
      href: '/programs',
    },
    secondaryCta: {
      label: 'Speak with an Advisor',
      href: '/contact',
    },
    highlights: [
      'Structured evaluation rubrics',
      'Small-group practice focus',
      'Flexible cohort scheduling',
    ],
  },
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'Explore Programs', href: '/programs' },
    { label: 'Learning Areas', href: '/learning-areas' },
    { label: 'For Institutions', href: '/institutions' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] as NavLinkItem[],
  footer: {
    copyright: '© 2026 SKILLORA. All rights reserved.',
    legalLinks: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
    companyLinks: [
      { label: 'About Us', href: '/about' },
      { label: 'Trainers', href: '/trainers' },
      { label: 'Contact', href: '/contact' },
      { label: 'Learner Login', href: '/login' },
    ],
  },
};
