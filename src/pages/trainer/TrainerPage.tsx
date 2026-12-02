import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { CITIES_DATA } from '../../data/cities';
import { MONSTERS_DATA } from '../../data/monsters';
import { Edit3, Check, MapPin, Shield, Compass, Sparkles, Wand2, Scroll } from 'lucide-react';
import { MonsterGridCard } from '../../components/monster/MonsterGridCard';
import { MonsterDetailModal, buildTeamNavigationList } from '../../components/monster/MonsterDetailModal';
import { Monster } from '../../types';
import guacheTexture from '../../../assets/guache-texture.jpg';

const AVATARS = [
  { id: 'avatar-1', label: 'Aventureiro', icon: Compass, color: 'text-sky-400' },
  { id: 'avatar-2', label: 'Aventureira', icon: Sparkles, color: 'text-amber-400' },
  { id: 'avatar-3', label: 'Guardião', icon: Shield, color: 'text-emerald-400' },
  { id: 'avatar-4', label: 'Mística', icon: Wand2, color: 'text-indigo-400' },
  { id: 'avatar-5', label: 'Explorador', icon: MapPin, color: 'text-orange-400' },
  { id: 'avatar-6', label: 'Pesquisadora', icon: Scroll, color: 'text-cyan-400' },
];

export const TrainerPage: React.FC<{ onOpenBackup: () => void }> = ({ onOpenBackup }) => {
  const { trainer, updateTrainer, team } = useGame();
  const [isEditing, setIsEditing] = useState(false);
  const [selectedMonster, setSelectedMonster] = useState<Monster | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(undefined);

  const [name, setName] = useState(trainer.name);
  const [gender, setGender] = useState(trainer.gender);
  const [originCityId, setOriginCityId] = useState(trainer.originCityId);
  const [title, setTitle] = useState(trainer.title);
  const [description, setDescription] = useState(trainer.description);
  const [avatarId, setAvatarId] = useState(trainer.avatarId || 'avatar-1');

  const selectedCity = CITIES_DATA.find((c) => c.id === trainer.originCityId) || CITIES_DATA[0];
  const currentAvatar = AVATARS.find((a) => a.id === trainer.avatarId) || AVATARS[0];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateTrainer({
      name: name.trim() || 'Treinador',
      gender,
      originCityId,
      title: title.trim() || 'Guardião de Joia',
      description: description.trim(),
      avatarId,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setName(trainer.name);
    setGender(trainer.gender);
    setOriginCityId(trainer.originCityId);
    setTitle(trainer.title);
    setDescription(trainer.description);
    setAvatarId(trainer.avatarId || 'avatar-1');
    setIsEditing(false);
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-title font-black italic text-xl text-stone-darkest uppercase tracking-wider flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-stone-orange cfp-skew" />
            <span>Ficha do Treinador</span>
          </h2>
          <p className="text-xs text-slate-600 font-medium mt-0.5">
            Licença e registro de guilda da Região de Joia
          </p>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="cfp-skew flex items-center gap-1.5 px-3.5 py-2 rounded-sm btn-action-primary text-xs cursor-pointer"
          >
            <span className="cfp-unskew flex items-center gap-1.5">
              <Edit3 className="w-3.5 h-3.5" />
              <span>Editar Ficha</span>
            </span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleCancel}
            className="text-xs text-slate-700 hover:text-stone-orange underline font-bold cursor-pointer"
          >
            Cancelar
          </button>
        )}
      </div>

      {/* Trainer ID Card Cyber-Fantasy Punk */}
      {!isEditing ? (
        <div className="rounded-2xl cfp-tech-card border shadow-xl overflow-hidden smooth-card">
          {/* Topo Escuro da Ficha com Guache */}
          <div className="relative cfp-hero-dark p-5 sm:p-6 border-b-2 border-stone-border overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-30 mix-blend-overlay"
              style={{ backgroundImage: `url(${guacheTexture})` }}
            />

            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-16 h-16 cfp-skew rounded-md bg-gradient-to-tr from-stone-orange via-[#E85808] to-amber-400 p-0.5 shadow-lg shrink-0">
                  <div className="w-full h-full bg-stone-darkest rounded-sm flex items-center justify-center">
                    <currentAvatar.icon className={`w-8 h-8 cfp-unskew ${currentAvatar.color}`} />
                  </div>
                </div>

                <div className="min-w-0">
                  <span className="cfp-skew inline-block bg-stone-orange px-2.5 py-0.5 rounded-sm shadow">
                    <span className="cfp-unskew block text-[10px] font-title font-black uppercase tracking-wider text-white">
                      {trainer.title || 'Guardião de Joia'}
                    </span>
                  </span>
                  <h3 className="font-title font-black italic text-xl sm:text-2xl text-white uppercase tracking-wider mt-1.5 truncate">
                    {trainer.name}
                  </h3>
                  <span className="text-xs text-slate-300 font-medium flex items-center gap-1">
                    <span className="text-stone-orange font-black">/</span>
                    <span>{trainer.gender}</span>
                  </span>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-[10px] font-mono text-slate-400 block uppercase">Região</span>
                <span className="cfp-skew inline-block bg-stone-surface border border-stone-border px-2.5 py-0.5 rounded-sm mt-0.5">
                  <span className="cfp-unskew block text-xs font-title font-black text-stone-sky uppercase tracking-wider">
                    Joia
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Corpo Tático Claro da Ficha */}
          <div className="p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Cidade Natal */}
              <div className="cfp-tech-card rounded-xl p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-title font-black uppercase tracking-wider text-stone-darkest">
                  {/* <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" /> */}
                  {/* <MapPin className="w-3.5 h-3.5 text-stone-royal" /> */}
                  <span>Cidade Natal: {selectedCity.name}</span>
                </div>
                <p className="text-xs text-slate-600 italic">
                  "{selectedCity.tagline}"
                </p>
              </div>

              {/* Biografia */}
              <div className="cfp-tech-card rounded-xl p-3.5 space-y-1">
                <span className="text-xs font-title font-black uppercase tracking-wider text-stone-darkest flex items-center gap-1.5">
                  {/* <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" /> */}
                  <span>Registro & Crônica Pessoal</span>
                </span>
                <p className="text-xs text-slate-700 leading-relaxed font-sans">
                  {trainer.description ||
                    'Nenhuma biografia registrada ainda. Clique em "Editar Ficha" para descrever sua história de aventureiro.'}
                </p>
              </div>
            </div>

            {/* Equipe Ativa no Perfil */}
            <div className="space-y-3 pt-3 border-t border-slate-300">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1.5 text-stone-darkest text-xs font-title font-black uppercase tracking-wider">
                  <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" />
                  {/* <Shield className="w-3.5 h-3.5 text-stone-royal" /> */}
                  <span>Companheiros Ativos ({team.length}/6)</span>
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  Toque no card para detalhes
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
                {[1, 2, 3, 4, 5, 6].map((slot) => {
                  const member = team.find((m) => m.slot === slot);
                  const monster = member
                    ? MONSTERS_DATA.find((m) => m.id === member.monsterId)
                    : null;
                  const variant = member?.variantId
                    ? monster?.variants?.find((v) => v.id === member.variantId)
                    : null;

                  if (member && monster) {
                    return (
                      <MonsterGridCard
                        key={slot}
                        monster={monster}
                        variant={variant}
                        onSelect={(m) => {
                          setSelectedMonster(m);
                          setSelectedVariantId(member.variantId);
                        }}
                        showTeamBadge={false}
                      />
                    );
                  }

                  return (
                    <div
                      key={slot}
                      className="flex flex-col items-center justify-center p-3 rounded-xl cfp-tech-card border-2 border-dashed !border-slate-300 text-slate-500 h-full min-h-[160px]"
                    >
                      <span className="text-xs font-title font-black uppercase tracking-wider text-slate-500">
                        Slot {slot}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono mt-0.5">Vazio</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Formulário de Edição da Ficha */
        <form
          onSubmit={handleSave}
          className="p-5 rounded-2xl cfp-tech-card border border-stone-borderLight shadow-xl space-y-4 animate-page-enter"
        >
          {/* Avatar Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-title font-black uppercase tracking-wider text-stone-darkest flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" />
              <span>Avatar do Treinador</span>
            </label>
            <div className="grid grid-cols-6 gap-2">
              {AVATARS.map((av) => {
                const AvIcon = av.icon;
                return (
                  <button
                    type="button"
                    key={av.id}
                    onClick={() => setAvatarId(av.id)}
                    className={`p-2.5 cfp-skew rounded-sm border flex items-center justify-center transition-all cursor-pointer ${avatarId === av.id
                      ? 'bg-gradient-to-b from-stone-orange to-[#E85808] text-white border-white shadow-md scale-105'
                      : 'bg-stone-darkest border-stone-border hover:bg-stone-surface'
                      }`}
                    title={av.label}
                  >
                    <AvIcon
                      className={`w-5 h-5 cfp-unskew ${avatarId === av.id ? 'text-white' : av.color
                        }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-title font-black uppercase tracking-wider text-stone-darkest">
              Nome do Treinador
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Kael, Red, Ash..."
              required
              className="w-full px-3 py-2.5 rounded-lg bg-stone-darkest border-2 border-stone-border text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-stone-orange"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-title font-black uppercase tracking-wider text-stone-darkest">
              Título / Alcunha
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Guardião de Joia, Domador Noturno..."
              className="w-full px-3 py-2.5 rounded-lg bg-stone-darkest border-2 border-stone-border text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-stone-orange"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-title font-black uppercase tracking-wider text-stone-darkest">
              Sexo / Pronome
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['Treinador', 'Treinadora', 'Explorador(a)'] as const).map((g) => (
                <button
                  type="button"
                  key={g}
                  onClick={() => setGender(g)}
                  className={`py-2 px-1 cfp-skew rounded-sm text-xs font-title font-black uppercase tracking-wider border transition-colors cursor-pointer ${gender === g
                    ? 'bg-gradient-to-b from-stone-orange to-[#E85808] text-white border-white shadow-sm'
                    : 'bg-stone-darkest text-slate-300 border-stone-border hover:bg-stone-surface'
                    }`}
                >
                  <span className="cfp-unskew block">{g}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-title font-black uppercase tracking-wider text-stone-darkest">
              Cidade de Origem (História de Joia)
            </label>
            <select
              value={originCityId}
              onChange={(e) => setOriginCityId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg bg-stone-darkest border-2 border-stone-border text-xs text-white focus:outline-none focus:border-stone-orange"
            >
              {CITIES_DATA.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name} - ({city.tagline})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-title font-black uppercase tracking-wider text-stone-darkest">
              Descrição / Biografia
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Conte como iniciou sua jornada, suas motivações e aspirações..."
              rows={3}
              className="w-full px-3 py-2.5 rounded-lg bg-stone-darkest border-2 border-stone-border text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-stone-orange resize-none"
            />
          </div>

          <div className="pt-2 flex gap-2.5">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 py-2.5 cfp-skew rounded-sm bg-stone-darkest text-slate-200 text-xs font-title font-bold uppercase tracking-wider hover:bg-stone-surface transition-colors cursor-pointer"
            >
              <span className="cfp-unskew block">Cancelar</span>
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 cfp-cta-skew btn-action-primary italic text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-lg cursor-pointer"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Salvar Ficha</span>
            </button>
          </div>
        </form>
      )}

      {/* Quick Save / Backup shortcut in Profile */}
      <div className="p-4 rounded-xl cfp-tech-card flex items-center justify-between gap-3">
        <div>
          <h4 className="text-xs font-title font-black uppercase tracking-wider text-stone-darkest flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-3.5 bg-stone-orange cfp-skew" />
            <span>Guardar Ficha do Treinador</span>
          </h4>
          <p className="text-[11px] text-slate-600 mt-0.5">
            Gere um arquivo de save (.json) para restaurar a qualquer momento.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenBackup}
          className="cfp-cta-skew px-4 py-2.5 btn-action-primary italic text-xs tracking-wider shrink-0 cursor-pointer"
        >
          Exportar Save
        </button>
      </div>

      {/* Modal de Detalhes do Monstro */}
      <MonsterDetailModal
        monster={selectedMonster}
        initialVariantId={selectedVariantId}
        lockVariant={true}
        navigationList={buildTeamNavigationList(team)}
        onClose={() => {
          setSelectedMonster(null);
          setSelectedVariantId(undefined);
        }}
      />
    </div>
  );
};
