import React from 'react';
import { Volume2, VolumeX, Map } from 'lucide-react';
import { StarIcon } from './CandySvgs';

interface GameHudProps {
  stars: number;
  starPopKey: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  levelNumber?: number;
  questionIndex?: number;
  totalQuestions?: number;
  retryQueueCount?: number;
  onGoMap?: () => void;
  showMapButton?: boolean;
}

export const GameHud: React.FC<GameHudProps> = ({
  stars,
  starPopKey,
  soundEnabled,
  onToggleSound,
  levelNumber,
  questionIndex,
  totalQuestions,
  retryQueueCount = 0,
  onGoMap,
  showMapButton = false,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full bg-cream/95 backdrop-blur-sm border-b-2 border-cream-deep">
      <div className="max-w-5xl mx-auto px-3 sm:px-5 h-14 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {showMapButton && onGoMap ? (
            <button
              type="button"
              onClick={onGoMap}
              className="candy-btn candy-shadow-cocoa min-h-[40px] px-3 rounded-xl bg-white border-2 border-cocoa/15 flex items-center gap-1.5 text-cocoa font-display font-semibold text-sm hover:bg-cream-deep transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Volver al mapa"
            >
              <Map className="w-4 h-4 text-strawberry" />
              <span>Mapa</span>
            </button>
          ) : (
            <span className="font-display font-bold text-base sm:text-lg text-cocoa whitespace-nowrap shrink-0 truncate">
              La Dulcería
            </span>
          )}

          {typeof levelNumber === 'number' &&
            typeof questionIndex === 'number' &&
            typeof totalQuestions === 'number' && (
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-cocoa-soft tabular-nums whitespace-nowrap shrink-0 pl-1">
                <span>Nivel {levelNumber}</span>
                <span aria-hidden="true">·</span>
                <span className="text-cocoa">
                  {Math.min(questionIndex + 1, totalQuestions)}/{totalQuestions}
                </span>
                {retryQueueCount > 0 && (
                  <span className="hidden sm:inline text-strawberry-dark">
                    · +{retryQueueCount} repaso
                  </span>
                )}
              </div>
            )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div
            key={starPopKey}
            className="flex items-center gap-1.5 min-h-[40px] px-3 rounded-xl bg-butter-soft border-2 border-butter/60 font-display font-bold text-cocoa tabular-nums animate-pop"
            aria-label={`Tienes ${stars} estrellitas`}
          >
            <StarIcon className="w-5 h-5" />
            <span className="text-base sm:text-lg leading-none">{stars}</span>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            className="candy-btn candy-shadow-cocoa w-10 h-10 rounded-xl bg-white border-2 border-cocoa/15 flex items-center justify-center text-cocoa hover:bg-cream-deep transition-colors shrink-0 cursor-pointer"
            aria-label={soundEnabled ? 'Silenciar voz' : 'Activar voz'}
            title={soundEnabled ? 'Silenciar' : 'Activar sonido'}
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 text-mint-dark" />
            ) : (
              <VolumeX className="w-5 h-5 text-cocoa-soft" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
