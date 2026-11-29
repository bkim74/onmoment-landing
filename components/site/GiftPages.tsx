// 이야기 선물 페이지(11-30 · 홈과 한 톤) — 선물 첫 화면 · 여정 · 함께 쓰는 법. 내용은 features.ts(사실표) · oneMain(여정 정본)에서.
import WhoMap from "./WhoMap";
import TeenScenes from "./TeenScenes";
import storiesData from "@/lib/landing/journeyStories.json";
import { HomeClose } from "./HomeFaq";
import { APP, START } from "@/lib/landing/siteMap";
import { FAQ, GIFT_STEPS, JOURNEY_VIEWS, PRODUCT_NOTE, ROLES, giftStart, type JourneyView } from "@/lib/landing/features";

type Story = { h1?: string; heart?: { h2: string; p: string }; page?: { title: string; to: string; text: string; by: string }; qh2?: string; questions?: { step: string; q: string }[]; care?: { h2: string; items: { t: string; p: string }[] }; faq?: { q: string; a: string }[] };
const STORIES = storiesData as unknown as Record<string, Story>;
const pre = { whiteSpace: "pre-line" as const };
/** 겹치는 이웃 여정을 서로 잇는다(11-30) — 우리 아이 ↔ 사춘기 · 나의 이야기 ↔ 나에게 쓰기(매일 한 줄) */
/** 예시 한 쪽(펼침)에 맨 위와 다른 그림을 쓰는 여정 — 같은 장면을 더 가까이 */
const PAGE_IMG: Record<string, { src: string; alt: string }> = {
  self: { src: "/assets/journey-self2.webp", alt: "젊은 날 같은 등대 앞에서 찍은 자기 사진을 들고 웃는 얼굴, 무릎 위에 펼친 노트" },
};
const NEXT_DOOR: Record<string, { t: string; href: string }> = {
  beginnings: { t: "아이가 사춘기라면, 사춘기 아이와 함께", href: "/gift/teen/" },
  teen: { t: "더 어린 날의 이야기라면, 우리 아이 이야기", href: "/gift/beginnings/" },
  self: { t: "매일 한 줄은 나에게 쓰기에서", href: "/record/" },
};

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
        <p className="omx-sec-note">{PRODUCT_NOTE} <a href="/gift/forms/">선물의 모습 보기 →</a></p>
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
          <h1 style={pre}>{STORIES[j.key]?.h1 ?? j.line}</h1>
          <p className="omx-lead">함께한 장면을 내 말 그대로 남기고, 원하면 가족 · 친구와 함께 써서 건네요.</p>
          <p className="omx-jwho">{j.who}</p>
          <a className="omx-btn big" href={giftStart(APP, j.journeyKey)} data-app-link>이 여정으로 선물 준비하기 <span aria-hidden="true">↗</span></a>
          <a className="omx-quiet" href={START(`journey-${j.key}`)} data-app-link>나에게 먼저 남겨 보기 →</a>
        </div>
        <figure className="omx-jhero-fig"><img src={j.image} alt={j.alt} width={760} height={560} /><figcaption>“{j.episode}” · 가상 예시 장면</figcaption></figure>
      </section>
      <JourneyStory j={j} />
      <section className="omx-sec" aria-labelledby="omx-js-h"><p className="omx-eyebrow">이렇게 만들어져요</p><h2 id="omx-js-h">한 장면부터, 다섯 걸음</h2><Steps /><p className="omx-sec-note">{PRODUCT_NOTE} <a href="/gift/forms/">선물의 모습 보기 →</a></p></section>
      <section className="omx-sec" aria-labelledby="omx-jr-h">
        <h2 id="omx-jr-h">세 사람의 자리</h2>
        <ul className="omx-roles">{ROLES.map((r) => <li key={r.who}><strong>{r.who}</strong><span>{r.does}</span><em>{r.note}</em></li>)}</ul>
      </section>
      <section className="omx-sec" aria-labelledby="omx-jo-h">
        {NEXT_DOOR[j.key] && <a className="omx-nextdoor" href={NEXT_DOOR[j.key].href}>{NEXT_DOOR[j.key].t} <span aria-hidden="true">→</span></a>}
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
        <figure className="omx-one-fig"><img src="/assets/together-write.webp" alt="같은 초대를 받은 세 사람이 부엌 식탁, 퇴근길 버스 창가, 책상 앞에서 각자 한 장면씩 쓰는 모습" width={1536} height={1024} fetchPriority="high" /><figcaption>같은 링크, 각자의 자리에서 한 장면씩</figcaption></figure>
      </section>
      <section className="omx-sec" aria-labelledby="omx-hr-h"><h2 id="omx-hr-h">세 사람의 자리</h2><ul className="omx-roles">{ROLES.map((r) => <li key={r.who}><strong>{r.who}</strong><span>{r.does}</span><em>{r.note}</em></li>)}</ul></section>
      <section className="omx-sec" aria-labelledby="omx-hs-h"><p className="omx-eyebrow">순서</p><h2 id="omx-hs-h">다섯 걸음</h2><Steps /></section>
      <ReceiveDay />
      <section className="omx-sec" aria-labelledby="omx-hf-h"><h2 id="omx-hf-h">자주 묻는 것</h2><div className="omx-faq">{faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></section>
      <section className="omx-sec"><h2>누구에게 건넬까요?</h2><ul className="omx-chips-row">{JOURNEY_VIEWS.map((o) => <li key={o.key}><a href={`/gift/${o.key}/`}>{o.name}</a></li>)}</ul></section>
      <HomeClose />
    </main>
  );
}

/** 여정마다의 이야기(예전 시안 v5 · 사춘기 시안에서 글 그대로 — lib/landing/journeyStories.json) */
function JourneyStory({ j }: { j: JourneyView }) {
  const st = STORIES[j.key]; if (!st) return null;
  return (
    <>
      {st.heart && (
        <section className="omx-sec omx-heart"><h2 style={pre}>{st.heart.h2}</h2><p className="omx-lead" style={pre}>{st.heart.p}</p></section>
      )}
      {j.key === "teen" && <TeenScenes />}
      {st.page && (
        <section className="omx-sec" aria-labelledby={`omx-pg-${j.key}`}>
          <p className="omx-eyebrow">이런 이야기를 건네게 돼요</p>
          <h2 id={`omx-pg-${j.key}`}>{st.page.title}</h2>
          <figure className="omx-spread">
            <div className="omx-spread-l"><img src={PAGE_IMG[j.key]?.src ?? j.image} alt={PAGE_IMG[j.key]?.alt ?? j.alt} loading="lazy" width={480} height={360} /><span className="omx-spread-no">01</span></div>
            <div className="omx-spread-r"><p className="omx-keep-ch">{st.page.to}</p><p className="omx-words" style={pre}>{st.page.text}</p><p className="omx-spread-by">{st.page.by} · 가상 작성 예시</p><span className="omx-spread-no">02</span></div>
          </figure>
        </section>
      )}
      {st.questions && (
        <section className="omx-sec" aria-labelledby={`omx-q-${j.key}`}>
          <p className="omx-eyebrow">물음은 막힐 때만, 답하고 싶은 것만</p>
          <h2 id={`omx-q-${j.key}`} style={pre}>{st.qh2}</h2>
          <ol className="omx-qs">{st.questions.map((q, i) => <li key={q.q}><span className="omx-tour-no" aria-hidden="true">{i + 1}</span><span><em>{q.step}</em><strong>{q.q}</strong></span></li>)}</ol>
          <a className="omx-btn" href={giftStart(APP, j.journeyKey)} data-app-link>내 장면으로 한 쪽 써 보기 <span aria-hidden="true">↗</span></a>
        </section>
      )}
      {st.care && (
        <section className="omx-sec" aria-labelledby={`omx-c-${j.key}`}>
          <p className="omx-eyebrow">마음이 놓이는 속도로</p>
          <h2 id={`omx-c-${j.key}`} style={pre}>{st.care.h2}</h2>
          <ul className="omx-roles">{st.care.items.map((c) => <li key={c.t}><strong>{c.t}</strong><span>{c.p}</span></li>)}</ul>
        </section>
      )}
      {st.faq && (
        <section className="omx-sec"><h2>시작하기 전에</h2><div className="omx-faq">{st.faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></section>
      )}
    </>
  );
}

/** 받는 날(예전 홈 #receive 개념) — 받는 분은 링크 하나로 */
export function ReceiveDay() {
  return (
    <section id="receive" className="omx-sec" aria-labelledby="omx-rcv-h">
      <p className="omx-eyebrow">받는 날</p>
      <h2 id="omx-rcv-h">받는 분은, 링크 하나로 펼쳐요.</h2>
      <figure className="omx-one-fig"><img src="/assets/gift-receive.webp" alt="저녁 거실 소파에서 휴대폰으로 받은 이야기를 읽으며 미소 짓는 어머니" loading="lazy" width={1536} height={1024} /></figure>
      <ul className="omx-roles">
        <li><strong>가입 없이 바로</strong><span>링크를 열면 표지부터 바로 열려요.</span></li>
        <li><strong>한 장씩 넘기며</strong><span>글씨는 읽기 편한 크기로 바꿔 볼 수 있어요.</span></li>
        <li><strong>읽는 것으로 충분해요</strong><span>답장은 선택이에요. 다시 열어 읽을 수도 있어요.</span></li>
        <li><strong>나에게도 간직돼요</strong><span>건넨 이야기는 내 기록에 그대로 남아, 언제든 다시 펼쳐요.</span></li>
      </ul>
      <p className="omx-sec-note">마음을 전하는 사람은 받는 사람의 기쁨을 실제보다 작게 예상하는 경우가 많았어요. (Kumar &amp; Epley, 2018, Psychological Science)</p>
      <a className="omx-chipbtn" href="/gift/receive/">받는 날 · 간직 자세히 →</a>
    </section>
  );
}
