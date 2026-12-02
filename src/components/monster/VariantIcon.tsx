import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MonsterVariant } from '../../types';

interface VariantIconProps {
  variant?: MonsterVariant | null;
  gender?: 'M' | 'F' | 'M/F';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  inheritColor?: boolean;
  allowPropagation?: boolean;
}

const TOOLTIP_OPEN_EVENT = 'cfp-variant-tooltip-open';

function normalizeVariantLabel(label?: string): string {
  return (label || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export const VariantIcon: React.FC<VariantIconProps> = ({
  variant,
  gender,
  size = 'md',
  className = '',
  inheritColor = false,
  allowPropagation = false,
}) => {
  const g = variant?.gender || gender;
  const normalizedLabel = normalizeVariantLabel(variant?.label);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const instanceId = useId();
  const [tooltipPos, setTooltipPos] = useState<{
    top: number;
    left: number;
    placement: 'top' | 'bottom';
  } | null>(null);

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5 sm:w-4 sm:h-4',
    lg: 'w-4 h-4 sm:w-5 sm:h-5',
  };

  let meaning: string | null = null;
  let defaultColorClass = '';
  let iconContent: React.ReactNode = null;

  if (g === 'M') {
    meaning = 'Masculino';
    defaultColorClass = 'text-sky-400';
    iconContent = (
      <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="14" r="5" />
        <path d="M19 5l-5.4 5.4" />
        <path d="M19 5h-5" />
        <path d="M19 5v5" />
      </svg>
    );
  } else if (g === 'F') {
    meaning = 'Feminino';
    defaultColorClass = 'text-rose-400';
    iconContent = (
      <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="9" r="5" />
        <path d="M12 14v7" />
        <path d="M9 18h6" />
      </svg>
    );
  } else if (normalizedLabel === 'agua doce') {
    meaning = variant?.label || 'Água Doce';
    defaultColorClass = 'text-cyan-500';
    iconContent = (
      <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        <path d="M9.5 14.5a3.5 3.5 0 0 0 3.5 3.5" />
      </svg>
    );
  } else if (normalizedLabel === 'agua salgada') {
    meaning = variant?.label || 'Água Salgada';
    defaultColorClass = 'text-blue-500';
    iconContent = (
      <svg className={iconSizes[size]} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      </svg>
    );
  } else if (variant?.label) {
    meaning = variant.label;
    iconContent = (
      <span className="text-[9px] sm:text-[10px] font-title font-black uppercase px-1.5 py-0.5 rounded bg-sky-950/80 border border-sky-700/60 text-sky-300 leading-none">
        {variant.label}
      </span>
    );
  }

  useEffect(() => {
    if (!tooltipPos) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
        setTooltipPos(null);
      }
    };

    const handleScroll = () => setTooltipPos(null);

    const handleOtherTooltip = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail !== instanceId) {
        setTooltipPos(null);
      }
    };

    const timer = window.setTimeout(() => setTooltipPos(null), 2600);

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('scroll', handleScroll, true);
    window.addEventListener(TOOLTIP_OPEN_EVENT, handleOtherTooltip);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('scroll', handleScroll, true);
      window.removeEventListener(TOOLTIP_OPEN_EVENT, handleOtherTooltip);
    };
  }, [tooltipPos, instanceId]);

  if (!iconContent || !meaning) {
    return null;
  }

  const openOrToggleTooltip = () => {
    const el = triggerRef.current;
    if (!el) return;

    if (tooltipPos && !allowPropagation) {
      setTooltipPos(null);
      return;
    }

    const rect = el.getBoundingClientRect();
    const placement = rect.top < 56 ? 'bottom' : 'top';
    const top = placement === 'top' ? rect.top - 8 : rect.bottom + 8;
    const clampedLeft = Math.min(Math.max(rect.left + rect.width / 2, 68), window.innerWidth - 68);

    window.dispatchEvent(new CustomEvent(TOOLTIP_OPEN_EVENT, { detail: instanceId }));
    setTooltipPos({ top, left: clampedLeft, placement });
  };

  const handleClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (!allowPropagation) {
      e.stopPropagation();
      e.preventDefault();
    }
    openOrToggleTooltip();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLSpanElement>) => {
    if (allowPropagation) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.stopPropagation();
      e.preventDefault();
      openOrToggleTooltip();
    }
  };

  return (
    <>
      <span
        ref={triggerRef}
        role={allowPropagation ? undefined : 'button'}
        tabIndex={allowPropagation ? undefined : 0}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={`inline-flex items-center shrink-0 cursor-pointer ${inheritColor ? '' : defaultColorClass} ${className}`}
        title={inheritColor ? undefined : meaning}
        aria-label={allowPropagation ? undefined : `Variação: ${meaning}`}
      >
        {iconContent}
      </span>

      {tooltipPos &&
        createPortal(
          <div
            role="tooltip"
            style={{
              position: 'fixed',
              top: tooltipPos.top,
              left: tooltipPos.left,
              transform:
                tooltipPos.placement === 'top'
                  ? 'translate(-50%, -100%)'
                  : 'translate(-50%, 0)',
            }}
            className="z-[9999] pointer-events-none select-none"
          >
            <div className="cfp-enter-fast cfp-skew bg-stone-darkest border border-stone-borderLight text-white px-2.5 py-1 rounded-sm shadow-[0_8px_20px_rgba(5,12,30,0.7)] whitespace-nowrap">
              <span className="cfp-unskew block font-title font-black uppercase text-[11px] tracking-wider leading-none">
                {meaning}
              </span>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
