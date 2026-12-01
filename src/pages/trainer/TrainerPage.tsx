import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { CITIES_DATA } from '../../data/cities';
import { MONSTERS_DATA } from '../../data/monsters';
import { Edit3, Check, MapPin, Shield, Compass, Sparkles, Wand2, Scroll } from 'lucide-react';
import { MonsterGridCard } from '../../components/monster/MonsterGridCard';
import { MonsterDetailModal, buildTeamNavigationList } from '../../components/monster/MonsterDetailModal';
import { Monster } from '../../types';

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

  // Form states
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
          <h2 className="font-title font-black text-xl text-slate-900 uppercase tracking-wider">Ficha do Treinador</h2>
          <p className="text-xs text-slate-700 font-medium">Licença e registro de guilda da Região de Joia</p>
        </div>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-royal hover:bg-stone-cobalt border border-stone-sky/50 text-white text-xs font-title font-black uppercase tracking-wider transition-all shadow-md active:scale-95"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Editar Ficha</span>
          </button>
        ) : (
          <button
            onClick={handleCancel}
            className="text-xs text-slate-700 hover:text-slate-950 underline font-bold"
          >
            Cancelar
          </button>
        )}
      </div>

      {/* Trainer ID Card (Estilo Pergaminho de Guilda / Certificado RPG) */}
      {!isEditing ? (
        <div className="relative rounded-3xl bg-stone-surface p-5 sm:p-6 shadow-2xl overflow-hidden space-y-4 smooth-card">
          {/* Card Holographic / Parchment Glow */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-multiply pointer-events-none"
            style={{ backgroundImage: "url('./bg-papel.jpg')" }}
          />

          {/* Top Info */}
          <div className="relative z-10 flex items-start justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-400 via-blue-500 to-sky-400 p-0.5 shadow-lg shrink-0">
                <div className="w-full h-full bg-stone-darkest rounded-[14px] flex items-center justify-center">
                  <currentAvatar.icon className={`w-8 h-8 ${currentAvatar.color}`} />
                </div>
              </div>

              <div>
                <span className="text-[10px] font-title font-black uppercase tracking-wider text-stone-sky bg-stone-darkest px-2 py-0.5 rounded border border-stone-border">
                  {trainer.title || 'Guardião de Joia'}
                </span>
                <h3 className="font-title font-black text-xl text-white uppercase tracking-wider mt-1">
                  {trainer.name}
                </h3>
                <span className="text-xs text-slate-300 font-medium">
                  {trainer.gender}
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-mono text-slate-400 block uppercase">Região</span>
              <span className="text-xs font-title font-black text-stone-sky uppercase tracking-wider">Joia</span>
            </div>
          </div>

          {/* Cidade de Origem em Pergaminho com Overlay Leve */}
          <div className="relative z-10 p-3.5 rounded-2xl bg-[#FAF6EE] border border-[#8C6E4A]/40 shadow-sm text-[#1D160E] space-y-1 overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-multiply pointer-events-none"
              style={{ backgroundImage: "url('./bg-papel.jpg')" }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#332616]">
                <MapPin className="w-3.5 h-3.5 text-[#8C6E4A]" />
                <span>Cidade Natal: <strong>{selectedCity.name}</strong></span>
              </div>
              <p className="text-[11px] text-[#574632] font-serif italic mt-0.5">
                "{selectedCity.tagline}"
              </p>
            </div>
          </div>

          {/* Biografia / Lore Pessoal */}
          <div className="relative z-10 p-3.5 rounded-2xl bg-stone-darkest border border-stone-border space-y-1">
            <span className="text-[10px] font-title font-black uppercase tracking-wider text-stone-sky block">
              Registro & Crônica Pessoal
            </span>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {trainer.description || 'Nenhuma biografia registrada ainda. Clique em "Editar Ficha" para descrever sua história de aventureiro.'}
            </p>
          </div>

          {/* Equipe Ativa no Perfil (Cards no Padrão do Bestiário) */}
          <div className="relative z-10 space-y-3 pt-3 border-t border-stone-border">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span className="flex items-center gap-1.5 text-stone-sky text-[11px] font-title font-black uppercase tracking-wider">
                <Shield className="w-3.5 h-3.5 text-stone-sky" />
                Companheiros Ativos ({team.length}/6)
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                Toque no card para detalhes
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
              {[1, 2, 3, 4, 5, 6].map((slot) => {
                const member = team.find((m) => m.slot === slot);
                const monster = member ? MONSTERS_DATA.find((m) => m.id === member.monsterId) : null;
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
                    className="flex flex-col items-center justify-center p-3 rounded-xl bg-transparent border-2 border-dashed border-stone-border/60 text-slate-500 h-full min-h-[160px]"
                  >
                    {/* <div className="w-9 h-9 rounded-full border border-dashed border-stone-border/70 flex items-center justify-center text-slate-500 mb-1.5">
                      <Plus className="w-4 h-4 stroke-[2]" />
                    </div> */}
                    <span className="text-xs font-title font-black uppercase tracking-wider text-slate-400">
                      Slot {slot}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono mt-0.5">
                      Vazio
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Formulário de Edição da Ficha */
        <form onSubmit={handleSave} className="p-5 rounded-3xl theme-card shadow-xl space-y-4 animate-page-enter">
          {/* Avatar Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-title font-black uppercase tracking-wider text-slate-300">Avatar do Treinador</label>
            <div className="grid grid-cols-6 gap-2">
              {AVATARS.map((av) => {
                const AvIcon = av.icon;
                return (
                  <button
                    type="button"
                    key={av.id}
                    onClick={() => setAvatarId(av.id)}
                    className={`p-2.5 rounded-xl border flex items-center justify-center transition-all smooth-interactive ${avatarId === av.id
                      ? 'bg-stone-royal text-white border-stone-sky shadow-[0_0_10px_rgba(32,176,224,0.4)] scale-105'
                      : 'bg-stone-darkest border-stone-border hover:bg-stone-elevated'
                      }`}
                    title={av.label}
                  >
                    <AvIcon className={`w-5 h-5 ${av.color}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Nome */}
          <div className="space-y-1">
            <label className="text-xs font-title font-black uppercase tracking-wider text-slate-300">Nome do Treinador</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Kael, Red, Ash..."
              required
              className="w-full px-3 py-2.5 rounded-xl bg-stone-darkest border border-stone-border text-xs text-white placeholder:text-stone-sky/40 focus:outline-none focus:border-stone-sky"
            />
          </div>

          {/* Título / Ocupação */}
          <div className="space-y-1">
            <label className="text-xs font-title font-black uppercase tracking-wider text-slate-300">Título / Alcunha</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Guardião de Joia, Domador Noturno..."
              className="w-full px-3 py-2.5 rounded-xl bg-stone-darkest border border-stone-border text-xs text-white placeholder:text-stone-sky/40 focus:outline-none focus:border-stone-sky"
            />
          </div>

          {/* Sexo / Gênero */}
          <div className="space-y-1">
            <label className="text-xs font-title font-black uppercase tracking-wider text-slate-300">Sexo / Pronome</label>
            <div className="grid grid-cols-3 gap-2">
              {(['Treinador', 'Treinadora', 'Explorador(a)'] as const).map((g) => (
                <button
                  type="button"
                  key={g}
                  onClick={() => setGender(g)}
                  className={`py-2 px-1 rounded-xl text-xs font-title font-black uppercase tracking-wider border transition-colors ${gender === g
                    ? 'bg-stone-royal text-white border-stone-sky shadow-sm'
                    : 'bg-stone-darkest text-slate-300 border-stone-border hover:bg-stone-elevated'
                    }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Cidade de Origem */}
          <div className="space-y-1">
            <label className="text-xs font-title font-black uppercase tracking-wider text-slate-300">
              Cidade de Origem (História de Joia)
            </label>
            <select
              value={originCityId}
              onChange={(e) => setOriginCityId(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-stone-darkest border border-stone-border text-xs text-white focus:outline-none focus:border-stone-sky"
            >
              {CITIES_DATA.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.name} - ({city.tagline})
                </option>
              ))}
            </select>
          </div>

          {/* Descrição / Lore do Treinador */}
          <div className="space-y-1">
            <label className="text-xs font-title font-black uppercase tracking-wider text-slate-300">Descrição / Biografia</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Conte como iniciou sua jornada, suas motivações e aspirações..."
              rows={3}
              className="w-full px-3 py-2.5 rounded-xl bg-stone-darkest border border-stone-border text-xs text-white placeholder:text-stone-sky/40 focus:outline-none focus:border-stone-sky resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 py-2.5 rounded-xl bg-stone-darkest border border-stone-border text-slate-300 text-xs font-bold hover:bg-stone-elevated transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl btn-action-primary text-xs font-title font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-lg"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>Salvar Ficha</span>
            </button>
          </div>
        </form>
      )}

      {/* Quick Save / Backup shortcut in Profile */}
      <div className="p-4 rounded-2xl theme-card flex items-center justify-between">
        <div>
          <h4 className="text-xs font-title font-black uppercase tracking-wider text-slate-200">Guardar Ficha do Treinador</h4>
          <p className="text-[11px] text-slate-400">Gere um arquivo de save (.json) para restaurar a qualquer momento.</p>
        </div>
        <button
          onClick={onOpenBackup}
          className="px-3.5 py-2 rounded-xl btn-action-primary border border-stone-sky/50 text-white text-xs font-title font-black uppercase tracking-wider transition-colors shrink-0"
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
