import React from 'react';
import { AppLink } from '../lib/router';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'subtle' | 'light-ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children' | 'href'> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#142D4E] text-white hover:bg-[#001835] shadow-[0_4px_14px_rgba(20,45,78,0.18)] hover:shadow-[0_4px_18px_rgba(20,45,78,0.28)]',
  secondary:
    'bg-[#27856C] text-white hover:bg-[#006B55] shadow-[0_4px_14px_rgba(39,133,108,0.2)] hover:shadow-[0_4px_18px_rgba(39,133,108,0.3)]',
  outline:
    'border-[1.5px] border-[#142D4E] bg-transparent text-[#142D4E] hover:bg-[#142D4E]/5',
  subtle:
    'bg-[#DEE9FB] text-[#001835] hover:bg-[#D8E3F5]',
  'light-ghost':
    'bg-white/15 text-white border border-white/20 hover:bg-white/25 backdrop-blur-sm',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs',
  md: 'min-h-[44px] px-6 py-2.5 text-sm',
  lg: 'min-h-[48px] px-7 py-3 text-sm',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}: ButtonProps) {
  const baseClass =
    'inline-flex items-center justify-center gap-2 rounded-[8px] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#142D4E]';

  const combined = `${baseClass} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ('href' in props && typeof props.href === 'string') {
    const { href, ...linkRest } = props;
    return (
      <AppLink href={href} className={combined} {...linkRest}>
        {children}
      </AppLink>
    );
  }

  return (
    <button type="button" className={combined} {...(props as ButtonAsButton)}>
      {children}
    </button>
  );
}
