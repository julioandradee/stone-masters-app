import React, { createContext, useContext, useState, useEffect } from 'react';
import { SaveData, TrainerProfile, TeamMember } from '../types';
import { storageService } from '../services/storageService';
import { MONSTERS_DATA } from '../data/monsters';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface GameContextType {
  trainer: TrainerProfile;
  team: TeamMember[];
  favorites: string[];
  lastSavedAt: string;
  updateTrainer: (updates: Partial<TrainerProfile>) => void;
  addToTeam: (monsterId: string, variantId?: string) => boolean;
  removeFromTeam: (slot: number) => void;
  updateTeamMember: (slot: number, updates: Partial<TeamMember>) => void;
  moveTeamMember: (sourceSlot: number, targetSlot: number) => void;
  toggleFavorite: (monsterId: string) => void;
  isFavorite: (monsterId: string) => boolean;
  isInTeam: (monsterId: string) => boolean;
  exportBackup: () => void;
  importBackup: (fileContent: string) => Promise<boolean>;
  resetAll: () => void;
  startCleanGame: () => void;
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [saveData, setSaveData] = useState<SaveData>(() => storageService.loadSave());
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    storageService.saveToStorage(saveData);
  }, [saveData]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' | 'error' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const updateTrainer = (updates: Partial<TrainerProfile>) => {
    setSaveData((prev) => ({
      ...prev,
      trainer: { ...prev.trainer, ...updates },
    }));
    showToast('Ficha do Treinador salva com sucesso!', 'success');
  };

  const addToTeam = (monsterId: string, variantId?: string): boolean => {
    const targetMonster = MONSTERS_DATA.find((m) => m.id === monsterId);
    const resolvedVariantId =
      variantId ||
      (targetMonster?.variants && targetMonster.variants.length > 0
        ? targetMonster.variants[0].id
        : undefined);

    // Se o monstro já estiver na equipe, atualiza a variação escolhida
    const existingIndex = saveData.team.findIndex((m) => m.monsterId === monsterId);
    if (existingIndex !== -1) {
      setSaveData((prev) => ({
        ...prev,
        team: prev.team.map((m) =>
          m.monsterId === monsterId ? { ...m, variantId: resolvedVariantId } : m
        ),
      }));
      showToast('Variação do monstro na equipe atualizada!', 'success');
      return true;
    }

    if (saveData.team.length >= 6) {
      showToast('Sua equipe já está completa (máximo de 6 monstros)!', 'warning');
      return false;
    }

    const availableSlots = [1, 2, 3, 4, 5, 6];
    const occupiedSlots = saveData.team.map((m) => m.slot);
    const nextSlot = availableSlots.find((s) => !occupiedSlots.includes(s)) || (saveData.team.length + 1);

    const newMember: TeamMember = {
      slot: nextSlot,
      monsterId,
      variantId: resolvedVariantId,
    };

    setSaveData((prev) => ({
      ...prev,
      team: [...prev.team, newMember].sort((a, b) => a.slot - b.slot),
    }));

    showToast('Monstro adicionado à sua equipe!', 'success');
    return true;
  };

  const removeFromTeam = (slot: number) => {
    setSaveData((prev) => ({
      ...prev,
      team: prev.team.filter((m) => m.slot !== slot),
    }));
    showToast('Monstro removido da equipe.', 'info');
  };

  const updateTeamMember = (slot: number, updates: Partial<TeamMember>) => {
    setSaveData((prev) => ({
      ...prev,
      team: prev.team.map((m) => (m.slot === slot ? { ...m, ...updates } : m)),
    }));
    showToast('Equipe atualizada!', 'success');
  };

  const moveTeamMember = (sourceSlot: number, targetSlot: number) => {
    if (sourceSlot === targetSlot) return;

    setSaveData((prev) => {
      const sourceMember = prev.team.find((m) => m.slot === sourceSlot);
      if (!sourceMember) return prev;

      const targetMember = prev.team.find((m) => m.slot === targetSlot);

      const newTeam = prev.team.map((m) => {
        if (m.slot === sourceSlot) {
          return { ...m, slot: targetSlot };
        }
        if (targetMember && m.slot === targetSlot) {
          return { ...m, slot: sourceSlot };
        }
        return m;
      });

      newTeam.sort((a, b) => a.slot - b.slot);
      return { ...prev, team: newTeam };
    });

    showToast('Ordem da equipe atualizada!', 'info');
  };

  const toggleFavorite = (monsterId: string) => {
    setSaveData((prev) => {
      const isFav = prev.favorites.includes(monsterId);
      const nextFavs = isFav
        ? prev.favorites.filter((id) => id !== monsterId)
        : [...prev.favorites, monsterId];
      return { ...prev, favorites: nextFavs };
    });
  };

  const isFavorite = (monsterId: string) => saveData.favorites.includes(monsterId);

  const isInTeam = (monsterId: string) => saveData.team.some((m) => m.monsterId === monsterId);

  const exportBackup = () => {
    storageService.exportBackupFile(saveData);
    showToast('Backup do save exportado com sucesso!', 'success');
  };

  const importBackup = async (fileContent: string): Promise<boolean> => {
    try {
      const imported = storageService.parseBackupFile(fileContent);
      setSaveData(imported);
      showToast(`Save de "${imported.trainer.name}" restaurado com sucesso!`, 'success');
      return true;
    } catch (err: any) {
      showToast(err.message || 'Erro ao carregar o arquivo de backup.', 'error');
      return false;
    }
  };

  const resetAll = () => {
    const def = storageService.reset();
    setSaveData(def);
    showToast('Dados restaurados para os padrões iniciais!', 'info');
  };

  const startCleanGame = () => {
    const clean = storageService.createCleanSave();
    setSaveData(clean);
    showToast('Nova aventura iniciada com perfil e equipe limpos!', 'success');
  };

  return (
    <GameContext.Provider
      value={{
        trainer: saveData.trainer,
        team: saveData.team,
        favorites: saveData.favorites,
        lastSavedAt: saveData.savedAt,
        updateTrainer,
        addToTeam,
        removeFromTeam,
        updateTeamMember,
        moveTeamMember,
        toggleFavorite,
        isFavorite,
        isInTeam,
        exportBackup,
        importBackup,
        resetAll,
        startCleanGame,
        toasts,
        showToast,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = (): GameContextType => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame deve ser usado dentro de um GameProvider');
  }
  return context;
};
