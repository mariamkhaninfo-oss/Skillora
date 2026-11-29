/**
 * The 5-step SKILLORA Learning Framework:
 * Assess -> Learn -> Practise -> Evaluate -> Improve
 */

export interface MethodologyStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: 'assess' | 'learn' | 'practise' | 'evaluate' | 'improve';
  isFinalStep?: boolean;
}

export const methodologySection = {
  kicker: 'Structured Pedagogy',
  title: 'The SKILLORA Learning Framework',
  description:
    'A continuous five-step cycle designed to turn concepts into reliable, everyday workplace habits.',
};

export const methodologySteps: MethodologyStep[] = [
  {
    number: '01',
    title: '1. Assess',
    subtitle: 'Baseline Check',
    description:
      'Identify current strengths, communication habits, and priority areas for development before starting.',
    iconName: 'assess',
  },
  {
    number: '02',
    title: '2. Learn',
    subtitle: 'Guided Concepts',
    description:
      'Explore clear, practical frameworks in live interactive sessions focused on real-world application.',
    iconName: 'learn',
  },
  {
    number: '03',
    title: '3. Practise',
    subtitle: 'Safe Simulation',
    description:
      'Apply concepts through guided speaking drills, roleplay scenarios, and structured group exercises.',
    iconName: 'practise',
  },
  {
    number: '04',
    title: '4. Evaluate',
    subtitle: 'Rubric Review',
    description:
      'Receive constructive, criteria-based trainer feedback on clarity, structure, delivery, and confidence.',
    iconName: 'evaluate',
  },
  {
    number: '05',
    title: '5. Improve',
    subtitle: 'Targeted Growth',
    description:
      'Refine specific habits through focused follow-up exercises so progress carries into real situations.',
    iconName: 'improve',
    isFinalStep: true,
  },
];
