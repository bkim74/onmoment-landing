"use client";
// B · 누구와의 여정 — 가운데 '나', 둘레에 받는 분 일곱. 누르면 그 여정의 때 · 예시 한 문장 · '이 여정 걸어 보기'.
import { useState } from "react";
import { WHO } from "@/lib/landing/siteMap";

export default function WhoMap({ eyebrow = true }: { eyebrow?: boolean }) {
  const [on, setOn] = useState(0);
  const cur = WHO[on];
  return (
    <section id="who" className="omx-who" aria-labelledby="omx-who-h">
      {eyebrow && <p className="omx-eyebrow">이야기 선물</p>}
      <h2 id="omx-who-h">누구와 걸어온 날들인가요?</h2>
      <div className="omx-star">
        <span className="omx-star-me" aria-hidden="true">나</span>
        <ul>
          {WHO.map((w, i) => {
            const a = -Math.PI / 2 + (i * 2 * Math.PI) / WHO.length;
            return (
              <li key={w.key} style={{ left: `calc(50% + ${(Math.cos(a) * 36).toFixed(2)}%)`, top: `calc(50% + ${(Math.sin(a) * 36).toFixed(2)}%)` }}>
                <button type="button" aria-pressed={on === i} onClick={() => setOn(i)}>{w.label}</button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="omx-who-card" aria-live="polite">
        <span className="omx-who-meta">{cur.name} · {cur.moments}</span>
        <span className="omx-who-ep">“{cur.episode}”</span>
        <span className="omx-who-note">가상 예시 장면</span>
        <a className="omx-btn" href={cur.href}>이 여정 걸어 보기 →</a>
      </div>
      <a className="omx-quiet" href="/gift/how/">함께 쓰는 법 →</a>
    </section>
  );
}
