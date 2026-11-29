"use client";
// 공지 목록 — 앱의 공지 관리(/admin/notices)에서 올린 것을 바로 읽는다(app.onmoment.kr/api/notices · 1분 캐시).
// 처음 그림은 파일 사본(lib/landing/notices.ts) — 앱을 못 읽어도 그대로 보인다.
import { useEffect, useState } from "react";
import type { Notice } from "@/lib/landing/notices";

const APP = process.env.NEXT_PUBLIC_APP_ORIGIN ?? "https://app.onmoment.kr";
const fmt = (d: string) => { const [y, m, dd] = d.split("-").map(Number); return `${y}년 ${m}월 ${dd}일`; };

export default function NoticeList({ initial }: { initial: Notice[] }) {
  const [list, setList] = useState<Notice[]>(initial);
  useEffect(() => {
    const ac = new AbortController();
    fetch(`${APP}/api/notices`, { signal: ac.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { notices?: Notice[]; error?: string } | null) => { if (j && !j.error && Array.isArray(j.notices)) setList(j.notices); })
      .catch(() => {});
    return () => ac.abort();
  }, []);
  const now = list.filter((n) => !n.ended);
  const past = list.filter((n) => n.ended);
  return (
    <>
      {now.length === 0 ? (
        <p className="omn-empty" data-notice-empty>새 소식이 생기면 이곳에 가장 먼저 알려 드릴게요.</p>
      ) : (
        <ul className="omn-list">{now.map((n) => <Item key={n.id} n={n} />)}</ul>
      )}
      {past.length > 0 && (
        <details className="omn-past"><summary>지난 공지</summary><ul className="omn-list">{past.map((n) => <Item key={n.id} n={n} />)}</ul></details>
      )}
    </>
  );
}

function Item({ n }: { n: Notice }) {
  return (
    <li id={n.id} className="omn-item" data-notice-item>
      <time dateTime={n.date}>{fmt(n.date)}</time>
      <h2>{n.title}</h2>
      <p>{n.body}</p>
      {n.link && <a href={n.link.href}>{n.link.label} <span aria-hidden="true">→</span></a>}
    </li>
  );
}
