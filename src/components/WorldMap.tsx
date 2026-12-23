import React from 'react';
import { Lock, Check, Gift, RotateCcw } from 'lucide-react';
import { CANDY_REWARDS, LEVELS, REWARD_LIST } from '../data/gameConfig';
import { CandyRewardSvg, StarIcon } from './CandySvgs';

interface WorldMapProps {
  unlockedLevel: number;
  completedLevels: number[];
  stars: number;
  onSelectLevel: (levelId: number) => void;
  onOpenBag: () => void;
  onResetProgress: () => void;
}

// Winding stepping-stone coordinates for desktop panoramic map (% inside container)
const DESKTOP_POSITIONS: Array<{ x: number; y: number }> = [
  { x: 11, y: 74 },
  { x: 25, y: 44 },
  { x: 39, y: 72 },
  { x: 52, y: 39 },
  { x: 66, y: 69 },
  { x: 79, y: 36 },
  { x: 90, y: 64 },
];

export const WorldMap: React.FC<WorldMapProps> = ({
  unlockedLevel,
  completedLevels,
  stars,
  onSelectLevel,
  onOpenBag,
  onResetProgress,
}) => {
  const allCompleted = completedLevels.length === 7;
  const activeMascotLevel =
    allCompleted ? 7 : Math.min(unlockedLevel, 7);

  // Build smooth SVG curve path connecting desktop stations
  const svgPath = DESKTOP_POSITIONS.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x * 10} ${pt.y * 5.2}`;
    const prev = DESKTOP_POSITIONS[i - 1];
    const cx = ((prev.x + pt.x) / 2) * 10;
    return `${acc} Q ${cx} ${(prev.y < pt.y ? prev.y - 6 : prev.y + 6) * 5.2}, ${pt.x * 10} ${pt.y * 5.2}`;
  }, '');

  return (
    <div className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-5">
      {/* Top heading + candy collection strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/85 border-2 border-cream-deep rounded-3xl px-4 py-3.5 candy-shadow">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-cocoa leading-tight">
            Mapa de la Dulcería
          </h1>
          <p className="text-sm sm:text-base font-bold text-cocoa-soft mt-0.5">
            {allCompleted
              ? '¡Completaste todos los niveles! Abre tu bolsita de dulces.'
              : `Elige el Nivel ${activeMascotLevel} para continuar tu aventura.`}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenBag}
          className={`candy-btn min-h-[50px] px-4 rounded-2xl border-2 flex items-center gap-2.5 font-display font-bold text-sm sm:text-base cursor-pointer whitespace-nowrap shrink-0 transition-all ${
            allCompleted
              ? 'candy-btn-strawberry candy-shadow-strawberry bg-strawberry text-white border-strawberry-dark animate-bag-wiggle'
              : 'candy-shadow-cocoa bg-butter-soft text-cocoa border-butter/70 hover:bg-butter/30'
          }`}
        >
          <Gift className="w-5 h-5" />
          <span>
            {allCompleted
              ? '¡Abrir bolsita!'
              : `Mis dulces (${completedLevels.length}/7)`}
          </span>
        </button>
      </div>

      {/* DESKTOP PANORAMIC CANDY WORLD MAP */}
      <div className="hidden md:block relative w-full rounded-3xl overflow-hidden border-4 border-white candy-shadow bg-mint-soft aspect-[16/8.6]">
        <img
          src="/src/assets/images/candy_world_map_bg_1798036629807.jpg"
          alt="Mundo de la dulcería"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/10 via-cream/25 to-cream/35 pointer-events-none" />

        {/* Dotted stepping-stone candy trail */}
        <svg
          viewBox="0 0 1000 520"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <path
            d={svgPath}
            fill="none"
            stroke="#FFF8F0"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d={svgPath}
            fill="none"
            stroke="#E85D75"
            strokeWidth="8"
            strokeDasharray="16 20"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>

        {LEVELS.map((level, idx) => {
          const pos = DESKTOP_POSITIONS[idx];
          const isUnlocked = level.id <= unlockedLevel;
          const isCompleted = completedLevels.includes(level.id);
          const isCurrent = level.id === activeMascotLevel;
          const reward = CANDY_REWARDS[level.rewardId];

          return (
            <div
              key={level.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            >
              {/* Waving mascot standing beside current station */}
              {isCurrent && (
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-3 border-white candy-shadow bg-[#FFF8F0] mb-1.5 animate-float pointer-events-none">
                  <img
                    src="/src/assets/images/mascot_candy_chef_1798036630518.jpg"
                    alt="Tu personaje"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <button
                type="button"
                disabled={!isUnlocked}
                onClick={() => onSelectLevel(level.id)}
                className={`group relative w-20 h-20 rounded-full border-4 border-white flex flex-col items-center justify-center transition-transform ${
                  isUnlocked
                    ? 'cursor-pointer hover:scale-110 active:scale-95'
                    : 'cursor-not-allowed opacity-75 grayscale-[0.35]'
                }`}
                style={{
                  backgroundColor: isUnlocked ? level.stationColor : '#B8A8A0',
                  boxShadow: `0 6px 0 ${isUnlocked ? level.stationShadow : '#8C7D75'}`,
                }}
                aria-label={`Nivel ${level.id}: ${level.title}${isUnlocked ? '' : ' (bloqueado)'}`}
              >
                {isCompleted ? (
                  <>
                    <CandyRewardSvg id={reward.id} className="w-11 h-11" />
                    <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-mint border-2 border-white flex items-center justify-center text-white">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </span>
                  </>
                ) : isUnlocked ? (
                  <span className="font-display font-bold text-3xl text-white drop-shadow-sm tabular-nums">
                    {level.id}
                  </span>
                ) : (
                  <Lock className="w-7 h-7 text-white/95" />
                )}
              </button>

              <span className="mt-2 px-2.5 py-0.5 rounded-xl bg-white/95 border border-cream-deep font-display font-bold text-xs text-cocoa whitespace-nowrap shadow-sm">
                {level.id}. {level.shortTitle}
              </span>
            </div>
          );
        })}
      </div>

      {/* MOBILE WINDING VERTICAL CANDY TRAIL (thumb-friendly, oversized targets!) */}
      <div className="md:hidden relative w-full rounded-3xl overflow-hidden border-4 border-white candy-shadow bg-mint-soft px-4 py-6">
        <img
          src="/src/assets/images/candy_world_map_bg_1798036629807.jpg"
          alt="Mundo de la dulcería"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />

        <div className="relative z-10 flex flex-col gap-4">
          {LEVELS.map((level, idx) => {
            const isUnlocked = level.id <= unlockedLevel;
            const isCompleted = completedLevels.includes(level.id);
            const isCurrent = level.id === activeMascotLevel;
            const reward = CANDY_REWARDS[level.rewardId];
            const alignRight = idx % 2 === 1;

            return (
              <div
                key={level.id}
                className={`flex items-center gap-3 ${alignRight ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <button
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => onSelectLevel(level.id)}
                  className={`flex-1 min-h-[78px] rounded-2xl border-3 border-white px-3.5 py-3 flex items-center gap-3 text-left transition-transform ${
                    isUnlocked
                      ? 'bg-white/95 active:scale-[0.98] cursor-pointer'
                      : 'bg-white/65 opacity-75 cursor-not-allowed'
                  } candy-shadow`}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 relative border-2 border-white"
                    style={{
                      backgroundColor: isUnlocked ? level.stationColor : '#B8A8A0',
                    }}
                  >
                    {isCompleted ? (
                      <>
                        <CandyRewardSvg id={reward.id} className="w-10 h-10" />
                        <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-mint border-2 border-white flex items-center justify-center text-white">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      </>
                    ) : isUnlocked ? (
                      <span className="font-display font-bold text-2xl text-white tabular-nums">
                        {level.id}
                      </span>
                    ) : (
                      <Lock className="w-6 h-6 text-white" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-cocoa-soft leading-none">
                      Nivel {level.id}
                      {isCompleted ? ' · Completado' : isUnlocked ? ' · Disponible' : ' · Bloqueado'}
                    </div>
                    <div className="font-display font-bold text-lg text-cocoa leading-tight mt-0.5 truncate">
                      {level.title}
                    </div>
                    {isCompleted && (
                      <div className="text-xs font-bold text-mint-dark mt-0.5">
                        Ganaste {reward.article}
                      </div>
                    )}
                  </div>
                </button>

                {isCurrent && (
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border-3 border-white candy-shadow bg-[#FFF8F0] shrink-0 animate-float">
                    <img
                      src="/src/assets/images/mascot_candy_chef_1798036630518.jpg"
                      alt="Tu personaje"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Collected candies shelf + stars summary */}
      <div className="bg-white/90 border-2 border-cream-deep rounded-3xl px-4 py-4 candy-shadow">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <h2 className="font-display font-bold text-lg text-cocoa">
              Vitrina de dulces
            </h2>
            <span className="text-sm font-bold text-cocoa-soft tabular-nums">
              {completedLevels.length}/7 recolectados
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-sm font-bold text-cocoa tabular-nums">
              <StarIcon className="w-4 h-4" />
              {stars} estrellitas
            </span>

            {completedLevels.length > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                className="text-xs font-bold text-cocoa-soft hover:text-strawberry-dark flex items-center gap-1 cursor-pointer"
                title="Reiniciar todo el progreso"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reiniciar
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5">
          {REWARD_LIST.map((reward) => {
            const earned = completedLevels.includes(reward.levelId);
            return (
              <div
                key={reward.id}
                className={`rounded-2xl p-2 flex flex-col items-center justify-center border-2 text-center transition-all ${
                  earned
                    ? `${reward.accentBg} ${reward.accentBorder}/40`
                    : 'bg-cream border-cream-deep opacity-55'
                }`}
              >
                <div className={earned ? '' : 'grayscale opacity-45'}>
                  <CandyRewardSvg id={reward.id} className="w-10 h-10 sm:w-11 sm:h-11" />
                </div>
                <span className="font-display font-bold text-[11px] sm:text-xs text-cocoa mt-1 truncate max-w-full">
                  {earned ? reward.name : `Nivel ${reward.levelId}`}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
