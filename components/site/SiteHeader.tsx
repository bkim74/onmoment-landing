"use client";
// 온순간 지도(위) — 모든 페이지 같은 자리 · 같은 모양. 지금 갈래는 밑줄로. 휴대폰은 두 줄(이름 · 시작하기 / 지도 옆으로 흐름).
import { usePathname } from "next/navigation";
import { TOP_MAP, START, RECORDS, currentOf } from "@/lib/landing/siteMap";
import MapSheet from "./MapSheet";

export default function SiteHeader() {
  const cur = currentOf(usePathname() ?? "/");
  return (
    <header className="omx-head" data-omx-head>
      <div className="omx-head-row">
        <a className="omx-brand" href="/" aria-label="온순간 처음으로">
          <span className="omx-mark" aria-hidden="true" />
          <span>온순간</span>
        </a>
        <nav className="omx-map" aria-label="온순간 지도">
          {TOP_MAP.map((l) => (
            <a key={l.href} href={l.href} aria-label={l.short ? l.label : undefined} className={[cur === l.href ? "on" : "", l.short ? "has-short" : ""].filter(Boolean).join(" ") || undefined} aria-current={cur === l.href ? "page" : undefined}><span className="omx-long">{l.label}</span>{l.short && <span className="omx-short" aria-hidden="true">{l.short}</span>}</a>
          ))}
        </nav>
        <div className="omx-end">
          <MapSheet />
          <a className="omx-records" href={RECORDS} data-app-link>내 기록</a>
          <a className="omx-cta" href={START("site-head")} data-app-link><span className="omx-pill">시작하기 <span aria-hidden="true">↗</span></span></a>
        </div>
      </div>
    </header>
  );
}
