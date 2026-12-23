import React from 'react';
import { Volume2 } from 'lucide-react';
import { LifeCandyIcon } from './CandySvgs';

interface InstructionBarProps {
  text: string;
  onReplay: () => void;
  lives?: number;
  maxLives?: number;
  feedback?: { type: 'success' | 'retry' | 'next'; message: string } | null;
}

export const InstructionBar: React.FC<InstructionBarProps> = ({
  text,
  onReplay,
  lives,
  maxLives = 2,
  feedback,
}) => {
  return (
    <div className="w-full max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-2">
      <div className="flex items-center gap-2.5 sm:gap-3 bg-white/90 border-2 border-cream-deep rounded-2xl px-3 py-2.5 candy-shadow">
        <button
          type="button"
          onClick={onReplay}
          className="candy-btn candy-shadow-strawberry w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-strawberry hover:bg-strawberry-dark text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          aria-label="Volver a escuchar la indicación"
          title="Escuchar de nuevo"
        >
          <Volume2 className="w-6 h-6" />
        </button>

        <div className="flex-1 min-w-0">
          <p className="font-display font-semibold text-base sm:text-lg leading-snug text-cocoa">
            {text}
          </p>
        </div>

        {typeof lives === 'number' && (
          <div
            className="flex flex-col items-center shrink-0 pl-1"
            aria-label={`${lives} oportunidades restantes`}
          >
            <div className="flex items-center gap-1">
              {Array.from({ length: maxLives }, (_, i) => (
                <LifeCandyIcon key={i} active={i < lives} className="w-6 h-6" />
              ))}
            </div>
            <span className="text-[11px] font-bold text-cocoa-soft leading-none mt-0.5">
              Vidas
            </span>
          </div>
        )}
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-2.5 px-4 py-2 rounded-2xl text-center font-display font-bold text-lg sm:text-xl border-2 animate-pop ${
            feedback.type === 'success'
              ? 'bg-mint-soft text-mint-dark border-mint'
              : feedback.type === 'retry'
                ? 'bg-strawberry-soft text-strawberry-dark border-strawberry animate-shake'
                : 'bg-butter-soft text-cocoa border-butter'
          }`}
        >
          {feedback.message}
        </div>
      )}
    </div>
  );
};
