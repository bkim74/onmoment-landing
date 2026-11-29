"use client";
// 모든 페이지 공통 띠(11-30 범님: '하나의 이야기'를 모든 페이지에 · 나에게 · 너에게 · 함께 쓰기로 모든 여정을 직관적으로).
// 홈은 같은 내용이 본문에 있고, 법적 고지 페이지는 고지만 남긴다.
import { usePathname } from "next/navigation";
import OneStory from "./OneStory";
import { WAYS } from "@/lib/landing/features";

const SKIP = ["/", "/privacy/", "/terms/"];

export default function WaysBand() {
  const path = usePathname() ?? "/";
  const p = path.endsWith("/") ? path : path + "/";
  if (SKIP.includes(p)) return null;
  return (
    <aside className="omx-band" aria-label="세 가지 쓰기와 하나의 이야기">
      <section className="omx-sec omx-ways" aria-labelledby="omx-ways-h">
        <p className="omx-eyebrow">온순간에서 쓰는 세 가지</p>
        <h2 id="omx-ways-h">나에게 · 너에게 · 함께 쓰기</h2>
        <ul className="omx-ways-list">{WAYS.map((w, i) => (
          <li key={w.key} className={w.key}><a href={w.href} aria-current={p.startsWith(w.href) && (w.href !== "/gift/" || !p.startsWith("/gift/how/")) ? "page" : undefined}>
            <span className="omx-one-dot" aria-hidden="true">{i + 1}</span><strong>{w.title}</strong><span>{w.line}</span>
          </a></li>
        ))}</ul>
      </section>
      <OneStory />
    </aside>
  );
}
