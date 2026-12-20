interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="atw-mark-grad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="#0B0B11" />
        <rect
          x="1.5"
          y="1.5"
          width="61"
          height="61"
          rx="12.5"
          stroke="url(#atw-mark-grad)"
          strokeOpacity="0.55"
          strokeWidth="2.5"
        />
        <path
          d="M18 46L30.2 18H33.8L46 46H40.8L38.1 39.4H25.9L23.2 46H18ZM27.7 35H36.3L32 24.4L27.7 35Z"
          fill="url(#atw-mark-grad)"
        />
        <circle cx="16" cy="16" r="2.6" fill="#60A5FA" />
        <circle cx="48" cy="48" r="2.6" fill="#A855F7" />
        <path d="M18.6 16H25" stroke="#60A5FA" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M39 48H45.4" stroke="#A855F7" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="font-[var(--font-display)] text-[1.0625rem] font-semibold tracking-tight text-white">
        Abbas<span className="brand-gradient-text">TechWorks</span>
      </span>
    </span>
  );
}
