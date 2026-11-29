// 이야기 선물 페이지(11-30 · 홈과 한 톤) — 선물 첫 화면 · 여정 · 함께 쓰는 법. 내용은 features.ts(사실표) · oneMain(여정 정본)에서.
import WhoMap from "./WhoMap";
import { HomeClose } from "./HomeFaq";
import { APP, START } from "@/lib/landing/siteMap";
import { FAQ, GIFT_STEPS, JOURNEY_VIEWS, PRODUCT_NOTE, ROLES, giftStart, type JourneyView } from "@/lib/landing/features";

function Steps() {
  return (
    <ol className="omx-gsteps">{GIFT_STEPS.map((s, i) => <li key={s.t}><span className="omx-tour-no" aria-hidden="true">{i + 1}</span><span className="omx-tour-txt"><strong>{s.t}</strong><span>{s.l}</span></span></li>)}</ol>
  );
}

export function GiftHub() {
  return (
    <main id="content" tabIndex={-1} className="omx-page">
      <section className="omx-sec omx-ghero">
        <p className="omx-eyebrow">이야기 선물</p>
        <h1>함께한 날들을 모아,<br />소중한 분에게 건네요.</h1>
        <p className="omx-lead">내 말 그대로 한 장면부터. 원하면 가족과 함께 쓰고, 한 문장 · 카드 · 디지털 책으로 건네요.</p>
      </section>
      <WhoMap eyebrow={false} />
      <section className="omx-sec" aria-labelledby="omx-jl-h">
        <h2 id="omx-jl-h">여정 둘러보기</h2>
        <ul className="omx-jcards">{JOURNEY_VIEWS.map((j) => (
          <li key={j.key}><a href={`/gift/${j.key}/`}><img src={j.image} alt="" loading="lazy" width={480} height={360} /><span className="omx-jc-t">{j.name}</span><span className="omx-jc-m">{j.moments}</span></a></li>
        ))}</ul>
        <p className="omx-sec-note">{PRODUCT_NOTE}</p>
      </section>
      <section className="omx-sec" aria-labelledby="omx-gs-h"><p className="omx-eyebrow">이렇게 만들어져요</p><h2 id="omx-gs-h">다섯 걸음이면 건넬 수 있어요</h2><Steps /><a className="omx-quiet" href="/gift/how/">함께 쓰는 법 자세히 →</a></section>
      <HomeClose />
    </main>
  );
}

export function JourneyPage({ j }: { j: JourneyView }) {
  const others = JOURNEY_VIEWS.filter((o) => o.key !== j.key);
  return (
    <main id="content" tabIndex={-1} className="omx-page">
      <section className="omx-jhero">
        <div className="omx-jhero-txt">
          <p className="omx-eyebrow">{j.name} · {j.moments}</p>
          <h1>{j.line}</h1>
          <p className="omx-lead">함께한 장면을 내 말 그대로 남기고, 원하면 가족 · 친구와 함께 써서 건네요.</p>
          <p className="omx-jwho">{j.who}</p>
          <a className="omx-btn big" href={giftStart(APP, j.journeyKey)} data-app-link>이 여정으로 선물 준비하기 <span aria-hidden="true">↗</span></a>
          <a className="omx-quiet" href={START(`journey-${j.key}`)} data-app-link>나에게 먼저 남겨 보기 →</a>
        </div>
        <figure className="omx-jhero-fig"><img src={j.image} alt={j.alt} width={760} height={560} /><figcaption>“{j.episode}” · 가상 예시 장면</figcaption></figure>
      </section>
      <section className="omx-sec" aria-labelledby="omx-js-h"><p className="omx-eyebrow">이렇게 만들어져요</p><h2 id="omx-js-h">한 장면부터, 다섯 걸음</h2><Steps /><p className="omx-sec-note">{PRODUCT_NOTE}</p></section>
      <section className="omx-sec" aria-labelledby="omx-jr-h">
        <h2 id="omx-jr-h">세 사람의 자리</h2>
        <ul className="omx-roles">{ROLES.map((r) => <li key={r.who}><strong>{r.who}</strong><span>{r.does}</span><em>{r.note}</em></li>)}</ul>
      </section>
      <section className="omx-sec" aria-labelledby="omx-jo-h">
        <h2 id="omx-jo-h">다른 여정</h2>
        <ul className="omx-chips-row">{others.map((o) => <li key={o.key}><a href={`/gift/${o.key}/`}>{o.name}</a></li>)}</ul>
      </section>
      <HomeClose />
    </main>
  );
}

export function GiftHow() {
  const faq = FAQ.filter((f) => /초대|누가|돈이/.test(f.q));
  return (
    <main id="content" tabIndex={-1} className="omx-page">
      <section className="omx-sec omx-ghero">
        <p className="omx-eyebrow">함께 쓰는 법</p>
        <h1>한 사람이 시작하고,<br />여럿이 한 장면씩.</h1>
        <p className="omx-lead">받는 분은 링크 하나로 열어요. 건넨 이야기는 나에게도 남아요.</p>
      </section>
      <section className="omx-sec" aria-labelledby="omx-hr-h"><h2 id="omx-hr-h">세 사람의 자리</h2><ul className="omx-roles">{ROLES.map((r) => <li key={r.who}><strong>{r.who}</strong><span>{r.does}</span><em>{r.note}</em></li>)}</ul></section>
      <section className="omx-sec" aria-labelledby="omx-hs-h"><p className="omx-eyebrow">순서</p><h2 id="omx-hs-h">다섯 걸음</h2><Steps /></section>
      <section className="omx-sec" aria-labelledby="omx-hf-h"><h2 id="omx-hf-h">자주 묻는 것</h2><div className="omx-faq">{faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></section>
      <section className="omx-sec"><h2>누구에게 건넬까요?</h2><ul className="omx-chips-row">{JOURNEY_VIEWS.map((o) => <li key={o.key}><a href={`/gift/${o.key}/`}>{o.name}</a></li>)}</ul></section>
      <HomeClose />
    </main>
  );
}
