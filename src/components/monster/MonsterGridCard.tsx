import React from 'react';
import { Monster, MonsterVariant } from '../../types';
import { TypeBadge } from './TypeBadge';
import { VariantIcon } from './VariantIcon';
import { useGame } from '../../context/GameContext';
import { Check } from 'lucide-react';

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
      className={`group relative flex flex-col justify-between rounded-xl theme-card theme-card-hover smooth-card cursor-pointer overflow-hidden h-full ${
        isSelected ? 'ring-2 ring-stone-sky border-stone-sky shadow-[0_0_14px_rgba(32,176,224,0.35)]' : ''
      }`}
    >
      {/* Área da Ilustração com Grid.png + Overlay Branco de 85% e Badges sobrepostos com fundo transparente */}
      <div className="relative w-full h-28 sm:h-32 flex items-center justify-center bg-white overflow-hidden p-2">
        {/* Fundo Grid.png */}
        <div
          className="absolute inset-0 bg-repeat bg-center pointer-events-none"
          style={{ backgroundImage: "url('./Grid.png')", backgroundSize: '160%' }}
        />
        {/* Overlay branco de 85% acima do grid */}
        <div className="absolute inset-0 bg-white/85 pointer-events-none" />

        {/* Badges por cima da imagem do monstro, com fundo transparente */}
        <div className="absolute top-1.5 left-2 right-2 z-20 flex items-center justify-between pointer-events-none">
          <span className="font-mono text-[10px] sm:text-[11px] font-black text-slate-800 tracking-wider">
            #{monster.id}
          </span>

          {showTeamBadge && inTeam && (
            <div
              className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md pointer-events-none"
              title="Na Equipe"
            >
              <Check className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 stroke-[3]" />
            </div>
          )}
        </div>

        {/* Monster Artwork */}
        <img
          src={displayArtwork}
          alt={monster.name}
          className="relative z-10 max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-110"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      </div>

      {/* Identificação Limpa: Nome em UPPERCASE com peso pesado + Badges de Tipo */}
      <div className="p-2 sm:p-2.5 bg-stone-darkest border-t border-stone-border flex flex-col items-center gap-1 text-center">
        <h4 className="font-title font-black text-xs sm:text-sm text-slate-100 uppercase tracking-wider truncate w-full group-hover:text-stone-sky transition-colors flex items-center justify-center gap-1.5">
          <span className="truncate">{monster.name}</span>
          {(variant || displayGender) && (
            <VariantIcon variant={variant} gender={displayGender} size="sm" />
          )}
        </h4>

        {/* Badges de Tipo compactas */}
        <div className="flex flex-wrap items-center justify-center gap-1 w-full mt-0.5">
          {displayTypes.map((type) => (
            <TypeBadge key={type} type={type} size="xs" />
          ))}
        </div>
      </div>
    </div>
  );
};
