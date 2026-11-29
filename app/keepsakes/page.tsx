import type { Metadata } from "next";
import KeepsakesPage from "@/components/site/KeepsakesPage";

export const metadata: Metadata = {
  alternates: { canonical: "/keepsakes/" },
  title: "간직하는 한 장 — 온순간",
  description: "오늘의 장면이 내 말 그대로 한 장으로 남아요. 간직하고, 사진으로 저장하고, 원하면 소중한 분에게 건네요.",
  openGraph: { title: "간직하는 한 장 — 온순간", description: "오늘의 장면이, 한 장으로 남아요.", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "온순간" }] },
};

export default function Page() {
  // 11-30: 예전 디자인 시안(봉투 화면)을 지금 톤 페이지로 — 원본 keepsakesHtml 은 보존
  return <KeepsakesPage />;
}
