import React, { useState, useRef } from 'react';
import { useGame } from '../../context/GameContext';
import { MONSTERS_DATA } from '../../data/monsters';
import { Monster } from '../../types';
import { TypeBadge } from '../../components/monster/TypeBadge';
import { VariantIcon } from '../../components/monster/VariantIcon';
import { MonsterPickerModal } from '../../components/team/MonsterPickerModal';
import { MonsterDetailModal, buildTeamNavigationList } from '../../components/monster/MonsterDetailModal';
import { Plus, Swords, Info, LayoutGrid, List, ChevronRight, GripVertical } from 'lucide-react';

export const TeamPage: React.FC = () => {
  const { team, addToTeam, moveTeamMember } = useGame();
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [detailMonster, setDetailMonster] = useState<Monster | null>(null);
  const [detailVariantId, setDetailVariantId] = useState<string | undefined>(undefined);

  // Drag and drop state para reordenação por clique e arraste
  const [draggedSlot, setDraggedSlot] = useState<number | null>(null);
  const [dragOverSlot, setDragOverSlot] = useState<number | null>(null);
  const isDraggingRef = useRef(false);

  // Modo de visualização padronizado com o Bestiário (Grade como padrão, com alternador para Lista)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // 6 Fixed slots (1 through 6)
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
    const sourceSlot = draggedSlot ?? Number(e.dataTransfer.getData('text/plain'));
    if (sourceSlot && sourceSlot !== targetSlot) {
      moveTeamMember(sourceSlot, targetSlot);
    }
    setDraggedSlot(null);
    setDragOverSlot(null);
  };

  const handleDragEnd = () => {
    setDraggedSlot(null);
    setDragOverSlot(null);
    setTimeout(() => {
      isDraggingRef.current = false;
    }, 60);
  };

  // Suporte a toque no mobile para arrastar
  const handleTouchStart = (slotNum: number) => {
    setDraggedSlot(slotNum);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    const el = document.elementFromPoint(touch.clientX, touch.clientY);
    const slotEl = el?.closest('[data-slot]');
    if (slotEl) {
      const targetSlot = Number(slotEl.getAttribute('data-slot'));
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
      {/* Header Info Banner com flex-wrap para acomodar telas menores */}
      <div className="p-3.5 sm:p-4 rounded-2xl theme-card shadow-lg flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-2.5 min-w-0 flex-1 sm:flex-initial">
          <div className="w-9 h-9 rounded-xl bg-stone-darkest border border-stone-sky/50 flex items-center justify-center shrink-0">
            <Swords className="w-5 h-5 text-stone-sky" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-title font-black uppercase tracking-wider text-base text-white">
                Minha Equipe
              </h2>
              <span className="text-[10px] font-mono font-black text-stone-sky bg-stone-darkest px-2 py-0.5 rounded-full border border-stone-border">
                {team.length}/6 Slots
              </span>
            </div>
            <p className="text-xs text-slate-300 font-sans truncate sm:whitespace-normal">
              Toque em um monstro para ver a ficha completa ou gerenciar a equipe
            </p>
          </div>
        </div>

        {/* Alternador de Visualização (Grade / Lista) idêntico ao Bestiário */}
        <div className="flex items-center p-0.5 rounded-xl bg-stone-darkest border-2 border-stone-border shadow-md shrink-0 ml-auto sm:ml-0">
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
      </div>

      {/* Exibição dos 6 Slots Padronizada: Grade (xs: 2 cols, md: 3 cols, lg: 4 cols, xl: 6 cols) ou Lista */}
      {viewMode === 'grid' ? (
        /* Modo Grade com Drag and Drop */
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
                  className={`group relative flex flex-col justify-between rounded-xl bg-stone-surface hover:bg-stone-elevated border shadow-md smooth-card cursor-grab active:cursor-grabbing overflow-hidden h-full transition-all ${draggedSlot === slotNum
                    ? 'opacity-40 scale-95 border-stone-orange shadow-2xl ring-2 ring-stone-orange'
                    : dragOverSlot === slotNum
                      ? 'border-2 !border-stone-orange ring-4 ring-stone-orange/50 scale-[1.03] shadow-[0_0_15px_rgba(248,120,0,0.5)]'
                      : 'hover:border-stone-border'
                    }`}
                  title="Clique e arraste para reposicionar ou clique para detalhes"
                >
                  {/* Área da Ilustração com Grid.png + Overlay 85% e Alça de Arraste sutil com fundo transparente */}
                  <div className="relative w-full h-28 sm:h-32 flex items-center justify-center bg-white overflow-hidden p-2">
                    <div
                      className="absolute inset-0 bg-repeat bg-center pointer-events-none"
                      style={{ backgroundImage: "url('./Grid.png')", backgroundSize: '160%' }}
                    />
                    <div className="absolute inset-0 bg-white/85 pointer-events-none" />

                    {/* Alça sutil de arrastar no canto superior esquerdo com fundo transparente */}
                    <div className="absolute top-2 left-2 z-20 pointer-events-none">
                      <GripVertical className="w-4 h-4 text-stone-orange opacity-75 group-hover:opacity-100 transition-opacity drop-shadow-sm" />
                    </div>

                    {/* Número do monstro no canto superior direito */}
                    <div className="absolute top-2 right-2 z-20 pointer-events-none">
                      <span className="font-mono text-[10px] sm:text-[11px] font-black text-slate-800 tracking-wider">
                        #{monster.id}
                      </span>
                    </div>

                    <img
                      src={displayArtwork}
                      alt={monster.name}
                      className="relative z-10 max-h-full max-w-full object-contain filter group-hover:scale-110 transition-transform duration-200"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  </div>

                  {/* Identificação Limpa: Nome + Ícone de Variação + Tipos */}
                  <div className="p-2 sm:p-2.5 bg-stone-darkest border-t border-stone-border text-center flex flex-col items-center gap-1">
                    <div className="flex items-center justify-center gap-1.5 w-full">
                      <h4 className="font-title font-black text-xs sm:text-sm text-slate-100 uppercase tracking-wider truncate group-hover:text-stone-sky transition-colors">
                        {monster.name}
                      </h4>
                      {(variant || displayGender) && (
                        <VariantIcon variant={variant} gender={displayGender} size="sm" />
                      )}
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-1 w-full mt-0.5">
                      {monster.types.map((type) => (
                        <TypeBadge key={type} type={type} size="xs" />
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            // Slot Vazio em Grade (Área de Drop permitida)
            return (
              <button
                key={slotNum}
                data-slot={slotNum}
                onDragOver={(e) => handleDragOver(e, slotNum)}
                onDragLeave={(e) => handleDragLeave(e, slotNum)}
                onDrop={(e) => handleDrop(e, slotNum)}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onClick={() => setIsPickerOpen(true)}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl bg-transparent border-2 border-dashed smooth-card group h-full min-h-[160px] transition-all ${dragOverSlot === slotNum
                  ? '!border-stone-orange ring-4 ring-stone-orange/50 scale-[1.03] bg-stone-surface/30'
                  : 'border-stone-border/60 hover:border-stone-orange'
                  }`}
              >
                <div className="w-10 h-10 rounded-full bg-transparent group-hover:bg-stone-orange/20 group-hover:text-stone-orange text-slate-500 flex items-center justify-center mb-1.5 transition-colors border border-dashed border-stone-border/70 group-hover:border-stone-orange">
                  <Plus className="w-5 h-5 stroke-[2.5]" />
                </div>
                <span className="text-xs font-title font-black uppercase tracking-wider text-slate-500 group-hover:text-stone-orange">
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
        /* Modo Lista com Drag and Drop */
        <div className="space-y-2">
          {slots.map((slotNum) => {
            const currentMember = team.find((m) => m.slot === slotNum);
            const monster = currentMember
              ? MONSTERS_DATA.find((m) => m.id === currentMember.monsterId)
              : null;
            const variant = currentMember?.variantId
              ? monster?.variants?.find((v) => v.id === currentMember.variantId)
              : null;
            const displayArtwork = variant?.artwork || monster?.artwork;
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
                  className={`group relative flex items-center justify-between p-2 rounded-2xl bg-stone-surface hover:bg-stone-elevated border shadow-md smooth-card cursor-grab active:cursor-grabbing overflow-hidden transition-all ${draggedSlot === slotNum
                    ? 'opacity-40 scale-95 border-stone-orange shadow-2xl ring-2 ring-stone-orange'
                    : dragOverSlot === slotNum
                      ? 'border-2 !border-stone-orange ring-4 ring-stone-orange/50 scale-[1.02] shadow-[0_0_15px_rgba(248,120,0,0.5)]'
                      : 'border-stone-border hover:border-stone-sky'
                    }`}
                  title="Clique e arraste para reposicionar ou clique para detalhes"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {/* Alça de Arrastar */}
                    <GripVertical className="w-4 h-4 text-stone-orange/70 group-hover:text-stone-orange shrink-0" />

                    <div className="relative w-14 h-14 rounded-xl bg-white border border-stone-border flex items-center justify-center shrink-0 overflow-hidden shadow-inner group-hover:scale-105 transition-transform">
                      <div
                        className="absolute inset-0 bg-repeat bg-center pointer-events-none"
                        style={{ backgroundImage: "url('./Grid.png')", backgroundSize: '65px' }}
                      />
                      <div className="absolute inset-0 bg-white/85 pointer-events-none" />
                      <img
                        src={displayArtwork}
                        alt={monster.name}
                        className="relative z-10 w-12 h-12 object-contain transition-transform duration-200 drop-shadow-sm"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = 'none';
                        }}
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="font-title font-black text-sm text-slate-100 uppercase tracking-wider truncate group-hover:text-stone-sky transition-colors">
                          {monster.name}
                        </h4>
                        {(variant || displayGender) && (
                          <VariantIcon variant={variant} gender={displayGender} size="sm" />
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1 mt-1">
                        {monster.types.map((type) => (
                          <TypeBadge key={type} type={type} size="xs" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 pr-1">
                    <span className="text-xs font-mono font-black text-stone-sky tracking-wider">
                      #{monster.id}
                    </span>
                    <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-stone-sky group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              );
            }

            // Slot Vazio em Lista (Área de Drop permitida)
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
                className={`flex items-center justify-between p-3 rounded-2xl bg-transparent border-2 border-dashed smooth-card cursor-pointer group transition-all ${dragOverSlot === slotNum
                  ? '!border-stone-orange ring-4 ring-stone-orange/50 scale-[1.02] bg-stone-surface/30'
                  : 'border-stone-border/60 hover:border-stone-orange'
                  }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-transparent group-hover:bg-stone-orange/20 group-hover:text-stone-orange text-slate-500 flex items-center justify-center transition-colors border border-dashed border-stone-border/70 group-hover:border-stone-orange">
                    <Plus className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="font-title font-black text-xs uppercase tracking-wider text-slate-500 group-hover:text-stone-orange">
                      Slot {slotNum} Vazio
                    </span>
                    <p className="text-[11px] text-slate-400">Toque para adicionar um monstro à equipe</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Helper hint */}
      <div className="p-3.5 rounded-xl theme-card text-xs text-slate-300 flex items-center gap-2.5 shadow-sm">
        <Info className="w-4 h-4 text-stone-sky shrink-0" />
        <span>
          <strong>Dica:</strong> Toque em qualquer monstro para abrir sua ficha completa ou <strong>clique e arraste</strong> para alterar sua posição na equipe.
        </span>
      </div>

      {/* Modals */}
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
