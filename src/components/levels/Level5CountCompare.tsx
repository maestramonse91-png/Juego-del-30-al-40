import React from 'react';
import { Check } from 'lucide-react';
import type { MiniCandyVariant } from '../../types';
import { getNumberNameEs } from '../../data/numbersEs';
import { CandyTray } from './CandyTray';

interface Level5CountCompareProps {
  challengeId: string;
  target: number;
  other: number;
  targetOnLeft: boolean;
  candyVariant: MiniCandyVariant;
  soundEnabled: boolean;
  disabled: boolean;
  pickedSide: 'left' | 'right' | null;
  onChoose: (side: 'left' | 'right', count: number) => void;
}

export const Level5CountCompare: React.FC<Level5CountCompareProps> = ({
  challengeId,
  target,
  other,
  targetOnLeft,
  candyVariant,
  soundEnabled,
  disabled,
  pickedSide,
  onChoose,
}) => {
  const leftCount = targetOnLeft ? target : other;
  const rightCount = targetOnLeft ? other : target;

  const getHighlight = (side: 'left' | 'right', count: number) => {
    if (pickedSide !== side) return 'none';
    return count === target ? 'correct' : 'wrong';
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-4 flex flex-col items-center gap-3">
      <div className="bg-butter-soft border-2 border-butter/70 rounded-2xl px-5 py-2 text-center candy-shadow">
        <span className="font-display font-bold text-lg sm:text-xl text-cocoa">
          Busca la bandeja con{' '}
          <span className="text-3xl sm:text-4xl text-strawberry-dark tabular-nums mx-1">
            {target}
          </span>{' '}
          dulces ({getNumberNameEs(target)})
        </span>
      </div>

      <p className="text-xs sm:text-sm font-bold text-cocoa-soft text-center">
        Toca cada dulce para marcarlo mientras cuentas
      </p>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Bandeja 1 */}
        <div className="flex flex-col gap-2.5">
          <CandyTray
            count={leftCount}
            variant={candyVariant}
            trayKey={`${challengeId}-left`}
            soundEnabled={soundEnabled}
            compact
            highlightState={getHighlight('left', leftCount)}
          />
          <button
            type="button"
            disabled={disabled}
            onClick={() => onChoose('left', leftCount)}
            className={`candy-btn min-h-[52px] rounded-2xl border-2 font-display font-bold text-lg flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 ${
              pickedSide === 'left' && leftCount === target
                ? 'bg-mint border-mint-dark text-white candy-shadow-mint'
                : pickedSide === 'left'
                  ? 'bg-strawberry-soft border-strawberry text-strawberry-dark'
                  : 'bg-white hover:bg-butter-soft border-cocoa/20 text-cocoa candy-shadow-cocoa'
            }`}
          >
            <Check className="w-5 h-5 stroke-[3]" />
            <span>Elegir bandeja 1</span>
          </button>
        </div>

        {/* Bandeja 2 */}
        <div className="flex flex-col gap-2.5">
          <CandyTray
            count={rightCount}
            variant={candyVariant}
            trayKey={`${challengeId}-right`}
            soundEnabled={soundEnabled}
            compact
            highlightState={getHighlight('right', rightCount)}
          />
          <button
            type="button"
            disabled={disabled}
            onClick={() => onChoose('right', rightCount)}
            className={`candy-btn min-h-[52px] rounded-2xl border-2 font-display font-bold text-lg flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 ${
              pickedSide === 'right' && rightCount === target
                ? 'bg-mint border-mint-dark text-white candy-shadow-mint'
                : pickedSide === 'right'
                  ? 'bg-strawberry-soft border-strawberry text-strawberry-dark'
                  : 'bg-white hover:bg-butter-soft border-cocoa/20 text-cocoa candy-shadow-cocoa'
            }`}
          >
            <Check className="w-5 h-5 stroke-[3]" />
            <span>Elegir bandeja 2</span>
          </button>
        </div>
      </div>
    </div>
  );
};
