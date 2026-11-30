import { SaveData, TrainerProfile, TeamMember } from '../types';

const STORAGE_KEY = 'stone_masters_save_v1';

export const DEFAULT_TRAINER: TrainerProfile = {
  name: 'Kael',
  gender: 'Treinador',
  originCityId: 'cidade-fazenda',
  description: 'Aventureiro apaixonado por espécies selvagens e mistérios arcanos. Busca se tornar o maior Stone Master da Região de Joia.',
  title: 'Guardião de Joia',
  avatarId: 'avatar-1',
};

export const DEFAULT_TEAM: TeamMember[] = [
  { slot: 1, monsterId: '001', nickname: 'Fangh', level: 12, customNotes: 'Meu primeiro parceiro em Cidade-Fazenda.' },
  { slot: 2, monsterId: '002', nickname: 'Coggu', level: 14, customNotes: 'Capturado nas encostas da Ilha Caldeira.' },
  { slot: 3, monsterId: '003', nickname: 'Biko', level: 10, customNotes: 'Sentinela veloz e dócil.' },
  { slot: 4, monsterId: '004', nickname: 'Larveta', level: 8, customNotes: 'Tecelã mágica brilhante.' },
  { slot: 5, monsterId: '005', nickname: 'Caska', level: 7, customNotes: 'Em fase de casulo e fortalecimento.' },
];

export const DEFAULT_FAVORITES: string[] = ['001', '002', '003', '004', '005', '006'];

export const storageService = {
  loadSave(): SaveData {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as SaveData;
        if (parsed.trainer && parsed.team) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Erro ao carregar save local, usando padrões:', e);
    }

    const defaultSave: SaveData = {
      version: '1.0.0',
      savedAt: new Date().toISOString(),
      trainer: DEFAULT_TRAINER,
      team: DEFAULT_TEAM,
      favorites: DEFAULT_FAVORITES,
    };
    storageService.saveToStorage(defaultSave);
    return defaultSave;
  },

  saveToStorage(data: SaveData): void {
    try {
      const updated = {
        ...data,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Falha ao gravar save localmente:', e);
    }
  },

  exportBackupFile(data: SaveData): void {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateFormatted = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `stone-masters-save-${data.trainer.name || 'treinador'}-${dateFormatted}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  parseBackupFile(content: string): SaveData {
    const parsed = JSON.parse(content);
    if (!parsed.trainer || typeof parsed.trainer.name !== 'string') {
      throw new Error('Arquivo de save inválido: perfil do treinador ausente.');
    }
    if (!Array.isArray(parsed.team)) {
      throw new Error('Arquivo de save inválido: lista de equipe corrompida.');
    }
    return {
      version: parsed.version || '1.0.0',
      savedAt: parsed.savedAt || new Date().toISOString(),
      trainer: {
        name: parsed.trainer.name || 'Treinador',
        gender: parsed.trainer.gender || 'Treinador',
        originCityId: parsed.trainer.originCityId || 'cidade-fazenda',
        description: parsed.trainer.description || '',
        title: parsed.trainer.title || 'Guardião de Joia',
        avatarId: parsed.trainer.avatarId || 'avatar-1',
      },
      team: parsed.team.slice(0, 6),
      favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
    };
  },

  reset(): SaveData {
    localStorage.removeItem(STORAGE_KEY);
    return storageService.loadSave();
  },

  createCleanSave(): SaveData {
    const cleanSave: SaveData = {
      version: '1.0.0',
      savedAt: new Date().toISOString(),
      trainer: {
        name: 'Treinador',
        gender: 'Treinador',
        originCityId: 'cidade-fazenda',
        description: '',
        title: 'Guardião Novato',
        avatarId: 'avatar-1',
      },
      team: [],
      favorites: [],
    };
    storageService.saveToStorage(cleanSave);
    return cleanSave;
  }
};
