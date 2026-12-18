import type { Metadata } from "next";
import GiftForms from "@/components/site/GiftForms";

export const metadata: Metadata = {
  alternates: { canonical: "/gift/forms/" },
  title: "선물의 모습 · 예시 — 온순간",
  description: "한 문장 · 카드 · 디지털 책은 시범 운영 중이라 지금 누구나 만들어 볼 수 있어요. 종이책과 이야기 초상 소품은 정식 서비스에서 만나요.",
  openGraph: { title: "선물의 모습 · 예시 — 온순간", description: "내 말로 엮은 이야기를, 이런 모습으로 건네요.", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "온순간" }] },
};

export default function Page() {
  return <GiftForms />;
}
