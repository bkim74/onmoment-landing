// 첫 화면(11-30 범님: 첫 페이지 최선으로 · 화면 12장 → 5장) — 왜 한 문장 · 세 문(나에게 · 너에게 · 함께 쓰기 = 사이트 뼈대) · 가장 큰 단추.
// 그림은 예전 홈의 두 권의 책('소중한 나에게' · '소중한 당신에게') — 나에게 · 너에게가 한 장면에서 함께 자란다는 것을 눈으로.
import { START, RECORDS } from "@/lib/landing/siteMap";
import { TRIAL_LINE, CONTINUE_LINE, WAYS } from "@/lib/landing/features";

const ic = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
const ICON = {
  self: <svg {...ic}><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" /><path d="M13.5 6.5l4 4" /></svg>,
  give: <svg {...ic}><rect x="3" y="9" width="18" height="12" rx="1.5" /><path d="M12 9v12M3 13h18" /><path d="M12 9c-2-4-6-4-6-1.5S10 9 12 9Zm0 0c2-4 6-4 6-1.5S14 9 12 9Z" /></svg>,
  together: <svg {...ic}><circle cx="8" cy="8" r="3" /><circle cx="16.5" cy="9" r="2.5" /><path d="M2.5 20c.6-3.6 2.8-5.5 5.5-5.5s4.9 1.9 5.5 5.5" /><path d="M14 14.6c.8-.4 1.6-.6 2.5-.6 2.3 0 4.2 1.7 4.8 5" /></svg>,
};

export default function HomeStart() {
  return (
    <section className="omx-start omx-start-v2" aria-labelledby="omx-start-h">
      <div className="omx-start-why">
        <p className="omx-eyebrow omx-start-brand">온순간, 가장 나다운 기록.</p>
        <h1 id="omx-start-h">오늘의 한 줄이<br />소중한 분에게 건네는<br />이야기가 돼요.</h1>
        <p>흩어지는 하루를 내 말 그대로 남기고,<br />원할 때 골라 선물해요.</p>
        <ul className="omx-doors" aria-label="온순간에서 쓰는 세 가지">
          {WAYS.map((w) => (
            <li key={w.key} className={w.key}><a href={w.href}><span className="omx-door-ic">{ICON[w.key]}</span><strong>{w.title}</strong><span>{w.short.map((l) => <span key={l} className="omx-door-l">{l}</span>)}</span></a></li>
          ))}
        </ul>
        <div className="omx-start-go">
          <a className="omx-btn big" href={START("home-start")} data-app-link>바로 시작하기 <span aria-hidden="true">↗</span></a>
          <p>{TRIAL_LINE}<br />{CONTINUE_LINE}</p>
          <a className="omx-quiet" href={RECORDS} data-app-link>이미 쓰고 있어요 · 내 기록 →</a>
        </div>
      </div>
      <figure className="omx-start-fig">
        <img src="/assets/books-hero.webp" alt="'소중한 나에게'와 '소중한 당신에게'라고 적힌 두 권의 책, 그 곁의 바다 사진들" width={560} height={700} fetchPriority="high" />
        {/* 처음 랜딩의 그림 위 글(범님 11-30: 없애지 말고 살리자) */}
        <div className="omx-start-note"><p>너를 이야기하다 나를 알게 되고,<br />네 이야기를 읽다가 나를 만난다.</p><span>찬연한 너와 나의 이야기.</span></div>
        <figcaption>제작 방향 이미지 · 책은 예시예요</figcaption>
      </figure>
    </section>
  );
}
