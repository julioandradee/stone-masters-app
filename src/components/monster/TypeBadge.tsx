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
    xs: 'px-2 py-1.5 text-[9px] gap-1',
    sm: 'px-2 py-1.5 text-[10px] gap-1.5',
    md: 'px-2 py-1.5 text-xs gap-1.5',
    lg: 'px-2 py-1.5 text-sm gap-2',
  };

  return (
    <span
      className={`inline-flex items-center justify-center shadow-sm font-sans font-extrabold uppercase tracking-wider rounded-md whitespace-nowrap w-fit shrink-0 ${sizeClasses[size]} ${config.badgeClass} ${config.badgeTextColor}`}
    >
      {showIcon && config.icon && (
        <img
          src={config.icon}
          alt={type}
          className="w-3.5 h-3.5 object-contain shrink-0"
        />
      )}
      <span className="whitespace-nowrap leading-none">{type}</span>
    </span>
  );
};
