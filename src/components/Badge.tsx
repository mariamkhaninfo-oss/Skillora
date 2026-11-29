import React from 'react';

export type BadgeTone = 'navy' | 'green' | 'gold' | 'neutral' | 'on-dark';

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  navy: 'bg-[#DEE9FB] text-[#142D4E]',
  green: 'bg-[#27856C]/10 text-[#006B55]',
  gold: 'bg-[#F2B75B]/15 border border-[#F2B75B]/40 text-[#9A6712]',
  neutral: 'bg-[#F4F6F8] text-[#44474E] border border-[#E2E8F0]',
  'on-dark': 'bg-[#27856C] text-white',
};

export function Badge({ children, tone = 'green', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-[0.03em] whitespace-nowrap ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
