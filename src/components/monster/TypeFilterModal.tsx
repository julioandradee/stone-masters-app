import React from 'react';
import { ElementType } from '../../types';
import { ALL_ELEMENT_TYPES, ELEMENT_CONFIGS } from '../../data/types';
import { Modal } from '../common/Modal';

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
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      zIndex={zIndex}
      title="Filtrar por Tipos de Joia"
      maxWidth="max-w-md"
      footer={
        <div className="p-3.5 flex gap-2">
          <button
            onClick={onClearFilters}
            className="flex-1 py-2.5 rounded-xl bg-stone-darkest hover:bg-stone-surface border border-stone-border text-slate-300 text-xs font-title font-black uppercase tracking-wider transition-colors smooth-interactive"
          >
            Limpar Filtros
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl btn-action-secondary text-xs"
          >
            Aplicar ({selectedTypes.length || 'Todos'})
          </button>
        </div>
      }
    >
      <div className="p-4 space-y-4">
        {/* Types Grid com os 17 Medalhões Oficiais */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {/* Botão Todos */}
          <button
            onClick={onClearFilters}
            className={`flex flex-col items-center justify-center p-2 rounded-xl border text-xs font-bold transition-all smooth-interactive ${selectedTypes.length === 0
              ? 'bg-stone-royal border-stone-sky text-white shadow-[0_0_12px_rgba(32,176,224,0.4)]'
              : 'bg-stone-surface border-stone-border text-slate-400 hover:bg-stone-elevated'
              }`}
          >
            <div className="w-8 h-8 rounded-full bg-stone-darkest flex items-center justify-center mb-1 text-stone-sky font-bold">
              ★
            </div>
            <span className="text-[11px] font-title font-black uppercase">Todos</span>
          </button>

          {ALL_ELEMENT_TYPES.map((type) => {
            const isSelected = selectedTypes.includes(type);
            const config = ELEMENT_CONFIGS[type];

            return (
              <button
                key={type}
                onClick={() => onToggleType(type)}
                style={
                  isSelected
                    ? {
                      color: `${config.badgeTextColor}`,
                      // backgroundColor: config.bgClass,
                      borderColor: '#FFFFFF',
                      boxShadow: `0 0 14px ${config.color}99`
                    }
                    : undefined
                }
                className={`flex flex-col items-center justify-center p-2 rounded-lg border text-xs font-bold transition-all smooth-interactive ${isSelected
                  ? `${config.badgeTextColor} ${config.bgClass} scale-105`
                  : 'bg-stone-surface border-stone-border text-slate-300 hover:bg-stone-elevated hover:border-stone-sky'
                  }`}
              >
                <img
                  src={config.icon}
                  alt={type}
                  className="w-8 h-8 object-contain mb-1 filter drop-shadow-sm"
                />
                <span className="text-[11px] font-title font-black uppercase tracking-wider truncate w-full text-center drop-shadow-sm">
                  {type}
                </span>
              </button>
            );
          })}
        </div>

        {/* Opções de filtro extra */}
        <div className="pt-3 border-t border-stone-border space-y-2.5">
          <span className="font-title font-black text-xs text-stone-sky uppercase tracking-wider block font-mono">
            Filtro Especial
          </span>

          {/* Apenas Tipo Duplo */}
          <label className="flex items-center gap-3 p-2.5 rounded-xl bg-stone-surface border border-stone-border cursor-pointer hover:bg-stone-elevated transition-colors">
            <input
              type="checkbox"
              checked={onlyDualType}
              onChange={onToggleDualType}
              className="w-4 h-4 rounded text-stone-sky bg-stone-darkest border-stone-border focus:ring-stone-sky"
            />
            <span className="text-xs font-medium text-slate-200">
              Mostrar apenas monstros com 2 tipos elementais
            </span>
          </label>
        </div>
      </div>
    </Modal>
  );
};
