export function BrandMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tl-brand-sea" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6CD9E2" />
          <stop offset="1" stopColor="#0D6776" />
        </linearGradient>
        <linearGradient id="tl-brand-sun" x1="14" y1="8" x2="28" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE08A" />
          <stop offset="1" stopColor="#F58A18" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="11" fill="#0B2531" />
      <circle cx="22.3" cy="16.5" r="7.2" fill="url(#tl-brand-sun)" />
      <path d="M4.5 22.2c3.2 0 3.2 3 6.4 3s3.2-3 6.4-3 3.2 3 6.4 3 3.2-3 6.4-3 3.2 3 6.4 3" transform="translate(0 2.2)" stroke="url(#tl-brand-sea)" strokeWidth="2.7" strokeLinecap="round" />
      <path d="M4.5 16.4c3.2 0 3.2 2.5 6.4 2.5s3.2-2.5 6.4-2.5" stroke="#D0F4F7" strokeOpacity=".7" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a className="site-brand" href="#/overview" aria-label="TideLume UI 首页">
      <BrandMark size={34} />
      {!compact ? (
        <span className="site-brand__copy">
          <span className="site-brand__name">TideLume</span>
          <span className="site-brand__sub">潮光 UI · v0.2</span>
        </span>
      ) : null}
    </a>
  );
}
