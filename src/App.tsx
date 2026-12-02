import React, { useState } from 'react';
import { GameProvider } from './context/GameContext';
import { Header } from './components/common/Header';
import { BottomNav, NavTab } from './components/common/BottomNav';
import { ToastContainer } from './components/common/ToastContainer';
import { BackupModal } from './components/backup/BackupModal';
import { SplashScreen } from './components/welcome/SplashScreen';
import { BestiaryPage } from './pages/bestiary/BestiaryPage';
import { TeamPage } from './pages/team/TeamPage';
import { TrainerPage } from './pages/trainer/TrainerPage';
import { MapPage } from './pages/map/MapPage';

export const MainAppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('bestiary');
  const [isBackupOpen, setIsBackupOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [selectedMapLocation, setSelectedMapLocation] = useState<string | undefined>(undefined);

  const handleNavigateToLocation = (locationId: string) => {
    setSelectedMapLocation(locationId);
    setActiveTab('map');
  };

  const pageTitles: Record<NavTab, { title: string; subtitle: string }> = {
    bestiary: { title: 'Bestiário', subtitle: 'Grimório & Catálogo de Monstros de Joia' },
    team: { title: 'Equipe', subtitle: 'Equipe Ativa & Táticas de Aventura' },
    map: { title: 'Atlas & Habitats', subtitle: 'Rotas, Mapas e Personagens da Região' },
    trainer: { title: 'Ficha do Treinador', subtitle: 'Licença Oficial & Registro de Jornada' },
  };

  return (
    <div className="min-h-screen cfp-light-panel text-stone-darkest flex flex-col font-game selection:bg-stone-orange selection:text-white relative">
      {/* Splash Screen se ativada */}
      {showSplash && <SplashScreen onStart={() => setShowSplash(false)} />}

      {/* Top Header Fixo */}
      <Header
        title={pageTitles[activeTab].title}
        subtitle={pageTitles[activeTab].subtitle}
        onOpenBackup={() => setIsBackupOpen(true)}
        onShowSplash={() => setShowSplash(true)}
      />

      {/* Main Container Adaptativo (xs: mobile, md: tablet 2 cols, lg: desktop 3 cols) */}
      <main className="flex-1 max-w-md md:max-w-3xl lg:max-w-5xl xl:max-w-7xl mx-auto w-full px-3.5 sm:px-6 pt-4 pb-12">
        <div key={activeTab} className="animate-page-enter">
          {activeTab === 'bestiary' && (
            <BestiaryPage onNavigateToLocation={handleNavigateToLocation} />
          )}

          {activeTab === 'team' && <TeamPage />}

          {activeTab === 'map' && (
            <MapPage initialLocationId={selectedMapLocation} />
          )}

          {activeTab === 'trainer' && (
            <TrainerPage onOpenBackup={() => setIsBackupOpen(true)} />
          )}
        </div>
      </main>

      {/* Dock Central Inferior */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={(tab) => {
          setSelectedMapLocation(undefined);
          setActiveTab(tab);
        }}
        onOpenBackup={() => setIsBackupOpen(true)}
      />

      {/* Modal de Backup / Save */}
      <BackupModal
        isOpen={isBackupOpen}
        onClose={() => setIsBackupOpen(false)}
      />

      {/* Toast Feedback Notifications */}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <GameProvider>
      <MainAppContent />
    </GameProvider>
  );
}
