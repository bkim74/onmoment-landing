import type { Metadata } from "next";
import GiftReceive from "@/components/site/GiftReceive";

export const metadata: Metadata = {
  alternates: { canonical: "/gift/receive/" },
  title: "받는 날 · 간직 — 온순간",
  description: "링크 하나로 바로 열리고, 한 장씩 천천히 읽어요. 건넨 이야기는 받은 분 곁에도, 나에게도 남아요.",
  openGraph: { title: "받는 날 · 간직 — 온순간", description: "건넨 이야기가 도착하는 날.", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "온순간" }] },
};

export default function Page() {
  return <GiftReceive />;
}
