import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface LevelNavFooterProps {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  prevLabel?: string;
  nextLabel?: string;
}

export const LevelNavFooter: React.FC<LevelNavFooterProps> = ({
  onPrev,
  onNext,
  canPrev,
  canNext,
  prevLabel = 'Retroceder',
  nextLabel = 'Avanzar',
}) => {
  return (
    <div className="w-full max-w-3xl mx-auto px-3 sm:px-4 pt-3 pb-5 flex items-center justify-between gap-3 mt-auto">
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        className="candy-btn candy-shadow-cocoa min-h-[48px] px-4 sm:px-5 rounded-2xl bg-white border-2 border-cocoa/15 font-display font-bold text-base text-cocoa flex items-center gap-1.5 hover:bg-cream-deep transition-colors disabled:opacity-35 cursor-pointer whitespace-nowrap"
      >
        <ChevronLeft className="w-5 h-5" />
        <span>{prevLabel}</span>
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        className="candy-btn candy-btn-butter candy-shadow-butter min-h-[48px] px-4 sm:px-5 rounded-2xl bg-butter border-2 border-butter-dark font-display font-bold text-base text-cocoa flex items-center gap-1.5 hover:brightness-105 transition-all disabled:opacity-35 cursor-pointer whitespace-nowrap"
      >
        <span>{nextLabel}</span>
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};
