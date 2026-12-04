"use client";
// C · 펼치는 지도 — 머리의 '지도'를 누르면 온순간 전체가 한 장으로(두 길이 받는 날에서 만난다). Esc · 닫기 · 뒤로 모두 닫힘.
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ROADS } from "@/lib/landing/siteMap";

export default function MapSheet() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey); document.documentElement.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; btn.current?.focus(); };
  }, [open]);
  return (
    <>
      <button ref={btn} type="button" className="omx-mapbtn" aria-expanded={open} aria-controls="omx-map-sheet" onClick={() => setOpen((v) => !v)}>
        <span className="omx-pill">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Z" /><path d="M9 4v14M15 6v14" /></svg>
          {open ? "닫기" : "지도"}
        </span>
      </button>
      {open && createPortal(
        <div id="omx-map-sheet" className="omx-sheet" role="dialog" aria-modal="true" aria-label="온순간 지도">
          <div className="omx-sheet-in">
            <p className="omx-sheet-h">어디로 걸어 볼까요?</p>
            <p className="omx-sheet-sub">세 길은 결국 한 곳에서 만나요.</p>
            <div className="omx-roads">
              {(["self", "give", "together"] as const).map((k) => { const r = ROADS[k]; return (
                <div key={r.title} className={`omx-road ${k}`}>
                  <p className="omx-road-t">{r.title}</p>
                  <ol>{r.stops.map((s) => <li key={s.t}><a href={s.href} onClick={() => setOpen(false)}><strong>{s.t}</strong><span>{s.l}</span></a></li>)}</ol>
                </div>
              ); })}
            </div>
            <a className="omx-meet" href={ROADS.meet.href} onClick={() => setOpen(false)}><strong>{ROADS.meet.t}</strong><span>{ROADS.meet.l}</span></a>
            <nav aria-label="온순간 알아보기" className="omx-sheet-more">{ROADS.more.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</nav>
            <button type="button" className="omx-sheet-close" onClick={() => setOpen(false)}>닫기</button>
          </div>
        </div>,
        document.body, // 머리의 흐림(backdrop-filter)이 fixed 판을 머리 안에 가두므로 body 에 그린다
      )}
    </>
  );
}
