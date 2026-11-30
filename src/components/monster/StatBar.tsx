import React, { useState, useEffect } from 'react';

interface StatBarProps {
  label: string;
  value: number;
  maxValue?: number;
  delay?: number;
}

export const StatBar: React.FC<StatBarProps> = ({ label, value, maxValue = 100, delay = 0 }) => {
  const [currentWidth, setCurrentWidth] = useState(0);
  const targetPercentage = Math.min(100, Math.round((value / maxValue) * 100));

  useEffect(() => {
    // Começa em 0% e anima suavemente de forma crescente até a porcentagem necessária
    setCurrentWidth(0);
    const timer = setTimeout(() => {
      setCurrentWidth(targetPercentage);
    }, 40 + delay);
    return () => clearTimeout(timer);
  }, [targetPercentage, delay, value]);

  // Determine color based on stat strength
  const getBarColor = (val: number) => {
    if (val >= 80) return 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]';
    if (val >= 60) return 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.6)]';
    if (val >= 45) return 'bg-amber-400';
    return 'bg-rose-400';
  };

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
          className={`h-full rounded-full transition-all duration-700 ease-out ${getBarColor(value)}`}
          style={{ width: `${currentWidth}%` }}
        />
      </div>
    </div>
  );
};
