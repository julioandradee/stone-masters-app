import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ElementType } from '../../types';
import { ALL_ELEMENT_TYPES, ELEMENT_CONFIGS } from '../../data/types';
import guacheTexture from '../../../assets/guache-texture.jpg';
import { X, SlidersHorizontal, Sparkles } from 'lucide-react';

interface TypeFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTypes: ElementType[];
  onToggleType: (type: ElementType) => void;
  onlyDualType: boolean;
  onToggleDualType: () => void;
  onClearFilters: () => void;
  zIndex?: string;
}

export const TypeFilterModal: React.FC<TypeFilterModalProps> = ({
  isOpen,
  onClose,
  selectedTypes,
  onToggleType,
  onlyDualType,
  onToggleDualType,
  onClearFilters,
  zIndex = 'z-[60]',
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      onClick={onClose}
      className={`fixed inset-0 ${zIndex} flex items-center justify-center p-2.5 sm:p-4 theme-modal-backdrop animate-backdrop-in`}
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.85)] border border-stone-borderLight cfp-light-panel flex flex-col max-h-[90vh] animate-modal-in"
      >
        {/* Header Escuro Cyber-Fantasy Punk */}
        <header className="relative cfp-hero-dark px-4 py-3.5 text-white border-b-2 border-stone-border shrink-0 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-25 mix-blend-overlay"
            style={{ backgroundImage: `url(${guacheTexture})` }}
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 cfp-skew rounded-sm bg-gradient-to-b from-stone-orange to-[#E85808] flex items-center justify-center shadow shrink-0">
                <SlidersHorizontal className="w-4 h-4 text-white cfp-unskew" />
              </div>
              <div className="min-w-0">
                <h3 className="font-title font-black italic text-sm sm:text-base uppercase tracking-wider text-white truncate">
                  Filtrar por Tipos de Joia
                </h3>
                <p className="text-[11px] text-slate-300 font-medium flex items-center gap-1">
                  <span className="text-stone-orange font-black">/</span>
                  <span>17 Elementos Oficiais</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              title="Fechar"
              aria-label="Fechar"
              className="cfp-skew w-9 h-8 bg-white hover:bg-slate-100 text-stone-darkest rounded-sm flex items-center justify-center shadow-md transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4 cfp-unskew text-stone-orange stroke-[3]" />
            </button>
          </div>
        </header>

        {/* Body com Quadriculado Tático */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {/* Botão Todos */}
            <button
              type="button"
              onClick={onClearFilters}
              className={`flex flex-col items-center justify-center p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${selectedTypes.length === 0
                ? 'bg-stone-darkest border-stone-orange text-white shadow-lg scale-[1.03]'
                : 'cfp-tech-card text-stone-darkest hover:border-stone-orange'
                }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 font-bold ${selectedTypes.length === 0
                  ? 'bg-stone-orange text-white'
                  : 'bg-stone-darkest text-stone-sky'
                  }`}
              >
                ★
              </div>
              <span className="text-[11px] font-title font-black uppercase">Todos</span>
            </button>

            {ALL_ELEMENT_TYPES.map((type) => {
              const isSelected = selectedTypes.includes(type);
              const config = ELEMENT_CONFIGS[type];

              return (
                <button
                  type="button"
                  key={type}
                  onClick={() => onToggleType(type)}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${isSelected
                    ? `${config.badgeTextColor} ${config.bgClass} border-white shadow-lg scale-[1.04]`
                    : `cfp-tech-card text-stone-darkest hover:border-slate-400`
                    }`}
                >
                  <img
                    src={config.icon}
                    alt={type}
                    className="w-8 h-8 object-contain mb-1 filter drop-shadow-sm"
                  />
                  <span className="text-[10.5px] font-title font-black uppercase tracking-wider truncate w-full text-center">
                    {type}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Opção Especial */}
          <div className="pt-3 border-t border-slate-300 space-y-2">
            <span className="font-title font-black text-xs text-stone-darkest uppercase tracking-wider flex items-center gap-1.5">
              {/* <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" /> */}
              <Sparkles className="w-3.5 h-3.5 text-stone-orange" />
              <span>Filtro Especial</span>
            </span>

            <label className="cfp-tech-card flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:border-stone-orange transition-colors">
              <input
                type="checkbox"
                checked={onlyDualType}
                onChange={onToggleDualType}
                className="w-4 h-4 rounded accent-[#F87800] cursor-pointer"
              />
              <span className="text-xs font-semibold text-stone-darkest">
                Mostrar apenas monstros com 2 tipos elementais
              </span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <footer className="p-3.5 border-t border-slate-300 bg-white/85 flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClearFilters}
            className="flex-1 py-2.5 cfp-skew rounded-sm bg-stone-darkest hover:bg-stone-surface border border-stone-border text-slate-200 text-xs font-title font-black uppercase tracking-wider transition-colors cursor-pointer"
          >
            <span className="cfp-unskew block">Limpar Filtros</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 cfp-cta-skew btn-action-primary italic text-xs tracking-wider cursor-pointer"
          >
            <span>Aplicar ({selectedTypes.length || 'Todos'})</span>
          </button>
        </footer>
      </article>
    </div>,
    document.body
  );
};
