// 나에게 남기는 기록 · 오늘 한 장(11-30 · 한 톤 · 사실표 기준 · 기존 그림으로 풍성하게)
import HomeKeep from "./HomeKeep";
import { HomeClose } from "./HomeFaq";
import { START } from "@/lib/landing/siteMap";

const DAY = [
  { t: "낮, 한 장면 담기", l: "글로, 사진으로, 말로 해도 글로 적혀요. 잘 쓰려고 애쓰지 않아도 돼요.", img: "/assets/journey-pilgrim.webp", alt: "햇살 드는 산책길 돌담 위에 펼쳐 둔 노트" },
  { t: "밤, 한 편으로 간직", l: "고른 장면에 물음 하나. 한 편으로 엮어 카드 한 장으로 남아요.", img: "/assets/record-night.webp", alt: "밤, 스탠드 불빛 아래 펼친 노트와 날짜 도장이 찍힌 작은 카드, 차 한 잔" },
  { t: "아침, 어제의 한 줄", l: "어제 남긴 한 줄이 아침에 돌아와요. 하루가 이어져요.", img: "/assets/record-morning.webp", alt: "이른 아침 커튼 사이 햇살, 침대 곁 탁자 위 접힌 쪽지와 물 한 잔, 작은 꽃" },
];

export default function RecordPage() {
  return (
    <main id="content" tabIndex={-1} className="omx-page">
      <section className="omx-jhero">
        <div className="omx-jhero-txt">
          <p className="omx-eyebrow">나에게 남기는 기록 · 오늘 한 장</p>
          <h1>하루 한 장면,<br />내 말 그대로.</h1>
          <p className="omx-lead">낮에 담고, 밤에 한 편으로 간직하고, 아침에 어제의 한 줄을 다시 만나요. 쌓인 장면은 언제든 골라 건넬 수 있어요.</p>
          <a className="omx-btn big" href={START("record")} data-app-link>오늘 한 줄 남기기 <span aria-hidden="true">↗</span></a>
          <a className="omx-quiet" href="/keepsakes/">간직하는 한 장 보기 →</a>
          <a className="omx-quiet" href="/gift/self/">생일 · 한 해 마무리에 나에게 건네는 이야기 →</a>
        </div>
        <figure className="omx-jhero-fig"><img src="/assets/journey-unsure.webp" alt="아침 창가의 물 한 잔과 펼친 노트" width={760} height={560} /><figcaption>오늘의 한 줄이 남는 자리</figcaption></figure>
      </section>
      <section className="omx-sec" aria-labelledby="omx-rd-h">
        <p className="omx-eyebrow">하루의 결</p>
        <h2 id="omx-rd-h">낮 · 밤 · 아침</h2>
        <ul className="omx-photo-cards">{DAY.map((d) => <li key={d.t}><img src={d.img} alt={d.alt} loading="lazy" width={480} height={320} /><strong>{d.t}</strong><span>{d.l}</span></li>)}</ul>
      </section>
      <HomeKeep />
      <section className="omx-sec omx-twobooks" aria-labelledby="omx-tb-h">
        <figure><img src="/assets/books-hero.webp" alt="'소중한 나에게'와 '소중한 당신에게'라고 적힌 두 권의 책과 사진들" loading="lazy" width={560} height={700} /></figure>
        <div>
          <p className="omx-eyebrow">두 시선</p>
          <h2 id="omx-tb-h">한 권은 나에게,<br />한 권은 소중한 당신에게.</h2>
          <p className="omx-lead">같은 장면에서 나를 알아보는 이야기와 당신에게 건네는 이야기가 함께 자라요. 무엇을 건네고 무엇을 남길지는 내가 정해요.</p>
          <p className="omx-sec-note">제작 방향 이미지 · 책은 예시예요.</p>
        </div>
      </section>
      <HomeClose />
    </main>
  );
}
