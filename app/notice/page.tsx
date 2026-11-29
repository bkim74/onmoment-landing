// 공지 — 이벤트 · 바뀐 점 · 안내를 한곳에(11-29: 홈의 이벤트 구역을 내리고 여기로). 원본은 lib/landing/notices.ts.
import type { Metadata } from "next";
import { NOTICES } from "@/lib/landing/notices";
import "../notice.css";

export const metadata: Metadata = {
  title: "공지 — 온순간",
  description: "온순간의 이벤트와 새 소식을 모아 두는 곳이에요.",
  openGraph: { title: "공지 — 온순간", description: "온순간의 이벤트와 새 소식을 모아 두는 곳이에요.", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "온순간" }] },
};

const fmt = (d: string) => { const [y, m, dd] = d.split("-").map(Number); return `${y}년 ${m}월 ${dd}일`; };

export default function NoticePage() {
  const now = NOTICES.filter((n) => !n.ended);
  const past = NOTICES.filter((n) => n.ended);
  return (
    <main id="content" className="omn" tabIndex={-1}>
      <p className="omn-eyebrow">온순간 소식</p>
      <h1>공지</h1>
      <p className="omn-lead">이벤트와 새 소식을 이곳에 모아 둬요.</p>
      {now.length === 0 ? (
        <p className="omn-empty">새 소식이 생기면 이곳에 가장 먼저 알려 드릴게요.</p>
      ) : (
        <ul className="omn-list">{now.map((n) => <Item key={n.id} n={n} />)}</ul>
      )}
      {past.length > 0 && (
        <details className="omn-past"><summary>지난 공지</summary><ul className="omn-list">{past.map((n) => <Item key={n.id} n={n} />)}</ul></details>
      )}
    </main>
  );
}

function Item({ n }: { n: (typeof NOTICES)[number] }) {
  return (
    <li id={n.id} className="omn-item">
      <time dateTime={n.date}>{fmt(n.date)}</time>
      <h2>{n.title}</h2>
      <p>{n.body}</p>
      {n.link && <a href={n.link.href}>{n.link.label} <span aria-hidden="true">→</span></a>}
    </li>
  );
}
