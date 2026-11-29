import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Laptop } from 'lucide-react';
import { flagshipPrograms } from '../content/programs';
import { learningAreas } from '../content/learningAreas';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { ProgramCard } from '../components/ProgramCard';

interface PlaceholderPageProps {
  pathname: string;
}

export function PlaceholderPage({ pathname }: PlaceholderPageProps) {
  // Handle dynamic course route /programs/[slug]
  if (pathname.startsWith('/programs/')) {
    const slug = pathname.replace('/programs/', '');
    const program = flagshipPrograms.find((p) => p.slug === slug);

    if (program) {
      return (
        <div className="mx-auto max-w-5xl px-4 sm:px-8 py-12 lg:py-16">
          <Button href="/programs" variant="outline" size="sm" className="mb-6">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Programs</span>
          </Button>

          <Card padding="lg">
            <Badge tone="green">{program.category}</Badge>
            <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#001835]">
              {program.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#202B38]">
                <Clock className="h-4 w-4 text-[#27856C]" aria-hidden="true" />
                {program.duration}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Laptop className="h-4 w-4" aria-hidden="true" />
                {program.format}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#006B55]">{program.level}</span>
              <span aria-hidden="true">·</span>
              <span className="font-bold text-[#142D4E]">{program.price}</span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-[#44474E]">
              {program.summary}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 pt-6 border-t border-[#E2E8F0]">
              <div>
                <h2 className="text-lg font-bold text-[#001835]">Key Learning Outcomes</h2>
                <ul className="mt-3 space-y-2.5">
                  {program.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5 text-sm text-[#44474E]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#27856C]" aria-hidden="true" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#001835]">Curriculum Outline</h2>
                <ol className="mt-3 space-y-2.5">
                  {program.curriculumOutline.map((item, idx) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#44474E]">
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DEE9FB] text-xs font-bold text-[#142D4E]">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#EEF4FF] p-5">
              <div>
                <p className="text-sm font-bold text-[#001835]">
                  Full enrollment &amp; FAQ view coming in Phase 3
                </p>
                <p className="text-xs text-[#6B7280]">
                  Interested in joining or sponsoring a cohort? Contact our team for upcoming dates.
                </p>
              </div>
              <Button href="/contact" variant="primary" size="md">
                <span>Inquire About Cohort</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Card>
        </div>
      );
    }
  }

  // Handle /programs listing preview
  if (pathname === '/programs') {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-12 lg:py-16">
        <Badge tone="green">Programs Directory · Phase 3 Full Expansion</Badge>
        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#001835]">
          SKILLORA Flagship Programs
        </h1>
        <p className="mt-2 max-w-2xl text-base text-[#6B7280]">
          Explore our four core programs below. Filtering, detailed FAQs, and cohort enrollment flows will be expanded in Phase 3.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {flagshipPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>
    );
  }

  // Handle /learning-areas preview
  if (pathname === '/learning-areas') {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-12 lg:py-16">
        <Badge tone="green">Learning Areas · Phase 3 Full Expansion</Badge>
        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#001835]">
          Six Core Learning Areas
        </h1>
        <p className="mt-2 max-w-2xl text-base text-[#6B7280]">
          Each SKILLORA track connects structured theory with real-world workplace application.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {learningAreas.map((area) => (
            <Card key={area.id} className="flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#001835]">{area.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                  {area.description}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                <Button href="/programs" variant="outline" size="sm">
                  View Related Programs
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Generic clean placeholder page for remaining Phase 3 routes
  const routeCopy: Record<string, { title: string; subtitle: string; phase: string }> = {
    '/institutions': {
      title: 'Institutional & University Training',
      subtitle:
        'Custom communication and career-readiness cohorts for university students and corporate teams. Full proposal request form will be built in Phase 3.',
      phase: 'Phase 3 Public Page',
    },
    '/trainers': {
      title: 'Trainers & Mentors',
      subtitle:
        'Directory of SKILLORA practitioners and facilitators. Placeholder profiles will be updated once trainer bios and photos are provided.',
      phase: 'Phase 3 Public Page',
    },
    '/about': {
      title: 'About SKILLORA',
      subtitle:
        'SKILLORA helps university students, graduates, young professionals, and organizations build practical communication, career, workplace, and leadership skills.',
      phase: 'Phase 3 Public Page',
    },
    '/contact': {
      title: 'Contact SKILLORA',
      subtitle:
        'Speak with an advisor or ask about upcoming cohorts and institutional partnerships. A working contact form will be added in Phase 3.',
      phase: 'Phase 3 Public Page',
    },
    '/login': {
      title: 'Learner & Trainer Login',
      subtitle:
        'Sign-in UI will be implemented in Phase 3 and connected to real authentication in Phase 6.',
      phase: 'Phase 3 Auth UI',
    },
    '/register': {
      title: 'Create Your SKILLORA Account',
      subtitle:
        'Learner registration UI will be built in Phase 3 and connected to real authentication in Phase 6.',
      phase: 'Phase 3 Auth UI',
    },
    '/privacy': {
      title: 'Privacy Policy',
      subtitle:
        'Privacy policy placeholder page. Final legal text to be added prior to public launch.',
      phase: 'Legal Placeholder',
    },
    '/terms': {
      title: 'Terms of Service',
      subtitle:
        'Terms of service placeholder page. Final legal text to be added prior to public launch.',
      phase: 'Legal Placeholder',
    },
  };

  const info = routeCopy[pathname] ?? {
    title: 'Page Not Found',
    subtitle: 'The requested page does not exist yet. Return to the SKILLORA homepage to explore programs.',
    phase: 'Navigation',
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-8 py-16 lg:py-24">
      <Card padding="lg" className="text-center">
        <Badge tone="navy" className="mx-auto">
          {info.phase}
        </Badge>
        <h1 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#001835]">
          {info.title}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#6B7280]">
          {info.subtitle}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Homepage</span>
          </Button>
          <Button href="/programs" variant="outline" size="md">
            <span>View Flagship Programs</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}
