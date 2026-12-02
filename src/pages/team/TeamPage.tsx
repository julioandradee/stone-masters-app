import React, { useState, useRef } from 'react';
import { useGame } from '../../context/GameContext';
import { MONSTERS_DATA } from '../../data/monsters';
import { Monster } from '../../types';
import { TypeBadge } from '../../components/monster/TypeBadge';
import { VariantIcon } from '../../components/monster/VariantIcon';
import { MonsterPickerModal } from '../../components/team/MonsterPickerModal';
import { MonsterDetailModal, buildTeamNavigationList } from '../../components/monster/MonsterDetailModal';
import { Plus, Swords, Info, LayoutGrid, List, ChevronRight, GripVertical } from 'lucide-react';
import guacheTexture from '../../../assets/guache-texture.jpg';

export const TeamPage: React.FC = () => {
  const { team, addToTeam, moveTeamMember } = useGame();
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [detailMonster, setDetailMonster] = useState<Monster | null>(null);
  const [detailVariantId, setDetailVariantId] = useState<string | undefined>(undefined);

  const [draggedSlot, setDraggedSlot] = useState<number | null>(null);
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);
  const isDraggingRef = useRef(false);

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const slots = [1, 2, 3, 4, 5, 6];

  const handleDragStart = (e: React.DragEvent, slotNum: number) => {
    isDraggingRef.current = true;
    setDraggedSlot(slotNum);
    e.dataTransfer.setData('text/plain', String(slotNum));
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, slotNum: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverSlot !== slotNum) {
      setDragOverSlot(slotNum);
    }
  };

  const handleDragLeave = (e: React.DragEvent, slotNum: number) => {
    if (e.currentTarget.contains(e.relatedTarget as Node)) return;
    if (dragOverSlot === slotNum) {
      setDragOverSlot(null);
    }
  };

  const handleDrop = (e: React.DragEvent, targetSlot: number) => {
    e.preventDefault();
    const sourceSlot = Number(e.dataTransfer.getData('text/plain'));
    if (sourceSlot && sourceSlot !== targetSlot) {
      moveTeamMember(sourceSlot, targetSlot);
    }
    setDraggedSlot(null);
    setDragOverSlot(null);
    setTimeout(() => {
      isDraggingRef.current = false;
    }, 50);
  };

  const handleDragEnd = () => {
    setDraggedSlot(null);
    setDragOverSlot(null);
    setTimeout(() => {
      isDraggingRef.current = false;
    }, 50);
  };

  const handleTouchStart = (slotNum: number) => {
    isDraggingRef.current = false;
    setDraggedSlot(slotNum);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    isDraggingRef.current = true;
    const touch = e.touches[0];
    const element = document.elementFromPoint(touch.clientX, touch.clientY);
    const slotElement = element?.closest('[data-slot]');
    if (slotElement) {
      const targetSlot = Number(slotElement.getAttribute('data-slot'));
      if (targetSlot && targetSlot !== dragOverSlot) {
        setDragOverSlot(targetSlot);
      }
    }
  };

  const handleTouchEnd = () => {
    if (draggedSlot !== null && dragOverSlot !== null && draggedSlot !== dragOverSlot) {
      moveTeamMember(draggedSlot, dragOverSlot);
    }
    setDraggedSlot(null);
    setDragOverSlot(null);
    setTimeout(() => {
      isDraggingRef.current = false;
    }, 60);
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Header Info Banner Cyber-Fantasy Punk */}
      <div className="relative p-3.5 sm:p-4 rounded-2xl cfp-hero-dark border border-stone-borderLight shadow-lg flex flex-wrap items-center justify-between gap-3 sm:gap-4 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-20 mix-blend-overlay"
          style={{ backgroundImage: `url(${guacheTexture})` }}
        />

        <div className="relative z-10 flex items-center gap-3 min-w-0 flex-1 sm:flex-initial">
          <div className="w-10 h-10 cfp-skew rounded-md bg-gradient-to-b from-stone-orange to-[#E85808] flex items-center justify-center shadow shrink-0">
            <Swords className="w-5 h-5 text-white cfp-unskew" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-title font-black italic uppercase tracking-wider text-base sm:text-lg text-white">
                Minha Equipe
              </h2>
              <span className="cfp-skew inline-block bg-stone-orange px-2.5 py-0.5 rounded-sm">
                <span className="cfp-unskew block text-[10px] font-mono font-black text-white">
                  {team.length}/6 Slots
                </span>
              </span>
            </div>
            <p className="text-xs text-slate-300 font-sans truncate sm:whitespace-normal flex items-center gap-1 mt-0.5">
              <span className="text-stone-orange font-black">/</span>
              <span>Toque em um monstro para ver a ficha completa ou gerenciar a equipe</span>
            </p>
          </div>
        </div>

        {/* Alternador de Visualização (Grade / Lista) */}
        <div className="relative z-10 h-10 flex items-center p-1 rounded-lg bg-stone-darkest border-2 border-stone-border shadow-md gap-1 shrink-0 ml-auto sm:ml-0">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            title="Visualização em Grade: xs (2), md (3), lg (4), xl (6)"
            className={`h-full px-2.5 rounded-md flex items-center justify-center transition-all cursor-pointer ${viewMode === 'grid'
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
            className={`h-full px-2.5 rounded-md flex items-center justify-center transition-all cursor-pointer ${viewMode === 'list'
              ? 'bg-gradient-to-b from-stone-orange to-[#E85808] text-white shadow'
              : 'text-slate-400 hover:text-white'
              }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Exibição dos 6 Slots */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2.5 sm:gap-3.5">
          {slots.map((slotNum) => {
            const currentMember = team.find((m) => m.slot === slotNum);
            const monster = currentMember
              ? MONSTERS_DATA.find((m) => m.id === currentMember.monsterId)
              : null;
            const variant = currentMember?.variantId
              ? monster?.variants?.find((v) => v.id === currentMember.variantId)
              : null;
            const displayArtwork = variant?.artwork || monster?.artwork;
            const displayTypes = variant?.types || monster?.types || [];
            const displayGender = variant?.gender || (monster?.gender !== 'M/F' ? monster?.gender : undefined);

            if (currentMember && monster) {
              return (
                <div
                  key={slotNum}
                  data-slot={slotNum}
                  draggable={true}
                  onDragStart={(e) => handleDragStart(e, slotNum)}
                  onDragOver={(e) => handleDragOver(e, slotNum)}
                  onDragLeave={(e) => handleDragLeave(e, slotNum)}
                  onDrop={(e) => handleDrop(e, slotNum)}
                  onDragEnd={handleDragEnd}
                  onTouchStart={() => handleTouchStart(slotNum)}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  onClick={() => {
                    if (!isDraggingRef.current) {
                      setDetailMonster(monster);
                      setDetailVariantId(currentMember.variantId);
                    }
                  }}
                  className={`group relative flex flex-col justify-between rounded-xl bg-white border shadow-lg hover:shadow-[0_12px_28px_rgba(248,120,0,0.22)] smooth-card cursor-grab active:cursor-grabbing overflow-hidden h-full transition-all ${draggedSlot === slotNum
                    ? 'opacity-40 scale-95 border-stone-orange shadow-2xl ring-2 ring-stone-orange'
                    : dragOverSlot === slotNum
                      ? 'border-2 !border-stone-orange ring-4 ring-stone-orange/50 scale-[1.03] shadow-[0_0_15px_rgba(248,120,0,0.5)]'
                      : 'border-gray-300 hover:border-stone-orange'
                    }`}
                  title="Clique e arraste para reposicionar ou clique para detalhes"
                >
                  {/* Showcase Escura Superior com Guache */}
                  <div className="relative w-full h-32 sm:h-36 cfp-hero-dark cfp-hero-clip-vertical flex items-center justify-center overflow-hidden p-2.5">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-70 mix-blend-overlay"
                      style={{ backgroundImage: `url(${guacheTexture})` }}
                    />

                    {/* Alça de Arraste + Número #ID */}
                    <div className="absolute top-2 left-2 right-2 z-20 flex items-center justify-between pointer-events-none">
                      <GripVertical className="w-4 h-4 text-stone-orange opacity-80 group-hover:opacity-100 transition-opacity drop-shadow" />
                      <span className="cfp-skew inline-block bg-stone-orange px-2 py-1 rounded-sm shadow">
                        <span className="cfp-unskew block font-title font-black italic text-[10px] text-white leading-none">
                          #{monster.id}
                        </span>
                      </span>
                    </div>

                    <img
                      src={displayArtwork}
                      alt={monster.name}
                      className="relative z-10 max-h-full max-w-full object-contain contrast-125 drop-shadow-[0_8px_12px_rgba(0,0,0,0.55)] group-hover:scale-110 transition-transform duration-200"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  </div>

                  {/* Placa Inferior Clara Tática */}
                  <div className="px-2.5 pb-2.5 pt-1.5 flex flex-col items-center gap-1.5 text-center">
                    <h4 className="font-title font-black italic text-xs sm:text-sm text-stone-darkest uppercase tracking-wider truncate w-full group-hover:text-stone-orange transition-colors flex items-center justify-center gap-1.5">
                      <span>{monster.name}</span>
                      {(variant || displayGender) && (
                        <VariantIcon variant={variant} gender={displayGender} size="sm" />
                      )}
                    </h4>
                    <div className="flex flex-wrap items-center justify-center gap-1 w-full">
                      {displayTypes.map((type) => (
                        <TypeBadge key={type} type={type} size="xs" />
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <button
                type="button"
                key={slotNum}
                data-slot={slotNum}
                onDragOver={(e) => handleDragOver(e, slotNum)}
                onDragLeave={(e) => handleDragLeave(e, slotNum)}
                onDrop={(e) => handleDrop(e, slotNum)}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onClick={() => setIsPickerOpen(true)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl cfp-tech-card border-2 border-dashed hover:shadow-[0_12px_28px_rgba(248,120,0,0.22)] smooth-card group h-full min-h-[180px] transition-all cursor-pointer ${dragOverSlot === slotNum
                  ? '!border-stone-orange ring-4 ring-stone-orange/40 scale-[1.03]'
                  : '!border-slate-300 hover:!border-stone-orange'
                  }`}
              >
                <div className="w-11 h-11 cfp-skew rounded-sm bg-stone-darkest group-hover:bg-stone-orange text-stone-sky group-hover:text-white flex items-center justify-center mb-2 transition-colors shadow">
                  <Plus className="w-5 h-5 cfp-unskew stroke-[2.5]" />
                </div>
                <span className="text-xs font-title font-black italic uppercase tracking-wider text-stone-darkest group-hover:text-stone-orange">
                  Adicionar
                </span>
                <span className="text-[10px] text-slate-500 font-mono mt-0.5">
                  Slot {slotNum} Vazio
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-2.5">
          {slots.map((slotNum) => {
            const currentMember = team.find((m) => m.slot === slotNum);
            const monster = currentMember
              ? MONSTERS_DATA.find((m) => m.id === currentMember.monsterId)
              : null;
            const variant = currentMember?.variantId
              ? monster?.variants?.find((v) => v.id === currentMember.variantId)
              : null;
            const displayArtwork = variant?.artwork || monster?.artwork;
            const displayTypes = variant?.types || monster?.types || [];
            const displayGender = variant?.gender || (monster?.gender !== 'M/F' ? monster?.gender : undefined);

            if (currentMember && monster) {
              return (
                <div
                  key={slotNum}
                  data-slot={slotNum}
                  draggable={true}
                  onDragStart={(e) => handleDragStart(e, slotNum)}
                  onDragOver={(e) => handleDragOver(e, slotNum)}
                  onDragLeave={(e) => handleDragLeave(e, slotNum)}
                  onDrop={(e) => handleDrop(e, slotNum)}
                  onDragEnd={handleDragEnd}
                  onTouchStart={() => handleTouchStart(slotNum)}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  onClick={() => {
                    if (!isDraggingRef.current) {
                      setDetailMonster(monster);
                      setDetailVariantId(currentMember.variantId);
                    }
                  }}
                  className={`group relative flex items-center justify-between pr-3 rounded-xl cfp-light-panel border shadow-md smooth-card cursor-grab active:cursor-grabbing overflow-hidden transition-all ${draggedSlot === slotNum
                    ? 'opacity-40 scale-95 border-stone-orange shadow-2xl ring-2 ring-stone-orange'
                    : dragOverSlot === slotNum
                      ? 'border-2 !border-stone-orange ring-4 ring-stone-orange/50 scale-[1.02]'
                      : 'border-stone-borderLight/80 hover:border-stone-orange'
                    }`}
                  title="Clique e arraste para reposicionar ou clique para detalhes"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-20 h-16 cfp-hero-dark flex items-center justify-center shrink-0 overflow-hidden pr-2 cfp-hero-clip-horizontal-forced">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-70 mix-blend-overlay"
                        style={{ backgroundImage: `url(${guacheTexture})` }}
                      />
                      <GripVertical className="absolute top-1.5 left-1 z-20 w-3.5 h-3.5 text-stone-orange/85" />
                      <img
                        src={displayArtwork}
                        alt={monster.name}
                        className="relative z-10 w-12 h-12 object-contain contrast-125 drop-shadow transition-transform duration-200 group-hover:scale-110"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>

                    <div className="min-w-0 py-2">
                      <div className="flex items-center gap-2">
                        <span className="cfp-skew inline-block bg-stone-orange px-1.5 py-0.5 rounded-sm">
                          <span className="cfp-unskew block font-title font-black italic text-[10px] text-white leading-none">
                            #{monster.id}
                          </span>
                        </span>
                        <h4 className="font-title font-black italic text-sm text-stone-darkest uppercase tracking-wider truncate group-hover:text-stone-orange transition-colors flex items-center gap-1.5">
                          <span className="truncate">{monster.name}</span>
                          {(variant || displayGender) && (
                            <VariantIcon variant={variant} gender={displayGender} size="sm" />
                          )}
                        </h4>
                      </div>
                      <div className="flex flex-wrap items-center gap-1 mt-1.5">
                        {displayTypes.map((type) => (
                          <TypeBadge key={type} type={type} size="xs" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-stone-orange group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
              );
            }

            return (
              <div
                key={slotNum}
                data-slot={slotNum}
                onDragOver={(e) => handleDragOver(e, slotNum)}
                onDragLeave={(e) => handleDragLeave(e, slotNum)}
                onDrop={(e) => handleDrop(e, slotNum)}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onClick={() => setIsPickerOpen(true)}
                className={`flex items-center justify-between p-3 rounded-xl cfp-tech-card border-2 border-dashed smooth-card cursor-pointer group transition-all ${dragOverSlot === slotNum
                  ? '!border-stone-orange ring-4 ring-stone-orange/40 scale-[1.02]'
                  : '!border-slate-300 hover:!border-stone-orange'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 cfp-skew rounded-sm bg-stone-darkest group-hover:bg-stone-orange text-stone-sky group-hover:text-white flex items-center justify-center transition-colors shadow">
                    <Plus className="w-5 h-5 cfp-unskew stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="font-title font-black italic text-xs uppercase tracking-wider text-stone-darkest group-hover:text-stone-orange">
                      Slot {slotNum} Vazio
                    </span>
                    <p className="text-[11px] text-slate-600">Toque para adicionar um monstro à equipe</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Helper hint */}
      <div className="p-3.5 rounded-xl cfp-tech-card text-xs text-slate-700 flex items-center gap-2 shadow-sm">
        {/* <span className="inline-block w-1.5 h-5 bg-stone-orange cfp-skew shrink-0" /> */}
        <Info className="w-4 h-4 text-stone-royal shrink-0" />
        <span>
          <strong>Dica:</strong> Toque em qualquer monstro para abrir sua ficha completa ou{' '}
          <strong>clique e arraste</strong> para alterar sua posição na equipe.
        </span>
      </div>

      <MonsterPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelectMonster={(monsterId) => addToTeam(monsterId)}
      />

      <MonsterDetailModal
        monster={detailMonster}
        initialVariantId={detailVariantId}
        lockVariant={true}
        navigationList={buildTeamNavigationList(team)}
        onClose={() => {
          setDetailMonster(null);
          setDetailVariantId(undefined);
        }}
      />
    </div>
  );
};
