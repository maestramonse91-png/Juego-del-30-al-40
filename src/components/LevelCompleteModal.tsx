import React from 'react';
import { ArrowRight, Map, Gift } from 'lucide-react';
import type { CandyReward } from '../types';
import { CandyRewardSvg, StarIcon } from './CandySvgs';
import { ConfettiBurst } from './ConfettiBurst';

interface LevelCompleteModalProps {
  levelId: number;
  levelTitle: string;
  reward: CandyReward;
  starsEarnedThisLevel: number;
  hasNextLevel: boolean;
  allLevelsCompleted: boolean;
  onNextLevel: () => void;
  onBackToMap: () => void;
  onOpenBag: () => void;
}

export const LevelCompleteModal: React.FC<LevelCompleteModalProps> = ({
  levelId,
  levelTitle,
  reward,
  starsEarnedThisLevel,
  hasNextLevel,
  allLevelsCompleted,
  onNextLevel,
  onBackToMap,
  onOpenBag,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-cocoa/45 backdrop-blur-sm flex items-center justify-center p-4">
      <ConfettiBurst active count={34} />

      <div className="w-full max-w-md bg-cream border-4 border-white rounded-3xl p-6 sm:p-7 text-center candy-shadow animate-pop relative">
        <div className="text-sm font-bold text-strawberry-dark">
          Nivel {levelId} completado
        </div>

        <h2 className="font-display font-bold text-3xl text-cocoa mt-1">
          ¡Excelente trabajo!
        </h2>
        <p className="text-sm font-bold text-cocoa-soft mt-1">{levelTitle}</p>

        {/* Reward candy showcase */}
        <div
          className={`mt-5 rounded-3xl border-3 ${reward.accentBorder}/50 ${reward.accentBg} py-5 px-4 flex flex-col items-center`}
        >
          <div className="animate-star-burst">
            <div className="animate-float">
              <CandyRewardSvg id={reward.id} className="w-28 h-28 sm:w-32 sm:h-32 drop-shadow-sm" />
            </div>
          </div>
          <p className="font-display font-bold text-xl text-cocoa mt-2">
            ¡Ganaste {reward.article}!
          </p>
          <div className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-cocoa-soft tabular-nums">
            <StarIcon className="w-5 h-5" />
            <span>+{starsEarnedThisLevel} estrellitas</span>
          </div>
        </div>

        {/* Choice: advance to next level OR go back to map */}
        <div className="mt-6 flex flex-col gap-3">
          {allLevelsCompleted ? (
            <button
              type="button"
              onClick={onOpenBag}
              className="candy-btn candy-btn-strawberry candy-shadow-strawberry w-full min-h-[56px] rounded-2xl bg-strawberry hover:bg-strawberry-dark text-white font-display font-bold text-xl flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <Gift className="w-6 h-6" />
              <span>Abrir bolsita de dulces</span>
            </button>
          ) : (
            hasNextLevel && (
              <button
                type="button"
                onClick={onNextLevel}
                className="candy-btn candy-btn-mint candy-shadow-mint w-full min-h-[56px] rounded-2xl bg-mint hover:bg-mint-dark text-white font-display font-bold text-xl flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Ir al Nivel {levelId + 1}</span>
                <ArrowRight className="w-6 h-6" />
              </button>
            )
          )}

          <button
            type="button"
            onClick={onBackToMap}
            className="candy-btn candy-shadow-cocoa w-full min-h-[50px] rounded-2xl bg-white hover:bg-cream-deep border-2 border-cocoa/15 text-cocoa font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <Map className="w-5 h-5 text-cocoa-soft" />
            <span>Volver al mapa</span>
          </button>
        </div>
      </div>
    </div>
  );
};
