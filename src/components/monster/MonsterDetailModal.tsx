import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Monster, MonsterVariant, TeamMember } from '../../types';
import { ELEMENT_CONFIGS } from '../../data/types';
import { MONSTERS_DATA } from '../../data/monsters';
import { getMonsterLineage } from '../../data/lineages';
import { getStatBarColorClass, getStatPercentage } from './StatBar';
import { VariantIcon } from './VariantIcon';
import { MonsterGridCard } from './MonsterGridCard';
import { getMonsterMoves } from '../../data/moves';
import { useGame } from '../../context/GameContext';
import { LOCATIONS_DATA } from '../../data/locations';
import guacheTexture from '../../../assets/guache-texture.jpg';
import {
  Plus,
  X,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Heart,
  Sword,
  Shield,
  ShieldAlert,
  Wind,
  BarChart2,
  BookOpen,
  GitBranch,
  Sparkle,
} from 'lucide-react';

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

type ModalTab = 'status' | 'golpes' | 'lore' | 'lineage' | 'habitat';

const ModalStatBar: React.FC<{
  label: string;
  value: number;
  maxValue?: number;
  icon: React.ReactNode;
  delay?: number;
}> = ({ label, value, maxValue = 255, icon, delay = 0 }) => {
  const [width, setWidth] = useState(0);
  const exactPct = getStatPercentage(value, maxValue);
  const targetPct = Math.round(exactPct);

  useEffect(() => {
    setWidth(0);
    const timer = setTimeout(() => setWidth(targetPct), 40 + delay);
    return () => clearTimeout(timer);
  }, [targetPct, delay, value]);

  return (
    <div
      className="flex items-center gap-2.5 text-xs cfp-enter-fast"
      style={{
        animationDuration: `${320 + delay}ms`,
        animationDelay: `${Math.min(delay, 250)}ms`,
      }}
    >
      <div className="w-[74px] flex items-center gap-1.5 shrink-0 text-slate-800">
        <span className="text-stone-darkest shrink-0">{icon}</span>
        <span className="font-title font-black text-[11px] uppercase tracking-wider">
          {label}
        </span>
      </div>

      <span className="w-7 text-right font-mono font-black text-[13px] text-stone-darkest shrink-0">
        {value}
      </span>

      <div className="flex-1 h-3.5 rounded-sm cfp-stat-track overflow-hidden p-[1px]">
        <div
          className={`h-full cfp-stat-fill transition-all duration-700 ease-out ${getStatBarColorClass(
            exactPct,
            false
          )}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

export const MonsterDetailModal: React.FC<MonsterDetailModalProps> = ({
  monster,
  initialVariantId,
  lockVariant = false,
  navigationList,
  onClose,
  onNavigateLocation,
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('status');
  const [selectedMonsterId, setSelectedMonsterId] = useState<string | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);
  const [explicitNavIndex, setExplicitNavIndex] = useState<number | null>(null);
  const lastNavIndexRef = useRef<number>(0);
  const tabBodyRef = useRef<HTMLDivElement>(null);
  const { addToTeam, removeFromTeam, team } = useGame();

  useEffect(() => {
    if (monster) {
      setSelectedMonsterId(monster.id);
      setSelectedVariantId(initialVariantId || monster.variants?.[0]?.id || null);
      setExplicitNavIndex(null);
    }
  }, [monster?.id, initialVariantId]);

  useEffect(() => {
    if (tabBodyRef.current) {
      tabBodyRef.current.scrollTop = 0;
    }
  }, [activeTab, selectedMonsterId, selectedVariantId]);

  const navItems: MonsterNavigationItem[] =
    navigationList || MONSTERS_DATA.map((m) => ({ monster: m }));

  const currentId = selectedMonsterId || monster?.id || '';
  const activeMonster = monster
    ? MONSTERS_DATA.find((m) => m.id === currentId) || monster
    : null;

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

  useEffect(() => {
    if (!monster) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (!showNavigation) return;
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
  }, [monster, showNavigation, prevIndex, nextIndex, navigateToIndex, onClose]);

  if (!monster || !activeMonster) return null;

  const activeVariant: MonsterVariant | undefined =
    activeMonster.variants?.find((v) => v.id === selectedVariantId) ||
    activeMonster.variants?.[0];

  const currentArtwork = activeVariant?.artwork || activeMonster.artwork;
  const currentSubtitle = activeVariant?.subtitle || activeMonster.subtitle;
  const currentStats = activeVariant?.stats || activeMonster.stats;
  const currentAbilities = activeVariant?.abilities || activeMonster.abilities || [];
  const currentTypes = activeVariant?.types || activeMonster.types;
  const currentDescription = activeVariant?.description || activeMonster.lore.description;

  const anyTeamMember = team.find((m) => m.monsterId === activeMonster.id);
  const isExactVariantInTeam = Boolean(
    anyTeamMember &&
    (!activeVariant || !anyTeamMember.variantId || anyTeamMember.variantId === activeVariant.id)
  );
  const moves = activeMonster.moves || getMonsterMoves(activeMonster.id);

  const counterpart =
    !lockVariant && activeMonster.counterpartId
      ? MONSTERS_DATA.find((m) => m.id === activeMonster.counterpartId)
      : null;

  const rawGender =
    activeVariant?.gender || (activeMonster.gender !== 'M/F' ? activeMonster.gender : undefined);
  const activeGender = rawGender === 'M' || rawGender === 'F' ? rawGender : undefined;
  const activeLabel =
    activeGender === 'M'
      ? 'Masculino'
      : activeGender === 'F'
        ? 'Feminino'
        : activeVariant?.label || null;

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
  const currentGender = hasGenderVariants
    ? activeVariant?.gender || activeMonster.variants?.[0]?.gender || 'M'
    : activeMonster.gender || 'M';

  const showFormVariants = Boolean(
    !lockVariant &&
    activeMonster.variants &&
    activeMonster.variants.length > 1 &&
    !hasGenderVariants
  );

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

  const totalStats =
    currentStats.hp +
    currentStats.atk +
    currentStats.def +
    currentStats.spAtk +
    currentStats.spDef +
    currentStats.spd;

  const lineageEntries = getMonsterLineage(activeMonster.id, activeVariant?.id);
  const habitatsList = LOCATIONS_DATA.filter((loc) =>
    loc.catchableMonsters.some((cm) => cm.monsterId === activeMonster.id)
  );

  const tabs: Array<{ id: ModalTab; label: string; icon: React.ReactNode }> = [
    { id: 'status', label: 'Status', icon: <BarChart2 className="w-3.5 h-3.5" /> },
    { id: 'golpes', label: 'Golpes', icon: <Sword className="w-3.5 h-3.5" /> },
    { id: 'lore', label: 'Lore', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'lineage', label: 'Linhagem', icon: <GitBranch className="w-3.5 h-3.5" /> },
    { id: 'habitat', label: 'Habitat', icon: <MapPin className="w-3.5 h-3.5" /> },
  ];

  const renderTypeBadges = (vertical = false) => (
    <div className={`flex flex-wrap gap-2 ${vertical ? 'flex-col items-start' : 'items-center'}`}>
      {currentTypes.map((type, idx) => {
        const conf = ELEMENT_CONFIGS[type];
        if (!conf) return null;
        return (
          <div
            key={type}
            style={{
              animationDuration: `${380 + idx * 110}ms`,
              animationDelay: `${140 + idx * 70}ms`,
            }}
            className="cfp-enter-fast inline-block"
          >
            <div className={`cfp-skew inline-flex items-center px-2.5 py-1.5 rounded-md bg-stone-darkest/90 border shadow-md ${conf.borderClass}`} style={{ boxShadow: `0 1px 16px ${conf.color}7d` }}>
              <span className="cfp-unskew inline-flex items-center gap-1.5" style={{ transform: 'skew(15deg)' }}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center ${conf.bgClass} ${conf.borderClass}`} >
                  <img src={conf.icon} alt={type} className="object-contain" />
                </span>
                <span className="font-title font-black text-[11px] uppercase tracking-wider text-white">
                  {type}
                </span>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderVariantControls = () => {
    if (lockVariant && (activeVariant || activeGender) && activeLabel) {
      if (!activeGender && activeVariant) {
        return (
          <div className="w-9 h-8 cfp-skew bg-stone-darkest/90 border border-stone-border rounded-md flex items-center justify-center shadow-md">
            <span className="cfp-unskew flex items-center justify-center w-full h-full">
              <VariantIcon variant={activeVariant} size="md" className="w-full h-full justify-center" />
            </span>
          </div>
        );
      }

      return (
        <div className="h-8 flex items-center gap-1.5 px-3 rounded-md cfp-skew bg-stone-darkest/90 border border-stone-border shadow-md">
          <span className="cfp-unskew flex items-center gap-1.5">
            {activeGender && <VariantIcon gender={activeGender} size="md" />}
            <span className="text-[12px] font-title font-black uppercase text-slate-100 tracking-wider leading-none">
              {activeLabel}
            </span>
          </span>
        </div>
      );
    }

    if (!showGenderToggle && !showFormVariants) return null;

    return (
      <div className="h-9 flex items-center gap-1 px-1 rounded-md cfp-skew bg-stone-darkest/90 border border-stone-border shadow-md">
        <span className="flex items-center gap-1">
          {showGenderToggle && (
            <>
              <button
                type="button"
                onClick={() => handleGenderSelect('M')}
                className={`w-7 h-7 rounded-sm flex items-center justify-center transition-colors cursor-pointer ${currentGender === 'M'
                  ? 'bg-stone-royal text-white'
                  : 'text-slate-400 hover:text-stone-sky'
                  }`}
                title="Versão Masculina (♂)"
                aria-label="Versão Masculina"
              >
                <VariantIcon gender="M" size="md" inheritColor allowPropagation className="w-full h-full justify-center" />
              </button>
              <button
                type="button"
                onClick={() => handleGenderSelect('F')}
                className={`w-7 h-7 rounded-sm flex items-center justify-center transition-colors cursor-pointer ${currentGender === 'F'
                  ? 'bg-rose-600 text-white'
                  : 'text-slate-400 hover:text-rose-300'
                  }`}
                title="Versão Feminina (♀)"
                aria-label="Versão Feminina"
              >
                <VariantIcon gender="F" size="md" inheritColor allowPropagation className="w-full h-full justify-center" />
              </button>
            </>
          )}
          {showFormVariants &&
            activeMonster.variants?.map((v) => {
              const isVActive = (activeVariant?.id || activeMonster.variants![0].id) === v.id;
              const isSaltWater = v.label
                ?.normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLowerCase()
                .includes('salgada');
              return (
                <button
                  type="button"
                  key={v.id}
                  onClick={() => setSelectedVariantId(v.id)}
                  className={`w-7 h-7 rounded-sm flex items-center justify-center transition-colors cursor-pointer ${
                    isVActive
                      ? isSaltWater
                        ? 'bg-stone-royal text-white'
                        : 'bg-cyan-600 text-white'
                      : isSaltWater
                        ? 'text-slate-400 hover:text-stone-sky'
                        : 'text-slate-400 hover:text-cyan-300'
                  }`}
                  title={v.label}
                  aria-label={v.label}
                >
                  <VariantIcon
                    variant={v}
                    size="md"
                    inheritColor
                    allowPropagation
                    className="w-full h-full justify-center"
                  />
                </button>
              );
            })}
        </span>
      </div>
    );
  };

  const renderTeamButton = () => {
    if (isExactVariantInTeam && anyTeamMember) {
      return (
        <button
          type="button"
          onClick={() => removeFromTeam(anyTeamMember.slot)}
          className="w-full py-3 cfp-cta-skew bg-gradient-to-r from-rose-600 to-rose-700 hover:brightness-110 text-white font-title font-black italic text-xs sm:text-sm uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
        >
          <X className="w-4 h-4 stroke-[3]" />
          <span>Remover da Equipe</span>
        </button>
      );
    }

    if (anyTeamMember && !isExactVariantInTeam) {
      return (
        <button
          type="button"
          onClick={() => addToTeam(activeMonster.id, activeVariant?.id)}
          className="w-full py-3 cfp-cta-skew bg-gradient-to-r from-amber-600 to-orange-600 hover:brightness-110 text-white font-title font-black italic text-xs sm:text-sm uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Trocar Equipe para esta Variação</span>
        </button>
      );
    }

    return (
      <button
        type="button"
        onClick={() => addToTeam(activeMonster.id, activeVariant?.id)}
        className="w-full py-3 cfp-cta-skew btn-action-primary italic text-xs sm:text-sm tracking-widest flex items-center justify-center gap-2 cursor-pointer"
      >
        <Plus className="w-4 h-4 stroke-[3]" />
        <span>Adicionar à Equipe</span>
      </button>
    );
  };

  const renderNavigator = () => {
    if (!showNavigation) return null;
    return (
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2.5">
        <div className="justify-self-start max-w-full min-w-0">
          <button
            type="button"
            disabled={!prevItem}
            onClick={() => navigateToIndex(prevIndex)}
            title={prevItem ? `Anterior: #${prevItem.monster.id} - ${prevItem.monster.name}` : undefined}
            aria-label="Monstro anterior"
            className={`flex items-center justify-center gap-1.5 px-3.5 py-2 cfp-skew rounded-sm transition-all max-w-full ${prevItem
              ? 'bg-stone-darkest hover:bg-stone-royal text-white border border-stone-borderLight shadow-md cursor-pointer'
              : 'bg-slate-300 text-slate-500 opacity-60 cursor-not-allowed'
              }`}
          >
            <span className="cfp-unskew flex items-center gap-1.5 min-w-0">
              <ChevronLeft className="w-4 h-4 shrink-0 text-stone-orange stroke-[2.5]" />
              <span className="truncate hidden sm:inline font-title font-black text-[11px] uppercase tracking-wider">
                {prevItem ? `#${prevItem.monster.id} - ${prevItem.monster.name}` : ''}
              </span>
            </span>
          </button>
        </div>

        <span className="justify-self-center cfp-skew inline-block bg-stone-darkest px-4 py-1 rounded-sm border border-stone-border shrink-0">
          <span className="cfp-unskew block font-mono font-bold text-xs text-white">
            {resolvedNavIndex >= 0 ? resolvedNavIndex + 1 : '—'} / {navItems.length}
          </span>
        </span>

        <div className="justify-self-end max-w-full min-w-0">
          <button
            type="button"
            disabled={!nextItem}
            onClick={() => navigateToIndex(nextIndex)}
            title={nextItem ? `Próximo: #${nextItem.monster.id} - ${nextItem.monster.name}` : undefined}
            aria-label="Próximo monstro"
            className={`flex items-center justify-center gap-1.5 px-3.5 py-2 cfp-skew rounded-sm transition-all max-w-full ${nextItem
              ? 'bg-stone-darkest hover:bg-stone-royal text-white border border-stone-borderLight shadow-md cursor-pointer'
              : 'bg-slate-300 text-slate-500 opacity-60 cursor-not-allowed'
              }`}
          >
            <span className="cfp-unskew flex items-center gap-1.5 min-w-0">
              <span className="truncate hidden sm:inline font-title font-black text-[11px] uppercase tracking-wider">
                {nextItem ? `#${nextItem.monster.id} - ${nextItem.monster.name}` : ''}
              </span>
              <ChevronRight className="w-4 h-4 shrink-0 text-stone-orange stroke-[2.5]" />
            </span>
          </button>
        </div>
      </div>
    );
  };

  const renderTabContent = () => {
    const contentKey = `${activeMonster.id}-${activeVariant?.id || 'base'}-${activeTab}`;

    if (activeTab === 'status') {
      return (
        <div key={contentKey} className="flex flex-col gap-3">
          <div className="cfp-tech-card rounded-xl p-3.5 space-y-2.5 cfp-enter-fast">
            <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
              <h2 className="font-title font-black text-xs sm:text-[13px] uppercase tracking-wider text-stone-darkest flex items-center gap-1.5">
                <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" />
                <span>Atributos de Combate</span>
              </h2>
              <span className="font-title text-[10px] text-slate-500 uppercase tracking-wider">
                Total: <span>{totalStats}</span>
              </span>
            </div>

            <div className="space-y-1.5">
              <ModalStatBar
                label="HP"
                value={currentStats.hp}
                icon={<Heart className="w-3.5 h-3.5 text-stone-darkest fill-stone-darkest" />}
                delay={0}
              />
              <ModalStatBar
                label="ATQ"
                value={currentStats.atk}
                icon={<Sword className="w-3.5 h-3.5 text-stone-darkest" />}
                delay={50}
              />
              <ModalStatBar
                label="DEF"
                value={currentStats.def}
                icon={<Shield className="w-3.5 h-3.5 text-stone-darkest fill-stone-darkest" />}
                delay={100}
              />
              <ModalStatBar
                label="SP. ATK"
                value={currentStats.spAtk}
                icon={<Sparkle className="w-3.5 h-3.5 text-stone-darkest fill-stone-darkest" />}
                delay={150}
              />
              <ModalStatBar
                label="SP. DEF"
                value={currentStats.spDef}
                icon={<ShieldAlert className="w-3.5 h-3.5 text-stone-darkest" />}
                delay={200}
              />
              <ModalStatBar
                label="SPD"
                value={currentStats.spd}
                icon={<Wind className="w-3.5 h-3.5 text-stone-darkest" />}
                delay={250}
              />
            </div>
          </div>

          {currentAbilities.length > 0 && (
            <div className="cfp-tech-card rounded-xl p-3.5 cfp-enter-slow">
              <h2 className="font-title font-black text-xs sm:text-[13px] uppercase tracking-wider text-stone-darkest flex items-center gap-1.5 pb-1.5 border-b border-slate-200">
                <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" />
                <span>Habilidades</span>
              </h2>

              <div className="mt-3 grid grid-cols-2 lg:grid-cols-3 gap-2.5">
                {currentAbilities.map((ab, idx) => (
                  <div
                    key={idx}
                    style={{
                      animationDuration: `${360 + idx * 80}ms`,
                      animationDelay: `${140 + idx * 70}ms`,
                    }}
                    className="cfp-enter-fast cfp-skew bg-stone-darkest text-white px-3 py-2 rounded-sm shadow-md border-l-4 border-stone-royal text-center"
                  >
                    <span className="cfp-unskew block font-title font-bold italic text-xs tracking-wide">
                      {ab}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    }

    if (activeTab === 'golpes') {
      return (
        <div key={contentKey} className="grid grid-cols-1 lg:grid-cols-2 gap-2.5 pb-1">
          {moves.map((move, idx) => {
            const typeConf = ELEMENT_CONFIGS[move.type];
            return (
              <div
                key={idx}
                style={{
                  animationDuration: `${320 + idx * 70}ms`,
                  animationDelay: `${idx * 65}ms`,
                }}
                className="cfp-enter-fast cfp-tech-card rounded-xl p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-title font-black text-xs uppercase text-stone-darkest tracking-wider truncate">
                    {move.name}
                  </h3>
                  {typeConf && (
                    <span
                      className={`cfp-skew inline-flex items-center px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase ${typeConf.badgeClass} ${typeConf.badgeTextColor}`}
                    >
                      <span className="cfp-unskew inline-flex items-center gap-1">
                        <img src={typeConf.icon} alt={move.type} className="w-3 h-3 object-contain" />
                        <span>{move.type}</span>
                      </span>
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 py-1.5 px-2.5 rounded-lg bg-slate-200/70 border border-slate-300 text-center">
                  <div>
                    <span className="block text-[10px] text-slate-600 font-semibold">Poder</span>
                    <span className="font-mono font-black text-xs text-stone-darkest">
                      {move.power !== undefined ? move.power : '--'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-600 font-semibold">Precisão</span>
                    <span className="font-mono font-black text-xs text-stone-darkest">
                      {move.accuracy ? `${move.accuracy}%` : '--'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-600 font-semibold">Usos (PP)</span>
                    <span className="font-mono font-black text-xs text-stone-royal">
                      {move.pp}/{move.pp}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    if (activeTab === 'lore') {
      return (
        <div key={contentKey} className="cfp-tech-card rounded-xl p-4 space-y-2 cfp-enter-fast">
          <h3 className="font-title font-black text-xs uppercase tracking-wider text-stone-darkest flex items-center gap-1.5 border-b border-slate-200 pb-1.5 cfp-enter-fast">
            <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" />
            <span>{currentSubtitle || activeMonster.lore.title}</span>
          </h3>
          <p className="text-xs sm:text-[13px] text-slate-800 leading-relaxed whitespace-pre-line cfp-enter-slow">
            {currentDescription}
          </p>
        </div>
      );
    }

    if (activeTab === 'lineage') {
      return (
        <div key={contentKey} className="space-y-2.5 pb-1">
          <h3 className="font-title font-black text-xs uppercase tracking-wider text-stone-darkest flex items-center gap-1.5 cfp-enter-fast">
            <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" />
            <span>Linhagem da Espécie</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {lineageEntries.map((entry, idx) => {
              const entryMonster = MONSTERS_DATA.find((m) => m.id === entry.monsterId);
              if (!entryMonster) return null;
              const entryVariant = entry.variantId
                ? entryMonster.variants?.find((v) => v.id === entry.variantId) || null
                : null;

              return (
                <div
                  key={`${entry.monsterId}-${entry.variantId || 'base'}`}
                  style={{
                    animationDuration: `${340 + idx * 65}ms`,
                    animationDelay: `${60 + idx * 75}ms`,
                  }}
                  className="cfp-enter-fast"
                >
                  <MonsterGridCard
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
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return (
      <div key={contentKey} className="space-y-2 pb-1">
        {habitatsList.length > 0 ? (
          habitatsList.map((loc, idx) => {
            const encounter = loc.catchableMonsters.find((c) => c.monsterId === activeMonster.id);
            return (
              <div
                key={loc.id}
                style={{
                  animationDuration: `${340 + idx * 75}ms`,
                  animationDelay: `${idx * 70}ms`,
                }}
                onClick={() => {
                  onClose();
                  if (onNavigateLocation) onNavigateLocation(loc.id);
                }}
                className="cfp-enter-fast cfp-tech-card hover:border-stone-orange rounded-xl p-3 flex items-center justify-between cursor-pointer transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-stone-darkest text-stone-sky flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-title font-black text-xs uppercase text-stone-darkest">
                      {loc.name}
                    </h4>
                    <span className="text-[11px] font-mono capitalize text-slate-500">
                      {loc.type}
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-md border border-emerald-400">
                  {encounter?.encounterChance}% chance
                </span>
              </div>
            );
          })
        ) : (
          <div className="cfp-tech-card rounded-xl p-6 text-center text-xs text-slate-600 cfp-enter-medium">
            Habitats selvagens ainda em mapeamento.
          </div>
        )}
      </div>
    );
  };

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 theme-modal-backdrop animate-backdrop-in overflow-y-auto"
    >
      {/* Container Responsivo com altura constante independente da aba */}
      <article
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[430px] lg:max-w-[980px] h-[90vh] sm:h-[86vh] max-h-[780px] lg:h-[580px] lg:max-h-[90vh] rounded-2xl overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.8)] border border-stone-borderLight cfp-light-panel flex flex-col lg:grid lg:grid-cols-12 animate-modal-in"
      >
        {/* HERO ESCURO (Topo no Vertical / Esquerda no Horizontal) */}
        <div className="relative z-10 cfp-hero-dark cfp-hero-clip-vertical cfp-hero-clip-horizontal lg:col-span-5 flex flex-col justify-between px-4 pt-6 pb-8 lg:p-5 lg:pr-8 text-white overflow-hidden shrink-0">
          {/* Overlay textura guache grayscale */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-70 mix-blend-overlay"
            style={{ backgroundImage: `url(${guacheTexture})` }}
          />

          {/* Silhueta gigante sutil */}
          <img
            src={currentArtwork}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -left-6 bottom-1 w-80 lg:-left-9 lg:-top-8 lg:w-auto opacity-[0.05] grayscale contrast-150 select-none"
          />

          {/* Barra Superior Absoluta: Fechar e Controles de Variação perfeitamente alinhados ao centro vertical */}
          <div className="pointer-events-none absolute top-3.5 left-4 right-3.5 lg:top-4 lg:left-5 lg:right-8 z-30 flex items-center justify-end lg:justify-between gap-2 cfp-enter-fast">
            <button
              type="button"
              onClick={onClose}
              title="Fechar"
              aria-label="Fechar"
              className="pointer-events-auto order-2 lg:order-1 cfp-skew inline-flex items-center justify-center bg-white hover:bg-slate-100 text-stone-darkest w-9 h-8 rounded-sm font-title font-black text-xs uppercase tracking-wider shadow-md transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4 cfp-unskew text-stone-orange stroke-[3]" />
            </button>

            {(showGenderToggle || showFormVariants || (lockVariant && (activeVariant || activeGender) && activeLabel) || (!lockVariant && activeGender && !showGenderToggle && !showFormVariants)) && (
              <div className="pointer-events-auto order-1 lg:order-2 flex items-center gap-2">
                {renderVariantControls()}
                {!lockVariant && activeGender && !showGenderToggle && !showFormVariants && (
                  <div className="w-9 h-8 cfp-skew bg-stone-surface border border-stone-border rounded-sm flex items-center justify-center lg:hidden">
                    <span className="cfp-unskew flex items-center justify-center w-full h-full">
                      <VariantIcon gender={activeGender} size="md" className="w-full h-full justify-center" />
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Layout Vertical (< lg): Info centralizada verticalmente à esquerda + Arte próxima do bottom à direita */}
          <div key={`v-${activeMonster.id}-${activeVariant?.id || 'base'}`} className="relative z-10 flex items-center justify-between gap-2 pt-3 lg:hidden">
            <div className="relative z-20 space-y-2 min-w-0 flex-1 self-center">
              <div>
                <span className="cfp-skew inline-block bg-stone-orange px-2 py-0.5 rounded-sm shadow">
                  <span className="cfp-unskew block font-title font-black italic text-[12px] text-white">
                    #{activeMonster.id}
                  </span>
                </span>
                <h1 className="font-title font-black italic text-xl uppercase tracking-wide text-white leading-tight mt-1 drop-shadow cfp-enter-fast">
                  {activeMonster.name}
                </h1>
                {currentSubtitle && (
                  <p className="text-[13px] font-title font-semibold text-slate-300 flex items-center gap-1 cfp-enter-medium">
                    <span className="text-stone-orange font-black">/</span>
                    <span>{currentSubtitle}</span>
                  </p>
                )}
              </div>

              {renderTypeBadges(true)}
            </div>

            <div className="relative z-10 w-52 h-56 -mr-2 -mb-3 flex items-end justify-center shrink-0 self-end">
              <img
                key={currentArtwork}
                src={currentArtwork}
                alt={activeMonster.name}
                className="max-h-[245px] w-auto object-contain contrast-125 drop-shadow-[0_12px_18px_rgba(0,0,0,0.6)] cfp-enter-artwork"
              />
            </div>
          </div>

          {/* Layout Horizontal (lg+): Arte Central + Info no Rodapé */}
          <div key={`h-${activeMonster.id}-${activeVariant?.id || 'base'}`} className="hidden lg:flex lg:flex-col lg:justify-between lg:flex-1 relative z-10">
            <div className="relative z-10 flex-1 flex items-center justify-center py-1">
              <img
                key={currentArtwork}
                src={currentArtwork}
                alt={activeMonster.name}
                className="max-h-[340px] w-auto object-contain contrast-125 drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)] cfp-enter-artwork"
              />
            </div>

            <div className="relative z-20 space-y-2.5">
              <div>
                <div className="flex items-center gap-2 cfp-enter-fast">
                  <span className="cfp-skew inline-block bg-stone-orange px-2.5 py-0.5 rounded-sm">
                    <span className="cfp-unskew block font-title font-black italic text-xs text-white">
                      #{activeMonster.id}
                    </span>
                  </span>
                  {(activeGender || activeVariant) && (
                    <VariantIcon variant={activeVariant} gender={activeGender} size="md" />
                  )}
                </div>

                <h1 className="font-title font-black italic text-3xl xl:text-4xl uppercase tracking-wide text-white leading-none mt-1.5 drop-shadow cfp-enter-fast">
                  {activeMonster.name}
                </h1>

                {currentSubtitle && (
                  <p className="font-title font-semibold text-xs text-slate-300 mt-1 flex items-center gap-1.5 cfp-enter-medium">
                    <span className="text-stone-orange font-black">/</span>
                    <span>{currentSubtitle}</span>
                  </p>
                )}
              </div>

              {renderTypeBadges(false)}
            </div>
          </div>
        </div>

        {/* PAINEL CLARO DIREITO / INFERIOR */}
        <div className="relative z-20 lg:col-span-7 flex-1 min-h-0 flex flex-col overflow-visible lg:p-5 lg:pl-3">
          {/* Abas Inclinadas */}
          <div className="-mt-5 lg:mt-0 px-3.5 lg:px-0 mb-3 lg:mb-4 relative z-30 shrink-0 lg:pr-1 cfp-enter-medium">
            <nav className="flex items-stretch gap-1">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex-1 cfp-skew py-2 px-1 rounded-sm transition-all cursor-pointer ${isActive
                      ? 'bg-gradient-to-b from-stone-orange to-[#E85808] text-white shadow-lg cfp-tab-active z-10'
                      : 'bg-stone-darkest text-slate-300 hover:bg-stone-surface hover:text-white border border-stone-border/60'
                      }`}
                  >
                    <span className="cfp-unskew flex flex-col items-center justify-center gap-0.5">
                      {tab.icon}
                      <span className="font-title font-black text-[9px] lg:text-[10px] uppercase tracking-wider">
                        {tab.label}
                      </span>
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Conteúdo com scroll independente */}
          <div ref={tabBodyRef} className="flex-1 min-h-0 overflow-y-auto px-3.5 lg:px-1.5">
            {renderTabContent()}
          </div>

          <div className="p-3.5 pt-3 lg:px-0 lg:pb-0 lg:pt-4 space-y-2.5 shrink-0 cfp-enter-slow">
            {renderTeamButton()}
            {renderNavigator()}
          </div>
        </div>
      </article>
    </div>,
    document.body
  );
};
