import React from 'react';
import { Monster, MonsterVariant } from '../../types';
import { TypeBadge } from './TypeBadge';
import { VariantIcon } from './VariantIcon';
import { useGame } from '../../context/GameContext';
import { ChevronRight, Check } from 'lucide-react';

interface MonsterCardProps {
  monster: Monster;
  variant?: MonsterVariant | null;
  onSelect: (monster: Monster) => void;
}

export const MonsterCard: React.FC<MonsterCardProps> = ({ monster, variant, onSelect }) => {
  const { isInTeam } = useGame();
  const inTeam = isInTeam(monster.id);
  const displayArtwork = variant?.artwork || monster.artwork;
  const displayGender = variant?.gender || (monster.gender !== 'M/F' ? monster.gender : undefined);

  return (
    <div
      onClick={() => onSelect(monster)}
      className="group relative flex items-center justify-between p-2 rounded-2xl theme-card theme-card-hover smooth-card cursor-pointer overflow-hidden"
    >
      {/* Left: Thumbnail com Grid.png + Overlay Branco de 85% & Info */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="relative w-14 h-14 rounded-xl bg-white border border-slate-700/80 flex items-center justify-center shrink-0 overflow-hidden shadow-inner group-hover:scale-105 transition-transform">
          {/* Fundo do Grid.png */}
          <div
            className="absolute inset-0 bg-repeat bg-center pointer-events-none"
            style={{ backgroundImage: "url('./Grid.png')", backgroundSize: '65px' }}
          />
          {/* Overlay branco de 85% */}
          <div className="absolute inset-0 bg-white/85 pointer-events-none" />

          <img
            src={displayArtwork}
            alt={monster.name}
            className="relative z-10 w-12 h-12 object-contain transition-transform duration-200 drop-shadow-sm"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />

          {/* Ícone de Check no canto superior direito da imagem do monstro se estiver na equipe */}
          {inTeam && (
            <div
              className="absolute top-1 right-1 z-20 flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500 text-white shadow-sm pointer-events-none"
              title="Na Equipe"
            >
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </div>
          )}
        </div>

        <div className="min-w-0">
          <h4 className="font-title font-black text-sm text-slate-100 uppercase tracking-wider truncate group-hover:text-stone-sky transition-colors flex items-center gap-1.5">
            <span className="truncate">{monster.name}</span>
            {(variant || displayGender) && (
              <VariantIcon variant={variant} gender={displayGender} size="sm" />
            )}
          </h4>

          <div className="flex flex-wrap items-center gap-1 mt-1">
            {monster.types.map((type) => (
              <TypeBadge key={type} type={type} size="xs" />
            ))}
          </div>
        </div>
      </div>

      {/* Right Actions: Número do monstro no lado direito e Chevron */}
      <div className="flex items-center gap-2.5 shrink-0 pr-1">
        <span className="font-mono text-xs font-black text-stone-sky tracking-wider">
          #{monster.id}
        </span>
        <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-stone-sky group-hover:translate-x-0.5 transition-all" />
      </div>
    </div>
  );
};
