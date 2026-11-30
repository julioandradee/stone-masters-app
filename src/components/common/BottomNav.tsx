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
    <nav className="fixed bottom-0 left-0 right-0 z-40 theme-nav-bar px-3 py-2 sm:py-2.5 safe-area-bottom">
      <div className="max-w-lg mx-auto flex items-center justify-between gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`relative flex flex-col items-center justify-center flex-1 py-2 px-1.5 rounded-xl transition-all duration-200 smooth-interactive group ${isActive
                ? 'theme-tab-active'
                : 'theme-tab-inactive'
                }`}
            >
              {/* Badge posicionado no canto da direita do box */}
              {item.badge && (
                <span
                  className="absolute top-1 right-1 sm:right-1.5 text-[9px] font-mono text-white font-black px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 text-white border border-amber-300/50 shadow-md shadow-orange-950/60 leading-none z-10"
                >
                  {item.badge}
                </span>
              )}

              <Icon
                className={`w-5 h-5 transition-transform duration-200 text-stone-orange ${isActive ? 'scale-110 stroke-[2.5]' : 'group-hover:scale-105 opacity-80 group-hover:opacity-100'
                  }`}
              />
              <span className={`text-[10px] font-title font-black uppercase tracking-wider mt-1 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                {item.label}
              </span>
              {isActive && (
                <span className="absolute bottom-0.5 w-6 h-0.5 bg-stone-orange rounded-full shadow-[0_0_8px_rgba(248,120,0,0.9)]" />
              )}
            </button>
          );
        })}

        {/* Item de Salvar idêntico aos outros itens */}
        <button
          onClick={onOpenBackup}
          className="relative flex flex-col items-center justify-center flex-1 py-2 px-1.5 rounded-xl transition-all duration-200 smooth-interactive group theme-tab-inactive"
          title="Backup do Save / Perfil"
        >
          <div className="relative">
            <Save className="w-5 h-5 text-stone-orange group-hover:scale-105 transition-transform duration-200 opacity-80 group-hover:opacity-100" />
          </div>
          <span className="text-[10px] font-title font-black uppercase tracking-wider mt-1 text-slate-400 group-hover:text-slate-200 transition-colors">
            Salvar
          </span>
        </button>
      </div>
    </nav>
  );
};
