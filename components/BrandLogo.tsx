// 캠코(한국자산관리공사) 공공기관 포털 스타일에서 영감을 받은 깔끔한 브랜드 심볼 + 타이틀
export default function BrandLogo({
  subtitle = "국유재산 실태조사 · 최적 동선 안내",
  compact = false,
}: {
  subtitle?: string;
  compact?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex shrink-0 items-center justify-center rounded-xl bg-[var(--kamco-blue)] shadow-xs ${
          compact ? "h-9 w-9" : "h-10 w-10"
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className={compact ? "h-6 w-6" : "h-7 w-7"} fill="none">
          <path
            d="M29.5 21.5A10 10 0 1 1 19.5 10"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="20" r="2.8" fill="#FFFFFF" />
          <path
            d="M22.5 17L30 9.5M30 9.5H24.5M30 9.5V15"
            stroke="#FF3B47"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="brand-title">실태조사 길잡이</span>
          <span className="hidden rounded bg-[var(--kamco-blue-soft)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--kamco-blue)] sm:inline-block">
            국유재산 관리
          </span>
        </div>
        <p className="brand-sub mt-0.5 truncate">{subtitle}</p>
      </div>
    </div>
  );
}
