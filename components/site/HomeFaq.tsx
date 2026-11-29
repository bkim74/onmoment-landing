// 자주 묻는 것 · 마무리 — 확정 표현(PROMISES)과 무료 한 줄(FREE_LINE)은 features.ts 에서.
import { FAQ, FREE_LINE, PROMISES } from "@/lib/landing/features";
import { START } from "@/lib/landing/siteMap";

export function HomeFaq() {
  return (
    <section id="faq" className="omx-sec" aria-labelledby="omx-faq-h">
      <p className="omx-eyebrow">자주 묻는 것</p>
      <h2 id="omx-faq-h">궁금한 것만 골라 보세요</h2>
      <div className="omx-faq">{FAQ.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
    </section>
  );
}

export function HomeClose() {
  return (
    <section className="omx-sec omx-close" aria-labelledby="omx-close-h">
      <ul className="omx-promises">{PROMISES.map((p) => <li key={p}>{p}.</li>)}</ul>
      <h2 id="omx-close-h">오늘 떠오른 한 장면이면, 충분해요.</h2>
      <a className="omx-btn big" href={START("home-close")} data-app-link>바로 시작하기 <span aria-hidden="true">↗</span></a>
      <p className="omx-sec-note">{FREE_LINE}</p>
    </section>
  );
}
