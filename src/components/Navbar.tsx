import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteSettings } from '../content/siteSettings';
import { AppLink, useRouter } from '../lib/router';
import { Button } from './Button';

export function SkilloraLogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#142D4E" />
      <path
        d="M11 25.5L17.5 19L22 23.5L29 14.5"
        stroke="#27856C"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 14.5H29V19.5"
        stroke="#F2B75B"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Navbar() {
  const { pathname } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-[0_1px_8px_rgba(20,45,78,0.04)]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        {/* Left: Brand Lockup + Desktop Nav */}
        <div className="flex items-center gap-6 lg:gap-8">
          <AppLink
            href="/"
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap"
            aria-label="SKILLORA Home"
          >
            <SkilloraLogoMark className="h-8 w-8 shrink-0" />
            <span className="text-lg font-extrabold tracking-tight text-[#001835]">
              {siteSettings.brandName}
            </span>
          </AppLink>

          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {siteSettings.navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);

              return (
                <AppLink
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#DEE9FB] text-[#001835]'
                      : 'text-[#44474E] hover:bg-[#F4F6F8] hover:text-[#001835]'
                  }`}
                >
                  {link.label}
                </AppLink>
              );
            })}
          </nav>
        </div>

        {/* Right: Actions + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <AppLink
            href="/login"
            className="hidden sm:inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold text-[#44474E] hover:text-[#001835] whitespace-nowrap shrink-0 transition-colors"
          >
            Login
          </AppLink>

          <Button
            href="/programs"
            variant="primary"
            size="md"
            className="hidden sm:inline-flex"
          >
            Explore Programs
          </Button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#001835] hover:bg-[#F4F6F8] xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Slide-Down Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#E2E8F0] bg-white px-4 pb-6 pt-3 shadow-lg xl:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteSettings.navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);

              return (
                <AppLink
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-4 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#DEE9FB] text-[#001835]'
                      : 'text-[#202B38] hover:bg-[#F4F6F8]'
                  }`}
                >
                  {link.label}
                </AppLink>
              );
            })}
            <div className="mt-3 flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-4 sm:hidden">
              <Button href="/login" variant="outline" size="md" className="w-full">
                Login
              </Button>
              <Button href="/programs" variant="primary" size="md" className="w-full">
                Explore Programs
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
