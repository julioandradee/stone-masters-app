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

  // Paginação por scroll infinito: 24 itens iniciais
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  // Modo de visualização: 'grid' como PRINCIPAL conforme solicitado
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Quick toggle type filter
  const handleToggleType = (type: ElementType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleClearFilters = () => {
    setSelectedTypes([]);
    setOnlyDualType(false);
  };

  // Reseta para 24 itens sempre que a busca ou filtros forem alterados
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [searchQuery, selectedTypes, onlyDualType]);

  // Filter logic
  const filteredMonsters = useMemo(() => {
    return MONSTERS_DATA.filter((m) => {
      // Search by name or number
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = m.name.toLowerCase().includes(query);
        const matchesNumber = m.id.includes(query) || String(m.number).includes(query);
        if (!matchesName && !matchesNumber) return false;
      }

      // Filter by types
      if (selectedTypes.length > 0) {
        const hasSelectedType = selectedTypes.some((t) => m.types.includes(t));
        if (!hasSelectedType) return false;
      }

      // Filter dual type
      if (onlyDualType && m.types.length < 2) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedTypes, onlyDualType]);

  // Monstros fatiados para renderização progressiva por scroll infinito
  const displayedMonsters = useMemo(() => {
    return filteredMonsters.slice(0, visibleCount);
  }, [filteredMonsters, visibleCount]);

  // Observer de Scroll Infinito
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
        rootMargin: '350px', // Revela com antecedência para rolagem suave sem travamentos
        threshold: 0.1,
      }
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, [visibleCount, filteredMonsters.length]);

  const activeFilterCount = selectedTypes.length + (onlyDualType ? 1 : 0);

  return (
    <div className="space-y-4 pb-24">
      {/* Search Bar, View Toggle & Filter Modal Button */}
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
        {/* Input de Busca */}
        <div className="relative flex-1 min-w-[190px]">
          <Search className="w-4 h-4 text-neutral-50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por nome ou número..."
            className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-stone-surface border-2 border-stone-border text-slate-100 placeholder:text-slate-400 text-xs focus:outline-none focus:border-stone-sky transition-colors shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 ml-auto sm:ml-0">
          {/* Alternador de Visualização (Grade / Lista) */}
          <div className="flex items-center p-0.5 rounded-xl bg-stone-surface border-2 border-stone-border shadow-md">
            <button
              onClick={() => setViewMode('grid')}
              title="Visualização em Grade: xs (2), md (3), lg (4), xl (6)"
              className={`p-2 rounded-lg transition-all ${viewMode === 'grid'
                ? 'bg-stone-royal text-white font-bold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
                }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              title="Visualização em Lista"
              className={`p-2 rounded-lg transition-all ${viewMode === 'list'
                ? 'bg-stone-royal text-white font-bold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
                }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {/* Gatilho do Modal de Filtros Avançados - Azul Sólido Escuro de Alto Contraste com o Logo */}
          <button
            onClick={() => setIsFilterModalOpen(true)}
            className={`relative p-2.5 rounded-xl border-2 transition-all shadow-md active:scale-95 flex items-center justify-center smooth-interactive ${activeFilterCount > 0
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
      </div>

      {/* Barra de Informação de Filtros Ativos */}
      {activeFilterCount > 0 && (
        <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-stone-surface border border-stone-border text-xs text-sky-200 shadow-sm">
          <span>{filteredMonsters.length} monstros encontrados pelos filtros</span>
          <button
            onClick={handleClearFilters}
            className="text-stone-sky hover:text-white underline cursor-pointer font-bold"
          >
            Limpar filtros
          </button>
        </div>
      )}

      {/* Exibição em Grade (Padrão: xs 2 colunas, md 3, lg 4, xl 6) ou Lista com Scroll Infinito */}
      {filteredMonsters.length > 0 ? (
        <>
          {viewMode === 'grid' ? (
            /* Grade de Cards limpos: xs (2 cols), md (3 cols), lg (4 cols), xl (6 cols) */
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
            /* Modo Lista */
            <div className="space-y-2">
              {displayedMonsters.map((monster) => (
                <MonsterCard
                  key={monster.id}
                  monster={monster}
                  onSelect={(m) => setSelectedMonster(m)}
                />
              ))}
            </div>
          )}

          {/* Sentinela de Scroll Infinito */}
          {visibleCount < filteredMonsters.length && (
            <div
              ref={sentinelRef}
              className="py-8 flex flex-col items-center justify-center gap-2.5 text-stone-sky"
            >
              <div className="w-8 h-8 rounded-full border-2 border-stone-border border-t-stone-sky animate-spin shadow-md" />
              <span className="text-xs font-title font-black uppercase tracking-wider text-slate-300">
                Revelando monstros ({displayedMonsters.length} de {filteredMonsters.length})...
              </span>
            </div>
          )}

          {/* Fim do catálogo quando todos os monstros filtrados foram carregados */}
          {filteredMonsters.length > ITEMS_PER_PAGE && visibleCount >= filteredMonsters.length && (
            <div className="py-8 text-center text-xs font-mono text-slate-400 uppercase tracking-wider">
              ✦ Todos os {filteredMonsters.length} monstros carregados ✦
            </div>
          )}
        </>
      ) : (
        <div className="p-8 rounded-2xl theme-card text-center space-y-3">
          <p className="font-title font-black text-base uppercase text-stone-sky tracking-wider">
            Nenhum monstro encontrado
          </p>
          <p className="text-xs text-slate-300 font-sans">
            Tente buscar por outro termo ou remova os filtros selecionados.
          </p>
          <button
            onClick={handleClearFilters}
            className="px-5 py-2.5 rounded-xl btn-action-primary text-xs font-title font-black uppercase tracking-wider shadow-md"
          >
            Limpar Filtros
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

      {/* Modal de Detalhes do Monstro (Onde os status de poderes, atributos e descrição estão presentes) */}
      <MonsterDetailModal
        monster={selectedMonster}
        navigationList={filteredMonsters.map((m) => ({ monster: m }))}
        onClose={() => setSelectedMonster(null)}
        onNavigateLocation={onNavigateToLocation}
      />
    </div>
  );
};
