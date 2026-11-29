"use client";
// 나의 첫 쪽(11-30 범님: 지금 톤으로) — 예전 '디지털 첫 장 키트 v1'(봉투 도착 → 열어 봄 → 비어 있는 첫 쪽 → 내일 돌아옴 → 자라남 → 건넴)의 구조와 글을 살리고,
// 그릇은 사이트 한 톤 · 해요체 · 긍정문으로. 원본 app/first-page-kit/FirstPageKitLanding.tsx 는 보존.
import { useState } from "react";
import { START } from "@/lib/landing/siteMap";
import { HomeClose } from "./HomeFaq";

const DAYS = [
  { k: "오늘", t: "한 장면을 남겨요", l: "작고 지나가는 마음이어도 돼요. 오늘 내가 바라본 한순간이면 충분해요.", img: "/assets/journey-pilgrim.webp", alt: "햇살 드는 산책길 돌담 위에 펼쳐 둔 노트" },
  { k: "내일", t: "그 문장이 나에게 돌아와요", l: "스쳐 지나간 하루도 다음 날엔 조금 다른 빛으로 읽혀요.", img: "/assets/record-morning.webp", alt: "이른 아침 커튼 사이 햇살, 침대 곁 탁자 위 접힌 쪽지와 물 한 잔, 작은 꽃" },
  { k: "시간이 지나면", t: "하루들이 하나의 이야기로 엮여요", l: "흩어진 장면이 한 쪽이 되고, 내가 몰랐던 흐름이 천천히 보여요.", img: "/assets/journey-retire.webp", alt: "창가에 놓인 책과 안경, 꽃" },
];
const GROW = [
  { t: "오늘의 한 줄", c: "line", s: "“오래 웃었다.”" },
  { t: "돌아오는 문장", c: "echo", s: "어제의 한 줄 · 11.29" },
  { t: "나의 한 쪽", c: "page", s: "엄마와 통화한 저녁" },
  { t: "자라는 이야기", c: "story", s: "엄마와 나" },
];

export default function FirstPage() {
  const [open, setOpen] = useState(false);
  return (
    <main id="content" tabIndex={-1} className="omx-page">
      <section className="omx-sec omx-fp-hero" aria-labelledby="omx-fp-h">
        <p className="omx-eyebrow">나의 첫 쪽</p>
        <div className={`omx-env${open ? " is-open" : ""}`} aria-hidden="true">
          <span className="omx-env-back" /><span className="omx-env-card"><i /></span><span className="omx-env-front" /><span className="omx-env-flap" /><span className="omx-env-seal">첫 쪽</span>
        </div>
        {!open ? (
          <>
            <h1 id="omx-fp-h">나의 첫 쪽이<br />도착했어요.</h1>
            <p className="omx-lead">비어 있는 한 쪽이에요. 오늘은 이 쪽을 여는 것부터 시작해요.</p>
            <button type="button" className="omx-btn big" onClick={() => setOpen(true)}>첫 쪽 열기</button>
          </>
        ) : (
          <div className="omx-fp-open">
            <h1 id="omx-fp-h">오늘의 한 장면이<br />여기에 머물러요.</h1>
            <div className="omx-fp-page"><p className="omx-words">오늘부터 남기는 작은 문장들이<br />내일의 나에게 돌아오고,<br />시간이 지나 하나의 이야기로 엮여요.</p><span>잘 쓰려고 애쓰지 않아도 돼요. 오늘의 한 장면이면 충분해요.</span></div>
            <a className="omx-btn big" href={START("first-page")} data-app-link>오늘 한 줄 남기기 <span aria-hidden="true">↗</span></a>
            <a className="omx-quiet" href="#return">어디로 돌아오는지 보기 ↓</a>
          </div>
        )}
      </section>

      <section id="return" className="omx-sec" aria-labelledby="omx-fp-r">
        <p className="omx-eyebrow">돌아오는 한 줄</p>
        <h2 id="omx-fp-r">오늘 남긴 것은,<br />내일 다른 빛으로 돌아와요.</h2>
        <p className="omx-lead">온순간은 오늘의 문장을 간직해 두었다가, 조용히 다시 나에게 돌려줘요.</p>
        <ol className="omx-photo-cards">{DAYS.map((d) => <li key={d.k}><img src={d.img} alt={d.alt} loading="lazy" width={480} height={320} /><em className="omx-fp-k">{d.k}</em><strong>{d.t}</strong><span>{d.l}</span></li>)}</ol>
        <p className="omx-sec-note">돌아온 한 줄이 오늘을 조금 더 나의 것으로 만들어요.</p>
      </section>

      <section className="omx-sec" aria-labelledby="omx-fp-g">
        <p className="omx-eyebrow">자라는 한 줄</p>
        <h2 id="omx-fp-g">한 줄은 자라요.</h2>
        <ol className="omx-fp-grow" aria-label="한 줄이 자라는 모습">{GROW.map((g) => <li key={g.t} className={g.c}><span className="omx-fp-sheet" aria-hidden="true">{g.s}</span><strong>{g.t}</strong></li>)}</ol>
        <p className="omx-lead">대단한 글이 아니어도 돼요. 살아낸 하루가 오늘의 나에게 다시 닿아요.</p>
      </section>

      <section className="omx-sec" aria-labelledby="omx-fp-s">
        <p className="omx-eyebrow">건넬 수 있는 씨앗</p>
        <h2 id="omx-fp-s">먼저 나에게 돌아온 것이,<br />건넬 수 있는 장면이 돼요.</h2>
        <p className="omx-lead">이야기는 먼저 나에게 돌아와 내 안에 머물고, 때가 되면 소중한 분에게 건네는 장면이 돼요.</p>
        <ul className="omx-roles omx-roles-4">
          <li><strong><a href="/keepsakes/">조용히 간직하기 →</a></strong><span>마음을 그대로 한 장에 담아 나에게 남겨요.</span></li>
          <li><strong><a href="/gift/">소중한 분에게 건네기 →</a></strong><span>전하고 싶은 장면이 생기면 골라서 건네요.</span></li>
        </ul>
        <p className="omx-sec-note">혼자 남긴 하루가, 혼자만의 것으로 끝나지 않도록.</p>
      </section>
      <HomeClose />
    </main>
  );
}
