"use client";
// A · 1분 둘러보기 — 한 줄의 길 다섯 정거장. 누르면 그 자리가 펼쳐지고 가는 길이 나온다.
import { useState } from "react";
import { TOUR } from "@/lib/landing/siteMap";

export default function TourPath() {
  const [open, setOpen] = useState(0);
  return (
    <section id="tour" className="omx-tour" aria-labelledby="omx-tour-h">
      <p className="omx-eyebrow">1분 둘러보기</p>
      <h2 id="omx-tour-h">오늘의 한 장이 선물이 되기까지</h2>
      <ol>
        {TOUR.map((s, i) => (
          <li key={s.t} className={open === i ? "on" : undefined}>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="omx-tour-no" aria-hidden="true">{i + 1}</span>
              <span className="omx-tour-txt"><strong>{s.t}</strong><span>{s.l}</span></span>
            </button>
            {open === i && <a href={s.href}>{s.go} →</a>}
          </li>
        ))}
      </ol>
    </section>
  );
}
