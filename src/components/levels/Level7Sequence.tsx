import React from 'react';

interface Level7SequenceProps {
  sequence: number[];
  missingIndex: number;
  options: number[];
  target: number;
  disabled: boolean;
  selectedOption: number | null;
  solved: boolean;
  onSelect: (option: number) => void;
}

export const Level7Sequence: React.FC<Level7SequenceProps> = ({
  sequence,
  missingIndex,
  options,
  target,
  disabled,
  selectedOption,
  solved,
  onSelect,
}) => {
  return (
    <div className="w-full max-w-3xl mx-auto px-3 sm:px-4 flex flex-col items-center gap-6 sm:gap-8">
      {/* Candy train sequence */}
      <div className="w-full grid grid-cols-4 gap-2 sm:gap-4 items-center justify-items-center bg-white/90 border-3 border-cream-deep rounded-3xl p-3 sm:p-6 candy-shadow">
        {sequence.map((num, idx) => {
          const isMissing = idx === missingIndex;
          return (
            <div
              key={idx}
              className={`w-full aspect-square max-w-[116px] rounded-2xl sm:rounded-3xl border-4 flex items-center justify-center font-display font-bold text-3xl sm:text-5xl tabular-nums transition-all ${
                isMissing && !solved
                  ? 'bg-butter-soft border-dashed border-strawberry text-strawberry'
                  : isMissing && solved
                    ? 'bg-mint border-mint-dark text-white animate-pop'
                    : 'bg-cream border-cream-deep text-cocoa'
              }`}
              aria-label={
                isMissing && !solved
                  ? 'Número que falta'
                  : `Número ${num}`
              }
            >
              {isMissing && !solved ? '?' : num}
            </div>
          );
        })}
      </div>

      {/* 3 big answer choices */}
      <div className="w-full max-w-xl grid grid-cols-3 gap-3 sm:gap-5">
        {options.map((opt) => {
          const isPicked = selectedOption === opt;
          const isCorrectPicked = isPicked && opt === target;
          const isWrongPicked = isPicked && opt !== target;

          return (
            <button
              key={opt}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(opt)}
              className={`candy-btn min-h-[100px] sm:min-h-[124px] rounded-3xl border-4 font-display font-bold text-4xl sm:text-5xl tabular-nums flex items-center justify-center transition-all cursor-pointer disabled:cursor-default ${
                isCorrectPicked
                  ? 'bg-mint border-mint-dark text-white candy-shadow-mint scale-105'
                  : isWrongPicked
                    ? 'bg-strawberry-soft border-strawberry text-strawberry-dark animate-shake'
                    : 'bg-white hover:bg-sky-soft border-cream-deep hover:border-sky-candy text-cocoa candy-shadow'
              }`}
              aria-label={`Elegir ${opt}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
};
