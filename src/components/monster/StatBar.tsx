import React, { useState, useEffect } from 'react';

interface StatBarProps {
  label: string;
  value: number;
  maxValue?: number;
  delay?: number;
}

/** Calcula a porcentagem do atributo em relação ao valor máximo (padrão 255). */
export function getStatPercentage(value: number, maxValue = 255): number {
  if (maxValue <= 0) return 0;
  return Math.max(0, Math.min(100, (value / maxValue) * 100));
}

/** Retorna a cor da barra dividida em 3 terços percentuais (0-33%, 33-66%, 66-100%). */
export function getStatBarColorClass(percentage: number, withGlow = true): string {
  if (percentage >= 200 / 3) {
    return withGlow
      ? 'bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.6)]'
      : 'bg-teal-500';
  }
  if (percentage >= 100 / 3) {
    return withGlow
      ? 'bg-stone-royal/80 shadow-[0_0_8px_rgb(16 56 192 / 0.4)]'
      : 'bg-stone-royal/80';
  }
  return 'bg-orange-500';
}

export const StatBar: React.FC<StatBarProps> = ({ label, value, maxValue = 255, delay = 0 }) => {
  const [currentWidth, setCurrentWidth] = useState(0);
  const exactPercentage = getStatPercentage(value, maxValue);
  const targetPercentage = Math.round(exactPercentage);

  useEffect(() => {
    // Começa em 0% e anima suavemente de forma crescente até a porcentagem necessária
    setCurrentWidth(0);
    const timer = setTimeout(() => {
      setCurrentWidth(targetPercentage);
    }, 40 + delay);
    return () => clearTimeout(timer);
  }, [targetPercentage, delay, value]);

  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-16 font-title font-black text-slate-300 uppercase tracking-wider text-[11px]">
        {label}
      </span>
      <span className="w-8 font-mono font-bold text-slate-100 text-right">
        {value}
      </span>
      <div className="flex-1 h-4 rounded-full bg-neutral-100/5 overflow-hidden border border-neutral-100/10 p-0.5">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${getStatBarColorClass(exactPercentage)}`}
          style={{ width: `${currentWidth}%` }}
        />
      </div>
    </div>
  );
};
