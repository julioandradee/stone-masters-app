export interface LineageEntry {
  monsterId: string;
  variantId?: string;
}

const LINEAR_LINEAGES: Array<[number, number]> = [
  [1, 3],
  [4, 6],
  [7, 9],
  [10, 12],
  [13, 15],
  [16, 17],
  [18, 20],
  [21, 23],
  [24, 25],
  [26, 27],
  [34, 35],
  [39, 41],
  [42, 43],
  [44, 46],
  [47, 48],
  [49, 51],
  [52, 54],
  [55, 56],
  [57, 58],
  [59, 61],
  [66, 67],
  [68, 69],
  [73, 74],
  [76, 78],
  [80, 81],
  [82, 83],
  [84, 86],
  [87, 89],
  [90, 91],
  [92, 93],
  [94, 96],
  [100, 102],
  [103, 104],
  [111, 112],
  [114, 116],
  [117, 119],
  [120, 121],
  [122, 124],
  [125, 127],
  [128, 130],
  [131, 132],
  [133, 134],
  [135, 137],
  [138, 140],
  [141, 142],
  [143, 145],
  [146, 148],
  [149, 151],
  [152, 154],
  [155, 156],
  [157, 159],
  [160, 162],
  [163, 165],
  [167, 168],
];

const formatId = (num: number): string => String(num).padStart(3, '0');

const LINEAR_BY_ID: Record<string, LineageEntry[]> = {};
for (const [start, end] of LINEAR_LINEAGES) {
  const entries: LineageEntry[] = [];
  for (let n = start; n <= end; n++) {
    entries.push({ monsterId: formatId(n) });
  }
  for (const entry of entries) {
    LINEAR_BY_ID[entry.monsterId] = entries;
  }
}

interface VariantSplitConfig {
  baseId: string;
  variantA: string;
  evoA: string;
  variantB: string;
  evoB: string;
}

const VARIANT_SPLIT_FAMILIES: VariantSplitConfig[] = [
  // 28-30: Kittyn (M -> Furia, F -> Braza)
  { baseId: '028', variantA: '028-A', evoA: '029', variantB: '028-B', evoB: '030' },
  // 31-33: Keroh (M -> Fluiroh, F -> Kerah)
  { baseId: '031', variantA: '031-A', evoA: '032', variantB: '031-B', evoB: '033' },
  // 36-38: Jatto (Água Doce -> Burchell, Água Salgada -> Torpedo)
  { baseId: '036', variantA: '036-A', evoA: '037', variantB: '036-B', evoB: '038' },
  // 70-72: Wolly (M -> Boltz, F -> Nana)
  { baseId: '070', variantA: '070-A', evoA: '071', variantB: '070-B', evoB: '072' },
];

function resolveVariantSplit(monsterId: string, variantId?: string): LineageEntry[] | null {
  for (const fam of VARIANT_SPLIT_FAMILIES) {
    if (monsterId === fam.baseId) {
      const isB = variantId === fam.variantB;
      return [
        { monsterId: fam.baseId, variantId: isB ? fam.variantB : fam.variantA },
        { monsterId: isB ? fam.evoB : fam.evoA },
      ];
    }
    if (monsterId === fam.evoA) {
      return [
        { monsterId: fam.baseId, variantId: fam.variantA },
        { monsterId: fam.evoA },
      ];
    }
    if (monsterId === fam.evoB) {
      return [
        { monsterId: fam.baseId, variantId: fam.variantB },
        { monsterId: fam.evoB },
      ];
    }
  }
  return null;
}

/**
 * Resolve todos os estágios e ramificações possíveis na linhagem de um monstro,
 * considerando sexo, variantes e evoluções ramificadas.
 */
export function getMonsterLineage(monsterId: string, variantId?: string): LineageEntry[] {
  const splitEntries = resolveVariantSplit(monsterId, variantId);
  if (splitEntries) {
    return splitEntries;
  }

  // 62-65: Candy -> Sonho -> Nappolithai | Cannela
  if (monsterId === '062' || monsterId === '063') {
    return [
      { monsterId: '062' },
      { monsterId: '063' },
      { monsterId: '064' },
      { monsterId: '065' },
    ];
  }
  if (monsterId === '064') {
    return [{ monsterId: '062' }, { monsterId: '063' }, { monsterId: '064' }];
  }
  if (monsterId === '065') {
    return [{ monsterId: '062' }, { monsterId: '063' }, { monsterId: '065' }];
  }

  // 97-99: Lio (M/F) -> Leonna (F) | Leonnidus (M)
  if (monsterId === '097') {
    return [{ monsterId: '097' }, { monsterId: '098' }, { monsterId: '099' }];
  }
  if (monsterId === '098') {
    return [{ monsterId: '097' }, { monsterId: '098' }];
  }
  if (monsterId === '099') {
    return [{ monsterId: '097' }, { monsterId: '099' }];
  }

  // 105-110: Fommy -> Savah (M/F operária, não evolui mais) | Savah Recruta (M) -> Tuccan (M) | Savah Real (F) -> Tuccan Real (F)
  if (monsterId === '105') {
    return [
      { monsterId: '105' },
      { monsterId: '106' },
      { monsterId: '107' },
      { monsterId: '108' },
      { monsterId: '109' },
      { monsterId: '110' },
    ];
  }
  if (monsterId === '106') {
    return [
      { monsterId: '105' },
      { monsterId: '106', variantId: variantId === '106-B' ? '106-B' : '106-A' },
    ];
  }
  if (monsterId === '107' || monsterId === '108') {
    return [{ monsterId: '105' }, { monsterId: '107' }, { monsterId: '108' }];
  }
  if (monsterId === '109' || monsterId === '110') {
    return [{ monsterId: '105' }, { monsterId: '109' }, { monsterId: '110' }];
  }

  return LINEAR_BY_ID[monsterId] || [{ monsterId }];
}
