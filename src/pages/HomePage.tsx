import React from 'react';
import {
  ArrowRight,
  PlayCircle,
  CalendarCheck,
  Mic,
  Award,
  Briefcase,
  Brain,
  TrendingUp,
  Globe,
  Compass,
  Layers,
  UserCheck,
  CheckCircle2,
  BarChart3,
  BookOpen,
  Users,
  ClipboardCheck,
  ArrowUpCircle,
  GraduationCap,
  LineChart,
  SlidersHorizontal,
  UsersRound,
  Star,
  MessageSquare,
  Building2,
  Sparkles,
} from 'lucide-react';
import { siteSettings } from '../content/siteSettings';
import { learningAreas, learningAreasSection, LearningArea } from '../content/learningAreas';
import { flagshipPrograms, programsSection } from '../content/programs';
import { methodologySection, methodologySteps, MethodologyStep } from '../content/methodology';
import { trainerPlaceholders, trainersSection } from '../content/trainers';
import { institutionsSection } from '../content/institutions';
import { testimonials, testimonialsSection } from '../content/testimonials';
import { AppLink } from '../lib/router';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { SectionHeader } from '../components/SectionHeader';
import { ProgramCard } from '../components/ProgramCard';
import { PlaceholderMedia } from '../components/PlaceholderMedia';

function LearningAreaIcon({ name }: { name: LearningArea['iconName'] }) {
  const cls = 'h-6 w-6';
  switch (name) {
    case 'voice':
      return <Mic className={cls} aria-hidden="true" />;
    case 'career':
      return <Award className={cls} aria-hidden="true" />;
    case 'workplace':
      return <Briefcase className={cls} aria-hidden="true" />;
    case 'leadership':
      return <Brain className={cls} aria-hidden="true" />;
    case 'business':
      return <TrendingUp className={cls} aria-hidden="true" />;
    case 'global':
      return <Globe className={cls} aria-hidden="true" />;
  }
}

function PillarIcon({ name }: { name: string }) {
  const cls = 'h-7 w-7';
  switch (name) {
    case 'psychology':
      return <Compass className={cls} aria-hidden="true" />;
    case 'stairs':
      return <Layers className={cls} aria-hidden="true" />;
    case 'support':
      return <UserCheck className={cls} aria-hidden="true" />;
    default:
      return <CheckCircle2 className={cls} aria-hidden="true" />;
  }
}

function MethodologyIcon({ name }: { name: MethodologyStep['iconName'] }) {
  const cls = 'h-5 w-5 text-[#27856C]';
  switch (name) {
    case 'assess':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'learn':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'practise':
      return <Users className={cls} aria-hidden="true" />;
    case 'evaluate':
      return <ClipboardCheck className={cls} aria-hidden="true" />;
    case 'improve':
      return <ArrowUpCircle className={cls} aria-hidden="true" />;
  }
}

function InstitutionFeatureIcon({ name }: { name: string }) {
  const cls = 'h-5 w-5 text-[#98F1D3] shrink-0 mt-0.5';
  switch (name) {
    case 'school':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'analytics':
      return <LineChart className={cls} aria-hidden="true" />;
    case 'tune':
      return <SlidersHorizontal className={cls} aria-hidden="true" />;
    default:
      return <UsersRound className={cls} aria-hidden="true" />;
  }
}

export function HomePage() {
  const { hero, whySkillora, finalCta } = siteSettings;

  return (
    <div className="flex w-full flex-col">
      {/* ========================================== */}
      {/* 1. HERO SECTION                            */}
      {/* ========================================== */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#EEF4FF] via-[#F4F6F8] to-[#F4F6F8] py-12 lg:py-16">
        <div className="pointer-events-none absolute -left-48 top-12 h-96 w-96 rounded-full bg-[#27856C]/5 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-32 h-96 w-96 rounded-full bg-[#142D4E]/5 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Column: Headline & Primary Actions */}
            <div className="flex flex-col lg:col-span-7">
              <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#9BF4D6]/40 px-3.5 py-1.5 text-[#006B55]">
                <Sparkles className="h-3.5 w-3.5 text-[#27856C]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.03em]">
                  {hero.kicker}
                </span>
              </div>

              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[56px] lg:leading-[64px] font-extrabold tracking-[-0.02em] text-[#001835] text-balance">
                {hero.headline}
              </h1>

              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#44474E]">
                {hero.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button href={hero.primaryCta.href} variant="primary" size="lg">
                  <span>{hero.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button href={hero.secondaryCta.href} variant="subtle" size="lg">
                  <span>{hero.secondaryCta.label}</span>
                  <PlayCircle className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>

              {/* Clearly Marked Partner Placeholder Block */}
              <div className="mt-10 rounded-xl border border-dashed border-[#C4C6CF] bg-white/70 px-4 py-3.5">
                <div className="flex items-center gap-2.5 text-xs text-[#6B7280]">
                  <Building2 className="h-4 w-4 shrink-0 text-[#142D4E]" aria-hidden="true" />
                  <span className="font-medium">{hero.partnerPlaceholderNote}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Live Cohort Workspace Preview Card */}
            <div className="relative lg:col-span-5">
              <Card padding="lg" className="shadow-[0_12px_32px_rgba(20,45,78,0.08)]">
                {/* Simulated Window Header */}
                <div className="flex items-center justify-between pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F2B75B]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27856C]" />
                    <span className="ml-1.5 text-xs font-semibold text-[#6B7280]">
                      {hero.workspacePreview.title}
                    </span>
                  </div>
                  <Badge tone="green" className="text-[11px] px-2.5 py-0.5">
                    {hero.workspacePreview.statusLabel}
                  </Badge>
                </div>

                {/* Visual Stage Placeholder */}
                <div className="h-44 w-full overflow-hidden rounded-xl border border-[#E2E8F0]">
                  <PlaceholderMedia
                    variant="hero-workspace"
                    alt="Preview illustration of a SKILLORA live cohort workspace"
                  />
                </div>

                {/* Placeholder Metrics Strip */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#EEF4FF] p-3.5">
                    <span className="block text-[11px] font-medium text-[#6B7280]">
                      {hero.workspacePreview.metrics[0].label}
                    </span>
                    <div className="mt-1 flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-[#006B55] tabular-nums">
                        {hero.workspacePreview.metrics[0].value}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#6B7280]">
                      {hero.workspacePreview.metrics[0].note}
                    </p>
                    <svg
                      className="mt-2 h-5 w-full text-[#27856C]/60"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 100 24"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 20 L20 16 L40 18 L60 10 L80 12 L100 4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div className="rounded-xl bg-[#EEF4FF] p-3.5">
                    <span className="block text-[11px] font-medium text-[#6B7280]">
                      {hero.workspacePreview.metrics[1].label}
                    </span>
                    <div className="mt-1 flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-[#142D4E] tabular-nums">
                        {hero.workspacePreview.metrics[1].value}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#6B7280]">
                      {hero.workspacePreview.metrics[1].note}
                    </p>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#D8E3F5]">
                      <div className="h-full w-1/3 rounded-full bg-[#27856C]/40" />
                    </div>
                  </div>
                </div>

                {/* Next Scheduled Cohort Strip */}
                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#F4F6F8] border border-[#E2E8F0] p-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#DEE9FB] text-[#142D4E]">
                      <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#001835]">
                        {hero.workspacePreview.nextSession.title}
                      </p>
                      <p className="truncate text-xs text-[#6B7280]">
                        {hero.workspacePreview.nextSession.subtitle}
                      </p>
                    </div>
                  </div>
                  <AppLink
                    href={hero.workspacePreview.nextSession.ctaHref}
                    className="inline-flex min-h-[36px] shrink-0 items-center rounded-lg bg-[#DEE9FB] px-3 py-1.5 text-xs font-bold text-[#001835] hover:bg-[#D8E3F5] transition-colors whitespace-nowrap"
                  >
                    {hero.workspacePreview.nextSession.ctaLabel}
                  </AppLink>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 2. LEARNING AREAS (6-CARD GRID)            */}
      {/* ========================================== */}
      <section className="w-full bg-[#F4F6F8] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <SectionHeader
            kicker={learningAreasSection.kicker}
            title={learningAreasSection.title}
            description={learningAreasSection.description}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {learningAreas.map((area) => {
              const isGreen = area.tone === 'green';
              return (
                <AppLink
                  key={area.id}
                  href={area.href}
                  className="group flex flex-col justify-between rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-[0_1px_3px_rgba(20,45,78,0.04),0_4px_12px_rgba(20,45,78,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(20,45,78,0.08),0_2px_6px_rgba(20,45,78,0.04)]"
                >
                  <div>
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                        isGreen
                          ? 'bg-[#98F1D3]/45 text-[#006B55] group-hover:bg-[#27856C] group-hover:text-white'
                          : 'bg-[#DEE9FB] text-[#142D4E] group-hover:bg-[#142D4E] group-hover:text-white'
                      }`}
                    >
                      <LearningAreaIcon name={area.iconName} />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#001835] group-hover:text-[#27856C] transition-colors">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                      {area.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-[#27856C]">
                    <span>{area.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </AppLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 3. FEATURED FLAGSHIP PROGRAMS              */}
      {/* ========================================== */}
      <section className="w-full bg-[#EEF4FF] py-14 lg:py-16 border-y border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <SectionHeader
            align="left"
            kicker={programsSection.kicker}
            title={programsSection.title}
            description={programsSection.description}
            action={
              <AppLink
                href={programsSection.viewAllHref}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#142D4E] hover:text-[#27856C] transition-colors whitespace-nowrap"
              >
                <span>{programsSection.viewAllLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </AppLink>
            }
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {flagshipPrograms.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 4. WHY CHOOSE SKILLORA (4-PILLAR GRID)     */}
      {/* ========================================== */}
      <section className="w-full bg-[#F4F6F8] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <SectionHeader
            kicker={whySkillora.kicker}
            title={whySkillora.title}
            description={whySkillora.description}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whySkillora.pillars.map((pillar, index) => {
              const isGreen = index % 2 === 0;
              return (
                <Card key={pillar.id} hoverable className="flex flex-col justify-between">
                  <div>
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-xl ${
                        isGreen
                          ? 'bg-[#98F1D3]/45 text-[#006B55]'
                          : 'bg-[#DEE9FB] text-[#142D4E]'
                      }`}
                    >
                      <PillarIcon name={pillar.iconName} />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#001835]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                      {pillar.description}
                    </p>
                  </div>
                  <p
                    className={`mt-5 pt-3 border-t border-[#E2E8F0] text-xs font-semibold ${
                      isGreen ? 'text-[#27856C]' : 'text-[#142D4E]'
                    }`}
                  >
                    {pillar.footerNote}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 5. LEARNING METHODOLOGY (5-STEP PIPELINE)  */}
      {/* ========================================== */}
      <section className="w-full bg-[#EEF4FF] py-14 lg:py-16 border-y border-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <SectionHeader
            kicker={methodologySection.kicker}
            title={methodologySection.title}
            description={methodologySection.description}
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {methodologySteps.map((step) => (
              <Card key={step.number} padding="md" className="flex flex-col">
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white tabular-nums ${
                      step.isFinalStep ? 'bg-[#27856C]' : 'bg-[#142D4E]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <MethodologyIcon name={step.iconName} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#001835]">{step.title}</h3>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#27856C]">
                  {step.subtitle}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                  {step.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 6. TRAINER & MENTOR INTRODUCTION           */}
      {/* ========================================== */}
      <section className="w-full bg-[#F4F6F8] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Statement */}
            <div className="flex flex-col lg:col-span-5">
              <Badge tone="green" className="w-fit uppercase">
                {trainersSection.kicker}
              </Badge>
              <h2 className="mt-3 text-3xl sm:text-[40px] sm:leading-[48px] font-bold tracking-[-0.02em] text-[#001835] text-balance">
                {trainersSection.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#6B7280]">
                {trainersSection.description}
              </p>

              <ul className="mt-6 space-y-3">
                {trainersSection.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#27856C]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold text-[#202B38]">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <AppLink
                  href={trainersSection.ctaHref}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-[#142D4E] hover:text-[#27856C] transition-colors"
                >
                  <span>{trainersSection.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </AppLink>
              </div>
            </div>

            {/* Right 3 Placeholder Trainer Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-7">
              {trainerPlaceholders.map((trainer) => (
                <Card key={trainer.id} padding="md" className="flex flex-col">
                  <div className="h-48 w-full overflow-hidden rounded-xl border border-[#E2E8F0]">
                    <PlaceholderMedia
                      variant="trainer-portrait"
                      alt={trainer.photoAlt}
                    />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#001835]">
                    {trainer.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#27856C]">
                    {trainer.roleOrQualification}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
                    {trainer.summary}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 7. INSTITUTIONAL TRAINING (B2B & UNIVERSITIES) */}
      {/* ========================================== */}
      <section className="w-full bg-[#142D4E] py-14 lg:py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Copy Column */}
            <div className="flex flex-col lg:col-span-7">
              <Badge tone="on-dark" className="w-fit uppercase">
                {institutionsSection.kicker}
              </Badge>
              <h2 className="mt-3 text-3xl sm:text-[40px] sm:leading-[48px] font-bold tracking-[-0.02em] text-white text-balance">
                {institutionsSection.title}
              </h2>
              <p className="mt-3 max-w-2xl text-base sm:text-lg leading-relaxed text-[#D8E3F5]">
                {institutionsSection.description}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {institutionsSection.features.map((feat) => (
                  <div key={feat.id} className="flex items-start gap-3">
                    <InstitutionFeatureIcon name={feat.iconName} />
                    <div>
                      <h3 className="text-sm font-bold text-white">{feat.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#D8E3F5]">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  href={institutionsSection.primaryCta.href}
                  variant="secondary"
                  size="lg"
                >
                  {institutionsSection.primaryCta.label}
                </Button>
                <Button
                  href={institutionsSection.secondaryCta.href}
                  variant="light-ghost"
                  size="lg"
                >
                  {institutionsSection.secondaryCta.label}
                </Button>
              </div>
            </div>

            {/* Placeholder Institutional Metrics Card */}
            <div className="lg:col-span-5">
              <Card
                padding="lg"
                className="text-[#202B38] shadow-[0_16px_40px_rgba(0,24,53,0.3)]"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                  <span className="text-sm font-bold text-[#001835]">
                    {institutionsSection.previewCard.title}
                  </span>
                  <Badge tone="gold" className="text-[11px]">
                    {institutionsSection.previewCard.badge}
                  </Badge>
                </div>

                <div className="mt-5 space-y-4">
                  {institutionsSection.previewCard.rows.map((row) => (
                    <div key={row.label}>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-[#44474E]">{row.label}</span>
                        <span className="font-semibold text-[#142D4E] tabular-nums">
                          {row.statusText}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full rounded-full bg-[#E2E8F0]">
                        <div className="h-full w-1/4 rounded-full bg-[#27856C]/30" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-xl bg-[#EEF4FF] p-4">
                  <p className="text-xs italic leading-relaxed text-[#44474E]">
                    “{institutionsSection.previewCard.quote}”
                  </p>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#001835]">
                      {institutionsSection.previewCard.quoteAuthor}
                    </span>
                    <span className="text-[11px] text-[#6B7280]">
                      {institutionsSection.previewCard.quoteRole}
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 8. TESTIMONIALS (SAMPLE PLACEHOLDERS)      */}
      {/* ========================================== */}
      <section className="w-full bg-[#F4F6F8] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <SectionHeader
            kicker={testimonialsSection.kicker}
            title={testimonialsSection.title}
            description={testimonialsSection.description}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.id} className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="gold" className="text-[11px]">
                      {item.label}
                    </Badge>
                    <div className="flex items-center gap-0.5 text-[#F2B75B]" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#202B38]">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 pt-4 border-t border-[#E2E8F0]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#142D4E] border border-[#E2E8F0]">
                    <Users className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#001835]">
                      {item.authorName}
                    </p>
                    <p className="text-xs text-[#6B7280]">{item.authorRole}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================== */}
      {/* 9. FINAL HIGH-IMPACT CTA SECTION           */}
      {/* ========================================== */}
      <section className="w-full bg-[#EEF4FF] py-14 lg:py-16 border-t border-[#E2E8F0]">
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142D4E] to-[#001835] px-6 py-12 sm:px-12 sm:py-14 text-center text-white shadow-[0_16px_40px_rgba(20,45,78,0.2)]">
            <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#27856C]/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-[#F2B75B]/15 blur-2xl" />

            <div className="relative z-10 flex flex-col items-center">
              <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.03em] text-[#9BF4D6]">
                {finalCta.kicker}
              </span>

              <h2 className="mt-3 max-w-2xl text-3xl sm:text-[40px] sm:leading-[48px] font-bold tracking-[-0.02em] text-white text-balance">
                {finalCta.title}
              </h2>

              <p className="mt-3 max-w-xl text-base sm:text-lg leading-relaxed text-[#D8E3F5]">
                {finalCta.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                <Button href={finalCta.primaryCta.href} variant="secondary" size="lg">
                  <span>{finalCta.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href={finalCta.secondaryCta.href} variant="light-ghost" size="lg">
                  <span>{finalCta.secondaryCta.label}</span>
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#D8E3F5]">
                {finalCta.highlights.map((highlight) => (
                  <span key={highlight} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#9BF4D6]" aria-hidden="true" />
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
