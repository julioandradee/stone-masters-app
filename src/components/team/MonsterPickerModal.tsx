import React, { useState } from 'react';
import { MONSTERS_DATA } from '../../data/monsters';
import { TypeBadge } from '../monster/TypeBadge';
import { useGame } from '../../context/GameContext';
import { Search, Check, Plus } from 'lucide-react';
import { Modal } from '../common/Modal';

interface MonsterPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectMonster: (monsterId: string) => void;
}

export const MonsterPickerModal: React.FC<MonsterPickerModalProps> = ({
  isOpen,
  onClose,
  onSelectMonster,
}) => {
  const [search, setSearch] = useState('');
  const { isInTeam } = useGame();

  const filtered = MONSTERS_DATA.filter((m) => {
    const q = search.toLowerCase().trim();
    if (!q) return true;
    return m.name.toLowerCase().includes(q) || m.id.includes(q);
  });

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Escolher Monstro"
      subtitle="Selecione um monstro para adicionar à equipe"
      maxWidth="max-w-md"
      topContent={
        <div className="p-3 border-b-3 border-stone-border bg-stone-darkest">
          <div className="relative">
            <Search className="w-4 h-4 text-stone-sky absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar monstro para a equipe..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-stone-surface border border-stone-border text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-stone-sky"
            />
          </div>
        </div>
      }
    >
      <div className="p-3 space-y-2">
        {filtered.map((m) => {
          const inTeam = isInTeam(m.id);
          return (
            <div
              key={m.id}
              onClick={() => {
                if (!inTeam) {
                  onSelectMonster(m.id);
                  onClose();
                }
              }}
              className={`flex items-center justify-between p-2 rounded-xl border transition-all ${inTeam
                ? 'bg-stone-darkest/60 border-stone-border opacity-50 cursor-not-allowed'
                : 'theme-card theme-card-hover smooth-card cursor-pointer'
                }`}
            >
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-xl bg-white border border-stone-border flex items-center justify-center p-1 overflow-hidden shrink-0">
                  <div
                    className="absolute inset-0 bg-repeat bg-center pointer-events-none"
                    style={{ backgroundImage: "url('./Grid.png')", backgroundSize: '55px' }}
                  />
                  <div className="absolute inset-0 bg-white/85 pointer-events-none" />
                  <img
                    src={m.artwork}
                    alt={m.name}
                    className="relative z-10 w-10 h-10 object-contain"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  {inTeam && (
                    <div className="absolute top-0.5 right-0.5 z-20 flex items-center justify-center w-3.5 h-3.5 rounded-full bg-emerald-500 text-white shadow-sm pointer-events-none">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-title font-black text-sm text-white uppercase tracking-wider">{m.name}</h4>
                  <div className="flex gap-1 mt-1">
                    {m.types.map((t) => (
                      <TypeBadge key={t} type={t} size="xs" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span className="text-xs font-mono font-black text-stone-sky tracking-wider">#{m.id}</span>
                {inTeam ? (
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center" title="Já na equipe">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                ) : (
                  <button className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-xl btn-action-primary">
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
};
