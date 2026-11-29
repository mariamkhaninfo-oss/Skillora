import React from 'react';
import { Globe, GraduationCap, Compass } from 'lucide-react';
import { siteSettings } from '../content/siteSettings';
import { learningAreas } from '../content/learningAreas';
import { flagshipPrograms } from '../content/programs';
import { AppLink } from '../lib/router';
import { SkilloraLogoMark } from './Navbar';

export function Footer() {
  return (
    <footer className="w-full bg-[#EEF4FF] border-t border-[#E2E8F0] text-[#202B38]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6 mb-12">
          {/* Brand Summary Column */}
          <div className="lg:col-span-2 flex flex-col pr-4">
            <AppLink href="/" className="flex items-center gap-2.5 mb-4 w-fit">
              <SkilloraLogoMark className="h-8 w-8" />
              <span className="text-lg font-extrabold tracking-tight text-[#001835]">
                {siteSettings.brandName}
              </span>
            </AppLink>
            <p className="text-sm leading-relaxed text-[#44474E] max-w-sm mb-6">
              {siteSettings.tagline}
            </p>
            <div className="flex items-center gap-2.5" aria-hidden="true">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#DEE9FB] text-[#142D4E]">
                <Globe className="h-4 w-4" />
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#DEE9FB] text-[#142D4E]">
                <GraduationCap className="h-4 w-4" />
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#DEE9FB] text-[#142D4E]">
                <Compass className="h-4 w-4" />
              </span>
            </div>
          </div>

          {/* Learning Areas */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#001835] mb-1">
              Learning Areas
            </h3>
            {learningAreas.slice(0, 4).map((area) => (
              <AppLink
                key={area.id}
                href={area.href}
                className="text-sm text-[#44474E] hover:text-[#001835] transition-colors"
              >
                {area.title}
              </AppLink>
            ))}
          </div>

          {/* Flagship Programs */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#001835] mb-1">
              Flagship Programs
            </h3>
            {flagshipPrograms.map((prog) => (
              <AppLink
                key={prog.id}
                href={`/programs/${prog.slug}`}
                className="text-sm text-[#44474E] hover:text-[#001835] transition-colors"
              >
                {prog.title}
              </AppLink>
            ))}
          </div>

          {/* Institutional Solutions */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#001835] mb-1">
              Institutional Solutions
            </h3>
            <AppLink
              href="/institutions"
              className="text-sm text-[#44474E] hover:text-[#001835] transition-colors"
            >
              University Cohorts
            </AppLink>
            <AppLink
              href="/institutions"
              className="text-sm text-[#44474E] hover:text-[#001835] transition-colors"
            >
              Corporate Teams
            </AppLink>
            <AppLink
              href="/institutions"
              className="text-sm text-[#44474E] hover:text-[#001835] transition-colors"
            >
              Tailored Curricula
            </AppLink>
            <AppLink
              href="/contact"
              className="text-sm text-[#44474E] hover:text-[#001835] transition-colors"
            >
              Request Proposal
            </AppLink>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#001835] mb-1">
              Company
            </h3>
            {siteSettings.footer.companyLinks.map((link) => (
              <AppLink
                key={link.href}
                href={link.href}
                className="text-sm text-[#44474E] hover:text-[#001835] transition-colors"
              >
                {link.label}
              </AppLink>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 border-t border-[#D8E3F5] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <p>{siteSettings.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            {siteSettings.footer.legalLinks.map((link) => (
              <AppLink
                key={link.href}
                href={link.href}
                className="hover:text-[#001835] transition-colors"
              >
                {link.label}
              </AppLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
