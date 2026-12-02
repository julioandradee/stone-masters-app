import React from 'react';
import { Monster, MonsterVariant } from '../../types';
import { TypeBadge } from './TypeBadge';
import { VariantIcon } from './VariantIcon';
import { useGame } from '../../context/GameContext';
import { Check } from 'lucide-react';
import guacheTexture from '../../../assets/guache-texture.jpg';

interface MonsterGridCardProps {
  monster: Monster;
  variant?: MonsterVariant | null;
  onSelect: (monster: Monster) => void;
  showTeamBadge?: boolean;
  isSelected?: boolean;
}

export const MonsterGridCard: React.FC<MonsterGridCardProps> = ({
  monster,
  variant,
  onSelect,
  showTeamBadge = true,
  isSelected = false,
}) => {
  const { isInTeam } = useGame();
  const inTeam = isInTeam(monster.id);
  const displayArtwork = variant?.artwork || monster.artwork;
  const displayTypes = variant?.types || monster.types;
  const displayGender = variant?.gender || (monster.gender !== 'M/F' ? monster.gender : undefined);

  return (
    <div
      onClick={() => onSelect(monster)}
      className={`group relative flex flex-col justify-between rounded-xl bg-white border shadow-lg hover:shadow-[0_12px_28px_rgba(248,120,0,0.22)] smooth-card cursor-pointer overflow-hidden h-full ${isSelected
        ? 'border-stone-orange ring-2 ring-stone-orange shadow-[0_0_16px_rgba(248,120,0,0.35)]'
        : 'border-gray-300 hover:border-stone-orange'
        }`}
    >
      {/* Showcase Escura Superior com Overlay Guache */}
      <div className="relative w-full h-32 sm:h-36 cfp-hero-dark cfp-hero-clip-vertical flex items-center justify-center overflow-hidden p-2.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-70 mix-blend-overlay"
          style={{ backgroundImage: `url(${guacheTexture})` }}
        />

        {/* Badges Superiores */}
        <div className="absolute top-2 left-2 right-2 z-20 flex items-center justify-between pointer-events-none">
          <span className="cfp-skew inline-block bg-stone-orange px-2 py-1 rounded-sm shadow">
            <span className="cfp-unskew block font-title font-black italic text-[10px] text-white leading-none">
              #{monster.id}
            </span>
          </span>

          {showTeamBadge && inTeam && (
            <div
              className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md border border-white/40 pointer-events-none"
              title="Na Equipe"
            >
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
          )}
        </div>

        {/* Monster Artwork */}
        <img
          src={displayArtwork}
          alt={monster.name}
          className="relative z-10 max-h-full max-w-full object-contain contrast-125 drop-shadow-[0_8px_12px_rgba(0,0,0,0.55)] transition-transform duration-200 group-hover:scale-110"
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
};
