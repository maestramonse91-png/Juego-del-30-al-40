import React from 'react';
import { getNumberNameEs } from '../../data/numbersEs';
import { TraceCanvas } from '../TraceCanvas';

interface Level2TraceProps {
  number: number;
  strokeColor: string;
  disabled: boolean;
  onEvaluate: (coverage: number) => void;
}

export const Level2Trace: React.FC<Level2TraceProps> = ({
  number,
  strokeColor,
  disabled,
  onEvaluate,
}) => {
  return (
    <div className="w-full max-w-xl mx-auto px-3 sm:px-4 flex flex-col items-center gap-3">
      <div className="text-center">
        <span className="font-display font-bold text-2xl sm:text-3xl text-cocoa">
          {getNumberNameEs(number)}
        </span>
      </div>

      <TraceCanvas
        key={`trace-${number}`}
        number={number}
        strokeColor={strokeColor}
        disabled={disabled}
        onEvaluate={onEvaluate}
      />
    </div>
  );
};
