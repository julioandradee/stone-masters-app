import React, { useState } from 'react';
import { LOCATIONS_DATA } from '../../data/locations';
import { MONSTERS_DATA } from '../../data/monsters';
import { Location, Monster } from '../../types';
import { MonsterDetailModal } from '../../components/monster/MonsterDetailModal';
import { Modal } from '../../components/common/Modal';
import {
  Compass,
  Trees,
  Mountain,
  Flame,
  Waves,
  Castle,
  Map,
  Users,
  Swords,
  MessageSquare,
  Landmark as LandmarkIcon,
  Scroll,
  Award,
  Sprout,
  Sparkles,
  Hammer,
  Anchor,
  Snowflake,
  Wind,
  Zap,
  BookOpen,
  Moon,
  User
} from 'lucide-react';

interface MapPageProps {
  initialLocationId?: string;
}

export const MapPage: React.FC<MapPageProps> = ({ initialLocationId }) => {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(() => {
    if (initialLocationId) {
      return LOCATIONS_DATA.find((l) => l.id === initialLocationId) || LOCATIONS_DATA[0];
    }
    return LOCATIONS_DATA[0]; // Inicia com o primeiro local aberto
  });

  const [activeTab, setActiveTab] = useState<'map' | 'characters' | 'monsters'>('map');
  const [detailMonster, setDetailMonster] = useState<Monster | null>(null);
  const [showFullMapModal, setShowFullMapModal] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<'map' | 'characters' | 'monsters' | null>(null);
  const tooltipTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleTabClick = (tab: 'map' | 'characters' | 'monsters') => {
    setActiveTab(tab);
    setActiveTooltip(tab);
    if (tooltipTimeoutRef.current) clearTimeout(tooltipTimeoutRef.current);
    tooltipTimeoutRef.current = setTimeout(() => {
      setActiveTooltip(null);
    }, 2500);
  };

  const getCharacterIcon = (avatarKey: string) => {
    switch (avatarKey) {
      case 'feather':
      case 'award':
      case 'veteran':
        return <Award className="w-6 h-6 text-amber-400" />;
      case 'sprout':
        return <Sprout className="w-6 h-6 text-emerald-400" />;
      case 'sparkles':
        return <Sparkles className="w-6 h-6 text-pink-400" />;
      case 'trees':
        return <Trees className="w-6 h-6 text-green-400" />;
      case 'hammer':
        return <Hammer className="w-6 h-6 text-orange-400" />;
      case 'flame':
        return <Flame className="w-6 h-6 text-amber-500" />;
      case 'anchor':
        return <Anchor className="w-6 h-6 text-sky-400" />;
      case 'snowflake':
        return <Snowflake className="w-6 h-6 text-cyan-300" />;
      case 'wind':
        return <Wind className="w-6 h-6 text-indigo-300" />;
      case 'zap':
        return <Zap className="w-6 h-6 text-yellow-400" />;
      case 'book':
        return <BookOpen className="w-6 h-6 text-purple-400" />;
      case 'moon':
        return <Moon className="w-6 h-6 text-violet-400" />;
      default:
        return <User className="w-6 h-6 text-sky-400" />;
    }
  };

  const getLocationIcon = (type: Location['type']) => {
    switch (type) {
      case 'floresta':
        return <Trees className="w-5 h-5 text-emerald-400" />;
      case 'vale':
        return <Mountain className="w-5 h-5 text-indigo-400" />;
      case 'ilha':
        return <Flame className="w-5 h-5 text-orange-400" />;
      case 'costa':
        return <Waves className="w-5 h-5 text-sky-400" />;
      case 'cidade':
      default:
        return <Castle className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Banner Principal com Mapa Mundial da Região de Joia */}
      <div className="relative rounded-3xl overflow-hidden theme-card shadow-2xl">
        {/* Fundo com textura de papel envelhecido */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-multiply pointer-events-none"
          style={{ backgroundImage: "url('./bg-papel.jpg')" }}
        />

        <div className="relative p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-stone-darkest border border-stone-sky/60 text-stone-sky text-[10px] font-title font-black uppercase tracking-widest">
              <Scroll className="w-3 h-3 text-stone-sky" />
              Atlas da Região de Joia
            </div>
            <h2 className="text-xl sm:text-2xl font-title font-black text-white uppercase tracking-wider">
              Mapa das Rotas & Cidades
            </h2>
            <p className="text-xs text-slate-300 max-w-md leading-relaxed font-sans">
              Consulte a cartografia de cada cidade, conheça os personagens notáveis da história e descubra as espécies selvagens de cada bioma.
            </p>
          </div>

          <button
            onClick={() => setShowFullMapModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl btn-action-primary text-xs shrink-0"
          >
            <Map className="w-4 h-4 stroke-[2.5]" />
            <span>Ver Mapa Geral</span>
          </button>
        </div>
      </div>

      {/* Seletor Rápido de Localidades em Carrossel / Grade */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-[11px] font-title font-black uppercase tracking-wider text-sky-950 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-sky-700" />
            Selecione uma Cidade ou Rota:
          </span>
          <span className="text-[10px] font-mono text-slate-700 font-bold">
            {LOCATIONS_DATA.length} regiões
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {LOCATIONS_DATA.map((loc) => {
            const isSelected = selectedLocation?.id === loc.id;
            return (
              <button
                key={loc.id}
                onClick={() => setSelectedLocation(loc)}
                className={`p-3.5 rounded-2xl border-2 text-left smooth-card flex flex-col justify-between min-h-[78px] ${isSelected
                  ? 'bg-stone-elevated border-stone-sky text-white shadow-lg shadow-blue-950/70 scale-[1.02]'
                  : 'theme-card hover:border-stone-sky hover:bg-stone-elevated'
                  }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  {getLocationIcon(loc.type)}
                  {/* <span className="text-[9px] font-mono uppercase font-bold text-slate-400">
                    {loc.type}
                  </span> */}
                </div>
                <div>
                  <h4 className={`text-xs font-title font-black uppercase tracking-wider truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                    {loc.name}
                  </h4>
                  <span className="text-[11px] text-neutral-50/50">
                    {loc.catchableMonsters.length} monstros
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Painel Detalhado da Localidade Selecionada (Estilo Pergaminho de Aventura) */}
      {selectedLocation && (
        <div className="rounded-3xl theme-card shadow-2xl overflow-hidden transition-all duration-300">
          {/* Cabeçalho da Região */}
          <div className="relative p-4 sm:p-5 bg-gradient-to-r from-stone-darkest via-stone-surface to-stone-darkest border-b border-stone-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-stone-darkest border border-stone-sky/50 flex items-center justify-center shadow-inner">
                {getLocationIcon(selectedLocation.type)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-title font-black text-white uppercase tracking-wider">
                    {selectedLocation.name}
                  </h3>
                  <span className="text-[10px] uppercase font-title font-black px-2 py-0.5 rounded-full bg-stone-darkest text-stone-sky border border-stone-border">
                    {selectedLocation.type}
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-medium">
                  {selectedLocation.region}
                </p>
              </div>
            </div>

            {/* Abas Internas da Localidade - Em telas menores, apenas os ícones e tooltip ao clicar */}
            <div className="flex p-1 rounded-xl bg-stone-darkest border border-stone-border text-xs font-bold relative">
              {/* Tab 1: Mapa */}
              <div className="relative">
                <button
                  onClick={() => handleTabClick('map')}
                  title="Mapa & Locais"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all duration-200 smooth-interactive ${activeTab === 'map'
                    ? 'btn-action-primary font-title font-black uppercase tracking-wider shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                    }`}
                >
                  <Map className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Mapa & Locais</span>
                </button>
                {activeTooltip === 'map' && (
                  <div className="sm:hidden absolute -bottom-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-slate-950/95 border border-sky-400 text-sky-200 text-[10px] font-title font-black uppercase tracking-wider shadow-2xl whitespace-nowrap z-30 pointer-events-none animate-tooltip-pop">
                    Mapa & Locais
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-950 border-t border-l border-sky-400 rotate-45" />
                  </div>
                )}
              </div>

              {/* Tab 2: Personagens */}
              <div className="relative">
                <button
                  onClick={() => handleTabClick('characters')}
                  title={`Personagens (${selectedLocation.characters.length})`}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all duration-200 smooth-interactive ${activeTab === 'characters'
                    ? 'btn-action-primary font-title font-black uppercase tracking-wider shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                    }`}
                >
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Personagens ({selectedLocation.characters.length})</span>
                </button>
                {activeTooltip === 'characters' && (
                  <div className="sm:hidden absolute -bottom-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-slate-950/95 border border-sky-400 text-sky-200 text-[10px] font-title font-black uppercase tracking-wider shadow-2xl whitespace-nowrap z-30 pointer-events-none animate-tooltip-pop">
                    Personagens ({selectedLocation.characters.length})
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-950 border-t border-l border-sky-400 rotate-45" />
                  </div>
                )}
              </div>

              {/* Tab 3: Monstros */}
              <div className="relative">
                <button
                  onClick={() => handleTabClick('monsters')}
                  title={`Monstros (${selectedLocation.catchableMonsters.length})`}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all duration-200 smooth-interactive ${activeTab === 'monsters'
                    ? 'btn-action-primary font-title font-black uppercase tracking-wider shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                    }`}
                >
                  <Swords className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Monstros ({selectedLocation.catchableMonsters.length})</span>
                </button>
                {activeTooltip === 'monsters' && (
                  <div className="sm:hidden absolute -bottom-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-slate-950/95 border border-sky-400 text-sky-200 text-[10px] font-title font-black uppercase tracking-wider shadow-2xl whitespace-nowrap z-30 pointer-events-none animate-tooltip-pop">
                    Monstros ({selectedLocation.catchableMonsters.length})
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-950 border-t border-l border-sky-400 rotate-45" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Conteúdo da Aba */}
          <div className="p-4 sm:p-5 space-y-4">
            {/* ================= ABA 1: MAPA & PONTOS DE INTERESSE ================= */}
            {activeTab === 'map' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                {/* Visualizador do Mapa da Cidade / Região em Pergaminho com Overlay Leve */}
                <div className="relative rounded-2xl overflow-hidden border border-[#8C6E4A]/40 p-5 shadow-sm bg-[#FAF6EE] text-[#1D160E]">
                  {/* Textura de papel com overlay suave */}
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-multiply pointer-events-none"
                    style={{ backgroundImage: "url('./bg-papel.jpg')" }}
                  />

                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center justify-between border-b border-[#8C6E4A]/40 pb-2">
                      <div className="flex items-center gap-2">
                        <Map className="w-4 h-4 text-[#8C6E4A]" />
                        <h4 className="font-title font-black text-sm uppercase tracking-wider text-[#332616]">
                          Cartografia: {selectedLocation.name}
                        </h4>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-[#8C6E4A] bg-[#DFCEB1] px-2 py-0.5 rounded border border-[#8C6E4A]/30">
                        Escala 1:5000
                      </span>
                    </div>

                    {/* Descrição e História em tom de pergaminho de RPG */}
                    <div className="space-y-2">
                      <div>
                        <span className="text-[10px] font-title font-black uppercase tracking-widest text-[#755A38] block">
                          Ambiente & Geografia
                        </span>
                        <p className="text-xs text-[#2E2317] font-serif leading-relaxed mt-0.5">
                          {selectedLocation.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#8C6E4A]/30">
                        <span className="text-[10px] font-title font-black uppercase tracking-widest text-[#755A38] block">
                          História & Tradições Antigas
                        </span>
                        <p className="text-xs text-[#2E2317] font-serif leading-relaxed mt-0.5 italic">
                          "{selectedLocation.history}"
                        </p>
                      </div>
                    </div>

                    {/* Pontos de Interesse (Landmarks) no Mapa */}
                    <div className="pt-2 border-t border-[#8C6E4A]/40 space-y-2">
                      <span className="text-[10px] font-title font-black uppercase tracking-widest text-[#755A38] block">
                        Pontos de Interesse Notáveis no Mapa:
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {selectedLocation.landmarks.map((mark) => (
                          <div
                            key={mark.id}
                            className="p-2.5 rounded-xl bg-[#F7F2E7]/80 border border-[#8C6E4A]/50 shadow-sm space-y-1"
                          >
                            <div className="flex items-center gap-1.5">
                              <LandmarkIcon className="w-3.5 h-3.5 text-[#8C6E4A]" />
                              <h5 className="font-title font-bold text-xs uppercase tracking-wide text-[#1D160E]">
                                {mark.name}
                              </h5>
                            </div>
                            <p className="text-[11px] text-[#574632] font-sans leading-tight">
                              {mark.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ================= ABA 2: PERSONAGENS DA HISTÓRIA (NPCS) ================= */}
            {activeTab === 'characters' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <span className="text-[11px] font-title font-black uppercase tracking-wider text-stone-sky block">
                  Figuras Notáveis e Mestres em {selectedLocation.name}:
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {selectedLocation.characters.map((npc) => (
                    <div
                      key={npc.id}
                      className="rounded-2xl theme-card p-4 shadow-xl space-y-3 flex flex-col justify-between"
                    >
                      {/* Top NPC Info */}
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-stone-darkest border border-stone-sky/50 flex items-center justify-center shadow-inner shrink-0">
                          {getCharacterIcon(npc.avatar)}
                        </div>
                        <div>
                          <span className="text-[10px] font-mono font-bold text-stone-sky uppercase block tracking-wider">
                            {npc.role}
                          </span>
                          <h4 className="font-title font-black text-base text-white uppercase tracking-wider">
                            {npc.name}
                          </h4>
                        </div>
                      </div>

                      {/* Diálogo / Frase de História em Pergaminho de Fala com Overlay Leve */}
                      <div className="relative p-3 rounded-xl bg-[#FAF6EE] border border-[#8C6E4A]/40 shadow-sm text-[#1D160E] overflow-hidden">
                        {/* Textura sutil no balão de fala */}
                        <div
                          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-multiply pointer-events-none"
                          style={{ backgroundImage: "url('./bg-papel.jpg')" }}
                        />
                        <div className="relative z-10 flex items-start gap-2">
                          <MessageSquare className="w-4 h-4 text-[#8C6E4A] shrink-0 mt-0.5" />
                          <p className="text-xs font-serif italic text-[#2E2317] leading-relaxed">
                            "{npc.dialogue}"
                          </p>
                        </div>
                      </div>

                      {/* Descrição e Papel na História */}
                      <p className="text-xs text-slate-300 font-sans leading-relaxed">
                        {npc.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ================= ABA 3: MONSTROS CAPTURÁVEIS ================= */}
            {activeTab === 'monsters' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-title font-black uppercase tracking-wider text-stone-sky">
                    Espécies com Presença Confirmada no Bioma:
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Toque no monstro para abrir a ficha completa
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {selectedLocation.catchableMonsters.map((cm) => {
                    const monster = MONSTERS_DATA.find((m) => m.id === cm.monsterId);
                    if (!monster) return null;

                    return (
                      <div
                        key={cm.monsterId}
                        onClick={() => setDetailMonster(monster)}
                        className="group flex items-center justify-between p-3 rounded-2xl bg-stone-surface hover:bg-stone-elevated border border-stone-border hover:border-stone-sky cursor-pointer transition-all duration-200 shadow-md active:scale-95"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-12 rounded-xl border border-stone-sky/40 flex items-center justify-center p-1 shrink-0 overflow-hidden shadow-inner bg-stone-darkest">
                            <div
                              className="absolute inset-0 bg-repeat bg-center opacity-70 pointer-events-none"
                              style={{ backgroundImage: "url('./Grid.png')", backgroundSize: '120%' }}
                            />
                            <div className="absolute inset-0 bg-white/85 pointer-events-none" />
                            <img
                              src={monster.artwork}
                              alt={monster.name}
                              className="relative z-10 w-10 h-10 object-contain group-hover:scale-110 transition-transform"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                          </div>

                          <div>
                            <h5 className="text-xs font-title font-black text-white uppercase tracking-wider group-hover:text-stone-sky transition-colors">
                              {monster.name}
                            </h5>
                            <span className="text-[10px] text-slate-400 font-mono uppercase">
                              Selvagem
                            </span>
                          </div>
                        </div>

                        <div className="text-right flex items-center gap-2">
                          <span className="text-[11px] font-mono font-bold text-stone-sky">
                            #{monster.id}
                          </span>
                          <span className="text-xs font-mono font-black text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-md border border-emerald-800/80">
                            {cm.encounterChance}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal de Mapa Geral Cartográfico da Região de Joia */}
      <Modal
        isOpen={showFullMapModal}
        onClose={() => setShowFullMapModal(false)}
        maxWidth="max-w-2xl"
        title={
          <div className="flex items-center gap-2">
            <Map className="w-5 h-5 text-sky-400" />
            <h3 className="font-title font-black text-base text-white uppercase tracking-wider">
              Mapa Cartográfico da Região de Joia
            </h3>
          </div>
        }
      >
        {/* Modal Body: Pergaminho Ilustrado com Overlay Leve */}
        <div className="p-6 space-y-4 bg-[#FAF6EE] text-[#1D160E] relative min-h-[300px]">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-multiply pointer-events-none"
            style={{ backgroundImage: "url('./bg-papel.jpg')" }}
          />

          <div className="relative z-10 space-y-4">
            <div className="text-center space-y-1">
              <h4 className="font-title font-black text-xl uppercase tracking-widest text-[#332616]">
                Província de Joia
              </h4>
              <p className="text-xs font-serif italic text-[#755A38]">
                Levantamento geográfico dos seis grandes territórios sagrados
              </p>
            </div>

            {/* Grade de Territórios no Mapa Geral */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {LOCATIONS_DATA.map((loc) => (
                <div
                  key={loc.id}
                  onClick={() => {
                    setSelectedLocation(loc);
                    setShowFullMapModal(false);
                  }}
                  className="p-3 rounded-xl bg-[#F7F2E7]/90 border border-[#8C6E4A] hover:border-[#332616] cursor-pointer shadow-sm hover:shadow-md transition-all space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-title font-black text-xs uppercase tracking-wider text-[#1D160E]">
                      {loc.name}
                    </span>
                    <span className="text-[9px] uppercase font-bold text-[#755A38] bg-[#E2D3B8] px-1.5 py-0.5 rounded">
                      {loc.type}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#574632] font-sans leading-tight">
                    {loc.description.slice(0, 80)}...
                  </p>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-[#DFCEB1]/60 border border-[#8C6E4A]/40 text-center text-xs font-serif text-[#523E26]">
              ✦ Selecione qualquer território para abrir suas rotas de captura e conversar com seus mestres locais.
            </div>
          </div>
        </div>
      </Modal>

      {/* Modal de Detalhes do Monstro quando clicado no habitat */}
      <MonsterDetailModal
        monster={detailMonster}
        navigationList={
          selectedLocation
            ? selectedLocation.catchableMonsters
                .map((cm) => MONSTERS_DATA.find((m) => m.id === cm.monsterId))
                .filter((m): m is Monster => Boolean(m))
                .map((monster) => ({ monster }))
            : undefined
        }
        onClose={() => setDetailMonster(null)}
      />
    </div>
  );
};
