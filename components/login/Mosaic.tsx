import type { ReactNode } from "react";

// 로그인 화면 오른쪽의 캠코 스타일 비주얼 쇼케이스 (아이소메트릭 경로 일러스트 + 4대 핵심 기능 안내)
type FeatureItem = {
  title: string;
  desc: string;
  icon: ReactNode;
};

const FEATURES: FeatureItem[] = [
  {
    title: "필지 목록 일괄 등록",
    desc: "엑셀·CSV 업로드 또는 주소 붙여넣기",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M8 13h8M8 17h5" />
      </svg>
    ),
  },
  {
    title: "수단별 최단 동선",
    desc: "자차·대중교통·도보 소요 시간 최적화",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="19" r="3" />
        <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
        <circle cx="18" cy="5" r="3" />
      </svg>
    ),
  },
  {
    title: "지도 확인 및 순서 조정",
    desc: "필지 위치 수동 지정 및 드래그 순서 변경",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: "현장 기록 · 엑셀 출력",
    desc: "이용 현황·메모 기록 및 A4 가로 인쇄",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
  },
];

export default function Mosaic() {
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-[var(--nav-line)] bg-white shadow-sm">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eef4fb]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-route.jpg"
            alt="국유재산 필지 간 최적 방문 동선을 시각화한 일러스트"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-[var(--nav-line)] bg-white px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--kamco-blue)]" aria-hidden="true" />
            <span className="text-xs font-semibold text-[var(--kamco-navy)]">실태조사 방문 순서 최적화</span>
          </div>
          <span className="text-xs text-[var(--nav-muted)]">1회 최대 30필지 · 다일 일정 자동 분할</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {FEATURES.map((f) => (
          <div key={f.title} className="kamco-feature-tile flex items-start gap-3">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--kamco-blue-soft)] text-[var(--kamco-blue)]"
              aria-hidden="true"
            >
              {f.icon}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-[var(--ink)]">{f.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
