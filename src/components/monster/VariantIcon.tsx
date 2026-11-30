import React from 'react';
import { MonsterVariant } from '../../types';

interface VariantIconProps {
  variant?: MonsterVariant | null;
  gender?: 'M' | 'F' | 'M/F';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const VariantIcon: React.FC<VariantIconProps> = ({
  variant,
  gender,
  size = 'md',
  className = '',
}) => {
  const g = variant?.gender || gender;

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5 sm:w-4 sm:h-4',
    lg: 'w-4 h-4 sm:w-5 sm:h-5',
  };

  if (g === 'M') {
    return (
      <span className={`inline-flex items-center text-sky-400 shrink-0 ${className}`} title="Masculino (♂)">
        <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="10" cy="14" r="5" />
          <path d="M19 5l-5.4 5.4" />
          <path d="M19 5h-5" />
          <path d="M19 5v5" />
        </svg>
      </span>
    );
  }

  if (g === 'F') {
    return (
      <span className={`inline-flex items-center text-rose-400 shrink-0 ${className}`} title="Feminino (♀)">
        <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="9" r="5" />
          <path d="M12 14v7" />
          <path d="M9 18h6" />
        </svg>
      </span>
    );
  }

  if (variant?.label) {
    return (
      <span
        className={`inline-flex items-center text-[9px] sm:text-[10px] font-title font-black uppercase px-1.5 py-0.5 rounded bg-sky-950/80 border border-sky-700/60 text-sky-300 leading-none shrink-0 ${className}`}
        title={variant.label}
      >
        {variant.label}
      </span>
    );
  }

  return null;
};
