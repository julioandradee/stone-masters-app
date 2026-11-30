export type ElementType =
  | 'Aço'
  | 'Água'
  | 'Dragão'
  | 'Elétrico'
  | 'Fada'
  | 'Fantasma'
  | 'Fogo'
  | 'Gelo'
  | 'Inseto'
  | 'Lutador'
  | 'Noturno'
  | 'Pedra'
  | 'Planta'
  | 'Psíquico'
  | 'Terra'
  | 'Venenoso'
  | 'Voador';

export interface MonsterStats {
  hp: number;
  atk: number;
  def: number;
  spAtk: number;
  spDef: number;
  spd: number;
}

export type MoveCategory = 'Físico' | 'Especial' | 'Suporte';

export interface MonsterMove {
  name: string;
  type: ElementType;
  category: MoveCategory;
  power?: number;
  accuracy: number;
  pp: number;
  description: string;
}

export interface MonsterEvolution {
  nextFormId?: string;
  nextFormName?: string;
  level?: number;
  condition?: string;
}

export interface MonsterLore {
  title: string;
  description: string;
  curiosities: string[];
}

export interface MonsterVariant {
  id: string;               // Ex: "028-A", "028-B", "036-A", "036-B"
  label: string;            // Ex: "Macho", "Fêmea", "Água Doce", "Água Salgada"
  gender?: 'M' | 'F' | 'M/F';
  subtitle?: string;        // Ex: "Gato do Mato", "Gato dos Vilarejos"
  types?: [ElementType] | [ElementType, ElementType];
  artwork: string;          // Ex: "./artworks/028-A.png"
  stats?: MonsterStats;
  abilities?: string[];
  description?: string;
}

export interface Monster {
  id: string;               // Ex: "001"
  number: number;           // 1
  name: string;             // "Fangh"
  subtitle?: string;        // "Filhote de Lobo"
  gender?: 'M' | 'F' | 'M/F';
  abilities?: string[];
  counterpartId?: string;   // ID do monstro contraparte de sexo (ex: '004' para '001')
  variants?: MonsterVariant[];
  types: [ElementType] | [ElementType, ElementType];
  stats: MonsterStats;
  firstAppearance?: string;
  lore: MonsterLore;
  artwork: string;          // "./artworks/001.png"
  evolution?: MonsterEvolution;
  habitats: string[];       // ID das localidades: ["floresta-sombria", "cidade-fazenda"]
  moves?: MonsterMove[];    // Até 4 golpes de combate
}

export type LocationType = 'cidade' | 'rota' | 'floresta' | 'caverna' | 'ilha' | 'vale' | 'costa';

export interface CatchableMonster {
  monsterId: string;
  encounterChance: number; // Porcentagem, ex: 35%
  levelRange: [number, number]; // Ex: [5, 12]
}

export interface LocationCharacter {
  id: string;
  name: string;
  role: string;            // Ex: "Ancião da Vila", "Ferreira Vulcânica"
  avatar: string;          // Emoji ou avatar
  dialogue: string;        // Frase ou pista de aventura
  description: string;     // História e relevância do personagem
}

export interface Landmark {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Location {
  id: string;
  name: string;
  region: string;
  type: LocationType;
  description: string;
  history: string;
  badgeColor?: string;
  landmarks: Landmark[];
  characters: LocationCharacter[];
  catchableMonsters: CatchableMonster[];
}

export interface CityOption {
  id: string;
  name: string;
  tagline: string;
  region: string;
}

export interface TeamMember {
  slot: number; // 1 a 6
  monsterId: string;
  variantId?: string; // ID da variação escolhida (ex: '028-A', '028-B', '031-A')
  nickname?: string;
  level?: number;
  customNotes?: string;
}

export interface TrainerProfile {
  name: string;
  gender: 'Treinador' | 'Treinadora' | 'Explorador(a)';
  originCityId: string;
  description: string;
  title: string; // Ex: "Mestre das Pedras", "Novato da Região"
  avatarId: string;
}

export interface SaveData {
  version: string;
  savedAt: string;
  trainer: TrainerProfile;
  team: TeamMember[];
  favorites: string[]; // Lista de monsterIds favoritados
}
