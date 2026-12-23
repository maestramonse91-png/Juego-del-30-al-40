import React, { useEffect } from 'react';
import { Delete, Check } from 'lucide-react';

interface NumericKeypadProps {
  value: string;
  onChange: (next: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  maxLength?: number;
  label?: string;
}

export const NumericKeypad: React.FC<NumericKeypadProps> = ({
  value,
  onChange,
  onSubmit,
  disabled = false,
  maxLength = 2,
  label = 'Tu número:',
}) => {
  const pressDigit = (d: string) => {
    if (disabled) return;
    if (value.length >= maxLength) return;
    onChange(value + d);
  };

  const pressBackspace = () => {
    if (disabled) return;
    onChange(value.slice(0, -1));
  };

  const handleSubmit = () => {
    if (disabled || value.length === 0) return;
    onSubmit();
  };

  // Also accept physical keyboard input seamlessly
  useEffect(() => {
    if (disabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        if (value.length < maxLength) onChange(value + e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        onChange(value.slice(0, -1));
      } else if (e.key === 'Enter' && value.length > 0) {
        e.preventDefault();
        onSubmit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [value, disabled, maxLength, onChange, onSubmit]);

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <div className="w-full max-w-xs mx-auto flex flex-col items-center gap-3">
      <div className="w-full bg-white border-3 border-cocoa/20 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 candy-shadow">
        <span className="text-sm font-bold text-cocoa-soft whitespace-nowrap">
          {label}
        </span>
        <div
          className="font-display font-bold text-4xl tracking-wider text-cocoa tabular-nums min-h-[44px] flex items-center justify-end flex-1"
          aria-live="polite"
        >
          {value || <span className="text-cocoa/25">__</span>}
        </div>
      </div>

      <div className="w-full grid grid-cols-3 gap-2.5">
        {keys.map((digit) => (
          <button
            key={digit}
            type="button"
            disabled={disabled}
            onClick={() => pressDigit(digit)}
            className="candy-btn candy-shadow-cocoa h-14 sm:h-15 rounded-2xl bg-white hover:bg-cream-deep border-2 border-cocoa/15 font-display font-bold text-2xl sm:text-3xl text-cocoa transition-colors disabled:opacity-50 cursor-pointer"
          >
            {digit}
          </button>
        ))}

        <button
          type="button"
          disabled={disabled || value.length === 0}
          onClick={pressBackspace}
          aria-label="Borrar último número"
          className="candy-btn candy-shadow-cocoa h-14 sm:h-15 rounded-2xl bg-strawberry-soft hover:bg-strawberry/25 border-2 border-strawberry/40 flex items-center justify-center text-strawberry-dark transition-colors disabled:opacity-40 cursor-pointer"
        >
          <Delete className="w-7 h-7" />
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={() => pressDigit('0')}
          className="candy-btn candy-shadow-cocoa h-14 sm:h-15 rounded-2xl bg-white hover:bg-cream-deep border-2 border-cocoa/15 font-display font-bold text-2xl sm:text-3xl text-cocoa transition-colors disabled:opacity-50 cursor-pointer"
        >
          0
        </button>

        <button
          type="button"
          disabled={disabled || value.length === 0}
          onClick={handleSubmit}
          aria-label="Comprobar respuesta"
          className="candy-btn candy-btn-mint candy-shadow-mint h-14 sm:h-15 rounded-2xl bg-mint hover:bg-mint-dark border-2 border-mint-dark flex items-center justify-center text-white transition-colors disabled:opacity-40 cursor-pointer"
        >
          <Check className="w-8 h-8 stroke-[3]" />
        </button>
      </div>
    </div>
  );
};
