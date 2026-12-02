import React, { useState, useMemo, useEffect, useRef } from 'react';
import { MONSTERS_DATA } from '../../data/monsters';
import { ElementType, Monster } from '../../types';
import { MonsterCard } from '../../components/monster/MonsterCard';
import { MonsterGridCard } from '../../components/monster/MonsterGridCard';
import { TypeFilterModal } from '../../components/monster/TypeFilterModal';
import { MonsterDetailModal } from '../../components/monster/MonsterDetailModal';
import { Search, SlidersHorizontal, X, LayoutGrid, List } from 'lucide-react';

interface BestiaryPageProps {
  onNavigateToLocation?: (locationId: string) => void;
}

const ITEMS_PER_PAGE = 24;

export const BestiaryPage: React.FC<BestiaryPageProps> = ({ onNavigateToLocation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<ElementType[]>([]);
  const [onlyDualType, setOnlyDualType] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [selectedMonster, setSelectedMonster] = useState<Monster | null>(null);

  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleToggleType = (type: ElementType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleClearFilters = () => {
    setSelectedTypes([]);
    setOnlyDualType(false);
  };

  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [searchQuery, selectedTypes, onlyDualType]);

  const filteredMonsters = useMemo(() => {
    return MONSTERS_DATA.filter((m) => {
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = m.name.toLowerCase().includes(query);
        const matchesNumber = m.id.includes(query) || String(m.number).includes(query);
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
  }, [searchQuery, selectedTypes, onlyDualType]);

  const displayedMonsters = useMemo(() => {
    return filteredMonsters.slice(0, visibleCount);
  }, [filteredMonsters, visibleCount]);

  useEffect(() => {
    const target = sentinelRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first && first.isIntersecting && visibleCount < filteredMonsters.length) {
          setVisibleCount((prev) => Math.min(prev + ITEMS_PER_PAGE, filteredMonsters.length));
        }
      },
      {
        rootMargin: '350px',
        threshold: 0.1,
      }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [visibleCount, filteredMonsters.length]);

  const activeFilterCount = selectedTypes.length + (onlyDualType ? 1 : 0);

  return (
    <div className="space-y-4 pb-24">
      {/* Search Bar, View Toggle & Filter Modal Button (mesma altura h-11, sem inclinação no box de filtros) */}
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
        {/* Input de Busca */}
        <div className="relative flex-1 min-w-[200px] h-11">
          <Search className="w-4 h-4 text-stone-sky absolute left-3.5 top-1/2 -translate-y-1/2 z-10" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nome ou número..."
            className="w-full h-full pl-9 pr-8 rounded-lg bg-stone-darkest border-2 border-stone-border text-slate-100 placeholder:text-slate-400 text-xs focus:outline-none focus:border-stone-orange transition-colors shadow-md"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 ml-auto sm:ml-0 h-11">
          {/* Alternador de Visualização (Grade / Lista) */}
          <div className="h-full flex items-center p-1 rounded-lg bg-stone-darkest border-2 border-stone-border shadow-md gap-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              title="Visualização em Grade: xs (2), md (3), lg (4), xl (6)"
              className={`h-full px-2.5 rounded-md flex items-center justify-center transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-gradient-to-b from-stone-orange to-[#E85808] text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              title="Visualização em Lista"
              className={`h-full px-2.5 rounded-md flex items-center justify-center transition-all cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-gradient-to-b from-stone-orange to-[#E85808] text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Gatilho do Modal de Filtros Avançados */}
          <button
            type="button"
            onClick={() => setIsFilterModalOpen(true)}
            className={`relative h-full w-11 rounded-lg border-2 transition-all shadow-md flex items-center justify-center cursor-pointer ${
              activeFilterCount > 0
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
      </div>

      {/* Barra de Informação de Filtros Ativos */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg bg-stone-darkest/90 border border-stone-border text-xs text-sky-200 shadow-md">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" />
            <span className="font-semibold">
              {filteredMonsters.length} monstros encontrados pelos filtros
            </span>
          </div>
          <button
            type="button"
            onClick={handleClearFilters}
            className="text-stone-orange hover:text-amber-300 underline cursor-pointer font-title font-bold uppercase text-[11px] tracking-wider"
          >
            Limpar filtros
          </button>
        </div>
      )}

      {/* Exibição em Grade ou Lista com Scroll Infinito */}
      {filteredMonsters.length > 0 ? (
        <>
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2.5 sm:gap-3.5">
              {displayedMonsters.map((monster) => (
                <MonsterGridCard
                  key={monster.id}
                  monster={monster}
                  onSelect={(m) => setSelectedMonster(m)}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-2.5">
              {displayedMonsters.map((monster) => (
                <MonsterCard
                  key={monster.id}
                  monster={monster}
                  onSelect={(m) => setSelectedMonster(m)}
                />
              ))}
            </div>
          )}

          {visibleCount < filteredMonsters.length && (
            <div
              ref={sentinelRef}
              className="py-8 flex flex-col items-center justify-center gap-2.5 text-stone-royal"
            >
              <div className="w-8 h-8 rounded-full border-2 border-slate-300 border-t-stone-orange animate-spin shadow-md" />
              <span className="text-xs font-title font-black uppercase tracking-wider text-slate-700">
                Revelando monstros ({displayedMonsters.length} de {filteredMonsters.length})...
              </span>
            </div>
          )}

          {filteredMonsters.length > ITEMS_PER_PAGE && visibleCount >= filteredMonsters.length && (
            <div className="py-8 text-center text-xs font-mono font-bold text-slate-600 uppercase tracking-wider">
              ✦ Todos os {filteredMonsters.length} monstros carregados ✦
            </div>
          )}
        </>
      ) : (
        <div className="p-8 rounded-2xl cfp-tech-card text-center space-y-3 border border-stone-borderLight">
          <p className="font-title font-black italic text-base uppercase text-stone-darkest tracking-wider">
            Nenhum monstro encontrado
          </p>
          <p className="text-xs text-slate-600 font-sans">
            Tente buscar por outro termo ou remova os filtros selecionados.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="cfp-skew px-5 py-2.5 rounded-sm btn-action-primary text-xs cursor-pointer"
          >
            <span className="cfp-unskew block">Limpar Filtros</span>
          </button>
        </div>
      )}

      {/* Modal de Filtros Avançados */}
      <TypeFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        selectedTypes={selectedTypes}
        onToggleType={handleToggleType}
        onlyDualType={onlyDualType}
        onToggleDualType={() => setOnlyDualType(!onlyDualType)}
        onClearFilters={handleClearFilters}
      />

      {/* Modal de Detalhes do Monstro */}
      <MonsterDetailModal
        monster={selectedMonster}
        navigationList={filteredMonsters.map((m) => ({ monster: m }))}
        onClose={() => setSelectedMonster(null)}
        onNavigateLocation={onNavigateToLocation}
      />
    </div>
  );
};
