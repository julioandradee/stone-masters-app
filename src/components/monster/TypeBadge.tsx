import React from 'react';
import { ElementType } from '../../types';
import { ELEMENT_CONFIGS } from '../../data/types';

interface TypeBadgeProps {
  type: ElementType;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const TypeBadge: React.FC<TypeBadgeProps> = ({ type, size = 'sm', showIcon = false }) => {
  const config = ELEMENT_CONFIGS[type] || ELEMENT_CONFIGS['Planta'];

  const sizeClasses = {
    xs: 'px-2 py-1.5 text-[9px]',
    sm: 'px-2 py-1.5 text-[10px]',
    md: 'px-2 py-1.5 text-xs',
    lg: 'px-2 py-1.5 text-sm',
  };

  const gapClasses = {
    xs: 'gap-1',
    sm: 'gap-1.5',
    md: 'gap-1.5',
    lg: 'gap-2',
  };

  return (
    <span
      className={`cfp-skew inline-flex items-center justify-center shadow-sm font-sans font-extrabold uppercase tracking-wider rounded-sm whitespace-nowrap w-fit shrink-0 ${sizeClasses[size]} ${config.badgeClass} ${config.badgeTextColor}`}
    >
      <span className={`cfp-unskew inline-flex items-center justify-center ${gapClasses[size]}`}>
        {showIcon && config.icon && (
          <img
            src={config.icon}
            alt={type}
            className="w-3.5 h-3.5 object-contain shrink-0"
          />
        )}
        <span className="whitespace-nowrap leading-none">{type}</span>
      </span>
    </span>
  );
};
