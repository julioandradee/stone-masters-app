import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Monster, MonsterVariant, TeamMember } from '../../types';
import { ELEMENT_CONFIGS } from '../../data/types';
import { MONSTERS_DATA } from '../../data/monsters';
import { getMonsterLineage } from '../../data/lineages';
import { StatBar } from './StatBar';
import { TypeBadge } from './TypeBadge';
import { VariantIcon } from './VariantIcon';
import { MonsterGridCard } from './MonsterGridCard';
import { getMonsterMoves } from '../../data/moves';
import { useGame } from '../../context/GameContext';
import { LOCATIONS_DATA } from '../../data/locations';
import { Modal } from '../common/Modal';
import { Plus, X, MapPin, Sparkles, Swords, ChevronLeft, ChevronRight } from 'lucide-react';

export interface MonsterNavigationItem {
  monster: Monster;
  variantId?: string;
}

export function buildTeamNavigationList(team: TeamMember[]): MonsterNavigationItem[] {
  const items: MonsterNavigationItem[] = [];
  for (let slot = 1; slot <= 6; slot++) {
    const member = team.find((m) => m.slot === slot);
    if (!member) continue;
    const found = MONSTERS_DATA.find((m) => m.id === member.monsterId);
    if (found) {
      items.push({ monster: found, variantId: member.variantId });
    }
  }
  return items;
}

interface MonsterDetailModalProps {
  monster: Monster | null;
  initialVariantId?: string;
  lockVariant?: boolean;
  navigationList?: MonsterNavigationItem[];
  onClose: () => void;
  onNavigateLocation?: (locationId: string) => void;
}

export const MonsterDetailModal: React.FC<MonsterDetailModalProps> = ({
  monster,
  initialVariantId,
  lockVariant = false,
  navigationList,
  onClose,
  onNavigateLocation,
}) => {
  const [activeTab, setActiveTab] = useState<'status' | 'golpes' | 'lore' | 'habitat' | 'lineage'>('status');
  const [selectedMonsterId, setSelectedMonsterId] = useState<string | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [explicitNavIndex, setExplicitNavIndex] = useState<number | null>(null);
  const lastNavIndexRef = useRef<number>(0);
  const { addToTeam, removeFromTeam, team } = useGame();
  const bodyRef = useRef<HTMLDivElement>(null);

  // Sincroniza o monstro selecionado ao abrir ou alterar a prop monster
  useEffect(() => {
    if (monster) {
      setSelectedMonsterId(monster.id);
      // Dentro do modal, inicializa com a primeira variação ou variação travada
      setSelectedVariantId(initialVariantId || monster.variants?.[0]?.id || null);
      setExplicitNavIndex(null);
    }
  }, [monster?.id, initialVariantId]);

  // Reseta o scroll para o topo sempre que a aba ativa mudar ou o monstro mudar
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [activeTab, selectedMonsterId, selectedVariantId]);

  // Lista efetiva de navegação (usa lista filtrada/contextual se fornecida, ou todos os monstros)
  const navItems: MonsterNavigationItem[] =
    navigationList || MONSTERS_DATA.map((m) => ({ monster: m }));

  // Resolve monstro ativo (podendo ser a contraparte M/F, outro estágio ou navegação)
  const currentId = selectedMonsterId || monster?.id || '';
  const activeMonster = monster
    ? MONSTERS_DATA.find((m) => m.id === currentId) || monster
    : null;

  // Índice atual na lista de navegação
  const matchedNavIndex = activeMonster
    ? (() => {
        const exactVariantIdx = navItems.findIndex(
          (item) =>
            item.monster.id === activeMonster.id &&
            item.variantId !== undefined &&
            item.variantId === selectedVariantId
        );
        if (exactVariantIdx >= 0) return exactVariantIdx;
        return navItems.findIndex((item) => item.monster.id === activeMonster.id);
      })()
    : -1;

  const resolvedNavIndex =
    explicitNavIndex !== null &&
    activeMonster &&
    navItems[explicitNavIndex]?.monster.id === activeMonster.id
      ? explicitNavIndex
      : matchedNavIndex;

  useEffect(() => {
    if (resolvedNavIndex >= 0) {
      lastNavIndexRef.current = resolvedNavIndex;
    }
  }, [resolvedNavIndex]);

  const effectiveNavIndex =
    resolvedNavIndex >= 0
      ? resolvedNavIndex
      : Math.min(lastNavIndexRef.current, Math.max(navItems.length - 1, 0));

  const showNavigation = navItems.length > 1;
  const prevIndex = showNavigation && effectiveNavIndex > 0 ? effectiveNavIndex - 1 : -1;
  const nextIndex =
    showNavigation && effectiveNavIndex < navItems.length - 1 ? effectiveNavIndex + 1 : -1;
  const prevItem = prevIndex >= 0 ? navItems[prevIndex] : null;
  const nextItem = nextIndex >= 0 ? navItems[nextIndex] : null;

  const navigateToIndex = useCallback(
    (targetIdx: number) => {
      const item = navItems[targetIdx];
      if (!item) return;
      setExplicitNavIndex(targetIdx);
      setSelectedMonsterId(item.monster.id);
      setSelectedVariantId(item.variantId || item.monster.variants?.[0]?.id || null);
    },
    [navItems]
  );

  // Atalho de teclado (Setas ← e →) para avançar e voltar
  useEffect(() => {
    if (!monster || !showNavigation) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft' && prevIndex >= 0) {
        e.preventDefault();
        navigateToIndex(prevIndex);
      } else if (e.key === 'ArrowRight' && nextIndex >= 0) {
        e.preventDefault();
        navigateToIndex(nextIndex);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [monster, showNavigation, prevIndex, nextIndex, navigateToIndex]);

  if (!monster || !activeMonster) return null;

  // Se houver variantes (ex: #028 Kittyn Macho/Fêmea ou #036 Jatto Água Doce/Salgada)
  const activeVariant: MonsterVariant | undefined = activeMonster.variants?.find(
    (v) => v.id === selectedVariantId
  ) || activeMonster.variants?.[0];

  const currentArtwork = activeVariant?.artwork || activeMonster.artwork;
  const currentSubtitle = activeVariant?.subtitle || activeMonster.subtitle;
  const currentStats = activeVariant?.stats || activeMonster.stats;
  const currentAbilities = activeVariant?.abilities || activeMonster.abilities || [];
  const currentTypes = activeVariant?.types || activeMonster.types;
  const currentDescription = activeVariant?.description || activeMonster.lore.description;

  // Verifica se o monstro ou uma variação específica está na equipe
  const anyTeamMember = team.find((m) => m.monsterId === activeMonster.id);
  const isExactVariantInTeam = Boolean(
    anyTeamMember && (!activeVariant || !anyTeamMember.variantId || anyTeamMember.variantId === activeVariant.id)
  );
  const moves = activeMonster.moves || getMonsterMoves(activeMonster.id);

  // Contraparte direta de gênero (ex: 001 Fangh M <-> 004 Fangh F; 024 Arachy M <-> 026 Arachy F)
  const counterpart = !lockVariant && activeMonster.counterpartId
    ? MONSTERS_DATA.find((m) => m.id === activeMonster.counterpartId)
    : null;

  // Gênero e etiqueta padronizados da versão ativa (seja por variante ou por monstro com número próprio)
  const activeGender = activeVariant?.gender || (activeMonster.gender !== 'M/F' ? activeMonster.gender : undefined);
  const activeLabel = activeGender === 'M'
    ? 'Masculino'
    : activeGender === 'F'
      ? 'Feminino'
      : activeVariant?.label || null;

  // Verifica se há versões Masculino / Feminino para alternar (apenas quando não travado pela equipe)
  const hasGenderVariants = Boolean(
    !lockVariant &&
    activeMonster.variants &&
    activeMonster.variants.some((v) => v.gender === 'M') &&
    activeMonster.variants.some((v) => v.gender === 'F')
  );

  const hasGenderCounterpart = Boolean(
    !lockVariant &&
    counterpart &&
    (activeMonster.gender === 'M' || activeMonster.gender === 'F') &&
    (counterpart.gender === 'M' || counterpart.gender === 'F')
  );

  const showGenderToggle = hasGenderVariants || hasGenderCounterpart;

  // Gênero atualmente selecionado
  const currentGender = hasGenderVariants
    ? (activeVariant?.gender || activeMonster.variants?.[0]?.gender || 'M')
    : (activeMonster.gender || 'M');

  // Variantes de forma sem distinção de gênero (ex: 036 Jatto Água Doce / Água Salgada)
  const showFormVariants = Boolean(
    !lockVariant &&
    activeMonster.variants &&
    activeMonster.variants.length > 1 &&
    !hasGenderVariants
  );

  // Handler para alternar gênero
  const handleGenderSelect = (targetGender: 'M' | 'F') => {
    if (hasGenderVariants) {
      const targetVar = activeMonster.variants?.find((v) => v.gender === targetGender);
      if (targetVar) setSelectedVariantId(targetVar.id);
    } else if (hasGenderCounterpart && counterpart) {
      if (activeMonster.gender !== targetGender && counterpart.gender === targetGender) {
        setExplicitNavIndex(null);
        setSelectedMonsterId(counterpart.id);
        setSelectedVariantId(counterpart.variants?.[0]?.id || null);
      }
    }
  };

  // Encontra localidades onde este monstro pode ser encontrado
  const habitatsList = LOCATIONS_DATA.filter((loc) =>
    loc.catchableMonsters.some((cm) => cm.monsterId === activeMonster.id)
  );

  const renderTeamButton = () => {
    if (isExactVariantInTeam && anyTeamMember) {
      return (
        <button
          onClick={() => {
            removeFromTeam(anyTeamMember.slot);
          }}
          className="w-full flex items-center justify-center gap-2 py-3 xl:py-3.5 rounded-xl bg-rose-600 hover:bg-rose-600/80 border border-rose-500 text-rose-100 text-xs font-title font-black uppercase tracking-wider transition-colors shadow-sm"
        >
          <X className="w-4 h-4" />
          <span>Remover da Equipe</span>
        </button>
      );
    }

    if (anyTeamMember && !isExactVariantInTeam) {
      return (
        <button
          onClick={() => addToTeam(activeMonster.id, activeVariant?.id)}
          className="w-full flex items-center justify-center gap-2 py-3 xl:py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 border border-amber-400 text-white text-xs font-title font-black uppercase tracking-wider transition-colors shadow-md"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Trocar Equipe para esta Variação</span>
        </button>
      );
    }

    return (
      <button
        onClick={() => addToTeam(activeMonster.id, activeVariant?.id)}
        className="w-full flex items-center justify-center gap-2 py-3 xl:py-3.5 rounded-xl btn-action-primary text-xs shadow-md"
      >
        <Plus className="w-4 h-4 stroke-[3]" />
        <span>Adicionar à Equipe</span>
      </button>
    );
  };

  return (
    <Modal
      isOpen={!!monster}
      onClose={onClose}
      maxWidth="max-w-lg xl:max-w-5xl"
      className="h-[90vh] sm:h-[88vh] xl:h-[700px] max-h-[820px]"
      bodyClassName="flex flex-col min-h-0 overflow-hidden p-0"
      footerClassName={showNavigation ? '' : 'xl:hidden'}
      title={
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <span className="text-xs font-mono font-black text-sky-300 bg-sky-950/90 px-2 py-1 rounded-lg border border-sky-700/70 shrink-0 shadow-sm">
            #{activeMonster.id}
          </span>
          <div className="flex flex-col min-w-0">
            <h3 className="font-title font-black text-base sm:text-lg uppercase text-white tracking-wider truncate leading-tight flex items-center gap-1.5">
              <span className="truncate">{activeMonster.name}</span>
              {(activeVariant || activeGender) && (
                <VariantIcon variant={activeVariant} gender={activeGender} size="md" />
              )}
            </h3>
            {currentSubtitle && (
              <p className="text-xs text-slate-300 font-sans font-medium truncate leading-tight mt-0.5">
                {currentSubtitle}
              </p>
            )}
          </div>
        </div>
      }
      footer={
        <div className="p-3 sm:px-4 sm:py-3 space-y-2.5">
          {/* Botão de equipe no rodapé em telas < XL */}
          <div className="xl:hidden">
            {renderTeamButton()}
          </div>

          {/* Barra inferior dedicada de navegação entre monstros (Opção 2) */}
          {showNavigation && (
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => navigateToIndex(prevIndex)}
                disabled={!prevItem}
                title={prevItem ? `Anterior: #${prevItem.monster.id} - ${prevItem.monster.name}` : undefined}
                aria-label="Monstro anterior"
                className={`flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-3.5 sm:px-3 py-2 rounded-xl border text-xs font-title font-black uppercase tracking-wider transition-all min-w-0 sm:max-w-[40%] ${
                  prevItem
                    ? 'bg-stone-surface hover:bg-stone-elevated border-stone-border hover:border-stone-sky text-slate-100 smooth-interactive shadow-sm cursor-pointer'
                    : 'bg-stone-darkest/50 border-stone-border/40 text-slate-600 cursor-not-allowed opacity-50'
                }`}
              >
                <ChevronLeft className="w-4 h-4 shrink-0 text-stone-sky" />
                <span className="truncate hidden sm:inline">
                  {prevItem ? `#${prevItem.monster.id} - ${prevItem.monster.name}` : 'Anterior'}
                </span>
              </button>

              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-stone-surface/70 border border-stone-border/70 shrink-0">
                <span className="text-[11px] font-mono font-bold text-stone-sky">
                  {resolvedNavIndex >= 0 ? resolvedNavIndex + 1 : '—'}
                </span>
                <span className="text-[10px] font-mono text-slate-500">/</span>
                <span className="text-[11px] font-mono font-bold text-slate-300">
                  {navItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigateToIndex(nextIndex)}
                disabled={!nextItem}
                title={nextItem ? `Próximo: #${nextItem.monster.id} - ${nextItem.monster.name}` : undefined}
                aria-label="Próximo monstro"
                className={`flex items-center justify-center sm:justify-end gap-1.5 sm:gap-2 px-3.5 sm:px-3 py-2 rounded-xl border text-xs font-title font-black uppercase tracking-wider transition-all min-w-0 sm:max-w-[40%] ${
                  nextItem
                    ? 'bg-stone-surface hover:bg-stone-elevated border-stone-border hover:border-stone-sky text-slate-100 smooth-interactive shadow-sm cursor-pointer'
                    : 'bg-stone-darkest/50 border-stone-border/40 text-slate-600 cursor-not-allowed opacity-50'
                }`}
              >
                <span className="truncate hidden sm:inline">
                  {nextItem ? `#${nextItem.monster.id} - ${nextItem.monster.name}` : 'Próximo'}
                </span>
                <ChevronRight className="w-4 h-4 shrink-0 text-stone-sky" />
              </button>
            </div>
          )}
        </div>
      }
    >
      {/* Container Responsivo: Vertical em telas menores / Horizontal exclusivamente em telas XL+ */}
      <div className="flex flex-col xl:flex-row flex-1 min-h-0 overflow-hidden">
        {/* Lado Esquerdo (Box da Imagem) */}
        <div className="relative shrink-0 xl:w-[460px] 2xl:w-[480px] flex flex-col justify-between bg-white border-b xl:border-b-0 xl:border-r border-stone-border overflow-hidden p-3 sm:p-4 xl:p-5">
          {/* Fundo do Grid.png */}
          <div
            className="absolute inset-0 bg-repeat bg-center pointer-events-none"
            style={{ backgroundImage: "url('./Grid.png')", backgroundSize: '80%' }}
          />
          {/* Overlay Branco de 85% */}
          <div className="absolute inset-0 bg-white/85 pointer-events-none" />

          {/* Modificadores de Gênero (♂ / ♀) ou Formas no canto superior esquerdo (padding de 20px no XL) */}
          <div className="absolute top-2.5 left-2.5 xl:top-5 xl:left-5 z-20 flex items-center gap-1.5">
            {/* Se variação está travada (aberto pela tela de equipe), exibe apenas a variação ativa sem alternador */}
            {lockVariant && (activeVariant || activeGender) && activeLabel && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-900/90 border border-slate-700/80 shadow-md backdrop-blur-sm">
                <VariantIcon variant={activeVariant} gender={activeGender} size="md" />
                <span className="text-xs font-title font-black uppercase text-slate-200 tracking-wider">
                  {activeLabel}
                </span>
              </div>
            )}

            {!lockVariant && showGenderToggle && (
              <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/90 border border-slate-700/80 shadow-md backdrop-blur-sm">
                <button
                  onClick={() => handleGenderSelect('M')}
                  title="Versão Masculina (♂)"
                  className={`w-7 h-7 flex items-center justify-center rounded-lg transition-all ${currentGender === 'M'
                    ? 'bg-sky-600 text-white shadow-md border border-sky-400'
                    : 'text-slate-400 hover:text-sky-300 hover:bg-slate-800/80 border border-transparent'
                    }`}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="10" cy="14" r="5" />
                    <path d="M19 5l-5.4 5.4" />
                    <path d="M19 5h-5" />
                    <path d="M19 5v5" />
                  </svg>
                </button>
                <button
                  onClick={() => handleGenderSelect('F')}
                  title="Versão Feminina (♀)"
                  className={`w-7 h-7 flex items-center justify-center rounded-lg transition-all ${currentGender === 'F'
                    ? 'bg-rose-600 text-white shadow-md border border-rose-400'
                    : 'text-slate-400 hover:text-rose-300 hover:bg-slate-800/80 border border-transparent'
                    }`}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="9" r="5" />
                    <path d="M12 14v7" />
                    <path d="M9 18h6" />
                  </svg>
                </button>
              </div>
            )}

            {showFormVariants && activeMonster.variants && (
              <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/90 border border-slate-700/80 shadow-md backdrop-blur-sm">
                {activeMonster.variants.map((v) => {
                  const isVActive = (activeVariant?.id || activeMonster.variants![0].id) === v.id;
                  return (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-title font-black uppercase tracking-wider transition-all ${isVActive
                        ? 'bg-stone-sky text-stone-darkest shadow-md'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                        }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            )}

            {!lockVariant && !showGenderToggle && !showFormVariants && activeGender && activeLabel && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-900/90 border border-slate-700/80 shadow-md backdrop-blur-sm">
                <VariantIcon gender={activeGender} size="md" />
                <span className="text-xs font-title font-black uppercase text-slate-200 tracking-wider">
                  {activeLabel}
                </span>
              </div>
            )}
          </div>

          {/* Badges de Tipagem no Canto Superior Direito (padding de 20px no XL) */}
          <div className="absolute top-2.5 right-2.5 xl:top-5 xl:right-5 z-20 flex flex-col items-end gap-1.5 pointer-events-none">
            {currentTypes.map((type) => {
              const typeConf = ELEMENT_CONFIGS[type];
              if (!typeConf) return null;
              return (
                <div
                  key={type}
                  className="badge-type-tag transition-transform hover:scale-105"
                >
                  <img
                    src={typeConf.icon}
                    alt={type}
                    className="w-4 h-4 object-contain filter drop-shadow-sm shrink-0"
                  />
                  <span className="text-[10px] font-title font-black uppercase text-sky-50 tracking-wider whitespace-nowrap leading-none">
                    {type}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Artwork Showcase: Grande e aproveitando até quase o limite de 20px no layout XL */}
          <div className="relative z-10 w-full flex-1 flex items-center justify-center min-h-[170px] sm:min-h-[200px] xl:min-h-0">
            <img
              key={currentArtwork}
              src={currentArtwork}
              alt={activeMonster.name}
              className="max-w-full max-h-[160px] sm:max-h-[190px] xl:max-h-[440px] w-auto h-auto object-contain animate-in zoom-in-95 duration-300 drop-shadow-xl"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
          </div>

          {/* Rodapé do box da imagem (Botão de Equipe em Telas XL) */}
          <div className="hidden xl:block w-full z-20 shrink-0 pt-2">
            {renderTeamButton()}
          </div>
        </div>

        {/* Lado Direito (Mobile/Telas < XL: Abaixo do Artwork; Telas XL+: Coluna Direita) */}
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden bg-stone-darkest/40">
          {/* Tabs Bar com 5 Abas: Status, Golpes, Lore, Linhagem, Habitat */}
          <div className="flex border-b border-stone-border bg-stone-darkest text-xs font-bold overflow-x-auto scrollbar-none items-stretch shrink-0">
            {(
              [
                { id: 'status', label: 'Status' },
                { id: 'golpes', label: 'Golpes' },
                { id: 'lore', label: 'Lore' },
                { id: 'lineage', label: 'Linhagem' },
                { id: 'habitat', label: 'Habitat' },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-3.5 sm:py-3 text-center transition-colors border-b-2 font-title font-black uppercase tracking-wider shrink-0 px-2.5 text-[10.5px] ${isActive
                    ? 'theme-tab-active border-stone-sky'
                    : 'border-transparent text-slate-400 hover:text-white hover:bg-stone-surface'
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content - Área com scroll isolado que não afeta cabeçalho nem abas */}
          <div
            ref={bodyRef}
            className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 xl:p-6 space-y-4"
          >
            {/* TAB 1: STATUS (Com Barras Animadas Crescentes de 0% até o Total) */}
            {activeTab === 'status' && (
              <div className="space-y-4 animate-content-fade">
                <div className="p-3.5 rounded-2xl border border-stone-border space-y-2.5 shadow-inner">
                  <div className="flex items-center justify-between pb-1 border-b border-neutral-100/20">
                    <span className="font-title font-black text-xs uppercase tracking-wider text-neutral-300 block">
                      Atributos de Combate
                    </span>
                    <span className="font-mono text-[10px] text-slate-400 font-bold">
                      Total: {currentStats.hp + currentStats.atk + currentStats.def + currentStats.spAtk + currentStats.spDef + currentStats.spd}
                    </span>
                  </div>

                  <StatBar label="HP" value={currentStats.hp} maxValue={120} delay={0} />
                  <StatBar label="ATQ" value={currentStats.atk} maxValue={125} delay={60} />
                  <StatBar label="DEF" value={currentStats.def} maxValue={120} delay={120} />
                  <StatBar label="SP. ATK" value={currentStats.spAtk} maxValue={125} delay={180} />
                  <StatBar label="SP. DEF" value={currentStats.spDef} maxValue={120} delay={240} />
                  <StatBar label="SPD" value={currentStats.spd} maxValue={135} delay={300} />
                </div>

                {/* Habilidades de Combate */}
                {currentAbilities.length > 0 && (
                  <div className="p-3.5 rounded-2xl theme-card border border-stone-border space-y-2 shadow-sm">
                    <span className="font-title font-black text-xs uppercase tracking-wider text-neutral-300 block">
                      Habilidades
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {currentAbilities.map((ab, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-2.5 py-1 rounded-lg bg-sky-950/70 border border-sky-800/60 text-sky-200 font-bold font-title tracking-wide"
                        >
                          {ab}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: GOLPES (Tipografia Limpa, sem Descrições nem Indicador de Slots) */}
            {activeTab === 'golpes' && (
              <div className="space-y-3 animate-content-fade">
                <div className="flex items-center justify-between">
                  <span className="font-title font-black text-xs uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                    <Swords className="w-3.5 h-3.5" />
                    Golpes & Habilidades
                  </span>
                </div>

                <div className="space-y-2.5">
                  {moves.map((move, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-2xl theme-card hover:border-stone-sky shadow-md space-y-2 transition-all"
                    >
                      {/* Move Header: Nome do Golpe e Apenas a Badge da Tipagem */}
                      <div className="flex items-center justify-between gap-2">
                        <h5 className="font-title font-black text-sm text-white uppercase tracking-wider truncate">
                          {move.name}
                        </h5>
                        <div className="shrink-0">
                          <TypeBadge type={move.type} size="sm" />
                        </div>
                      </div>

                      {/* Stats Matrix: Poder, Precisão, PP em Hierarquia Constante */}
                      <div className="grid grid-cols-3 gap-2 py-2 px-3 rounded-xl bg-stone-darkest border border-stone-border">
                        <div>
                          <span className="text-slate-400 block text-xs font-sans font-medium">Poder</span>
                          <span className="font-bold text-sm font-mono text-white">
                            {move.power !== undefined ? move.power : '--'}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-xs font-sans font-medium">Precisão</span>
                          <span className="font-bold text-sm font-mono text-white">
                            {move.accuracy ? `${move.accuracy}%` : '--'}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-xs font-sans font-medium">Usos (PP)</span>
                          <span className="font-bold text-sm font-mono text-sky-300">
                            {move.pp}/{move.pp}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: LORE */}
            {activeTab === 'lore' && (
              <div className="space-y-3.5 animate-content-fade">
                <div className="p-4 rounded-2xl bg-neutral-50 border shadow-sm text-[#1D160E] relative overflow-hidden space-y-2">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-multiply pointer-events-none"
                    style={{ backgroundImage: "url('./bg-papel.jpg')" }}
                  />
                  <div className="relative z-10 space-y-1.5">
                    <span className="font-title font-black text-sm uppercase text-[#332616] tracking-wider block">
                      {currentSubtitle || activeMonster.lore.title}
                    </span>
                    <p className="text-xs text-[#2E2317] font-sans leading-relaxed whitespace-pre-line">
                      {currentDescription}
                    </p>
                  </div>
                </div>

                {activeMonster.lore.curiosities && activeMonster.lore.curiosities.length > 0 && (
                  <div className="p-4 rounded-2xl theme-card space-y-2.5">
                    <span className="font-title font-black text-xs uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Curiosidades & Comportamento
                    </span>
                    <ul className="space-y-2">
                      {activeMonster.lore.curiosities.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-normal">
                          <span className="text-sky-400 mt-0.5">✦</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* TAB: LINHAGEM */}
            {activeTab === 'lineage' && (() => {
              const lineageEntries = getMonsterLineage(activeMonster.id, activeVariant?.id);
              return (
                <div className="space-y-3 animate-content-fade">
                  <span className="font-title font-black text-xs uppercase tracking-wider text-neutral-300 block">
                    Linhagem da Espécie
                  </span>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                    {lineageEntries.map((entry) => {
                      const entryMonster = MONSTERS_DATA.find((m) => m.id === entry.monsterId);
                      if (!entryMonster) return null;
                      const entryVariant = entry.variantId
                        ? entryMonster.variants?.find((v) => v.id === entry.variantId) || null
                        : null;

                      return (
                        <MonsterGridCard
                          key={`${entry.monsterId}-${entry.variantId || 'base'}`}
                          monster={entryMonster}
                          variant={entryVariant}
                          isSelected={entryMonster.id === activeMonster.id}
                          onSelect={(clickedMonster) => {
                            if (lockVariant) return;
                            setExplicitNavIndex(null);
                            setSelectedMonsterId(clickedMonster.id);
                            setSelectedVariantId(
                              entryVariant?.id || clickedMonster.variants?.[0]?.id || null
                            );
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })()}

            {/* TAB: HABITAT */}
            {activeTab === 'habitat' && (
              <div className="space-y-2.5 animate-content-fade">
                <span className="font-title font-black text-xs uppercase tracking-wider text-neutral-300 block">
                  Rotas de Encontro em Joia
                </span>
                {habitatsList.length > 0 ? (
                  habitatsList.map((loc) => {
                    const encounter = loc.catchableMonsters.find((c) => c.monsterId === activeMonster.id);
                    return (
                      <div
                        key={loc.id}
                        onClick={() => {
                          onClose();
                          if (onNavigateLocation) onNavigateLocation(loc.id);
                        }}
                        className="p-3.5 rounded-xl theme-card hover:bg-stone-elevated hover:border-stone-sky flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <MapPin className="w-4 h-4 text-sky-400" />
                          <div>
                            <h5 className="font-title font-black text-xs uppercase text-white tracking-wider">{loc.name}</h5>
                            <span className="text-[10px] text-slate-400 font-mono capitalize">
                              {loc.type}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-md border border-emerald-800/80">
                          {encounter?.encounterChance}% chance
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-xs text-slate-400 text-center py-4 font-sans">
                    Habitats selvagens ainda em mapeamento.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};
