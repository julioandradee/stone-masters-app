import React, { useState, useMemo, useEffect } from 'react';
import { MONSTERS_DATA } from '../../data/monsters';
import { ElementType } from '../../types';
import { TypeBadge } from '../monster/TypeBadge';
import { VariantIcon } from '../monster/VariantIcon';
import { TypeFilterModal } from '../monster/TypeFilterModal';
import { useGame } from '../../context/GameContext';
import { Search, Check, Plus, SlidersHorizontal, X } from 'lucide-react';
import { Modal } from '../common/Modal';

interface MonsterPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMonster: (monsterId: string) => void;
}

export const MonsterPickerModal: React.FC<MonsterPickerModalProps> = ({
  isOpen,
  onClose,
  onSelectMonster,
}) => {
  const [search, setSearch] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<ElementType[]>([]);
  const [onlyDualType, setOnlyDualType] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const { isInTeam } = useGame();

  // Reseta busca e filtros ao fechar ou reabrir o modal
  useEffect(() => {
    if (!isOpen) {
      setSearch('');
      setSelectedTypes([]);
      setOnlyDualType(false);
      setIsFilterModalOpen(false);
    }
  }, [isOpen]);

  const handleToggleType = (type: ElementType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleClearFilters = () => {
    setSelectedTypes([]);
    setOnlyDualType(false);
  };

  const activeFilterCount = selectedTypes.length + (onlyDualType ? 1 : 0);

  // Lógica de filtragem idêntica à do Bestiário
  const filtered = useMemo(() => {
    return MONSTERS_DATA.filter((m) => {
      // Busca por nome ou número
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const matchesName = m.name.toLowerCase().includes(q);
        const matchesNumber = m.id.includes(q) || String(m.number).includes(q);
        if (!matchesName && !matchesNumber) return false;
      }

      // Filtro por tipos
      if (selectedTypes.length > 0) {
        const hasSelectedType = selectedTypes.some((t) => m.types.includes(t));
        if (!hasSelectedType) return false;
      }

      // Filtro duplo tipo
      if (onlyDualType && m.types.length < 2) {
        return false;
      }

      return true;
    });
  }, [search, selectedTypes, onlyDualType]);

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Escolher Monstro"
        subtitle="Selecione um monstro para adicionar à equipe"
        maxWidth="max-w-md"
        topContent={
          <div className="p-3 border-b-3 border-stone-border bg-stone-darkest space-y-2">
            {/* Linha de Busca + Botão de Filtro por Tipagem */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-sky absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por nome ou número..."
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-stone-surface border border-stone-border text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-stone-sky transition-colors shadow-inner"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                    title="Limpar busca"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Gatilho do Modal de Filtros por Tipagem */}
              <button
                onClick={() => setIsFilterModalOpen(true)}
                className={`relative p-2.5 rounded-xl border transition-all shadow-md active:scale-95 flex items-center justify-center shrink-0 ${activeFilterCount > 0
                  ? 'btn-action-secondary shadow-lg'
                  : 'bg-stone-surface hover:bg-stone-elevated border-stone-border hover:border-stone-sky text-slate-400 hover:text-white'
                  }`}
                title="Filtrar por tipos de monstro (Modal)"
                aria-label="Filtrar monstros por tipo"
              >
                <SlidersHorizontal className="w-4 h-4 stroke-[2.2]" />
                {activeFilterCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white text-[10px] font-mono font-black flex items-center justify-center shadow-md border border-white/50">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {/* Barra de Filtros Ativos e Chips para Remoção Rápida */}
            {activeFilterCount > 0 && (
              <div className="pt-1.5 border-t border-stone-border/60">
                <div className="flex items-center justify-between text-[11px] text-sky-200 mb-1.5">
                  <span>
                    {filtered.length} {filtered.length === 1 ? 'monstro encontrado' : 'monstros encontrados'}
                  </span>
                  <button
                    onClick={handleClearFilters}
                    className="text-stone-sky hover:text-white underline cursor-pointer font-bold transition-colors"
                  >
                    Limpar filtros
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {selectedTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleToggleType(type)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-surface border border-stone-border text-[10px] font-bold text-slate-200 hover:border-rose-500 hover:text-rose-400 transition-colors"
                      title="Remover este tipo"
                    >
                      <span>{type}</span>
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                  {onlyDualType && (
                    <button
                      onClick={() => setOnlyDualType(false)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-surface border border-stone-border text-[10px] font-bold text-amber-300 hover:border-rose-500 hover:text-rose-400 transition-colors"
                      title="Remover filtro de duplo tipo"
                    >
                      <span>Duplo Tipo</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        }
      >
        <div className="p-3 space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <p className="text-sm font-title font-black uppercase text-slate-300">
                Nenhum monstro encontrado
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Tente ajustar a busca ou os filtros de tipo.
              </p>
              {activeFilterCount > 0 && (
                <button
                  onClick={handleClearFilters}
                  className="mt-3 px-3 py-1.5 rounded-lg bg-stone-surface border border-stone-border text-xs text-stone-sky hover:text-white transition-colors"
                >
                  Limpar Filtros
                </button>
              )}
            </div>
          ) : (
            filtered.map((m) => {
              const inTeam = isInTeam(m.id);
              return (
                <div
                  key={m.id}
                  onClick={() => {
                    if (!inTeam) {
                      onSelectMonster(m.id);
                      onClose();
                    }
                  }}
                  className={`flex items-center justify-between p-2 rounded-xl border transition-all ${inTeam
                    ? 'bg-stone-darkest/60 border-stone-border opacity-50 cursor-not-allowed'
                    : 'theme-card theme-card-hover smooth-card cursor-pointer'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-xl bg-white border border-stone-border flex items-center justify-center p-1 overflow-hidden shrink-0">
                      <div
                        className="absolute inset-0 bg-repeat bg-center pointer-events-none"
                        style={{ backgroundImage: "url('./Grid.png')", backgroundSize: '55px' }}
                      />
                      <div className="absolute inset-0 bg-white/85 pointer-events-none" />
                      <img
                        src={m.artwork}
                        alt={m.name}
                        className="relative z-10 w-10 h-10 object-contain"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                      {inTeam && (
                        <div className="absolute top-0.5 right-0.5 z-20 flex items-center justify-center w-3.5 h-3.5 rounded-full bg-emerald-500 text-white shadow-sm pointer-events-none">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-title font-black text-sm text-white uppercase tracking-wider truncate flex items-center gap-1.5">
                        <span className="truncate">{m.name}</span>
                        {m.gender && m.gender !== 'M/F' && (
                          <VariantIcon gender={m.gender} size="sm" />
                        )}
                      </h4>
                      <div className="flex gap-1 mt-1">
                        {m.types.map((t) => (
                          <TypeBadge key={t} type={t} size="xs" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="text-xs font-mono font-black text-stone-sky tracking-wider">
                      #{m.id}
                    </span>
                    {inTeam ? (
                      <div
                        className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center"
                        title="Já na equipe"
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    ) : (
                      <button className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-xl btn-action-primary">
                        <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Modal>

      {/* Modal de Filtro por Tipos de Joia */}
      <TypeFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        selectedTypes={selectedTypes}
        onToggleType={handleToggleType}
        onlyDualType={onlyDualType}
        onToggleDualType={() => setOnlyDualType((prev) => !prev)}
        onClearFilters={handleClearFilters}
        zIndex="z-[60]"
      />
    </>
  );
};
