import React, { useState } from 'react';
import { Gift, Map, RotateCcw } from 'lucide-react';
import { REWARD_LIST } from '../data/gameConfig';
import { CandyRewardSvg, StarIcon } from './CandySvgs';
import { ConfettiBurst } from './ConfettiBurst';
import { playBagOpen } from '../utils/audio';

interface CandyBagModalProps {
  completedLevels: number[];
  stars: number;
  soundEnabled: boolean;
  onSpeak: (text: string) => void;
  onBackToMap: () => void;
  onPlayAgain: () => void;
}

export const CandyBagModal: React.FC<CandyBagModalProps> = ({
  completedLevels,
  stars,
  soundEnabled,
  onSpeak,
  onBackToMap,
  onPlayAgain,
}) => {
  const allEarned = completedLevels.length === 7;
  const [opened, setOpened] = useState(!allEarned);

  const handleOpen = () => {
    setOpened(true);
    playBagOpen(soundEnabled);
    onSpeak(
      '¡Felicidades! Aquí está tu bolsita llena de dulces. Conseguiste un caramelo, una paleta, una gomita, un bombón, un chocolate, una galleta y un chicle.'
    );
  };

  return (
    <div className="min-h-dvh w-full bg-cream flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-x-hidden">
      <ConfettiBurst active={opened && allEarned} count={52} />

      <div className="w-full max-w-2xl bg-white/95 border-4 border-white rounded-3xl p-6 sm:p-8 text-center candy-shadow">
        {!opened ? (
          <div className="flex flex-col items-center py-4">
            <div className="text-sm font-bold text-strawberry-dark">
              ¡Completaste los 7 niveles!
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-cocoa mt-1">
              ¡Tu bolsita de dulces está lista!
            </h1>

            <button
              type="button"
              onClick={handleOpen}
              className="mt-6 w-52 h-52 sm:w-60 sm:h-60 rounded-3xl overflow-hidden border-4 border-butter/70 bg-[#FFF8F0] candy-shadow animate-bag-wiggle cursor-pointer focus-visible:outline-4 focus-visible:outline-strawberry"
              aria-label="Toca para abrir tu bolsita de dulces"
            >
              <img
                src="/src/assets/images/candy_bag_reward_1798036630229.jpg"
                alt="Bolsita de dulces cerrada"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>

            <button
              type="button"
              onClick={handleOpen}
              className="candy-btn candy-btn-strawberry candy-shadow-strawberry mt-6 min-h-[58px] px-8 rounded-2xl bg-strawberry hover:bg-strawberry-dark text-white font-display font-bold text-2xl flex items-center gap-2.5 cursor-pointer"
            >
              <Gift className="w-6 h-6" />
              <span>¡Abrir bolsita!</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center animate-pop">
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-cocoa">
              {allEarned ? '¡Tu bolsita mágica!' : 'Tus dulces recolectados'}
            </h1>
            <p className="text-base font-bold text-cocoa-soft mt-1.5">
              {allEarned
                ? '¡Eres un campeón de la dulcería! Aquí están tus 7 premios.'
                : `Tienes ${completedLevels.length} de 7 dulces. ¡Sigue jugando para abrir el regalo completo!`}
            </p>

            <div className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-2xl bg-butter-soft border-2 border-butter/60 font-display font-bold text-cocoa tabular-nums">
              <StarIcon className="w-5 h-5" />
              <span>{stars} estrellitas totales</span>
            </div>

            <div className="mt-6 w-full grid grid-cols-2 sm:grid-cols-4 gap-3">
              {REWARD_LIST.map((reward, i) => {
                const earned = completedLevels.includes(reward.levelId);
                return (
                  <div
                    key={reward.id}
                    className={`rounded-2xl p-3 border-2 flex flex-col items-center justify-center transition-all ${
                      earned
                        ? `${reward.accentBg} ${reward.accentBorder}/50 animate-pop`
                        : 'bg-cream border-cream-deep opacity-50'
                    }`}
                    style={{ animationDelay: `${i * 70}ms` }}
                  >
                    <div className={earned ? 'hover:scale-110 transition-transform' : 'grayscale opacity-45'}>
                      <CandyRewardSvg id={reward.id} className="w-20 h-20 drop-shadow-sm" />
                    </div>
                    <span className="font-display font-bold text-base text-cocoa mt-1.5">
                      {reward.name}
                    </span>
                    <span className="text-xs font-bold text-cocoa-soft">
                      Nivel {reward.levelId}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
              <button
                type="button"
                onClick={onBackToMap}
                className="candy-btn candy-btn-mint candy-shadow-mint w-full sm:w-auto min-h-[52px] px-7 rounded-2xl bg-mint hover:bg-mint-dark text-white font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <Map className="w-5 h-5" />
                <span>Volver al mapa</span>
              </button>

              {allEarned && (
                <button
                  type="button"
                  onClick={onPlayAgain}
                  className="candy-btn candy-shadow-cocoa w-full sm:w-auto min-h-[52px] px-7 rounded-2xl bg-white hover:bg-cream-deep border-2 border-cocoa/15 text-cocoa font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Jugar de nuevo</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
