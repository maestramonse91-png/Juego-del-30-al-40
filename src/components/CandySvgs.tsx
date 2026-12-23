import React, { useId } from 'react';
import type { CandyRewardId, MiniCandyVariant } from '../types';

/**
 * Reusable chibi face helper: big glossy eyes with dual catchlights,
 * rosy oval cheeks, and a sweet tiny mouth.
 */
const ChibiFace: React.FC<{
  cx: number;
  cy: number;
  spread?: number;
  eyeR?: number;
  mouth?: 'smile' | 'open' | 'cat' | 'wink';
  cheekColor?: string;
  cheekOpacity?: number;
  scale?: number;
}> = ({
  cx,
  cy,
  spread = 11,
  eyeR = 4.2,
  mouth = 'smile',
  cheekColor = '#FF7E9D',
  cheekOpacity = 0.62,
  scale = 1,
}) => {
  const lx = cx - spread * scale;
  const rx = cx + spread * scale;
  const r = eyeR * scale;
  const cheekY = cy + 5.2 * scale;
  const mouthY = cy + 4.8 * scale;

  return (
    <g stroke="none">
      {/* Rosy blush cheeks */}
      <ellipse
        cx={lx - 4.5 * scale}
        cy={cheekY}
        rx={4.8 * scale}
        ry={2.8 * scale}
        fill={cheekColor}
        opacity={cheekOpacity}
      />
      <ellipse
        cx={rx + 4.5 * scale}
        cy={cheekY}
        rx={4.8 * scale}
        ry={2.8 * scale}
        fill={cheekColor}
        opacity={cheekOpacity}
      />

      {/* Left eye */}
      <circle cx={lx} cy={cy} r={r} fill="#422422" />
      <circle cx={lx - r * 0.3} cy={cy - r * 0.32} r={r * 0.42} fill="#FFFFFF" />
      <circle cx={lx + r * 0.32} cy={cy + r * 0.3} r={r * 0.19} fill="#FFFFFF" />

      {/* Right eye (normal or wink) */}
      {mouth === 'wink' ? (
        <path
          d={`M${rx - r * 1.05} ${cy + r * 0.15} Q${rx} ${cy - r * 0.95} ${rx + r * 1.05} ${cy + r * 0.15}`}
          fill="none"
          stroke="#422422"
          strokeWidth={Math.max(2, 2.8 * scale)}
          strokeLinecap="round"
        />
      ) : (
        <>
          <circle cx={rx} cy={cy} r={r} fill="#422422" />
          <circle cx={rx - r * 0.3} cy={cy - r * 0.32} r={r * 0.42} fill="#FFFFFF" />
          <circle cx={rx + r * 0.32} cy={cy + r * 0.3} r={r * 0.19} fill="#FFFFFF" />
        </>
      )}

      {/* Tiny cute mouth */}
      {mouth === 'open' ? (
        <path
          d={`M${cx - 4.4 * scale} ${mouthY - 0.8 * scale} Q${cx} ${mouthY + 6.4 * scale} ${cx + 4.4 * scale} ${mouthY - 0.8 * scale} Z`}
          fill="#E85D75"
          stroke="#422422"
          strokeWidth={Math.max(1.4, 2 * scale)}
          strokeLinejoin="round"
        />
      ) : mouth === 'cat' ? (
        <path
          d={`M${cx - 4.8 * scale} ${mouthY} Q${cx - 2.4 * scale} ${mouthY + 3.8 * scale} ${cx} ${mouthY + 0.5 * scale} Q${cx + 2.4 * scale} ${mouthY + 3.8 * scale} ${cx + 4.8 * scale} ${mouthY}`}
          fill="none"
          stroke="#422422"
          strokeWidth={Math.max(1.4, 2.1 * scale)}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d={`M${cx - 4.2 * scale} ${mouthY} Q${cx} ${mouthY + 4.4 * scale} ${cx + 4.2 * scale} ${mouthY}`}
          fill="none"
          stroke="#422422"
          strokeWidth={Math.max(1.4, 2.2 * scale)}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

export const CandyRewardSvg: React.FC<{
  id: CandyRewardId;
  className?: string;
}> = ({ id, className = 'w-16 h-16' }) => {
  const uid = useId().replace(/:/g, '');

  switch (id) {
    case 'caramelo':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Caramelo chibi">
          <defs>
            <linearGradient id={`car-body-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF92AA" />
              <stop offset="55%" stopColor="#F2607D" />
              <stop offset="100%" stopColor="#DE4666" />
            </linearGradient>
            <linearGradient id={`car-wrap-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFD2DD" />
              <stop offset="100%" stopColor="#F89CB3" />
            </linearGradient>
          </defs>
          <g stroke="#4A2E2A" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
            {/* Soft sparkly accents */}
            <path d="M50 10 L51.8 14.5 L56.5 16 L51.8 17.5 L50 22 L48.2 17.5 L43.5 16 L48.2 14.5 Z" fill="#FFE066" stroke="none" />
            <circle cx="24" cy="24" r="2.6" fill="#FFE066" stroke="none" />
            <circle cx="78" cy="26" r="2.2" fill="#9DE6D0" stroke="none" />

            {/* Ruffled cute wrapper ends */}
            <path d="M24 41 C14 31 5 29 5 39 C9 44 10 47 7 50 C10 53 9 56 5 61 C5 71 14 69 24 59 Z" fill={`url(#car-wrap-${uid})`} />
            <path d="M76 41 C86 31 95 29 95 39 C91 44 90 47 93 50 C90 53 91 56 95 61 C95 71 86 69 76 59 Z" fill={`url(#car-wrap-${uid})`} />
            <path d="M12 42 L20 46 M12 58 L20 54" stroke="#E06D88" strokeWidth="2.4" />
            <path d="M88 42 L80 46 M88 58 L80 54" stroke="#E06D88" strokeWidth="2.4" />

            {/* Chubby round candy body */}
            <ellipse cx="50" cy="50" rx="29" ry="24" fill={`url(#car-body-${uid})`} />
            {/* Creamy pastel diagonal stripes */}
            <path d="M31 32 Q36 50 31 68" fill="none" stroke="#FFF4F6" strokeWidth="6.5" opacity="0.72" />
            <path d="M69 32 Q64 50 69 68" fill="none" stroke="#FFF4F6" strokeWidth="6.5" opacity="0.72" />
            <ellipse cx="50" cy="50" rx="29" ry="24" fill="none" stroke="#4A2E2A" strokeWidth="3.8" />

            {/* Glossy top highlight */}
            <ellipse cx="41" cy="34" rx="10" ry="4" fill="#FFFFFF" opacity="0.65" stroke="none" transform="rotate(-10 41 34)" />
            <circle cx="55" cy="31" r="2.3" fill="#FFFFFF" opacity="0.75" stroke="none" />

            {/* Cute tiny yellow bow on top */}
            <path d="M50 26 C44 21 38 22 40 28 C42 30 46 28 50 26 Z" fill="#FFD966" strokeWidth="2.5" />
            <path d="M50 26 C56 21 62 22 60 28 C58 30 54 28 50 26 Z" fill="#FFD966" strokeWidth="2.5" />
            <circle cx="50" cy="26.5" r="2.8" fill="#FFB833" strokeWidth="2.4" />

            {/* Chibi face */}
            <ChibiFace cx={50} cy={51} spread={11.5} eyeR={4.6} mouth="open" cheekColor="#FFD6E0" cheekOpacity={0.78} />
          </g>
        </svg>
      );

    case 'paleta':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Paleta chibi">
          <defs>
            <radialGradient id={`pal-body-${uid}`} cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#FFF0A8" />
              <stop offset="60%" stopColor="#FFC74F" />
              <stop offset="100%" stopColor="#F5A62E" />
            </radialGradient>
          </defs>
          <g stroke="#4A2E2A" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
            {/* Sparkles */}
            <path d="M84 18 L85.5 22 L89.5 23.5 L85.5 25 L84 29 L82.5 25 L78.5 23.5 L82.5 22 Z" fill="#FF92AA" stroke="none" />
            <circle cx="15" cy="28" r="2.8" fill="#6EC3FF" stroke="none" />

            {/* Cream stick + cute ribbon bow */}
            <rect x="44.5" y="60" width="11" height="33" rx="5.5" fill="#FFF3E0" />
            <path d="M44.5 70 C36 66 32 71 38 76 C41 77 44 74 46 72 Z" fill="#FF8DAA" strokeWidth="2.5" />
            <path d="M55.5 70 C64 66 68 71 62 76 C59 77 56 74 54 72 Z" fill="#FF8DAA" strokeWidth="2.5" />
            <circle cx="50" cy="72" r="3.4" fill="#F2607D" strokeWidth="2.4" />

            {/* Round rainbow swirl lollipop */}
            <circle cx="50" cy="39" r="29" fill={`url(#pal-body-${uid})`} />
            <path
              d="M50 39 m-25 0 a25 25 0 1 1 50 0 a25 25 0 1 1 -50 0"
              fill="none"
              stroke="#FF9BB2"
              strokeWidth="6.5"
              opacity="0.88"
            />
            <path
              d="M50 39 m-18 -6 a19 19 0 0 1 36 0"
              fill="none"
              stroke="#6ED6B5"
              strokeWidth="5.5"
              opacity="0.88"
            />
            <path
              d="M50 39 m-19 11 a21 21 0 0 0 38 0"
              fill="none"
              stroke="#8BC9FF"
              strokeWidth="5.2"
              opacity="0.85"
            />
            <circle cx="50" cy="39" r="29" fill="none" stroke="#4A2E2A" strokeWidth="3.8" />

            {/* Glossy dome reflection */}
            <ellipse cx="38" cy="22" rx="10" ry="4" fill="#FFFFFF" opacity="0.72" stroke="none" transform="rotate(-28 38 22)" />
            <circle cx="52" cy="17" r="2.2" fill="#FFFFFF" opacity="0.8" stroke="none" />

            {/* Chibi face on soft bright center */}
            <circle cx="50" cy="41" r="15.5" fill="#FFF8E6" opacity="0.85" stroke="none" />
            <ChibiFace cx={50} cy={40} spread={8.8} eyeR={4} mouth="wink" cheekColor="#FF8DAA" cheekOpacity={0.72} scale={0.92} />
          </g>
        </svg>
      );

    case 'gomita':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Gomita de osito chibi">
          <defs>
            {/* Juicy translucent emerald-apple gummy bear jelly gradient */}
            <radialGradient id={`gom-jelly-${uid}`} cx="38%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#B8FFE4" />
              <stop offset="32%" stopColor="#63E4B7" />
              <stop offset="72%" stopColor="#27B989" />
              <stop offset="100%" stopColor="#168A66" />
            </radialGradient>
            <linearGradient id={`gom-rim-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E6FFF5" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#63E4B7" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#B8FFE4" stopOpacity="0.55" />
            </linearGradient>
            <radialGradient id={`gom-belly-${uid}`} cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#D7FFF0" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#4CD6A6" stopOpacity="0.05" />
            </radialGradient>
          </defs>

          <g strokeLinejoin="round" strokeLinecap="round">
            {/* Soft floating candy sparkles */}
            <path d="M16 20 L17.3 23.2 L20.5 24.5 L17.3 25.8 L16 29 L14.7 25.8 L11.5 24.5 L14.7 23.2 Z" fill="#FFE066" />
            <circle cx="85" cy="24" r="2.6" fill="#FF92AA" />

            {/* Soft ground shadow under seated bear */}
            <ellipse cx="50" cy="91" rx="22" ry="4.5" fill="#168A66" opacity="0.18" />

            {/* Unified classic molded gummy bear silhouette (ONE continuous outline!) */}
            <path
              d="M32 14
                 C25 14 21 19 22 26
                 C22.4 28.5 23.6 30.2 25 31.2
                 C23.5 34 22.8 37 22.8 40.2
                 C22.8 46.5 26 51.8 31.2 54.6
                 C24.5 55.6 19 59.8 19 65.5
                 C19 70 22.4 73.2 27.2 73.4
                 C26.5 76.2 26 78.8 25.6 81.2
                 C24.4 87.5 29 91.5 35.8 91.5
                 C41.8 91.5 45.2 88.2 46.8 83.2
                 C47.8 83.5 48.9 83.6 50 83.6
                 C51.1 83.6 52.2 83.5 53.2 83.2
                 C54.8 88.2 58.2 91.5 64.2 91.5
                 C71 91.5 75.6 87.5 74.4 81.2
                 C74 78.8 73.5 76.2 72.8 73.4
                 C77.6 73.2 81 70 81 65.5
                 C81 59.8 75.5 55.6 68.8 54.6
                 C74 51.8 77.2 46.5 77.2 40.2
                 C77.2 37 76.5 34 75 31.2
                 C76.4 30.2 77.6 28.5 78 26
                 C79 19 75 14 68 14
                 C63.6 14 60.2 16.2 58.5 19.6
                 C55.9 18.6 53 18 50 18
                 C47 18 44.1 18.6 41.5 19.6
                 C39.8 16.2 36.4 14 32 14 Z"
              fill={`url(#gom-jelly-${uid})`}
              stroke="#4A2E2A"
              strokeWidth="3.6"
            />

            {/* Inner translucent gelatin rim glow */}
            <path
              d="M32 18.5
                 C27.5 18.5 25.8 21.8 26.4 26
                 C26.7 28 28.2 29.6 29.8 30.4
                 C27.8 33.4 27 36.8 27 40.2
                 C27 45.2 29.8 49.5 34.8 51.8
                 L36.2 52.5
                 C28.8 53.5 23.2 57.5 23.2 65.2
                 C23.2 67.6 25 69.2 28.4 69.4
                 L31.4 69.6
                 L30.8 72.5
                 C30.2 75.5 29.7 78.5 29.4 81.2
                 C28.8 84.8 31.5 87.2 35.8 87.2
                 C39.8 87.2 42 84.6 43.2 80.2
                 L44 77.6
                 C46 78.8 48 79.4 50 79.4
                 C52 79.4 54 78.8 56 77.6
                 L56.8 80.2
                 C58 84.6 60.2 87.2 64.2 87.2
                 C68.5 87.2 71.2 84.8 70.6 81.2
                 C70.3 78.5 69.8 75.5 69.2 72.5
                 L68.6 69.6
                 L71.6 69.4
                 C75 69.2 76.8 67.6 76.8 65.2
                 C76.8 57.5 71.2 53.5 63.8 52.5
                 L65.2 51.8
                 C70.2 49.5 73 45.2 73 40.2
                 C73 36.8 72.2 33.4 70.2 30.4
                 C71.8 29.6 73.3 28 73.6 26
                 C74.2 21.8 72.5 18.5 68 18.5
                 C64.8 18.5 62.6 20.4 61.5 23.2
                 L60.8 25
                 C57.5 23.2 53.8 22.3 50 22.3
                 C46.2 22.3 42.5 23.2 39.2 25
                 L38.5 23.2
                 C37.4 20.4 35.2 18.5 32 18.5 Z"
              fill="none"
              stroke={`url(#gom-rim-${uid})`}
              strokeWidth="2.8"
            />

            {/* Soft molded inner ears */}
            <circle cx="32" cy="24.5" r="5" fill="#C4FFE8" opacity="0.6" />
            <circle cx="68" cy="24.5" r="5" fill="#C4FFE8" opacity="0.55" />

            {/* Subtle molded arm creases so the paws read clearly */}
            <path d="M27.5 69.5 C31.5 69 34 66 34.5 62.5" fill="none" stroke="#168A66" strokeWidth="2.5" opacity="0.55" />
            <path d="M72.5 69.5 C68.5 69 66 66 65.5 62.5" fill="none" stroke="#168A66" strokeWidth="2.5" opacity="0.55" />

            {/* Plump translucent gummy tummy */}
            <ellipse cx="50" cy="67" rx="14.5" ry="12.5" fill={`url(#gom-belly-${uid})`} />

            {/* Cute seated gummy paw pads */}
            <ellipse cx="35.5" cy="83.5" rx="6" ry="4.5" fill="#178D68" opacity="0.32" />
            <ellipse cx="64.5" cy="83.5" rx="6" ry="4.5" fill="#178D68" opacity="0.32" />
            <ellipse cx="35.5" cy="82.5" rx="3.4" ry="2.4" fill="#D5FFEF" opacity="0.7" />
            <ellipse cx="64.5" cy="82.5" rx="3.4" ry="2.4" fill="#D5FFEF" opacity="0.7" />

            {/* Glossy wet-sugar specular highlights */}
            <path d="M28.5 22 Q29 19 32.5 18.8" fill="none" stroke="#FFFFFF" strokeWidth="2.8" opacity="0.82" />
            <path d="M35 28 Q41 22.5 51 22" fill="none" stroke="#FFFFFF" strokeWidth="3.6" opacity="0.65" />
            <ellipse cx="25.5" cy="61.5" rx="3.6" ry="1.8" fill="#FFFFFF" opacity="0.72" transform="rotate(-24 25.5 61.5)" />
            <ellipse cx="42" cy="60.5" rx="5.5" ry="2.3" fill="#FFFFFF" opacity="0.6" transform="rotate(-22 42 60.5)" />
            <ellipse cx="31" cy="79" rx="2.6" ry="1.3" fill="#FFFFFF" opacity="0.68" transform="rotate(-20 31 79)" />

            {/* Soft rounded bear muzzle */}
            <ellipse cx="50" cy="45.5" rx="10" ry="7.2" fill="#D8FFF0" opacity="0.78" />

            {/* Adorable chibi gummy bear face */}
            <ChibiFace cx={50} cy={38.5} spread={11.5} eyeR={4.2} mouth="cat" cheekColor="#FF8DAA" cheekOpacity={0.72} scale={0.94} />
            <ellipse cx="50" cy="43.2" rx="3.3" ry="2.3" fill="#422422" />
            <circle cx="49" cy="42.4" r="0.9" fill="#FFFFFF" opacity="0.85" />
          </g>
        </svg>
      );

    case 'bombon':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Bombón chibi">
          <defs>
            <linearGradient id={`bom-body-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="52%" stopColor="#FFF5F7" />
              <stop offset="53%" stopColor="#FFC7D6" />
              <stop offset="100%" stopColor="#FF9BB8" />
            </linearGradient>
          </defs>
          <g stroke="#4A2E2A" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
            {/* Sparkles */}
            <circle cx="18" cy="28" r="2.8" fill="#FFE066" stroke="none" />
            <path d="M84 20 L85.5 23.5 L89 25 L85.5 26.5 L84 30 L82.5 26.5 L79 25 L82.5 23.5 Z" fill="#8BC9FF" stroke="none" />

            {/* Tiny chibi feet */}
            <ellipse cx="38" cy="85" rx="6" ry="4" fill="#FFFDF9" strokeWidth="3" />
            <ellipse cx="62" cy="85" rx="6" ry="4" fill="#FFFDF9" strokeWidth="3" />

            {/* Fluffy marshmallow body */}
            <path
              d="M21 31 C21 17 79 17 79 31 L81 69 C81 84 68 87 50 87 C32 87 19 84 19 69 Z"
              fill={`url(#bom-body-${uid})`}
            />

            {/* Soft top cap */}
            <ellipse cx="50" cy="28.5" rx="28.5" ry="9" fill="#FFFFFF" stroke="#4A2E2A" strokeWidth="3.4" />
            {/* Cute whipped swirl tuft on head */}
            <path
              d="M42 26 C40 16 52 10 56 18 C59 18 61 23 58 27"
              fill="#FFFDF9"
              stroke="#4A2E2A"
              strokeWidth="3.2"
            />
            {/* Tiny pastel strawberry on top */}
            <circle cx="59" cy="19" r="5" fill="#FF7597" strokeWidth="2.4" />
            <circle cx="57.5" cy="17.5" r="1.4" fill="#FFFFFF" opacity="0.7" stroke="none" />

            {/* Tiny scalloped frosting divider */}
            <path
              d="M21 53 Q29 59 36 53 Q43 59 50 53 Q57 59 64 53 Q71 59 79 53"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4"
              opacity="0.75"
            />

            {/* Little nubby arms hugging cheeks */}
            <ellipse cx="20" cy="59" rx="6.5" ry="5" fill="#FFFFFF" strokeWidth="3" transform="rotate(-15 20 59)" />
            <ellipse cx="80" cy="59" rx="6.5" ry="5" fill="#FFFFFF" strokeWidth="3" transform="rotate(15 80 59)" />

            {/* Glossy puff shine */}
            <ellipse cx="32" cy="40" rx="5.5" ry="2.6" fill="#FFFFFF" opacity="0.9" stroke="none" transform="rotate(-12 32 40)" />

            {/* Chibi face */}
            <ChibiFace cx={50} cy={55} spread={12} eyeR={4.6} mouth="open" cheekColor="#FF6B91" cheekOpacity={0.62} />
          </g>
        </svg>
      );

    case 'chocolate':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Chocolate chibi">
          <defs>
            <linearGradient id={`cho-bar-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A66A52" />
              <stop offset="100%" stopColor="#72402F" />
            </linearGradient>
            <linearGradient id={`cho-wrap-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF7E9B" />
              <stop offset="100%" stopColor="#E64F72" />
            </linearGradient>
          </defs>
          <g stroke="#4A2E2A" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
            {/* Sparkles */}
            <path d="M84 14 L85.5 18 L89.5 19.5 L85.5 21 L84 25 L82.5 21 L78.5 19.5 L82.5 18 Z" fill="#FFE066" stroke="none" />
            <circle cx="15" cy="24" r="2.6" fill="#FFE066" stroke="none" />

            {/* Rounded milk chocolate bar */}
            <rect x="20" y="13" width="60" height="72" rx="12" fill={`url(#cho-bar-${uid})`} />

            {/* Glossy chocolate squares */}
            <rect x="28" y="21" width="18.5" height="16" rx="4.5" fill="#BA7B60" strokeWidth="2.4" />
            <rect x="53.5" y="21" width="18.5" height="16" rx="4.5" fill="#BA7B60" strokeWidth="2.4" />
            <rect x="28" y="42" width="18.5" height="15" rx="4.5" fill="#BA7B60" strokeWidth="2.4" />
            <rect x="53.5" y="42" width="18.5" height="15" rx="4.5" fill="#BA7B60" strokeWidth="2.4" />

            {/* Gloss highlights on top squares */}
            <path d="M32 25 L41 25" stroke="#E5B69D" strokeWidth="3" opacity="0.7" />
            <path d="M57.5 25 L66 25" stroke="#E5B69D" strokeWidth="3" opacity="0.7" />

            {/* Playful pink-and-cream candy wrapper peek */}
            <path d="M15 58 L85 55 L85 84 Q85 92 77 92 L23 92 Q15 92 15 84 Z" fill={`url(#cho-wrap-${uid})`} />
            <path d="M15 58 L28 65 L40 56 L51 64 L64 55 L75 63 L85 55 L85 65 L15 69 Z" fill="#FFF3DC" stroke="#4A2E2A" strokeWidth="3" />

            {/* Little heart emblem on wrapper */}
            <path d="M50 86 C45 82.5 43.5 80 43.5 78 C43.5 76.2 45 75 46.6 75 C48 75 49.4 76 50 77 C50.6 76 52 75 53.4 75 C55 75 56.5 76.2 56.5 78 C56.5 80 55 82.5 50 86 Z" fill="#FFE0E8" stroke="none" />

            {/* Chibi face right on the sweet milk chocolate */}
            <ChibiFace cx={50} cy={40} spread={12} eyeR={4.5} mouth="wink" cheekColor="#FF96B0" cheekOpacity={0.78} />
          </g>
        </svg>
      );

    case 'galleta':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Galleta chibi">
          <defs>
            <radialGradient id={`gal-body-${uid}`} cx="38%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FCD89C" />
              <stop offset="65%" stopColor="#F0B162" />
              <stop offset="100%" stopColor="#D9913F" />
            </radialGradient>
          </defs>
          <g stroke="#4A2E2A" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
            {/* Sparkles */}
            <circle cx="16" cy="20" r="2.6" fill="#FF92AA" stroke="none" />
            <path d="M85 18 L86.5 21.5 L90 23 L86.5 24.5 L85 28 L83.5 24.5 L80 23 L83.5 21.5 Z" fill="#FFE066" stroke="none" />

            {/* Cute scalloped fluffy cookie silhouette */}
            <circle cx="50" cy="51" r="35.5" fill={`url(#gal-body-${uid})`} />
            <circle cx="50" cy="51" r="29.5" fill="#F8C882" opacity="0.55" stroke="none" />

            {/* Chocolate chips arranged nicely around the chibi face */}
            <circle cx="33" cy="29" r="5" fill="#6D3E2E" stroke="none" />
            <circle cx="64" cy="26" r="4.8" fill="#6D3E2E" stroke="none" />
            <circle cx="26" cy="54" r="4.6" fill="#6D3E2E" stroke="none" />
            <circle cx="74" cy="53" r="4.8" fill="#6D3E2E" stroke="none" />
            <circle cx="37" cy="73" r="5.2" fill="#6D3E2E" stroke="none" />
            <circle cx="65" cy="71" r="4.6" fill="#6D3E2E" stroke="none" />
            <circle cx="52" cy="78" r="3.6" fill="#6D3E2E" stroke="none" />

            {/* Cute mini sheen on chips */}
            <circle cx="31.5" cy="27.5" r="1.4" fill="#B67B65" stroke="none" />
            <circle cx="62.5" cy="24.5" r="1.3" fill="#B67B65" stroke="none" />

            {/* Crisp outer outline */}
            <circle cx="50" cy="51" r="35.5" fill="none" stroke="#4A2E2A" strokeWidth="3.8" />

            {/* Gloss highlight */}
            <ellipse cx="42" cy="24" rx="7" ry="2.8" fill="#FFFFFF" opacity="0.5" stroke="none" transform="rotate(-18 42 24)" />

            {/* Chibi face */}
            <ChibiFace cx={50} cy={49} spread={12.5} eyeR={4.7} mouth="open" cheekColor="#FF7E9D" cheekOpacity={0.68} />
          </g>
        </svg>
      );

    case 'chicle':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-label="Chicle chibi">
          <defs>
            <radialGradient id={`chi-body-${uid}`} cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#B8E4FF" />
              <stop offset="52%" stopColor="#6ABCF7" />
              <stop offset="100%" stopColor="#3B93DE" />
            </radialGradient>
          </defs>
          <g stroke="#4A2E2A" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
            {/* Floating tiny bubble sparkles */}
            <circle cx="80" cy="20" r="6" fill="#C9ECFF" stroke="#4A2E2A" strokeWidth="2.5" />
            <circle cx="78.5" cy="18" r="1.8" fill="#FFFFFF" stroke="none" />
            <circle cx="19" cy="22" r="3.6" fill="#FFE0EB" stroke="#4A2E2A" strokeWidth="2.2" />

            {/* Super glossy round bubblegum ball */}
            <circle cx="50" cy="51" r="34" fill={`url(#chi-body-${uid})`} />

            {/* Big shiny gum reflection arc */}
            <path d="M27 42 Q34 25 53 23" fill="none" stroke="#FFFFFF" strokeWidth="7.5" opacity="0.72" />
            <circle cx="34" cy="34" r="4.5" fill="#FFFFFF" opacity="0.9" stroke="none" />
            <circle cx="68" cy="67" r="5" fill="#2A75BA" opacity="0.28" stroke="none" />

            {/* Outer ring */}
            <circle cx="50" cy="51" r="34" fill="none" stroke="#4A2E2A" strokeWidth="3.8" />

            {/* Cute mini pastel bow */}
            <path d="M35 23 C28 19 23 24 28 29 C31 30 34 27 35 23 Z" fill="#FF9BB8" strokeWidth="2.4" />
            <path d="M35 23 C41 18 46 22 42 27 C39 29 36 27 35 23 Z" fill="#FF9BB8" strokeWidth="2.4" />
            <circle cx="35" cy="24" r="2.6" fill="#FFD966" strokeWidth="2.2" />

            {/* Chibi face */}
            <ChibiFace cx={50} cy={52} spread={12.5} eyeR={4.7} mouth="cat" cheekColor="#FFA3BF" cheekOpacity={0.78} />
          </g>
        </svg>
      );
  }
};

export const MiniCandySvg: React.FC<{
  variant: MiniCandyVariant;
  className?: string;
}> = ({ variant, className = 'w-7 h-7' }) => {
  switch (variant) {
    case 'drop':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path d="M9 15 L2 10 L5 20 L2 30 L9 25 Z" fill="#FFC4D4" stroke="#4A2E2A" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M31 15 L38 10 L35 20 L38 30 L31 25 Z" fill="#FFC4D4" stroke="#4A2E2A" strokeWidth="2.1" strokeLinejoin="round" />
          <ellipse cx="20" cy="20" rx="12.5" ry="10.5" fill="#F26C89" stroke="#4A2E2A" strokeWidth="2.3" />
          <ellipse cx="15" cy="13.5" rx="4" ry="1.8" fill="#FFFFFF" opacity="0.65" transform="rotate(-12 15 13.5)" />
          <ChibiFace cx={20} cy={20.5} spread={4.8} eyeR={1.9} mouth="smile" cheekColor="#FFD6E2" cheekOpacity={0.8} scale={0.44} />
        </svg>
      );
    case 'gummy':
      return (
        <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
          <g strokeLinejoin="round" strokeLinecap="round">
            <path
              d="M32 14
                 C25 14 21 19 22 26
                 C22.4 28.5 23.6 30.2 25 31.2
                 C23.5 34 22.8 37 22.8 40.2
                 C22.8 46.5 26 51.8 31.2 54.6
                 C24.5 55.6 19 59.8 19 65.5
                 C19 70 22.4 73.2 27.2 73.4
                 C26.5 76.2 26 78.8 25.6 81.2
                 C24.4 87.5 29 91.5 35.8 91.5
                 C41.8 91.5 45.2 88.2 46.8 83.2
                 C47.8 83.5 48.9 83.6 50 83.6
                 C51.1 83.6 52.2 83.5 53.2 83.2
                 C54.8 88.2 58.2 91.5 64.2 91.5
                 C71 91.5 75.6 87.5 74.4 81.2
                 C74 78.8 73.5 76.2 72.8 73.4
                 C77.6 73.2 81 70 81 65.5
                 C81 59.8 75.5 55.6 68.8 54.6
                 C74 51.8 77.2 46.5 77.2 40.2
                 C77.2 37 76.5 34 75 31.2
                 C76.4 30.2 77.6 28.5 78 26
                 C79 19 75 14 68 14
                 C63.6 14 60.2 16.2 58.5 19.6
                 C55.9 18.6 53 18 50 18
                 C47 18 44.1 18.6 41.5 19.6
                 C39.8 16.2 36.4 14 32 14 Z"
              fill="#42D1A0"
              stroke="#4A2E2A"
              strokeWidth="5"
            />
            {/* Soft inner jelly ears & tummy */}
            <circle cx="32" cy="24.5" r="4.8" fill="#C4FFE8" opacity="0.68" />
            <circle cx="68" cy="24.5" r="4.8" fill="#C4FFE8" opacity="0.62" />
            <ellipse cx="50" cy="67.5" rx="14.5" ry="12" fill="#AEFFE0" opacity="0.7" />
            {/* Paw pads */}
            <ellipse cx="35.5" cy="83" rx="4.5" ry="3.2" fill="#C8FFEA" opacity="0.72" />
            <ellipse cx="64.5" cy="83" rx="4.5" ry="3.2" fill="#C8FFEA" opacity="0.72" />
            {/* Arm creases */}
            <path d="M27.5 69.5 C31.5 69 34 66 34.5 62.5" fill="none" stroke="#168A66" strokeWidth="3" opacity="0.55" />
            <path d="M72.5 69.5 C68.5 69 66 66 65.5 62.5" fill="none" stroke="#168A66" strokeWidth="3" opacity="0.55" />
            {/* Glossy shine */}
            <path d="M35 28 Q41 22.5 51 22" fill="none" stroke="#FFFFFF" strokeWidth="4.2" opacity="0.7" />
            <ellipse cx="42" cy="60.5" rx="5.5" ry="2.4" fill="#FFFFFF" opacity="0.6" transform="rotate(-22 42 60.5)" />
            {/* Cute bear muzzle & face */}
            <ellipse cx="50" cy="46" rx="10.5" ry="7.2" fill="#D8FFF0" opacity="0.82" />
            <ChibiFace cx={50} cy={38.5} spread={12} eyeR={4.6} mouth="cat" cheekColor="#FF8DAA" cheekOpacity={0.78} scale={0.96} />
            <ellipse cx="50" cy="43.5" rx="3.4" ry="2.4" fill="#422422" />
          </g>
        </svg>
      );
    case 'swirl':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="14.5" fill="#FFF7EE" stroke="#4A2E2A" strokeWidth="2.3" />
          <path d="M20 5.5 A14.5 14.5 0 0 1 34.5 20 L20 20 Z" fill="#FF8DAA" />
          <path d="M20 34.5 A14.5 14.5 0 0 1 5.5 20 L20 20 Z" fill="#FF8DAA" />
          <circle cx="20" cy="20" r="14.5" fill="none" stroke="#4A2E2A" strokeWidth="2.3" />
          <circle cx="20" cy="20" r="8.5" fill="#FFF8EE" opacity="0.92" />
          <ellipse cx="14" cy="11" rx="3.5" ry="1.6" fill="#FFFFFF" opacity="0.7" transform="rotate(-25 14 11)" />
          <ChibiFace cx={20} cy={20.2} spread={4.2} eyeR={1.7} mouth="wink" cheekColor="#FF8DAA" cheekOpacity={0.75} scale={0.4} />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path
            d="M20 35 C8.5 26.5 4.5 19.2 4.5 13.2 C4.5 8 8.7 4.8 13.5 4.8 C16.6 4.8 18.8 6.5 20 8.8 C21.2 6.5 23.4 4.8 26.5 4.8 C31.3 4.8 35.5 8 35.5 13.2 C35.5 19.2 31.5 26.5 20 35 Z"
            fill="#A98DF0"
            stroke="#4A2E2A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <ellipse cx="12.5" cy="11.5" rx="3.2" ry="1.6" fill="#FFFFFF" opacity="0.72" transform="rotate(-25 12.5 11.5)" />
          <ChibiFace cx={20} cy={18.5} spread={4.6} eyeR={1.85} mouth="open" cheekColor="#FFD1E1" cheekOpacity={0.8} scale={0.42} />
        </svg>
      );
    case 'lemon':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="14.5" fill="#FFCE4B" stroke="#4A2E2A" strokeWidth="2.3" />
          <circle cx="20" cy="20" r="10.5" fill="#FFE796" />
          <ellipse cx="14" cy="12" rx="3.4" ry="1.6" fill="#FFFFFF" opacity="0.75" transform="rotate(-25 14 12)" />
          <ChibiFace cx={20} cy={20.2} spread={4.8} eyeR={1.9} mouth="smile" cheekColor="#FF8DAA" cheekOpacity={0.72} scale={0.43} />
        </svg>
      );
    case 'bean':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <ellipse cx="20" cy="20" rx="14.5" ry="11.5" fill="#6BBBF7" stroke="#4A2E2A" strokeWidth="2.3" />
          <ellipse cx="14" cy="13.5" rx="4" ry="1.8" fill="#FFFFFF" opacity="0.72" transform="rotate(-18 14 13.5)" />
          <ChibiFace cx={20} cy={20.4} spread={4.9} eyeR={1.9} mouth="cat" cheekColor="#FFA3BF" cheekOpacity={0.8} scale={0.44} />
        </svg>
      );
  }
};

export const StarIcon: React.FC<{ className?: string; filled?: boolean }> = ({
  className = 'w-6 h-6',
  filled = true,
}) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      d="M14 2.4l3.4 6.9 7.6 1.1-5.5 5.3 1.3 7.6L14 19.7l-6.8 3.6 1.3-7.6L3 10.4l7.6-1.1L14 2.4z"
      fill={filled ? '#FFD147' : '#E8D8C8'}
      stroke="#4A2E2A"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
    {filled && (
      <>
        <ellipse cx="11.5" cy="9.5" rx="1.9" ry="0.9" fill="#FFFFFF" opacity="0.7" transform="rotate(-24 11.5 9.5)" />
        <circle cx="11.2" cy="14" r="1.25" fill="#422422" />
        <circle cx="16.8" cy="14" r="1.25" fill="#422422" />
        <circle cx="10.8" cy="13.5" r="0.45" fill="#FFFFFF" />
        <circle cx="16.4" cy="13.5" r="0.45" fill="#FFFFFF" />
        <ellipse cx="9.2" cy="15.8" rx="1.4" ry="0.85" fill="#FF8DAA" opacity="0.75" />
        <ellipse cx="18.8" cy="15.8" rx="1.4" ry="0.85" fill="#FF8DAA" opacity="0.75" />
        <path d="M12.5 16 Q14 17.5 15.5 16" fill="none" stroke="#422422" strokeWidth="1.1" strokeLinecap="round" />
      </>
    )}
  </svg>
);

export const LifeCandyIcon: React.FC<{
  className?: string;
  active: boolean;
}> = ({ className = 'w-6 h-6', active }) => (
  <svg
    viewBox="0 0 28 28"
    className={`${className} transition-transform duration-200 ${active ? 'scale-100' : 'scale-90 opacity-35'}`}
    aria-hidden="true"
  >
    <path
      d="M14 23.8C6.8 18.2 3.2 13.8 3.2 9.2 3.2 5.7 5.9 3.4 9 3.4c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.1 0 5.8 2.3 5.8 5.8 0 4.6-3.6 9-10.8 14.6z"
      fill={active ? '#FF7A9A' : '#D5C3B8'}
      stroke="#4A2E2A"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {active && (
      <>
        <ellipse cx="8.6" cy="7.5" rx="2.1" ry="1" fill="#FFFFFF" opacity="0.72" transform="rotate(-24 8.6 7.5)" />
        <circle cx="11" cy="12" r="1.2" fill="#422422" />
        <circle cx="17" cy="12" r="1.2" fill="#422422" />
        <circle cx="10.6" cy="11.5" r="0.4" fill="#FFFFFF" />
        <circle cx="16.6" cy="11.5" r="0.4" fill="#FFFFFF" />
        <path d="M12.6 14.4 Q14 15.8 15.4 14.4" fill="none" stroke="#422422" strokeWidth="1.1" strokeLinecap="round" />
      </>
    )}
  </svg>
);
