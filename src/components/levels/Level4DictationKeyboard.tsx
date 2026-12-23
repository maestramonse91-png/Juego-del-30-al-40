import React from 'react';
import { Volume2 } from 'lucide-react';
import { NumericKeypad } from '../NumericKeypad';

interface Level4DictationKeyboardProps {
  inputValue: string;
  disabled: boolean;
  onReplay: () => void;
  onInputChange: (next: string) => void;
  onSubmit: () => void;
}

/**
 * IMPORTANT: By design requirement, NO target number or written number name
 * appears on screen — only the cute bear illustration giving the dictation!
 */
export const Level4DictationKeyboard: React.FC<Level4DictationKeyboardProps> = ({
  inputValue,
  disabled,
  onReplay,
  onInputChange,
  onSubmit,
}) => {
  return (
    <div className="w-full max-w-2xl mx-auto px-3 sm:px-4 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8">
      {/* Only the adorable character drawing giving the voice indication */}
      <button
        type="button"
        onClick={onReplay}
        className="candy-btn relative flex flex-col items-center cursor-pointer group shrink-0"
        aria-label="Escuchar al osito para escribir el número"
      >
        <div className="relative">
          <span
            className="absolute -inset-2 rounded-[2rem] border-4 border-strawberry/30 animate-sound-pulse pointer-events-none"
            aria-hidden="true"
          />
          <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-3xl overflow-hidden border-4 border-white bg-[#FFF8F0] candy-shadow">
            <img
              src="/src/assets/images/mascot_whisper_dictation_1798036630065.jpg"
              alt="Osito diciendo un número en voz alta"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="absolute -bottom-3 -right-2 w-12 h-12 rounded-2xl bg-strawberry text-white border-3 border-white flex items-center justify-center candy-shadow-strawberry">
            <Volume2 className="w-6 h-6" />
          </span>
        </div>
        <span className="mt-4 font-display font-bold text-base text-strawberry-dark">
          Toca para repetir
        </span>
      </button>

      <NumericKeypad
        value={inputValue}
        onChange={onInputChange}
        onSubmit={onSubmit}
        disabled={disabled}
        label="Escribe:"
      />
    </div>
  );
};
