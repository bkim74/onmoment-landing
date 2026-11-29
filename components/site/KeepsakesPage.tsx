// 간직하는 한 장(11-30 · 한 톤 · 사실표 기준) — 예전 디자인 시안(봉투 화면 · '결과 선택 화면')을 대신한다. 원본 lib/landing/keepsakesHtml.ts 는 보존.
import { HomeClose } from "./HomeFaq";
import { START } from "@/lib/landing/siteMap";

const DOES = [
  { t: "간직하기", l: "밤에 고른 장면을 한 편으로 엮어 카드 한 장으로 간직해요. 번호와 날짜가 함께 남아요." },
  { t: "사진으로 저장", l: "카드를 사진 한 장으로 저장해 휴대폰 앨범에 둘 수 있어요." },
  { t: "건네기 · 거두기", l: "카드 그대로 카톡이나 링크로 건네요. 받는 분은 가입 없이 열고, 건넨 것은 언제든 거둘 수 있어요." },
  { t: "모아 펴내기", l: "간직한 카드는 사람별 · 날짜별로 모여요. 골라서 한 편의 이야기로 펴내요." },
];
const STORIES = [
  { img: "/gift-v6/story-parents.webp", alt: "식탁에서 웃으며 과일을 나누고 그림을 건네는 엄마와 딸의 세 장면", t: "부모님과의 장면들" },
  { img: "/gift-v6/story-together.webp", alt: "책을 펴고 웃으며 이야기 나누는 모임의 세 장면", t: "모임의 장면들" },
  { img: "/gift-v6/story-self.webp", alt: "정원과 창가에서 혼자 기록하는 사람의 세 장면", t: "나의 장면들" },
];

export default function KeepsakesPage() {
  return (
    <main id="content" tabIndex={-1} className="omx-page">
      <section className="omx-jhero">
        <div className="omx-jhero-txt">
          <p className="omx-eyebrow">간직하는 한 장</p>
          <h1>오늘의 장면이,<br />한 장으로 남아요.</h1>
          <p className="omx-lead">내 말 그대로 엮은 카드 한 장. 간직하고, 사진으로 저장하고, 원하면 소중한 분에게 건네요.</p>
          <a className="omx-btn big" href={START("keepsakes")} data-app-link>오늘의 한 장 만들기 <span aria-hidden="true">↗</span></a>
        </div>
        <figure className="omx-jhero-fig"><img src="/teen-portrait/fold.webp" alt="그림이 인쇄된 접이 카드와 종이 봉투, 다른 장면의 낱장들" width={760} height={570} /><figcaption>제작 방향 이미지 · 카드는 예시예요</figcaption></figure>
      </section>
      <section className="omx-sec" aria-labelledby="omx-ks-card">
        <p className="omx-eyebrow">이런 한 장이에요 · 가상 예시</p>
        <h2 id="omx-ks-card">날짜 도장이 찍힌, 내 말 그대로</h2>
        <figure className="omx-keep-card omx-keep-card-lg">
          <span className="omx-stamp" aria-hidden="true">No.012 · 11.28</span>
          <blockquote>“별말 없었는데<br />오래 웃었다.”</blockquote>
          <p className="omx-words">퇴근길에 엄마랑 통화했다. 오늘은 엄마 목소리가 유난히 가벼웠다.</p>
          <figcaption>엄마와 · 오늘의 한 장면</figcaption>
        </figure>
      </section>
      <section className="omx-sec" aria-labelledby="omx-ks-do">
        <h2 id="omx-ks-do">한 장으로 할 수 있는 것</h2>
        <ul className="omx-roles omx-roles-4">{DOES.map((d) => <li key={d.t}><strong>{d.t}</strong><span>{d.l}</span></li>)}</ul>
      </section>
      <section className="omx-sec" aria-labelledby="omx-ks-st">
        <p className="omx-eyebrow">카드가 모이면</p>
        <h2 id="omx-ks-st">그 사람의 이야기가 돼요</h2>
        <ul className="omx-strips">{STORIES.map((s) => <li key={s.img}><img src={s.img} alt={s.alt} loading="lazy" width={1600} height={533} /><span>{s.t}</span></li>)}</ul>
        <p className="omx-sec-note">그림은 이야기 초상 예시예요. 남는 글은 늘 내 말 그대로예요.</p>
      </section>
      <HomeClose />
    </main>
  );
}
