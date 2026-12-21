import type { Metadata } from "next";
import { Inter, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

// 글꼴은 빌드할 때 내려받아 이 서버에서 직접 내보낸다 (실행 중에 외부 글꼴 서버를 부르지 않는다)
// 영문·숫자용 Inter, 한글용 Noto Sans KR (깔끔한 공공기관 고딕 톤)
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const notoKr = Noto_Sans_KR({ variable: "--font-noto-kr", weight: ["400", "500", "700"], preload: false, display: "swap" });

export const metadata: Metadata = {
  title: "실태조사 길잡이 · 국유재산 방문 동선 안내",
  description: "국유재산 실태조사 방문 순서를 이동 수단별로 가장 짧게 계산해 주는 업무 지원 포털입니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${inter.variable} ${notoKr.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
