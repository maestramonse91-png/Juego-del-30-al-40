import React from 'react';
import { Volume2 } from 'lucide-react';
import { getNumberNameEs } from '../../data/numbersEs';
import type { MiniCandyVariant } from '../../types';
import { MiniCandySvg } from '../CandySvgs';

interface Level1IntroProps {
  number: number;
  candyVariant: MiniCandyVariant;
  onSpeakNumber: () => void;
  onMarkLearned: () => void;
  alreadyLearned: boolean;
}

export const Level1Intro: React.FC<Level1IntroProps> = ({
  number,
  candyVariant,
  onSpeakNumber,
  onMarkLearned,
  alreadyLearned,
}) => {
  const tens = Math.floor(number / 10);
  const ones = number % 10;
  const word = getNumberNameEs(number);

  return (
    <div className="w-full max-w-3xl mx-auto px-3 sm:px-4 flex flex-col items-center gap-4">
      {/* Big candy card with number + spoken Spanish name */}
      <button
        type="button"
        onClick={() => {
          onSpeakNumber();
          if (!alreadyLearned) onMarkLearned();
        }}
        className="candy-btn w-full max-w-md bg-white border-4 border-strawberry/35 rounded-3xl p-5 sm:p-7 flex flex-col items-center gap-2 candy-shadow cursor-pointer hover:border-strawberry transition-colors"
        aria-label={`Número ${number}, ${word}. Toca para escuchar.`}
      >
        <div className="flex items-center gap-4">
          <span className="font-display font-bold text-7xl sm:text-8xl leading-none text-strawberry tabular-nums">
            {number}
          </span>
          <span className="w-12 h-12 rounded-2xl bg-strawberry-soft text-strawberry-dark flex items-center justify-center shrink-0">
            <Volume2 className="w-7 h-7" />
          </span>
        </div>

        <span className="font-display font-bold text-2xl sm:text-3xl text-cocoa mt-1">
          {word}
        </span>
      </button>

      {/* Visual candy grouping: rows of 10 + extra ones */}
      <div className="w-full bg-white/90 border-2 border-cream-deep rounded-3xl p-3.5 sm:p-4 candy-shadow flex flex-col gap-2.5">
        {Array.from({ length: tens }, (_, groupIdx) => (
          <div
            key={groupIdx}
            className="flex items-center justify-center flex-wrap gap-1 sm:gap-1.5 bg-cream rounded-2xl py-1.5 px-2"
          >
            {Array.from({ length: 10 }, (_, itemIdx) => (
              <MiniCandySvg
                key={itemIdx}
                variant={candyVariant}
                className={
                  candyVariant === 'gummy'
                    ? 'w-7 h-7 sm:w-10 sm:h-10 shrink-0'
                    : 'w-6 h-6 sm:w-8 sm:h-8 shrink-0'
                }
              />
            ))}
          </div>
        ))}

        {ones > 0 && (
          <div className="flex items-center justify-center flex-wrap gap-1 sm:gap-1.5 bg-butter-soft/70 rounded-2xl py-1.5 px-2">
            {Array.from({ length: ones }, (_, itemIdx) => (
              <MiniCandySvg
                key={itemIdx}
                variant={candyVariant}
                className={
                  candyVariant === 'gummy'
                    ? 'w-7 h-7 sm:w-10 sm:h-10 shrink-0'
                    : 'w-6 h-6 sm:w-8 sm:h-8 shrink-0'
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
