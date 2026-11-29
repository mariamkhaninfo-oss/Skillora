import React from 'react';
import { Mic, Presentation, MessageSquareText, Briefcase, UserRound, MonitorPlay } from 'lucide-react';

interface PlaceholderMediaProps {
  variant:
    | 'hero-workspace'
    | 'spoken-english'
    | 'public-speaking'
    | 'professional-comm'
    | 'career-bootcamp'
    | 'trainer-portrait';
  alt: string;
  className?: string;
}

/**
 * Neutral, local SVG & vector placeholders so there are zero fragile external URLs.
 * Replace with real photography in /public/images when ready.
 */
export function PlaceholderMedia({ variant, alt, className = '' }: PlaceholderMediaProps) {
  if (variant === 'trainer-portrait') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#EEF4FF] to-[#DEE9FB] text-[#142D4E] ${className}`}
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 border border-[#E2E8F0] shadow-sm">
          <UserRound className="h-8 w-8 text-[#142D4E]" aria-hidden="true" />
        </div>
        <span className="mt-2.5 text-[11px] font-medium tracking-wide text-[#6B7280]">
          Trainer photo placeholder
        </span>
      </div>
    );
  }

  if (variant === 'hero-workspace') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#142D4E] via-[#1B3A63] to-[#001835] p-4 text-white ${className}`}
      >
        {/* Subtle architectural grid lines */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
          viewBox="0 0 400 180"
          fill="none"
          aria-hidden="true"
        >
          <path d="M0 45H400M0 90H400M0 135H400" stroke="#98F1D3" strokeWidth="1" />
          <path d="M80 0V180M200 0V180M320 0V180" stroke="#98F1D3" strokeWidth="1" />
          <circle cx="320" cy="45" r="36" stroke="#F2B75B" strokeWidth="1.5" />
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            <MonitorPlay className="h-3.5 w-3.5 text-[#98F1D3]" aria-hidden="true" />
            Interactive Practice Stage
          </span>
          <span className="text-[11px] font-medium text-[#D5E3FF]">
            Visual Placeholder
          </span>
        </div>

        <div className="relative z-10 flex items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-white">
              Guided Speaking &amp; Feedback Lab
            </p>
            <p className="text-xs text-[#D5E3FF]">
              Facilitated by SKILLORA Trainer · Sample Preview
            </p>
          </div>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
            <Mic className="h-4 w-4 text-white" aria-hidden="true" />
          </span>
        </div>
      </div>
    );
  }

  const programMeta: Record<
    'spoken-english' | 'public-speaking' | 'professional-comm' | 'career-bootcamp',
    {
      bg: string;
      accent: string;
      icon: React.ReactNode;
      label: string;
    }
  > = {
    'spoken-english': {
      bg: 'from-[#142D4E] to-[#1D406D]',
      accent: '#98F1D3',
      icon: <Mic className="h-7 w-7 text-white" aria-hidden="true" />,
      label: 'Live Online Speaking Drills',
    },
    'public-speaking': {
      bg: 'from-[#006B55] to-[#27856C]',
      accent: '#F2B75B',
      icon: <Presentation className="h-7 w-7 text-white" aria-hidden="true" />,
      label: 'Stage & Presentation Practice',
    },
    'professional-comm': {
      bg: 'from-[#142D4E] to-[#27856C]',
      accent: '#D5E3FF',
      icon: <MessageSquareText className="h-7 w-7 text-white" aria-hidden="true" />,
      label: 'Workplace Communication Lab',
    },
    'career-bootcamp': {
      bg: 'from-[#001835] to-[#142D4E]',
      accent: '#F2B75B',
      icon: <Briefcase className="h-7 w-7 text-white" aria-hidden="true" />,
      label: 'Career & Interview Readiness',
    },
  };

  const meta = programMeta[variant];

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${meta.bg} ${className}`}
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
        viewBox="0 0 320 180"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="275" cy="35" r="65" stroke={meta.accent} strokeWidth="1.5" />
        <circle cx="45" cy="155" r="48" stroke="#FFFFFF" strokeWidth="1" />
        <path d="M0 120 Q120 75 320 130" stroke={meta.accent} strokeWidth="1.5" />
      </svg>

      <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 border border-white/20 backdrop-blur-sm">
          {meta.icon}
        </div>
        <span className="text-xs font-medium text-white/90">{meta.label}</span>
      </div>
    </div>
  );
}
