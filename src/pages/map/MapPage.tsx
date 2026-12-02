import React, { useState } from 'react';
import { LOCATIONS_DATA } from '../../data/locations';
import { MONSTERS_DATA } from '../../data/monsters';
import { Location, Monster } from '../../types';
import { MonsterDetailModal } from '../../components/monster/MonsterDetailModal';
import { Modal } from '../../components/common/Modal';
import guacheTexture from '../../../assets/guache-texture.jpg';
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
  User,
} from 'lucide-react';

interface MapPageProps {
  initialLocationId?: string;
}

export const MapPage: React.FC<MapPageProps> = ({ initialLocationId }) => {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(() => {
    if (initialLocationId) {
      return LOCATIONS_DATA.find((l) => l.id === initialLocationId) || LOCATIONS_DATA[0];
    }
    return LOCATIONS_DATA[0];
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
      case 'award':
        return <Award className="w-6 h-6 text-amber-400" />;
      case 'sprout':
        return <Sprout className="w-6 h-6 text-emerald-400" />;
      case 'sparkles':
        return <Sparkles className="w-6 h-6 text-sky-400" />;
      case 'hammer':
        return <Hammer className="w-6 h-6 text-orange-400" />;
      case 'anchor':
        return <Anchor className="w-6 h-6 text-cyan-400" />;
      case 'snowflake':
        return <Snowflake className="w-6 h-6 text-blue-300" />;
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
      {/* Banner Principal Cyber-Fantasy Punk */}
      <div className="relative rounded-2xl overflow-hidden cfp-hero-dark border border-stone-borderLight shadow-xl">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-25 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: `url(${guacheTexture})` }}
        />

        <div className="relative z-10 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="cfp-skew inline-flex items-center px-3 py-0.5 rounded-sm bg-stone-orange text-white text-[10px] font-title font-black uppercase tracking-widest shadow">
              <span className="cfp-unskew flex items-center gap-1.5">
                <Scroll className="w-3 h-3" />
                <span>Atlas da Região de Joia</span>
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-title font-black italic text-white uppercase tracking-wider">
              Mapa das Rotas & Cidades
            </h2>
            <p className="text-xs text-slate-300 max-w-md leading-relaxed font-sans">
              Consulte a cartografia de cada cidade, conheça os personagens notáveis da história e descubra as espécies selvagens de cada bioma.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowFullMapModal(true)}
            className="cfp-cta-skew flex items-center gap-2 px-5 py-2.5 btn-action-primary italic text-xs shrink-0 cursor-pointer"
          >
            <Map className="w-4 h-4 stroke-[2.5]" />
            <span>Ver Mapa Geral</span>
          </button>
        </div>
      </div>

      {/* Seletor Rápido de Localidades */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-title font-black uppercase tracking-wider text-stone-darkest flex items-center gap-1.5">
            {/* <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" /> */}
            <Compass className="w-3.5 h-3.5 text-stone-royal" />
            <span>Selecione uma Cidade ou Rota:</span>
          </span>
          <span className="text-[10px] font-mono text-slate-600 font-bold">
            {LOCATIONS_DATA.length} regiões
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {LOCATIONS_DATA.map((loc) => {
            const isSelected = selectedLocation?.id === loc.id;
            return (
              <button
                type="button"
                key={loc.id}
                onClick={() => setSelectedLocation(loc)}
                className={`p-3.5 rounded-xl border text-left smooth-card flex flex-col justify-between min-h-[78px] cursor-pointer ${isSelected
                  ? 'cfp-hero-dark border-stone-orange ring-2 ring-stone-orange/60 text-white shadow-lg scale-[1.02]'
                  : 'cfp-tech-card hover:border-stone-orange text-stone-darkest'
                  }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${isSelected ? 'bg-stone-surface' : 'bg-stone-darkest'
                      }`}
                  >
                    {getLocationIcon(loc.type)}
                  </span>
                </div>
                <div>
                  <h4
                    className={`text-xs font-title font-black italic uppercase tracking-wider truncate ${isSelected ? 'text-white' : 'text-stone-darkest'
                      }`}
                  >
                    {loc.name}
                  </h4>
                  <span
                    className={`text-[11px] font-mono ${isSelected ? 'text-stone-sky' : 'text-slate-500'
                      }`}
                  >
                    {loc.catchableMonsters.length} monstros
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Painel Detalhado da Localidade Selecionada */}
      {selectedLocation && (
        <div className="rounded-2xl cfp-tech-card shadow-xl overflow-hidden transition-all duration-300">
          {/* Cabeçalho Escuro da Região */}
          <div className="relative p-4 sm:p-5 cfp-hero-dark border-b-2 border-stone-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-25 mix-blend-overlay"
              style={{ backgroundImage: `url(${guacheTexture})` }}
            />

            <div className="relative z-10 flex items-center gap-3.5">
              <div className="w-12 h-12 cfp-skew rounded-md bg-stone-surface border border-stone-sky/50 flex items-center justify-center shadow-inner shrink-0">
                <span className="cfp-unskew">{getLocationIcon(selectedLocation.type)}</span>
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-lg sm:text-xl font-title font-black italic text-white uppercase tracking-wider">
                    {selectedLocation.name}
                  </h3>
                  <span className="cfp-skew inline-block bg-stone-orange px-2 py-0.5 rounded-sm">
                    <span className="cfp-unskew block text-[10px] uppercase font-title font-black text-white">
                      {selectedLocation.type}
                    </span>
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-medium flex items-center gap-1 mt-0.5">
                  <span className="text-stone-orange font-black">/</span>
                  <span>{selectedLocation.region}</span>
                </p>
              </div>
            </div>

            {/* Abas Internas da Localidade */}
            <div className="relative z-10 flex p-1 rounded-lg bg-stone-darkest border border-stone-border text-xs font-bold gap-1 self-start sm:self-auto">
              {/* Tab 1: Mapa */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => handleTabClick('map')}
                  title="Mapa & Locais"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all duration-200 cursor-pointer ${activeTab === 'map'
                    ? 'bg-gradient-to-b from-stone-orange to-[#E85808] text-white font-title font-black uppercase tracking-wider shadow-sm'
                    : 'text-slate-300 hover:text-white'
                    }`}
                >
                  <Map className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Mapa & Locais</span>
                </button>
                {activeTooltip === 'map' && (
                  <div className="sm:hidden absolute -bottom-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-stone-darkest border border-stone-orange text-white text-[10px] font-title font-black uppercase tracking-wider shadow-2xl whitespace-nowrap z-30 pointer-events-none animate-tooltip-pop">
                    Mapa & Locais
                  </div>
                )}
              </div>

              {/* Tab 2: Personagens */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => handleTabClick('characters')}
                  title={`Personagens (${selectedLocation.characters.length})`}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all duration-200 cursor-pointer ${activeTab === 'characters'
                    ? 'bg-gradient-to-b from-stone-orange to-[#E85808] text-white font-title font-black uppercase tracking-wider shadow-sm'
                    : 'text-slate-300 hover:text-white'
                    }`}
                >
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">
                    Personagens ({selectedLocation.characters.length})
                  </span>
                </button>
                {activeTooltip === 'characters' && (
                  <div className="sm:hidden absolute -bottom-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-stone-darkest border border-stone-orange text-white text-[10px] font-title font-black uppercase tracking-wider shadow-2xl whitespace-nowrap z-30 pointer-events-none animate-tooltip-pop">
                    Personagens ({selectedLocation.characters.length})
                  </div>
                )}
              </div>

              {/* Tab 3: Monstros */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => handleTabClick('monsters')}
                  title={`Monstros (${selectedLocation.catchableMonsters.length})`}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all duration-200 cursor-pointer ${activeTab === 'monsters'
                    ? 'bg-gradient-to-b from-stone-orange to-[#E85808] text-white font-title font-black uppercase tracking-wider shadow-sm'
                    : 'text-slate-300 hover:text-white'
                    }`}
                >
                  <Swords className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">
                    Monstros ({selectedLocation.catchableMonsters.length})
                  </span>
                </button>
                {activeTooltip === 'monsters' && (
                  <div className="sm:hidden absolute -bottom-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-stone-darkest border border-stone-orange text-white text-[10px] font-title font-black uppercase tracking-wider shadow-2xl whitespace-nowrap z-30 pointer-events-none animate-tooltip-pop">
                    Monstros ({selectedLocation.catchableMonsters.length})
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Conteúdo da Aba */}
          <div className="p-4 sm:p-5 space-y-4">
            {/* ================= ABA 1: MAPA & PONTOS DE INTERESSE ================= */}
            {activeTab === 'map' && (
              <div className="space-y-4 animate-content-fade">
                <div className="rounded-xl space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <h4 className="font-title font-black text-xs sm:text-sm uppercase tracking-wider text-stone-darkest flex items-center gap-1.5">
                      <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" />
                      <span>Cartografia: {selectedLocation.name}</span>
                    </h4>
                    <span className="text-[10px] font-mono font-bold text-stone-darkest bg-slate-200 px-2 py-0.5 rounded border border-slate-300">
                      Escala 1:5000
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <div>
                      <span className="text-[10px] font-title font-black uppercase tracking-widest text-stone-royal block">
                        Ambiente & Geografia
                      </span>
                      <p className="text-xs sm:text-[13px] text-slate-800 leading-relaxed mt-0.5">
                        {selectedLocation.description}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-slate-200">
                      <span className="text-[10px] font-title font-black uppercase tracking-widest text-stone-royal block">
                        História & Tradições Antigas
                      </span>
                      <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed mt-0.5 italic">
                        "{selectedLocation.history}"
                      </p>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-slate-200 space-y-2.5">
                    <span className="text-[10px] font-title font-black uppercase tracking-widest text-stone-darkest block">
                      Pontos de Interesse Notáveis no Mapa:
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {selectedLocation.landmarks.map((mark) => (
                        <div
                          key={mark.id}
                          className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm space-y-1"
                        >
                          <div className="flex items-center gap-1.5">
                            <LandmarkIcon className="w-3.5 h-3.5 text-stone-orange shrink-0" />
                            <h5 className="font-title font-black text-xs uppercase tracking-wide text-stone-darkest">
                              {mark.name}
                            </h5>
                          </div>
                          <p className="text-[11px] text-slate-600 font-sans leading-tight">
                            {mark.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ================= ABA 2: PERSONAGENS DA HISTÓRIA (NPCS) ================= */}
            {activeTab === 'characters' && (
              <div className="space-y-3 animate-content-fade">
                <span className="text-xs font-title font-black uppercase tracking-wider text-stone-darkest flex items-center gap-1.5">
                  <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" />
                  <span>Figuras Notáveis e Mestres em {selectedLocation.name}:</span>
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {selectedLocation.characters.map((npc) => (
                    <div
                      key={npc.id}
                      className="rounded-xl cfp-tech-card p-4 space-y-3 flex flex-col justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 cfp-skew rounded-md cfp-hero-dark border border-stone-borderLight flex items-center justify-center shadow shrink-0">
                          <span className="cfp-unskew">{getCharacterIcon(npc.avatar)}</span>
                        </div>
                        <div>
                          <span className="text-[10px] font-mono font-bold text-stone-royal uppercase block tracking-wider">
                            {npc.role}
                          </span>
                          <h4 className="font-title font-black italic text-base text-stone-darkest uppercase tracking-wider">
                            {npc.name}
                          </h4>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-stone-darkest text-slate-100 border-l-4 border-stone-orange flex items-start gap-2 shadow-inner">
                        <MessageSquare className="w-4 h-4 text-stone-sky shrink-0 mt-0.5" />
                        <p className="text-xs italic leading-relaxed">"{npc.dialogue}"</p>
                      </div>

                      <p className="text-xs text-slate-700 font-sans leading-relaxed">
                        {npc.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ================= ABA 3: MONSTROS CAPTURÁVEIS ================= */}
            {activeTab === 'monsters' && (
              <div className="space-y-3 animate-content-fade">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-title font-black uppercase tracking-wider text-stone-darkest flex items-center gap-1.5">
                    <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" />
                    <span>Espécies com Presença Confirmada no Bioma:</span>
                  </span>
                  <span className="text-[10px] text-slate-600 font-medium">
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
                        className="group flex items-center justify-between pr-3 rounded-xl cfp-tech-card hover:border-stone-orange cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md overflow-hidden"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-16 h-14 cfp-hero-dark flex items-center justify-center shrink-0 overflow-hidden pr-1.5 cfp-hero-clip-horizontal-forced">
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-70 mix-blend-overlay"
                              style={{ backgroundImage: `url(${guacheTexture})` }}
                            />
                            <img
                              src={monster.artwork}
                              alt={monster.name}
                              className="relative z-10 w-11 h-11 object-contain contrast-125 drop-shadow group-hover:scale-110 transition-transform"
                              onError={(e) => {
                                (e.target as HTMLElement).style.display = 'none';
                              }}
                            />
                          </div>

                          <div className="min-w-0 py-1.5">
                            <span className="cfp-skew inline-block bg-stone-orange px-1.5 py-0.5 rounded-sm">
                              <span className="cfp-unskew block font-title font-black italic text-[10px] text-white leading-none">
                                #{monster.id}
                              </span>
                            </span>
                            <h5 className="text-xs font-title font-black italic text-stone-darkest uppercase tracking-wider group-hover:text-stone-orange transition-colors truncate mt-0.5">
                              {monster.name}
                            </h5>
                          </div>
                        </div>

                        <span className="text-xs font-mono font-black text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-md border border-emerald-400 shrink-0">
                          {cm.encounterChance}%
                        </span>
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
        title="Mapa Cartográfico da Região de Joia"
        subtitle="Levantamento geográfico dos territórios sagrados"
      >
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {LOCATIONS_DATA.map((loc) => (
              <div
                key={loc.id}
                onClick={() => {
                  setSelectedLocation(loc);
                  setShowFullMapModal(false);
                }}
                className="p-3.5 rounded-xl cfp-tech-card hover:border-stone-orange cursor-pointer shadow-sm hover:shadow-md transition-all space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-title font-black italic text-xs uppercase tracking-wider text-stone-darkest flex items-center gap-1.5">
                    <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" />
                    <span>{loc.name}</span>
                  </span>
                  <span className="text-[9px] uppercase font-bold text-white bg-stone-darkest px-2 py-0.5 rounded">
                    {loc.type}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 font-sans leading-tight">
                  {loc.description.slice(0, 90)}...
                </p>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-stone-darkest text-slate-200 border border-stone-border text-center text-xs">
            ✦ Selecione qualquer território para abrir suas rotas de captura e conversar com seus mestres locais.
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
