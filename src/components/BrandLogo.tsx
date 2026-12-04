import React from "react";

export const LOGO_PIECE_LEFT =
  "M16 74V22C16 18.686 18.686 16 22 16H29.2C31.76 16 34.16 17.24 35.64 19.33L48 36.8V57.5L32 35.2V74C32 77.314 29.314 80 26 80H22C18.686 80 16 77.314 16 74Z";

export const LOGO_PIECE_RIGHT =
  "M80 74V22C80 18.686 77.314 16 74 16H66.8C64.24 16 61.84 17.24 60.36 19.33L48 36.8V57.5L64 35.2V74C64 77.314 66.686 80 70 80H74C77.314 80 80 77.314 80 74Z";

export const LOGO_DOT_RECT = {
  x: 41.5,
  y: 67,
  width: 13,
  height: 13,
  rx: 4.2,
} as const;

interface BrandLogoMarkProps {
  variant?: "dark" | "light" | "badge";
  className?: string;
}

/**
 * Monogram geometris minimalis "My School ID" (Modular M / Open Scholar Mark)
 * tersusun dari 3 keping: pilar kiri, pilar kanan, dan titik identitas/presensi.
 */
export const BrandLogoMark: React.FC<BrandLogoMarkProps> = ({
  variant = "dark",
  className = "w-8 h-8",
}) => {
  const palette =
    variant === "light"
      ? { left: "#0F172A", right: "#0D9488", dot: "#14B8A6" }
      : variant === "badge"
      ? { left: "#FFFFFF", right: "#99F6E4", dot: "#5EEAD4" }
      : { left: "#FFFFFF", right: "#2DD4BF", dot: "#5EEAD4" };

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {variant === "badge" && (
        <>
          <defs>
            <linearGradient id="mysch-badge-bg" x1="0" y1="0" x2="96" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0F766E" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
          </defs>
          <rect width="96" height="96" rx="22" fill="url(#mysch-badge-bg)" />
        </>
      )}
      <path d={LOGO_PIECE_LEFT} fill={palette.left} />
      <path d={LOGO_PIECE_RIGHT} fill={palette.right} />
      <rect
        x={LOGO_DOT_RECT.x}
        y={LOGO_DOT_RECT.y}
        width={LOGO_DOT_RECT.width}
        height={LOGO_DOT_RECT.height}
        rx={LOGO_DOT_RECT.rx}
        fill={palette.dot}
      />
    </svg>
  );
};

interface BrandWordmarkProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

/**
 * Wordmark modern "My School ID" untuk header maupun splash intro reveal.
 */
export const BrandWordmark: React.FC<BrandWordmarkProps> = ({
  variant = "dark",
  showTagline = false,
  className = "",
}) => {
  const mainColor = variant === "dark" ? "text-white" : "text-slate-900";
  const accentStyle =
    variant === "dark"
      ? "bg-teal-400/15 text-teal-300 border-teal-400/30"
      : "bg-teal-50 text-teal-700 border-teal-200";
  const taglineColor = variant === "dark" ? "text-slate-400" : "text-slate-500";

  return (
    <div className={`flex flex-col leading-none select-none ${className}`}>
      <div className="flex items-center gap-2 whitespace-nowrap">
        <span
          className={`font-extrabold tracking-tight text-[clamp(1.35rem,3.6vw,2.5rem)] ${mainColor}`}
        >
          My School
        </span>
        <span
          className={`font-extrabold tracking-wider text-[clamp(0.9rem,2vw,1.35rem)] px-2.5 py-1 rounded-xl border ${accentStyle}`}
        >
          ID
        </span>
      </div>
      {showTagline && (
        <span
          className={`mt-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] whitespace-nowrap ${taglineColor}`}
        >
          Agenda &amp; Presensi Guru
        </span>
      )}
    </div>
  );
};
