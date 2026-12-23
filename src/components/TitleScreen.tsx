import React from 'react';
import { Play, Volume2, VolumeX } from 'lucide-react';
import { REWARD_LIST } from '../data/gameConfig';
import { CandyRewardSvg } from './CandySvgs';

interface TitleScreenProps {
  onStart: () => void;
  hasProgress: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onStart,
  hasProgress,
  soundEnabled,
  onToggleSound,
}) => {
  return (
    <div className="min-h-dvh w-full bg-cream flex flex-col relative overflow-x-hidden">
      {/* Decorative striped candy shop awning */}
      <div className="w-full h-5 striped-awning border-b-2 border-cocoa/15 shrink-0" />

      <button
        type="button"
        onClick={onToggleSound}
        className="candy-btn candy-shadow-cocoa fixed top-7 right-4 z-20 w-11 h-11 rounded-2xl bg-white/95 border-2 border-cocoa/15 flex items-center justify-center text-cocoa cursor-pointer"
        aria-label={soundEnabled ? 'Silenciar voz' : 'Activar voz'}
      >
        {soundEnabled ? (
          <Volume2 className="w-5 h-5 text-mint-dark" />
        ) : (
          <VolumeX className="w-5 h-5 text-cocoa-soft" />
        )}
      </button>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-10 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
        {/* Storybook candy shop hero illustration */}
        <div className="w-full lg:w-[56%] relative">
          <div className="rounded-3xl overflow-hidden border-4 border-white shadow-[0_12px_0_rgba(74,46,42,0.12)] bg-cream-deep aspect-video relative">
            <img
              src="/src/assets/images/candy_shop_hero_1798036629667.jpg"
              alt="La Dulcería de los Números"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Floating mascot badge overlapping bottom corner cleanly */}
          <div className="hidden sm:block absolute -bottom-6 -right-4 w-28 h-28 rounded-3xl overflow-hidden border-4 border-white candy-shadow bg-[#FFF8F0] animate-float">
            <img
              src="/src/assets/images/mascot_candy_chef_1798036630518.jpg"
              alt="Osito dulcero"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Title & Play CTA */}
        <div className="w-full lg:w-[44%] flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="sm:hidden w-24 h-24 rounded-3xl overflow-hidden border-4 border-white candy-shadow bg-[#FFF8F0] mb-3 animate-float">
            <img
              src="/src/assets/images/mascot_candy_chef_1798036630518.jpg"
              alt="Osito dulcero"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <h1
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-cocoa tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            La Dulcería de los Números
          </h1>

          <p className="mt-3 sm:mt-4 text-base sm:text-lg font-bold text-cocoa-soft max-w-md leading-relaxed">
            Aprende a contar del 1 al 40, escucha y juega en 7 niveles para llenar tu bolsita de dulces.
          </p>

          <button
            type="button"
            onClick={onStart}
            className="candy-btn candy-btn-strawberry candy-shadow-strawberry mt-6 sm:mt-7 min-h-[62px] px-10 rounded-2xl bg-strawberry hover:bg-strawberry-dark text-white font-display font-bold text-2xl flex items-center gap-3 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="w-7 h-7 fill-current" />
            <span>{hasProgress ? 'Seguir jugando' : '¡Jugar!'}</span>
          </button>

          {/* Subtle showcase of the 7 collectible candies */}
          <div className="mt-7 flex items-center justify-center lg:justify-start gap-1.5 sm:gap-2">
            {REWARD_LIST.map((reward) => (
              <div
                key={reward.id}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/80 border border-cream-deep flex items-center justify-center p-1"
                title={reward.name}
              >
                <CandyRewardSvg id={reward.id} className="w-full h-full" />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
