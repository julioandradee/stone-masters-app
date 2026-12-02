import React from 'react';
import { useGame } from '../../context/GameContext';
import { Save, Compass } from 'lucide-react';
import guacheTexture from '../../../assets/guache-texture.jpg';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onOpenBackup: () => void;
  onShowSplash: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle, onOpenBackup, onShowSplash }) => {
  const { trainer } = useGame();

  return (
    <header className="sticky top-0 z-30 cfp-hero-dark border-b-2 border-stone-border shadow-xl overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-20 mix-blend-overlay"
        style={{ backgroundImage: `url(${guacheTexture})` }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-2.5 sm:py-3 flex items-center justify-between gap-3">
        {/* Brand / Logo */}
        <button
          type="button"
          onClick={onShowSplash}
          className="flex items-center gap-2.5 group text-left cursor-pointer transition-transform active:scale-95 min-w-0"
          title="Ver tela de abertura Stone Masters"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 cfp-skew rounded-md bg-gradient-to-tr from-stone-orange via-[#E85808] to-amber-400 p-0.5 shadow-md flex items-center justify-center shrink-0">
            <div className="w-full h-full bg-stone-darkest rounded-sm flex items-center justify-center">
              <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-stone-sky cfp-unskew group-hover:rotate-45 transition-transform duration-300" />
            </div>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-title font-black italic text-sm sm:text-base tracking-wider text-white uppercase truncate">
                Stone Masters
              </span>
              <span className="cfp-skew inline-block bg-stone-orange px-1.5 py-0.5 rounded-sm shrink-0">
                <span className="cfp-unskew block text-[10px] uppercase font-black tracking-widest text-white">
                  Joia
                </span>
              </span>
            </div>
            <p className="text-[11px] text-slate-300 font-medium truncate max-w-[185px] sm:max-w-none flex items-center gap-1">
              {/* <span className="text-stone-orange font-black">/</span> */}
              <span className="truncate">{subtitle || title}</span>
            </p>
          </div>
        </button>

        {/* Right Actions: Trainer Badge & Backup */}
        <div className="flex items-center gap-2 shrink-0">
          {trainer.name && (
            <div className="hidden sm:flex items-center gap-1.5 cfp-skew px-3 py-1.5 rounded-sm bg-stone-surface border border-stone-border text-xs shadow-sm">
              <span className="cfp-unskew flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-stone-orange animate-pulse" />
                <span className="text-sky-200 font-semibold truncate max-w-[140px]">
                  {trainer.name}
                </span>
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenBackup}
            className="cfp-skew flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-sm btn-action-primary text-xs cursor-pointer"
            title="Fazer backup ou restaurar save"
          >
            <span className="cfp-unskew flex items-center gap-1.5">
              <Save className="w-4 h-4 text-white stroke-[2.5]" />
              <span className="hidden xs:inline text-[11px]">Save</span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
