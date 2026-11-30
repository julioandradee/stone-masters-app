import React, { useState, useRef, useEffect } from 'react';
import { Monster } from '../../types';
import { ELEMENT_CONFIGS } from '../../data/types';
import { StatBar } from './StatBar';
import { TypeBadge } from './TypeBadge';
import { getMonsterMoves } from '../../data/moves';
import { useGame } from '../../context/GameContext';
import { LOCATIONS_DATA } from '../../data/locations';
import { Modal } from '../common/Modal';
import { Plus, X, MapPin, Sparkles, Swords } from 'lucide-react';

interface MonsterDetailModalProps {
  monster: Monster | null;
  onClose: () => void;
  onNavigateLocation?: (locationId: string) => void;
}

export const MonsterDetailModal: React.FC<MonsterDetailModalProps> = ({
  monster,
  onClose,
  onNavigateLocation,
}) => {
  const [activeTab, setActiveTab] = useState<'status' | 'golpes' | 'lore' | 'habitat' | 'evolution'>('status');
  const { isInTeam, addToTeam, removeFromTeam, team } = useGame();
  const bodyRef = useRef<HTMLDivElement>(null);

  // Reseta o scroll para o topo sempre que a aba ativa mudar
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [activeTab, monster?.id]);

  if (!monster) return null;

  const inTeam = isInTeam(monster.id);
  const teamMember = team.find((m) => m.monsterId === monster.id);
  const moves = monster.moves || getMonsterMoves(monster.id);

  // Find locations where this monster can be caught
  const habitatsList = LOCATIONS_DATA.filter((loc) =>
    loc.catchableMonsters.some((cm) => cm.monsterId === monster.id)
  );

  return (
    <Modal
      isOpen={!!monster}
      onClose={onClose}
      maxWidth="max-w-lg"
      className="h-[90vh] sm:h-[88vh] max-h-[740px]"
      bodyRef={bodyRef}
      title={
        <div className="flex items-center gap-2">
          <h3 className="font-title font-black text-sm sm:text-base uppercase text-white tracking-wider truncate">
            {monster.name}
          </h3>
          <span className="text-xs font-mono font-black text-sky-300 bg-sky-950/80 px-2 py-0.5 rounded border border-sky-700/60">
            #{monster.id}
          </span>
        </div>
      }
      topContent={
        <div className="shrink-0 flex flex-col">
          {/* Artwork Showcase com Grid.png + Overlay Branco 85% e Medalhões de Tipagem Enxutos */}
          <div className="relative p-3 flex flex-col items-center bg-white border-b border-stone-border overflow-visible shrink-0">
            {/* Fundo do Grid.png */}
            <div
              className="absolute inset-0 bg-repeat bg-center pointer-events-none"
              style={{ backgroundImage: "url('./Grid.png')", backgroundSize: '80%' }}
            />
            {/* Overlay Branco de 85% */}
            <div className="absolute inset-0 bg-white/85 pointer-events-none" />

            {/* Big Artwork adaptativo para telas menores */}
            <div className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center">
              <img
                src={monster.artwork}
                alt={monster.name}
                className="relative z-10 max-w-full max-h-full object-contain animate-in zoom-in-95 duration-300"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>

            {/* Badges de Tipagem no Canto Superior Direito da Imagem */}
            <div className="absolute top-2.5 right-2.5 z-20 flex flex-col items-end gap-1.5 pointer-events-none">
              {monster.types.map((type) => {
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
                    <span className="text-[10px] font-title font-black uppercase text-sky-200 tracking-wider whitespace-nowrap leading-none">
                      {type}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tabs Bar com 5 Abas: Status, Golpes, Lore, Evolução, Habitat - Fixas e com azul do logo */}
          <div className="flex border-stone-border bg-stone-darkest text-xs font-bold overflow-x-auto scrollbar-none items-stretch shrink-0">
            {(
              [
                { id: 'status', label: 'Status' },
                { id: 'golpes', label: 'Golpes' },
                { id: 'lore', label: 'Lore' },
                { id: 'evolution', label: 'Evolução' },
                { id: 'habitat', label: 'Habitat' },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-4 text-center transition-colors border-b-2 font-title font-black uppercase tracking-wider shrink-0 px-2 text-[10.5px] ${isActive
                    ? 'theme-tab-active border-stone-sky'
                    : 'border-transparent text-slate-400 hover:text-white hover:bg-stone-surface'
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      }
      footer={
        <div className="p-3.5 flex gap-2">
          {inTeam ? (
            <button
              onClick={() => {
                if (teamMember) removeFromTeam(teamMember.slot);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/50 text-rose-300 text-xs font-title font-black uppercase tracking-wider transition-colors"
            >
              <X className="w-4 h-4" />
              <span>Remover da Equipe</span>
            </button>
          ) : (
            <button
              onClick={() => addToTeam(monster.id)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl btn-action-primary text-xs"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Adicionar à Equipe</span>
            </button>
          )}
        </div>
      }
    >
      {/* Tab Content - Área com scroll isolado que não afeta cabeçalho nem abas */}
      <div className="p-4 sm:p-5 space-y-4">
        {/* TAB 1: STATUS (Com Barras Animadas Crescentes de 0% até o Total) */}
        {activeTab === 'status' && (
          <div className="space-y-4 animate-content-fade">
            <div className="p-3 rounded-2xl border border-stone-border space-y-2.5 shadow-inner">
              <div className="flex items-center justify-between pb-1 border-b border-neutral-100/20">
                <span className="font-title font-black text-xs uppercase tracking-wider text-neutral-300 block">
                  Atributos de Combate
                </span>
                <span className="font-mono text-[10px] text-slate-400 font-bold">
                  Total: {monster.stats.hp + monster.stats.atk + monster.stats.def + monster.stats.spAtk + monster.stats.spDef + monster.stats.spd}
                </span>
              </div>

              <StatBar label="HP" value={monster.stats.hp} maxValue={100} delay={0} />
              <StatBar label="ATQ" value={monster.stats.atk} maxValue={100} delay={60} />
              <StatBar label="DEF" value={monster.stats.def} maxValue={100} delay={120} />
              <StatBar label="SP. ATK" value={monster.stats.spAtk} maxValue={100} delay={180} />
              <StatBar label="SP. DEF" value={monster.stats.spDef} maxValue={100} delay={240} />
              <StatBar label="SPD" value={monster.stats.spd} maxValue={100} delay={300} />
            </div>

            {/* Primeira Aparência em Pergaminho Suave */}
            <div className="p-4 rounded-2xl bg-neutral-50 border shadow-sm text-[#1D160E] relative overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-multiply pointer-events-none"
                style={{ backgroundImage: "url('./bg-papel.jpg')" }}
              />
              <div className="relative z-10 space-y-1">
                <span className="font-title font-black text-[11px] uppercase tracking-wider text-[#755A38] block">
                  Primeira Aparição nos Registros
                </span>
                <p className="text-xs text-[#2E2317] font-sans leading-relaxed">
                  {monster.firstAppearance}
                </p>
              </div>
            </div>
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
              <div className="relative z-10 space-y-1">
                <span className="font-title font-black text-sm uppercase text-[#332616] tracking-wider block">
                  {monster.lore.title}
                </span>
                <p className="text-xs text-[#2E2317] font-sans leading-relaxed">
                  {monster.lore.description}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl theme-card space-y-2.5">
              <span className="font-title font-black text-xs uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Curiosidades & Comportamento
              </span>
              <ul className="space-y-2">
                {monster.lore.curiosities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-normal">
                    <span className="text-sky-400 mt-0.5">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* TAB: EVOLUÇÃO */}
        {activeTab === 'evolution' && (
          <div className="space-y-3 animate-content-fade">
            {monster.evolution ? (
              <div className="p-5 rounded-2xl theme-card border-stone-borderLight text-center space-y-2">
                <span className="font-title font-black text-xs uppercase tracking-wider text-sky-300">Linha Evolutiva</span>
                <h4 className="font-title font-black text-lg text-white uppercase">{monster.evolution.nextFormName}</h4>
                <p className="text-xs text-slate-300 font-sans">
                  Evolui durante suas jornadas e aventuras na Região de Joia.
                </p>
              </div>
            ) : (
              <div className="p-6 rounded-2xl theme-card text-center">
                <p className="text-xs text-slate-400 font-sans">
                  Esta espécie não possui evoluções catalogadas até o momento ou já atingiu sua forma máxima!
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB: HABITAT */}
        {activeTab === 'habitat' && (
          <div className="space-y-2.5 animate-content-fade">
            <span className="font-title font-black text-xs uppercase tracking-wider text-neutral-300 block">
              Rotas de Encontro em Joia
            </span>
            {habitatsList.length > 0 ? (
              habitatsList.map((loc) => {
                const encounter = loc.catchableMonsters.find((c) => c.monsterId === monster.id);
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
    </Modal>
  );
};
