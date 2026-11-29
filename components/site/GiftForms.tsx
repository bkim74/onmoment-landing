// 선물의 모습 · 예시(11-30 범님: 강조할 것은 아니지만 '무엇을 만들 수 있고 얼마인지' 찾는 분이 닿게 · 가격 없이 형태만)
// 닿는 곳: 아래 지도 · 펼치는 지도 아래 링크 · 여정 페이지의 '예시예요' 문장. 위 지도 · 첫 페이지에는 두지 않는다.
import { HomeClose } from "./HomeFaq";
import { PRODUCT_NOTE } from "@/lib/landing/features";

// 실제 온순간 앱 화면(11-30 범님: 실제 서비스 예시로) — Dev 의 가상 인물 예시로 찍은 받는 분 화면 · 실제 사용자 글 없음
const NOW = [
  { t: "한 문장", l: "고른 한 문장을 내 말 그대로 담아 카톡이나 링크로 건네요.", k: "line", img: "/assets/app-gift.webp", alt: "받는 분이 연 이야기 화면 — '그 전화가 참 좋았어요', 서연님의 기록과 서연님의 말", w: 728, h: 570 },
  { t: "카드 한 장", l: "온순간 번호와 날짜 도장이 찍힌 카드로 건네요.", k: "card", img: "/assets/app-card.webp", alt: "간직한 한 장 화면 — '별말 없었는데 오래 웃었다.', 온순간 번호와 2026년 11월 28일의 온순간 도장", w: 748, h: 534 },
  { t: "디지털 책", l: "모은 장면을 한 장씩 읽는 책으로. 글씨 크게 · 가입 없이 열려요.", k: "ebook", img: "/assets/app-book.webp", alt: "디지털 책 화면 — 표지 '엄마에게 · 가족이 기억하는 장면들', 글씨 크게 단추, 첫 장면", w: 780, h: 1688 },
];
const KITS = [
  { img: "/gift-v6/kit-parents.webp", alt: "엄마와 딸의 이야기 초상이 담긴 액자와 카드, 작은 책", t: "액자와 카드" },
  { img: "/gift-v6/kit-beginnings.webp", alt: "아기와 부모의 장면이 담긴 접이 카드와 작은 액자", t: "접이 카드" },
  { img: "/gift-v6/kit-retire.webp", alt: "함께 일한 두 사람의 장면이 담긴 카드 상자와 낱장 카드", t: "카드 상자" },
  { img: "/gift-v6/kit-self.webp", alt: "나의 장면이 담긴 세워 두는 카드와 작은 낱장들", t: "세워 두는 카드" },
];

export default function GiftForms() {
  return (
    <main id="content" tabIndex={-1} className="omx-page">
      <section className="omx-sec omx-forms-hero" aria-labelledby="omx-fm-h">
        <p className="omx-eyebrow">선물의 모습 · 예시</p>
        <h1 id="omx-fm-h">내 말로 엮은 이야기를,<br />이런 모습으로 건네요.</h1>
        <p className="omx-forms-note">{PRODUCT_NOTE}</p>
      </section>

      <section className="omx-sec" aria-labelledby="omx-fm-now">
        <p className="omx-eyebrow">시범 운영 중 · 누구나 무료</p>
        <h2 id="omx-fm-now">지금 바로 만들 수 있어요</h2>
        <p className="omx-sec-note">실제 온순간 화면이에요. 이야기와 이름은 가상 예시예요.</p>
        <ul className="omx-forms-now">{NOW.map((f) => (
          <li key={f.k} className={f.k}>
            <figure className={`omx-forms-shot ${f.k}`}><img src={f.img} alt={f.alt} loading="lazy" width={f.w} height={f.h} /></figure>
            <strong>{f.t}</strong><span>{f.l}</span>
          </li>
        ))}</ul>
      </section>

      <section className="omx-sec omx-twobooks" aria-labelledby="omx-fm-book">
        <figure><img src="/assets/books-hero.webp" alt="'소중한 나에게'와 '소중한 당신에게'라고 적힌 두 권의 천 양장 책" loading="lazy" width={560} height={700} /></figure>
        <div>
          <p className="omx-eyebrow">정식 서비스에서 만나요 · 예시</p>
          <h2 id="omx-fm-book">한 권의 종이책</h2>
          <p className="omx-lead">모은 장면과 사진을 한 권으로 엮어요. 건네는 한 권, 나에게 남는 한 권. 종류와 가격은 정식 서비스에서 함께 안내해요.</p>
        </div>
      </section>

      <section className="omx-sec" aria-labelledby="omx-fm-kit">
        <p className="omx-eyebrow">정식 서비스에서 만나요 · 예시</p>
        <h2 id="omx-fm-kit">이야기 초상을 곁에 두는 소품</h2>
        <ul className="omx-forms-kits">{KITS.map((k) => <li key={k.img}><img src={k.img} alt={k.alt} loading="lazy" width={720} height={720} /><span>{k.t}</span></li>)}</ul>
        <p className="omx-sec-note">제작 방향 이미지예요. 그림 속 이야기와 사람은 가상 예시예요.</p>
      </section>

      <section className="omx-sec" aria-labelledby="omx-fm-go">
        <h2 id="omx-fm-go">어떤 모습이든, 시작은 같아요</h2>
        <p className="omx-lead">오늘 떠오른 한 장면을 내 말로 남기는 것부터. 무엇을 건네고 무엇을 남길지는 내가 정해요.</p>
        <div className="omx-chips-row"><a className="omx-chipbtn" href="/gift/">누구에게 건넬까요? →</a><a className="omx-chipbtn" href="/gift/receive/">받는 날 보기 →</a></div>
      </section>
      <HomeClose />
    </main>
  );
}
