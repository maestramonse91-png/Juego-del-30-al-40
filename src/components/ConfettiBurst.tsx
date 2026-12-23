import React, { useMemo } from 'react';

const COLORS = ['#E85D75', '#F6B93B', '#38A889', '#4B9CE2', '#9B7EDE', '#F8A5B5'];

export const ConfettiBurst: React.FC<{ active: boolean; count?: number }> = ({
  active,
  count = 38,
}) => {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        color: COLORS[i % COLORS.length],
        size: 8 + Math.random() * 8,
        delay: `${Math.random() * 0.7}s`,
        duration: `${2.2 + Math.random() * 1.6}s`,
        isCircle: i % 2 === 0,
      })),
    [count]
  );

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[80]" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: p.isCircle ? `${p.size}px` : `${p.size * 0.55}px`,
            backgroundColor: p.color,
            borderRadius: p.isCircle ? '9999px' : '3px',
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
};
