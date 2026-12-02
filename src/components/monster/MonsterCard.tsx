import React from 'react';
import { Monster, MonsterVariant } from '../../types';
import { TypeBadge } from './TypeBadge';
import { VariantIcon } from './VariantIcon';
import { useGame } from '../../context/GameContext';
import { Check, ChevronRight } from 'lucide-react';
import guacheTexture from '../../../assets/guache-texture.jpg';

interface MonsterCardProps {
  monster: Monster;
  variant?: MonsterVariant | null;
  onSelect: (monster: Monster) => void;
  showTeamBadge?: boolean;
}

export const MonsterCard: React.FC<MonsterCardProps> = ({
  monster,
  variant,
  onSelect,
  showTeamBadge = true,
}) => {
  const { isInTeam } = useGame();
  const inTeam = isInTeam(monster.id);
  const displayArtwork = variant?.artwork || monster.artwork;
  const displayTypes = variant?.types || monster.types;
  const displayGender = variant?.gender || (monster.gender !== 'M/F' ? monster.gender : undefined);

  return (
    <div
      onClick={() => onSelect(monster)}
      className="group relative flex items-center justify-between pr-3 rounded-xl border border-stone-borderLight/80 hover:border-stone-orange shadow-md smooth-card cursor-pointer overflow-hidden"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="relative w-20 h-16 cfp-hero-dark flex items-center justify-center shrink-0 overflow-hidden pr-2 cfp-hero-clip-horizontal-forced">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-70 mix-blend-overlay"
            style={{ backgroundImage: `url(${guacheTexture})` }}
          />
          <img
            src={displayArtwork}
            alt={monster.name}
            className="relative z-10 w-12 h-12 object-contain contrast-125 drop-shadow transition-transform duration-200 group-hover:scale-110"
            onError={(e) => {
              (e.target as HTMLElement).style.display = 'none';
            }}
          />
          {showTeamBadge && inTeam && (
            <div
              className="absolute top-1 left-1 z-20 flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500 text-white shadow pointer-events-none"
              title="Na Equipe"
            >
              <Check className="w-2.5 h-2.5 stroke-[3]" />
            </div>
          )}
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
};
