import type {
  CandyReward,
  CandyRewardId,
  LevelChallenge,
  LevelMeta,
  MiniCandyVariant,
} from '../types';

export const CANDY_REWARDS: Record<CandyRewardId, CandyReward> = {
  caramelo: {
    id: 'caramelo',
    levelId: 1,
    name: 'Caramelo',
    article: 'un caramelo',
    accentBg: 'bg-strawberry-soft',
    accentText: 'text-strawberry-dark',
    accentBorder: 'border-strawberry',
  },
  paleta: {
    id: 'paleta',
    levelId: 2,
    name: 'Paleta',
    article: 'una paleta',
    accentBg: 'bg-butter-soft',
    accentText: 'text-butter-dark',
    accentBorder: 'border-butter',
  },
  gomita: {
    id: 'gomita',
    levelId: 3,
    name: 'Gomita',
    article: 'una gomita',
    accentBg: 'bg-mint-soft',
    accentText: 'text-mint-dark',
    accentBorder: 'border-mint',
  },
  bombon: {
    id: 'bombon',
    levelId: 4,
    name: 'Bombón',
    article: 'un bombón',
    accentBg: 'bg-strawberry-soft',
    accentText: 'text-strawberry-dark',
    accentBorder: 'border-strawberry',
  },
  chocolate: {
    id: 'chocolate',
    levelId: 5,
    name: 'Chocolate',
    article: 'un chocolate',
    accentBg: 'bg-cream-deep',
    accentText: 'text-cocoa',
    accentBorder: 'border-cocoa-soft',
  },
  galleta: {
    id: 'galleta',
    levelId: 6,
    name: 'Galleta',
    article: 'una galleta',
    accentBg: 'bg-butter-soft',
    accentText: 'text-butter-dark',
    accentBorder: 'border-butter',
  },
  chicle: {
    id: 'chicle',
    levelId: 7,
    name: 'Chicle',
    article: 'un chicle',
    accentBg: 'bg-sky-soft',
    accentText: 'text-sky-candy',
    accentBorder: 'border-sky-candy',
  },
};

export const REWARD_LIST: CandyReward[] = [
  CANDY_REWARDS.caramelo,
  CANDY_REWARDS.paleta,
  CANDY_REWARDS.gomita,
  CANDY_REWARDS.bombon,
  CANDY_REWARDS.chocolate,
  CANDY_REWARDS.galleta,
  CANDY_REWARDS.chicle,
];

export const LEVELS: LevelMeta[] = [
  {
    id: 1,
    title: 'Números del 30 al 40',
    shortTitle: 'Conoce 30–40',
    instruction: 'Escucha y aprende cada número del 30 al 40.',
    voiceIntro: 'Nivel uno. Escucha y aprende cada número del treinta al cuarenta.',
    rewardId: 'caramelo',
    stationColor: '#E85D75',
    stationShadow: '#C84059',
  },
  {
    id: 2,
    title: 'Remarca el número',
    shortTitle: 'Remarca',
    instruction: 'Remarca con tu dedo el número punteado.',
    voiceIntro: 'Nivel dos. Remarca con tu dedo el número punteado.',
    rewardId: 'paleta',
    stationColor: '#F6B93B',
    stationShadow: '#D4941A',
  },
  {
    id: 3,
    title: 'Dictado de dulces',
    shortTitle: 'Dictado 1',
    instruction: 'Escucha el número y elige la opción correcta.',
    voiceIntro: 'Nivel tres. Escucha el número y elige la opción correcta.',
    rewardId: 'gomita',
    stationColor: '#38A889',
    stationShadow: '#25846A',
  },
  {
    id: 4,
    title: 'Escribe lo que escuchas',
    shortTitle: 'Dictado 2',
    instruction: 'Escucha al osito y escribe el número con el teclado.',
    voiceIntro: 'Nivel cuatro. Escucha con atención y escribe el número con el teclado.',
    rewardId: 'bombon',
    stationColor: '#E07A5F',
    stationShadow: '#B95B42',
  },
  {
    id: 5,
    title: 'Compara colecciones',
    shortTitle: 'Compara',
    instruction: 'Cuenta los dulces y elige la bandeja correcta.',
    voiceIntro: 'Nivel cinco. Cuenta los dulces en cada bandeja y elige la cantidad correcta.',
    rewardId: 'chocolate',
    stationColor: '#8B5A47',
    stationShadow: '#643D2E',
  },
  {
    id: 6,
    title: 'Cuenta y escribe',
    shortTitle: 'Cuenta',
    instruction: 'Cuenta todos los dulces y escribe cuántos hay.',
    voiceIntro: 'Nivel seis. Cuenta los dulces de la bandeja y escribe cuántos hay.',
    rewardId: 'galleta',
    stationColor: '#7C5CB8',
    stationShadow: '#5E4193',
  },
  {
    id: 7,
    title: 'Secuencia numérica',
    shortTitle: 'Secuencia',
    instruction: 'Elige el número que falta en la fila.',
    voiceIntro: 'Nivel siete. Elige el número que falta para completar la fila.',
    rewardId: 'chicle',
    stationColor: '#4B9CE2',
    stationShadow: '#3276B3',
  },
];

const CANDY_VARIANTS: MiniCandyVariant[] = [
  'drop',
  'gummy',
  'swirl',
  'heart',
  'lemon',
  'bean',
];

const TRACE_COLORS = [
  '#E85D75',
  '#38A889',
  '#7C5CB8',
  '#E07A5F',
  '#4B9CE2',
  '#D4941A',
];

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function makeSmartDistractors(target: number, min = 1, max = 40): number[] {
  const candidates: number[] = [];

  // Reversed two-digit number (e.g., 12 -> 21, 23 -> 32, 13 -> 31)
  if (target >= 10 && target <= 39) {
    const tens = Math.floor(target / 10);
    const ones = target % 10;
    const rev = ones * 10 + tens;
    if (rev !== target && rev >= min && rev <= max) {
      candidates.push(rev);
    }
  }

  // Close neighbors
  const offsets = [1, -1, 2, -2, 3, -3, 10, -10, 4, -4];
  for (const offset of offsets) {
    const val = target + offset;
    if (val >= min && val <= max && val !== target && !candidates.includes(val)) {
      candidates.push(val);
    }
  }

  const picked: number[] = [];
  // Prefer reversed digit first if available for great learning value
  if (candidates.length > 0) {
    picked.push(candidates[0]);
  }
  const rest = shuffle(candidates.slice(1).filter((n) => Math.abs(n - target) <= 6));
  for (const n of rest) {
    if (picked.length >= 2) break;
    picked.push(n);
  }
  for (const n of candidates) {
    if (picked.length >= 2) break;
    if (!picked.includes(n)) picked.push(n);
  }

  return shuffle([target, picked[0], picked[1]]);
}

function makeSequenceDistractors(target: number, sequence: number[]): number[] {
  const forbidden = new Set(sequence);
  const candidates: number[] = [];
  const offsets = [-1, 1, -2, 2, -3, 3, 4, -4, 5, -5];
  for (const offset of offsets) {
    const val = target + offset;
    if (val >= 1 && val <= 40 && !forbidden.has(val) && !candidates.includes(val)) {
      candidates.push(val);
    }
  }
  const picked = shuffle(candidates.slice(0, 5)).slice(0, 2);
  while (picked.length < 2) {
    const fallback = Math.max(1, Math.min(40, target + (picked.length === 0 ? 1 : -1)));
    if (fallback !== target && !picked.includes(fallback)) picked.push(fallback);
    else break;
  }
  return shuffle([target, picked[0], picked[1]]);
}

export function generateLevelChallenges(levelId: number): LevelChallenge[] {
  switch (levelId) {
    case 1: {
      // Numbers 30 through 40 (11 cards so both 30 and 40 are covered clearly)
      return Array.from({ length: 11 }, (_, idx) => ({
        kind: 'intro' as const,
        id: `l1-${30 + idx}`,
        number: 30 + idx,
        candyVariant: CANDY_VARIANTS[idx % CANDY_VARIANTS.length],
      }));
    }

    case 2: {
      // 10 curated numbers covering EVERY digit 0-9 while reinforcing 1-40
      const targets = [12, 15, 24, 27, 30, 31, 36, 38, 39, 40];
      return targets.map((num, idx) => ({
        kind: 'trace' as const,
        id: `l2-${num}`,
        number: num,
        strokeColor: TRACE_COLORS[idx % TRACE_COLORS.length],
      }));
    }

    case 3: {
      // 10 dictation choices spanning 1-40 (including classic teen reversal & 30-40)
      const lowPool = shuffle([4, 7, 12, 13, 14, 15, 16, 18, 19]);
      const midPool = shuffle([21, 23, 24, 25, 27, 29]);
      const highPool = shuffle([30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40]);
      const targets = shuffle([
        12, // Classic recognizable example from prompt
        ...lowPool.filter((n) => n !== 12).slice(0, 2),
        ...midPool.slice(0, 2),
        ...highPool.slice(0, 5),
      ]);
      return targets.map((target, idx) => ({
        kind: 'dictation-choice' as const,
        id: `l3-${target}-${idx}`,
        target,
        options: makeSmartDistractors(target, 1, 40),
      }));
    }

    case 4: {
      // 10 dictation keyboard targets spanning 1-40 (no number shown on screen!)
      const lowPool = shuffle([8, 11, 13, 14, 15, 16, 17, 19]);
      const midPool = shuffle([20, 22, 24, 26, 28, 29]);
      const highPool = shuffle([30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40]);
      const targets = shuffle([
        ...lowPool.slice(0, 2),
        ...midPool.slice(0, 3),
        ...highPool.slice(0, 5),
      ]);
      return targets.map((target, idx) => ({
        kind: 'dictation-keyboard' as const,
        id: `l4-${target}-${idx}`,
        target,
      }));
    }

    case 5: {
      // Strict pedagogical rule: BOTH collections MUST be between 30 and 40,
      // and close in value (difference of 2, 3, or 4) so the child counts instead of guessing!
      const targets = shuffle([30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40]).slice(0, 10);
      return targets.map((target, idx) => {
        const diffOptions = shuffle([2, 3, 4]);
        let other = target;
        for (const d of diffOptions) {
          const candidates = shuffle([target + d, target - d]).filter(
            (n) => n >= 30 && n <= 40 && n !== target
          );
          if (candidates.length > 0) {
            other = candidates[0];
            break;
          }
        }
        return {
          kind: 'count-compare' as const,
          id: `l5-${target}-vs-${other}-${idx}`,
          target,
          other,
          targetOnLeft: Math.random() < 0.5,
          candyVariant: CANDY_VARIANTS[idx % CANDY_VARIANTS.length],
        };
      });
    }

    case 6: {
      // Count 1 collection and type with keyboard (focus on 14-40, heavy 30-40)
      const midPool = shuffle([14, 17, 21, 24, 26, 28]);
      const highPool = shuffle([30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40]);
      const targets = shuffle([...midPool.slice(0, 3), ...highPool.slice(0, 7)]);
      return targets.map((target, idx) => ({
        kind: 'count-keyboard' as const,
        id: `l6-${target}-${idx}`,
        target,
        candyVariant: CANDY_VARIANTS[(idx + 2) % CANDY_VARIANTS.length],
      }));
    }

    case 7: {
      // Complete 4-number sequence going by +1 within 1-40
      const startPool = shuffle([
        9, 13, 17, 21, 24, 27, 29, 30, 31, 32, 33, 34, 35, 36, 37,
      ]);
      const starts = [37, ...startPool.filter((s) => s !== 37).slice(0, 9)];
      return shuffle(starts).map((start, idx) => {
        const sequence = [start, start + 1, start + 2, start + 3];
        const missingIndex =
          start === 37 ? 2 : Math.floor(Math.random() * 4);
        const target = sequence[missingIndex];
        return {
          kind: 'sequence' as const,
          id: `l7-${start}-${missingIndex}-${idx}`,
          sequence,
          missingIndex,
          target,
          options: makeSequenceDistractors(target, sequence),
        };
      });
    }

    default:
      return [];
  }
}
