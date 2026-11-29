// 공지 — 이벤트 · 바뀐 점 · 안내를 한곳에(11-29: 홈의 이벤트 구역을 내리고 여기로). 원본은 앱의 공지 관리(/admin/notices) · 파일 사본 lib/landing/notices.ts.
import type { Metadata } from "next";
import { NOTICES } from "@/lib/landing/notices";
import NoticeList from "./NoticeList";
import "../notice.css";

export const metadata: Metadata = {
  alternates: { canonical: "/notice/" },
  title: "공지 — 온순간",
  description: "온순간의 이벤트와 새 소식을 모아 두는 곳이에요.",
  openGraph: { title: "공지 — 온순간", description: "온순간의 이벤트와 새 소식을 모아 두는 곳이에요.", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "온순간" }] },
};

export default function NoticePage() {
  return (
    <main id="content" className="omn" tabIndex={-1}>
      <p className="omn-eyebrow">온순간 소식</p>
      <h1>공지</h1>
      <p className="omn-lead">이벤트와 새 소식을 이곳에 모아 둬요.</p>
      <NoticeList initial={NOTICES} />
    </main>
  );
}
