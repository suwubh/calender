import type { MonthTheme } from "@/lib/calendar";

type MonthHeroArtProps = {
  theme: MonthTheme;
  monthNumber: number;
};

export function MonthHeroArt({ theme, monthNumber }: MonthHeroArtProps) {
  const celestialX = 170 + ((monthNumber * 37) % 320);
  const celestialY = 76 + ((monthNumber * 19) % 60);
  const ridgeShift = (monthNumber % 5) * 12;
  const stars = Array.from({ length: 7 }, (_, index) => ({
    key: index,
    x: 86 + ((index * 73 + monthNumber * 31) % 470),
    y: 48 + ((index * 29 + monthNumber * 11) % 100),
    size: 1.5 + ((index + monthNumber) % 3),
  }));

  return (
    <svg
      viewBox="0 0 720 420"
      aria-hidden="true"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`sky-${monthNumber}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={theme.skyTop} />
          <stop offset="100%" stopColor={theme.skyBottom} />
        </linearGradient>
        <linearGradient id={`ridge-${monthNumber}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={theme.ridgeLight} />
          <stop offset="100%" stopColor={theme.ridgeDark} />
        </linearGradient>
        <linearGradient id={`accent-${monthNumber}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={theme.accentSoft} />
          <stop offset="100%" stopColor={theme.accent} />
        </linearGradient>
      </defs>

      <rect width="720" height="420" fill={`url(#sky-${monthNumber})`} />

      {monthNumber >= 8 ? (
        <>
          {stars.map((star) => (
            <circle
              key={star.key}
              cx={star.x}
              cy={star.y}
              r={star.size}
              fill="#ffffff"
              opacity="0.8"
            />
          ))}
          <circle cx={celestialX} cy={celestialY} r="44" fill="#fffdf7" opacity="0.9" />
        </>
      ) : (
        <circle cx={celestialX} cy={celestialY} r="46" fill="#fff9df" opacity="0.92" />
      )}

      <path
        d={`M0 300 L125 ${260 - ridgeShift} L245 ${284 - ridgeShift} L370 ${236 + ridgeShift} L490 ${
          252 - ridgeShift
        } L610 ${210 + ridgeShift} L720 252 L720 420 L0 420 Z`}
        fill={`url(#ridge-${monthNumber})`}
      />
      <path
        d={`M0 336 L115 ${308 - ridgeShift} L255 ${344 - ridgeShift} L408 ${290 + ridgeShift} L560 ${
          330 - ridgeShift
        } L720 288 L720 420 L0 420 Z`}
        fill={theme.ridgeDark}
        opacity="0.84"
      />
      <path
        d={`M0 360 L168 398 L342 ${326 + ridgeShift} L480 ${390 - ridgeShift} L615 ${
          334 + ridgeShift
        } L720 382 L720 420 L0 420 Z`}
        fill={theme.accent}
        opacity="0.97"
      />
      <path
        d={`M0 344 L138 ${286 - ridgeShift} L266 ${322 - ridgeShift} L394 ${274 + ridgeShift} L518 ${
          304 - ridgeShift
        } L720 246 L720 312 L566 368 L418 308 L265 382 L108 290 L0 332 Z`}
        fill="#ffffff"
        opacity="0.94"
      />
      <path
        d="M430 190 C446 160, 472 148, 506 150 C484 160, 466 182, 454 212 Z"
        fill={theme.accent}
        opacity="0.92"
      />
      <circle cx="468" cy="150" r="5" fill={theme.ridgeDark} opacity="0.95" />
      <path
        d="M472 156 L460 206 L475 206 L468 238"
        fill="none"
        stroke={theme.ridgeDark}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M475 161 L497 147"
        fill="none"
        stroke={theme.ridgeDark}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="518" cy="132" r="2.5" fill="#ffffff" opacity="0.65" />
      <circle cx="536" cy="144" r="2" fill="#ffffff" opacity="0.65" />
      <circle cx="548" cy="126" r="1.8" fill="#ffffff" opacity="0.65" />
      <rect
        x="560"
        y="248"
        width="160"
        height="124"
        rx="28"
        fill={`url(#accent-${monthNumber})`}
        opacity="0.98"
      />
    </svg>
  );
}

