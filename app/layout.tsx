import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "./site.css";
import "./core.css";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import WaysBand from "@/components/site/WaysBand";

const SITE_URL = "https://onmoment.kr";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "온순간 — 오늘을 담아, 나에게 선물하세요.",
  description:
    "사진은 수만 장인데, 그날의 마음은 한 줄도 없습니다. 하루 한 줄이면, 그 마음이 내 책이 됩니다.",
  // 대표 주소는 페이지마다(11-30: 레이아웃에 두면 모든 페이지가 홈을 대표로 가리켜 검색에서 사라졌다)
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "온순간",
    title: "온순간 — 오롯이 나에게 주는 선물",
    description: "하루를 한 장으로 간직하고, 소중한 날엔 함께 쓴 이야기로 건네요.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "온순간" }],
    locale: "ko_KR",
  },
  twitter: {
    card: "summary_large_image",
    title: "온순간 — 오롯이 나에게 주는 선물",
    description: "하루를 한 장으로 간직하고, 소중한 날엔 함께 쓴 이야기로 건네요.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  // 기계가독 저작권·라이선스 신호 (복제본 대비 출처 명시)
  other: {
    copyright: "© 온순간 (OnMoment). All rights reserved.",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500&family=Gowun+Batang:wght@400;700&family=Noto+Serif+KR:wght@300;400;500;600&family=Noto+Sans+KR:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#F5EDE0" />
        {/* 라이선스(이용약관) 연결 — 기계가독 권리 신호 */}
        <link rel="license" href={`${SITE_URL}/terms/`} />
        {/* 원저자·발행 주체 귀속 — 복제본 대비 출처(provenance) 신호 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "온순간",
              alternateName: "OnMoment",
              url: SITE_URL,
              logo: `${SITE_URL}/icon-192.png`,
            }),
          }}
        />
      </head>
      <body>
        <a className="omx-skip" href="#content">본문으로 바로가기</a>
        <SiteHeader />
        {children}
        <WaysBand />
        <SiteFooter />
        <Script src="/landing/invite-link.js" strategy="afterInteractive" />
        {/* 의견 남기기(첫 사용 설문·막힌 곳) + 익명 방문·선택 측정 — 앱과 같은 위젯 한 파일 */}
        <Script src="https://app.onmoment.kr/feedback/widget.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
