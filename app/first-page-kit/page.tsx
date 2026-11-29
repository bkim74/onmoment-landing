import type { Metadata } from "next";
import FirstPage from "@/components/site/FirstPage";

// 11-30 범님: 지금 톤으로 — 예전 실험 페이지(FirstPageKitLanding.tsx · track.ts)는 보존, 지도 '나에게 쓰기'의 한 정거장으로 검색에도 연다.
export const metadata: Metadata = {
  alternates: { canonical: "/first-page-kit/" },
  title: "나의 첫 쪽 — 온순간",
  description: "비어 있는 첫 쪽이 도착했어요. 오늘 남긴 한 줄은 내일의 나에게 돌아오고, 시간이 지나 하나의 이야기로 엮여요.",
  openGraph: {
    title: "나의 첫 쪽이 도착했어요 — 온순간",
    description: "오늘 남긴 한 줄은 내일의 나에게 돌아와요.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "온순간" }],
  },
};

export default function FirstPageKitPage() {
  return <FirstPage />;
}
