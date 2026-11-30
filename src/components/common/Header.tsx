import React from 'react';
import { useGame } from '../../context/GameContext';
import { Save, Compass } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onOpenBackup: () => void;
  onShowSplash: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle, onOpenBackup, onShowSplash }) => {
  const { trainer } = useGame();

  return (
    <header className="sticky top-0 z-30 theme-header px-4 py-2.5 sm:py-3 shadow-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={onShowSplash}
            className="flex items-center gap-2.5 group text-left cursor-pointer transition-transform active:scale-95"
            title="Ver tela de abertura Stone Masters"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-stone-sky via-stone-royal to-stone-sky p-0.5 shadow-md flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-stone-darkest rounded-[14px] flex items-center justify-center">
                <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-stone-sky group-hover:rotate-45 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-title font-black text-sm sm:text-base tracking-wider bg-gradient-to-r from-sky-300 via-sky-100 to-sky-400 bg-clip-text text-transparent uppercase">
                  Stone Masters
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-stone-darkest text-stone-sky border border-stone-border font-mono">
                  Joia
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium truncate max-w-[180px] sm:max-w-none">
                {subtitle || title}
              </p>
            </div>
          </button>
        </div>

        {/* Right Actions: Trainer Badge & Backup */}
        <div className="flex items-center gap-2">
          {trainer.name && (
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-surface border border-stone-border text-xs shadow-sm">
              <span className="w-2 h-2 rounded-full bg-stone-sky animate-pulse" />
              <span className="text-sky-200 font-semibold truncate max-w-[140px]">
                {trainer.name}
              </span>
            </div>
          )}

          <button
            onClick={onOpenBackup}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl btn-action-primary text-xs"
            title="Fazer backup ou restaurar save"
          >
            <Save className="w-4 h-4 text-white stroke-[2.5]" />
            <span className="hidden xs:inline text-[11px]">Save</span>
          </button>
        </div>
      </div>
    </header>
  );
};
