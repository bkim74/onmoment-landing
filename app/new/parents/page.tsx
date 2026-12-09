import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JourneyPage } from "@/components/site/GiftPages";
import ChilsunDoor from "@/components/site/ChilsunDoor";
import { JOURNEY_VIEWS } from "@/lib/landing/features";

// 새 부모님 선물(12-09 범님 '기존 페이지는 두고, 다른 페이지로') — 칠순 문(그분이 늘 하시던 말 한 줄 → 앱 선물 준비) + 지금의 부모님 이야기 그대로.
//   /gift/parents/ 는 그대로 둔다 · 검색 노출 없음. 옮길 때는 app/gift/[journey]/page.tsx 의 parents 에 <ChilsunDoor /> 를 더하고 이 페이지를 지운다.
export const metadata: Metadata = {
  title: "온순간 — 부모님의 말 한마디로 시작하는 칠순 선물",
  description: "그분이 늘 하시던 말 한 줄로 시작해, 가족이 함께 쓴 이야기로 건네요.",
  alternates: { canonical: "/new/parents/" },
  robots: { index: false, follow: false },
};

export default function NewParents() {
  const j = JOURNEY_VIEWS.find((x) => x.key === "parents");
  if (!j) notFound();
  return <><ChilsunDoor /><JourneyPage j={j} /></>;
}
