import { JourneyPage } from "@/components/site/GiftPages";
import { JOURNEY_VIEWS } from "@/lib/landing/features";
import type { Metadata } from "next";

const title = "사춘기 아이와 함께 — 온순간";
const description = "아이도 자라는 중. 나도 자라는 중. 함께한 하루를 이야기 초상으로 만나고, 나에게 남길 말과 아이에게 건넬 말을 고릅니다.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/gift/teen/" },
  openGraph: { title, description, url: "/gift/teen/", images: [{ url: "/teen-portrait/ice.webp", width: 724, height: 724, alt: "서로 다른 맛 아이스크림을 든 부모와 아이" }] },
};


export default function TeenPage() {
  // 11-30: 홈과 한 톤 — 여정 틀 하나(JourneyPage). 예전 시안(teenPortrait.html)은 파일로 남겨 둔다
  return <JourneyPage j={JOURNEY_VIEWS.find((x) => x.key === "teen")!} />;
}
