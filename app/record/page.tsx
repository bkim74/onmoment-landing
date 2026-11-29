// 나에게 남기는 기록(11-30) — 홈과 한 톤 · 서비스 사실표(features.ts) 기준. 예전 메인(v4 · 끝난 이벤트)은 lib/landing/homeHtml.ts 에 남아 있지만 그리지 않는다.
import type { Metadata } from "next";
import RecordPage from "@/components/site/RecordPage";

export const metadata: Metadata = {
  alternates: { canonical: "/record/" },
  title: "나에게 남기는 기록 — 온순간",
  description: "하루 한 장면, 내 말 그대로. 낮에 담고, 밤에 한 편으로 간직하고, 아침에 어제의 한 줄을 다시 만나요.",
  // 링크 미리보기(카톡 · 11-30 범님): 창가의 빈 쪽 — 이 페이지 맨 위와 같은 그림
  openGraph: { title: "나에게 쓰기 — 하루 한 장면, 내 말 그대로 · 온순간", description: "낮에 담고, 밤에 한 편으로 간직하고, 아침에 어제의 한 줄을 다시 만나요.", images: [{ url: "/og-record.jpg", width: 1200, height: 630, alt: "아침 햇살 드는 창가, 탁자 위에 펼쳐 둔 빈 노트와 물 한 잔" }] },
  twitter: { card: "summary_large_image", title: "나에게 쓰기 — 온순간", description: "하루 한 장면, 내 말 그대로.", images: ["/og-record.jpg"] },
};

export default function Page() {
  return <RecordPage />;
}
