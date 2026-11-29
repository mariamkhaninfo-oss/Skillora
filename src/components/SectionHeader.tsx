import React from 'react';
import { Badge, BadgeTone } from './Badge';

interface SectionHeaderProps {
  kicker: string;
  title: string;
  description: string;
  align?: 'center' | 'left';
  kickerTone?: BadgeTone;
  action?: React.ReactNode;
}

export function SectionHeader({
  kicker,
  title,
  description,
  align = 'center',
  kickerTone = 'green',
  action,
}: SectionHeaderProps) {
  if (align === 'left') {
    return (
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Badge tone={kickerTone} className="uppercase">
            {kicker}
          </Badge>
          <h2 className="mt-2 text-3xl sm:text-[40px] sm:leading-[48px] font-bold tracking-[-0.02em] text-[#001835] text-balance">
            {title}
          </h2>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#6B7280]">
            {description}
          </p>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center">
      <Badge tone={kickerTone} className="uppercase">
        {kicker}
      </Badge>
      <h2 className="mt-2 text-3xl sm:text-[40px] sm:leading-[48px] font-bold tracking-[-0.02em] text-[#001835] text-balance">
        {title}
      </h2>
      <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#6B7280]">
        {description}
      </p>
    </div>
  );
}
