// 온순간 지도(아래) — 모든 페이지를 묶음으로. 새 여정 랜딩은 lib/landing/siteMap.ts 에 등록하면 여기에 걸린다.
import { FOOT_MAP } from "@/lib/landing/siteMap";
import { TRIAL_LINE, CONTINUE_LINE } from "@/lib/landing/features";

export default function SiteFooter() {
  return (
    <footer className="omx-foot">
      <div className="omx-foot-in">
        <div className="omx-foot-brand">
          <a className="omx-brand" href="/"><span className="omx-mark" aria-hidden="true" /><span>온순간</span></a>
          <p>온순간, 가장 나답게.</p>
        </div>
        <nav className="omx-foot-map" aria-label="온순간 전체 지도">
          {FOOT_MAP.map((g) => (
            <div key={g.title}>
              <p className="omx-foot-title">{g.title}</p>
              {g.chips && (
                <>
                  {g.lead && <p className="omx-foot-lead">{g.lead}</p>}
                  <ul className="omx-chips">{g.chips.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
                </>
              )}
              <ul>{g.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}{g.chips ? <span aria-hidden="true">{"\u00a0"}→</span> : null}</a></li>)}</ul>
            </div>
          ))}
        </nav>
        <p className="omx-fine">{TRIAL_LINE} {CONTINUE_LINE} 페이지의 이야기와 이미지는 가상 예시예요. © 2026 OnMoment</p>
      </div>
    </footer>
  );
}
