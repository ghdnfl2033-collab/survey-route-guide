"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import Mosaic from "@/components/login/Mosaic";

// 입장 화면: 캠코(한국자산관리공사) 공공기관 포털 스타일의 깔끔한 로그인 화면 (접속 코드 확인 동작은 기존 그대로)
export default function LoginPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (res.ok) {
        router.replace("/");
        router.refresh();
        return;
      }
      const data = await res.json().catch(() => null);
      setMessage(data?.error?.message ?? "입장하지 못했어요. 다시 시도해 주세요.");
    } catch {
      setMessage("서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="login-shell">
      <header className="kamco-topbar">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-8">
          <BrandLogo subtitle="국유재산 실태조사 · 방문 순서 계산 포털" />
          <div className="hidden items-center gap-2 rounded-lg border border-[var(--nav-line)] bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] sm:flex">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[var(--kamco-blue)]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>접속 코드 인증 전용</span>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-10 md:px-8 lg:py-14">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <section className="space-y-6 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold tracking-tight text-[var(--kamco-blue)]">
                <span className="inline-block h-3 w-1 rounded-full bg-[var(--kamco-red)]" aria-hidden="true" />
                <span>국유재산 현장 실태조사 업무 지원</span>
              </div>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--kamco-navy)] sm:text-4xl">
                가장 짧은 현장 방문 순서를
                <br />
                <span className="text-[var(--kamco-blue)]">한눈에, 정확하게</span>
              </h1>
              <p className="max-w-lg text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                엑셀 필지 목록을 올리거나 주소를 붙여넣으면 자차·대중교통·도보별로{" "}
                <strong className="font-semibold text-[var(--ink)]">총 소요 시간이 가장 짧은 방문 순서</strong>를 계산해 지도와 표로 정리하고 엑셀로 내려받을 수 있습니다.
              </p>
            </div>

            <div className="login-hero-card p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5 border-b border-[#eef2f7] pb-3.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--kamco-blue-soft)] text-[var(--kamco-blue)]" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                    <polyline points="10 17 15 12 10 7" />
                    <line x1="15" y1="12" x2="3" y2="12" />
                  </svg>
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[var(--kamco-navy)]">업무 포털 입장</h2>
                  <p className="text-xs text-[var(--nav-muted)]">안내받은 접속 코드를 입력해 시작하세요.</p>
                </div>
              </div>

              <form onSubmit={submit} className="space-y-3.5">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[var(--ink)]" htmlFor="access-code">
                    접속 코드
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      id="access-code"
                      type="password"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="접속 코드를 입력하세요"
                      autoFocus
                      autoComplete="off"
                      className="min-w-0 flex-1 border border-[var(--nav-rule)] bg-white px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-slate-400"
                    />
                    <button
                      type="submit"
                      disabled={busy || code.length === 0}
                      className="btn-kamco-primary shrink-0 text-sm"
                    >
                      <span>{busy ? "확인 중…" : "입장하기"}</span>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </button>
                  </div>
                </div>

                {message && (
                  <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                    {message}
                  </p>
                )}
              </form>
            </div>
          </section>

          <section className="lg:col-span-6" aria-label="주요 기능 안내">
            <Mosaic />
          </section>
        </div>
      </main>

      <footer className="border-t border-[var(--nav-line)] bg-white/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-3.5 text-xs text-[var(--nav-muted)] md:px-8">
          <span>실태조사 길잡이 · 국유재산 방문 동선 지원 서비스</span>
          <span>개인정보 보호를 위해 주소 외 개인정보는 파일에 포함하지 마세요.</span>
        </div>
      </footer>
    </div>
  );
}
