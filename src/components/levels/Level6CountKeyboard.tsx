import React from 'react';
import type { MiniCandyVariant } from '../../types';
import { CandyTray } from './CandyTray';
import { NumericKeypad } from '../NumericKeypad';

interface Level6CountKeyboardProps {
  challengeId: string;
  count: number;
  variant: MiniCandyVariant;
  soundEnabled: boolean;
  inputValue: string;
  disabled: boolean;
  onInputChange: (next: string) => void;
  onSubmit: () => void;
}

export const Level6CountKeyboard: React.FC<Level6CountKeyboardProps> = ({
  challengeId,
  count,
  variant,
  soundEnabled,
  inputValue,
  disabled,
  onInputChange,
  onSubmit,
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-4 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-5">
      <div className="w-full lg:flex-1 flex flex-col gap-2">
        <CandyTray
          count={count}
          variant={variant}
          trayKey={challengeId}
          soundEnabled={soundEnabled}
        />
        <p className="text-xs sm:text-sm font-bold text-cocoa-soft text-center">
          Toca cada dulce si quieres marcarlo al contar
        </p>
      </div>

      <div className="w-full lg:w-auto shrink-0">
        <NumericKeypad
          value={inputValue}
          onChange={onInputChange}
          onSubmit={onSubmit}
          disabled={disabled}
          label="¿Cuántos?"
        />
      </div>
    </div>
  );
};
