import React from 'react';
import { useGame } from '../../context/GameContext';
import { BookOpen, Users, MapPin, User, Save } from 'lucide-react';

export type NavTab = 'bestiary' | 'team' | 'map' | 'trainer';

interface BottomNavProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  onOpenBackup: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, onOpenBackup }) => {
  const { team } = useGame();

  const navItems = [
    {
      id: 'bestiary' as NavTab,
      label: 'Bestiário',
      icon: BookOpen,
      badge: null,
    },
    {
      id: 'team' as NavTab,
      label: 'Equipe',
      icon: Users,
      badge: `${team.length}/6`,
    },
    {
      id: 'map' as NavTab,
      label: 'Mapa',
      icon: MapPin,
      badge: null,
    },
    {
      id: 'trainer' as NavTab,
      label: 'Treinador',
      icon: User,
      badge: null,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 cfp-hero-dark border-t border-stone-border px-3 py-2 sm:py-2.5 shadow-[0_-8px_24px_rgba(0,0,0,0.65)] safe-area-bottom">
      <div className="max-w-lg mx-auto flex items-center justify-between gap-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              type="button"
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`relative flex flex-col items-center justify-center flex-1 py-2 px-1.5 cfp-skew rounded-sm transition-all duration-200 group cursor-pointer ${isActive
                ? 'bg-gradient-to-b from-stone-orange to-[#E85808] text-white shadow-lg'
                : 'text-slate-300 hover:text-white hover:bg-stone-surface'
                }`}
            >
              {/* Badge posicionado no canto da direita do box */}
              {item.badge && (
                <span className="cfp-unskew absolute top-1 right-1 sm:right-1.5 text-[9px] font-black px-1.5 py-0.5 rounded-full border border-stone-orange leading-none z-10">
                  {item.badge}
                </span>
              )}

              <span className="cfp-unskew flex flex-col items-center">
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 ${isActive
                    ? 'text-white scale-105 stroke-[2.5]'
                    : 'text-stone-orange opacity-85 group-hover:scale-105 group-hover:opacity-100'
                    }`}
                />
                <span
                  className={`text-[10px] font-title font-black uppercase tracking-wider mt-1 ${isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                    }`}
                >
                  {item.label}
                </span>
              </span>
            </button>
          );
        })}

        {/* Item de Salvar idêntico aos outros itens */}
        <button
          type="button"
          onClick={onOpenBackup}
          className="relative flex flex-col items-center justify-center flex-1 py-2 px-1.5 cfp-skew rounded-sm transition-all duration-200 group text-slate-300 hover:text-white hover:bg-stone-surface cursor-pointer"
          title="Backup do Save / Perfil"
        >
          <span className="cfp-unskew flex flex-col items-center">
            <Save className="w-5 h-5 text-stone-orange group-hover:scale-105 transition-transform duration-200 opacity-85 group-hover:opacity-100" />
            <span className="text-[10px] font-title font-black uppercase tracking-wider mt-1 text-slate-300 group-hover:text-white transition-colors">
              Salvar
            </span>
          </span>
        </button>
      </div>
    </nav>
  );
};
