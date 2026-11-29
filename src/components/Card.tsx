import React from 'react';

interface CardProps {
  children: React.ReactNode;
  hoverable?: boolean;
  className?: string;
  padding?: 'none' | 'md' | 'lg';
}

const paddingClasses = {
  none: '',
  md: 'p-4 sm:p-5',
  lg: 'p-6',
};

export function Card({
  children,
  hoverable = false,
  className = '',
  padding = 'lg',
}: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_1px_3px_rgba(20,45,78,0.04),0_4px_12px_rgba(20,45,78,0.03)] ${
        hoverable
          ? 'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(20,45,78,0.08),0_2px_6px_rgba(20,45,78,0.04)]'
          : ''
      } ${paddingClasses[padding]} ${className}`}
    >
      {children}
    </div>
  );
}
