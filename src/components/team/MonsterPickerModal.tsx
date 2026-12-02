import React, { useState, useMemo, useEffect } from 'react';
import { MONSTERS_DATA } from '../../data/monsters';
import { ElementType } from '../../types';
import { TypeBadge } from '../monster/TypeBadge';
import { VariantIcon } from '../monster/VariantIcon';
import { TypeFilterModal } from '../monster/TypeFilterModal';
import { useGame } from '../../context/GameContext';
import { Search, Check, Plus, SlidersHorizontal, X } from 'lucide-react';
import { Modal } from '../common/Modal';
import guacheTexture from '../../../assets/guache-texture.jpg';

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

  const filtered = useMemo(() => {
    return MONSTERS_DATA.filter((m) => {
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const matchesName = m.name.toLowerCase().includes(q);
        const matchesNumber = m.id.includes(q) || String(m.number).includes(q);
        if (!matchesName && !matchesNumber) return false;
      }

      if (selectedTypes.length > 0) {
        const hasSelectedType = selectedTypes.some((t) => m.types.includes(t));
        if (!hasSelectedType) return false;
      }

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
          <div className="p-3 border-b border-slate-300 bg-white/85 space-y-2">
            {/* Linha de Busca + Botão de Filtro por Tipagem (mesma altura h-11, sem inclinação) */}
            <div className="flex items-center gap-2 h-11">
              <div className="relative flex-1 h-full">
                <Search className="w-4 h-4 text-stone-sky absolute left-3.5 top-1/2 -translate-y-1/2 z-10" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por nome ou número..."
                  className="w-full h-full pl-9 pr-8 rounded-lg bg-stone-darkest border-2 border-stone-border text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-stone-orange transition-colors shadow-inner"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    title="Limpar busca"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setIsFilterModalOpen(true)}
                className={`relative h-full w-11 rounded-lg border-2 transition-all shadow-md flex items-center justify-center shrink-0 cursor-pointer ${activeFilterCount > 0
                  ? 'bg-stone-royal border-stone-sky text-white shadow-lg'
                  : 'bg-stone-darkest hover:bg-stone-surface border-stone-border hover:border-stone-orange text-slate-200 hover:text-white'
                  }`}
                title="Filtrar por tipos de monstro"
                aria-label="Filtrar monstros por tipo"
              >
                <SlidersHorizontal className="w-4 h-4 stroke-[2.2]" />
                {activeFilterCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white text-[10px] font-mono font-black flex items-center justify-center shadow-md border border-white/60">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>

            {/* Barra de Filtros Ativos e Chips */}
            {activeFilterCount > 0 && (
              <div className="p-2.5 rounded-lg bg-stone-darkest/95 border border-stone-border space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-sky-200">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <span className="inline-block w-1 h-3 bg-stone-orange cfp-skew" />
                    <span>
                      {filtered.length}{' '}
                      {filtered.length === 1 ? 'monstro encontrado' : 'monstros encontrados'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="text-stone-orange hover:text-amber-300 underline cursor-pointer font-title font-bold uppercase text-[10px] tracking-wider"
                  >
                    Limpar filtros
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {selectedTypes.map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => handleToggleType(type)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-stone-surface border border-stone-border text-[10px] font-bold text-slate-200 hover:border-rose-500 hover:text-rose-300 transition-colors cursor-pointer"
                      title="Remover este tipo"
                    >
                      <span>{type}</span>
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                  {onlyDualType && (
                    <button
                      type="button"
                      onClick={() => setOnlyDualType(false)}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-stone-surface border border-stone-border text-[10px] font-bold text-amber-300 hover:border-rose-500 hover:text-rose-300 transition-colors cursor-pointer"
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
            <div className="cfp-tech-card rounded-xl text-center py-8 px-4 space-y-2">
              <p className="text-sm font-title font-black italic uppercase text-stone-darkest">
                Nenhum monstro encontrado
              </p>
              <p className="text-xs text-slate-600">
                Tente ajustar a busca ou os filtros de tipo.
              </p>
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-2 px-4 py-1.5 cfp-skew rounded-sm btn-action-primary text-xs cursor-pointer"
                >
                  <span className="cfp-unskew block">Limpar Filtros</span>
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
                  className={`group flex items-center justify-between pr-2.5 rounded-xl border transition-all overflow-hidden ${inTeam
                    ? 'bg-slate-200/70 border-slate-300 opacity-55 cursor-not-allowed'
                    : 'cfp-tech-card hover:border-stone-orange shadow-sm hover:shadow-md cursor-pointer'
                    }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-16 h-14 cfp-hero-dark flex items-center justify-center shrink-0 overflow-hidden pr-1.5 cfp-hero-clip-horizontal-forced">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-70 mix-blend-overlay"
                        style={{ backgroundImage: `url(${guacheTexture})` }}
                      />
                      <img
                        src={m.artwork}
                        alt={m.name}
                        className="relative z-10 w-11 h-11 object-contain contrast-125 drop-shadow transition-transform duration-200 group-hover:scale-110"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                      {inTeam && (
                        <div className="absolute top-1 left-1 z-20 flex items-center justify-center w-3.5 h-3.5 rounded-full bg-emerald-500 text-white shadow-sm pointer-events-none">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 py-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="cfp-skew inline-block bg-stone-orange px-1.5 py-0.5 rounded-sm shrink-0">
                          <span className="cfp-unskew block font-title font-black italic text-[10px] text-white leading-none">
                            #{m.id}
                          </span>
                        </span>
                        <h4 className="font-title font-black italic text-sm text-stone-darkest uppercase tracking-wider truncate flex items-center gap-1.5">
                          <span className="truncate">{m.name}</span>
                          {m.gender && m.gender !== 'M/F' && (
                            <VariantIcon gender={m.gender} size="sm" />
                          )}
                        </h4>
                      </div>
                      <div className="flex gap-1 mt-1">
                        {m.types.map((t) => (
                          <TypeBadge key={t} type={t} size="xs" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 pl-2">
                    {inTeam ? (
                      <div
                        className="w-8 h-8 rounded-lg bg-emerald-100 border border-emerald-400 text-emerald-700 flex items-center justify-center"
                        title="Já na equipe"
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    ) : (
                      <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-md bg-orange-500">
                        <Plus className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </Modal>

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
