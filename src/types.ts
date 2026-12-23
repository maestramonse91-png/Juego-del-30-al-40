export type GameScreen = 'TITLE' | 'MAP' | 'PLAYING' | 'CANDY_BAG';

export type CandyRewardId =
  | 'caramelo'
  | 'paleta'
  | 'gomita'
  | 'bombon'
  | 'chocolate'
  | 'galleta'
  | 'chicle';

export type MiniCandyVariant =
  | 'drop'
  | 'gummy'
  | 'swirl'
  | 'heart'
  | 'lemon'
  | 'bean';

export interface CandyReward {
  id: CandyRewardId;
  levelId: number;
  name: string;
  article: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
}

export interface LevelMeta {
  id: number;
  title: string;
  shortTitle: string;
  instruction: string;
  voiceIntro: string;
  rewardId: CandyRewardId;
  stationColor: string;
  stationShadow: string;
}

export type LevelChallenge =
  | {
      kind: 'intro';
      id: string;
      number: number;
      candyVariant: MiniCandyVariant;
    }
  | {
      kind: 'trace';
      id: string;
      number: number;
      strokeColor: string;
    }
  | {
      kind: 'dictation-choice';
      id: string;
      target: number;
      options: number[];
    }
  | {
      kind: 'dictation-keyboard';
      id: string;
      target: number;
    }
  | {
      kind: 'count-compare';
      id: string;
      target: number;
      other: number;
      targetOnLeft: boolean;
      candyVariant: MiniCandyVariant;
    }
  | {
      kind: 'count-keyboard';
      id: string;
      target: number;
      candyVariant: MiniCandyVariant;
    }
  | {
      kind: 'sequence';
      id: string;
      sequence: number[];
      missingIndex: number;
      target: number;
      options: number[];
    };

export interface ProgressState {
  stars: number;
  unlockedLevel: number;
  completedLevels: number[];
  soundEnabled: boolean;
}
