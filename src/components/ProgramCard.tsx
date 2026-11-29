import React from 'react';
import { Clock, Laptop, ArrowUpRight } from 'lucide-react';
import { Program } from '../content/programs';
import { Button } from './Button';
import { PlaceholderMedia } from './PlaceholderMedia';
import { AppLink } from '../lib/router';

interface ProgramCardProps {
  program: Program;
}

export function ProgramCard({ program }: ProgramCardProps) {
  const detailHref = `/programs/${program.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_1px_3px_rgba(20,45,78,0.04),0_4px_12px_rgba(20,45,78,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(20,45,78,0.08),0_2px_6px_rgba(20,45,78,0.04)]">
      {/* 16:9 Head Visual */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF4FF]">
        <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
          <PlaceholderMedia variant={program.visualVariant} alt={program.imageAlt} />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#006B55] shadow-sm backdrop-blur-sm">
          {program.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {/* Clean unboxed metadata row */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B7280]">
            <span className="inline-flex items-center gap-1 font-medium text-[#202B38]">
              <Clock className="h-3.5 w-3.5 text-[#27856C]" aria-hidden="true" />
              {program.duration}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Laptop className="h-3.5 w-3.5 text-[#6B7280]" aria-hidden="true" />
              {program.format}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#006B55]">{program.level}</span>
          </div>

          <h3 className="mt-3 text-lg font-bold leading-snug text-[#001835] group-hover:text-[#27856C] transition-colors">
            <AppLink href={detailHref} className="focus:outline-none">
              {program.title}
            </AppLink>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#6B7280] line-clamp-3">
            {program.summary}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#E2E8F0]">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <span className="block text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
                Tuition
              </span>
              <p className="text-sm font-bold text-[#001835]">{program.price}</p>
            </div>
            <span className="rounded-md bg-[#EEF4FF] px-2.5 py-1 text-[11px] font-semibold text-[#142D4E]">
              {program.cohortNote}
            </span>
          </div>

          <Button href={detailHref} variant="primary" size="md" className="w-full">
            <span>View Program</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  );
}
