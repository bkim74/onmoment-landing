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

/** 마무리(모든 페이지) — 첫 페이지만 image: 창가의 빈 쪽 그림 위에 마지막 말(11-30 범님 · 리추얼의 떠남 · 다른 페이지에 같은 그림을 되풀이하지 않는다) */
export function HomeClose({ image = false }: { image?: boolean }) {
  return (
    <section className={`omx-sec omx-close${image ? " has-image" : ""}`} aria-labelledby="omx-close-h">
      <ul className="omx-promises">{PROMISES.map((p) => <li key={p}>{p}.</li>)}</ul>
      <div className="omx-close-row">
        {image && <figure className="omx-close-fig"><img src="/assets/journey-unsure.webp" alt="아침 햇살 드는 창가, 바다가 보이는 탁자 위에 펼쳐 둔 빈 노트와 물 한 잔" loading="lazy" width={1536} height={1024} /></figure>}
        <div className="omx-close-card">
          {image && <p className="omx-eyebrow">찬연한 너와 나의 이야기.</p>}
          <h2 id="omx-close-h">오늘 떠오른{" "}<br />한 장면이면,{" "}<br />충분해요.</h2>
          <a className="omx-btn big" href={START("home-close")} data-app-link>바로 시작하기 <span aria-hidden="true">↗</span></a>
          <p className="omx-sec-note">{FREE_LINE}</p>
        </div>
      </div>
    </section>
  );
}
