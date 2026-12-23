import React, { useState, useEffect } from 'react';
import type { MiniCandyVariant } from '../../types';
import { MiniCandySvg } from '../CandySvgs';
import { playPop } from '../../utils/audio';

interface CandyTrayProps {
  count: number;
  variant: MiniCandyVariant;
  trayKey: string;
  soundEnabled: boolean;
  compact?: boolean;
  selected?: boolean;
  highlightState?: 'none' | 'correct' | 'wrong';
}

export const CandyTray: React.FC<CandyTrayProps> = ({
  count,
  variant,
  trayKey,
  soundEnabled,
  compact = false,
  highlightState = 'none',
}) => {
  const [marked, setMarked] = useState<Set<number>>(new Set());

  useEffect(() => {
    setMarked(new Set());
  }, [trayKey]);

  const toggleCandy = (index: number) => {
    playPop(soundEnabled);
    setMarked((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const borderClass =
    highlightState === 'correct'
      ? 'border-mint bg-mint-soft/70'
      : highlightState === 'wrong'
        ? 'border-strawberry bg-strawberry-soft/70'
        : 'border-cream-deep bg-white';

  const isGummy = variant === 'gummy';

  return (
    <div
      className={`w-full rounded-3xl border-3 ${borderClass} p-2.5 sm:p-3.5 candy-shadow transition-colors`}
    >
      <div
        className={`grid gap-1 sm:gap-1.5 justify-items-center ${
          compact
            ? isGummy
              ? 'grid-cols-6 sm:grid-cols-7'
              : 'grid-cols-6 sm:grid-cols-8'
            : isGummy
              ? 'grid-cols-5 sm:grid-cols-8'
              : 'grid-cols-6 sm:grid-cols-10'
        }`}
      >
        {Array.from({ length: count }, (_, idx) => {
          const isMarked = marked.has(idx);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => toggleCandy(idx)}
              className={`relative rounded-xl p-0.5 flex items-center justify-center transition-transform cursor-pointer ${
                isGummy
                  ? compact
                    ? 'w-11 h-11 sm:w-12 sm:h-12'
                    : 'w-12 h-12 sm:w-14 sm:h-14'
                  : compact
                    ? 'w-9 h-9 sm:w-10 sm:h-10'
                    : 'w-10 h-10 sm:w-11 sm:h-11'
              } ${
                isMarked
                  ? 'bg-butter-soft ring-2 ring-butter scale-95'
                  : 'hover:bg-cream'
              }`}
              aria-label={`Dulce ${idx + 1}${isMarked ? ' contado' : ''}`}
            >
              <MiniCandySvg
                variant={variant}
                className={`${
                  isGummy
                    ? compact
                      ? 'w-10 h-10 sm:w-11 sm:h-11'
                      : 'w-11 h-11 sm:w-12 sm:h-12'
                    : compact
                      ? 'w-7 h-7 sm:w-8 sm:h-8'
                      : 'w-8 h-8 sm:w-9 sm:h-9'
                } ${isMarked ? 'opacity-65' : ''}`}
              />
              {isMarked && (
                <span
                  className="absolute inset-0 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="w-3 h-3 rounded-full bg-mint border border-white shadow-sm" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {marked.size > 0 && (
        <div className="mt-2 flex justify-center">
          <button
            type="button"
            onClick={() => setMarked(new Set())}
            className="text-xs font-bold text-cocoa-soft hover:text-strawberry-dark cursor-pointer"
          >
            Limpiar marcas
          </button>
        </div>
      )}
    </div>
  );
};
