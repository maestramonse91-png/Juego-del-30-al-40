import React from 'react';
import { Volume2 } from 'lucide-react';

interface Level3DictationChoiceProps {
  options: number[];
  disabled: boolean;
  selectedOption: number | null;
  target: number;
  onReplay: () => void;
  onSelect: (option: number) => void;
}

export const Level3DictationChoice: React.FC<Level3DictationChoiceProps> = ({
  options,
  disabled,
  selectedOption,
  target,
  onReplay,
  onSelect,
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto px-3 sm:px-4 flex flex-col items-center gap-5 sm:gap-6">
      <button
        type="button"
        onClick={onReplay}
        className="candy-btn flex items-center gap-3 bg-white border-3 border-cream-deep rounded-3xl px-5 py-3.5 candy-shadow cursor-pointer hover:border-strawberry/50 transition-colors"
        aria-label="Escuchar el número dictado"
      >
        <img
          src="/src/assets/images/mascot_whisper_dictation_1798036630065.jpg"
          alt="Osito dictando un número"
          referrerPolicy="no-referrer"
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover bg-[#FFF8F0]"
        />
        <div className="flex flex-col items-start text-left">
          <span className="font-display font-bold text-lg sm:text-xl text-cocoa">
            Toca para escuchar
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-strawberry-dark mt-0.5">
            <Volume2 className="w-4 h-4" />
            Repetir número
          </span>
        </div>
      </button>

      <div className="w-full grid grid-cols-3 gap-3 sm:gap-5">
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
              className={`candy-btn min-h-[112px] sm:min-h-[138px] rounded-3xl border-4 font-display font-bold text-5xl sm:text-6xl tabular-nums flex items-center justify-center transition-all cursor-pointer disabled:cursor-default ${
                isCorrectPicked
                  ? 'bg-mint border-mint-dark text-white candy-shadow-mint scale-105'
                  : isWrongPicked
                    ? 'bg-strawberry-soft border-strawberry text-strawberry-dark animate-shake'
                    : 'bg-white hover:bg-butter-soft border-cream-deep hover:border-butter text-cocoa candy-shadow'
              }`}
              aria-label={`Opción ${opt}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
};
