"use client";
// 받는 날 · 간직(11-30 범님: 세 길이 만나는 곳 · 리추얼의 하이라이트) — 리추얼 구조(ADR-87) 도착 → 머무름 → 만남 → 간직을 한 장씩.
// 그림 자리 RCV 는 새 그림(gift-receive · receive-together · receive-keep)이 오면 이 표만 바꾼다.
import { useState } from "react";
import { HomeClose } from "./HomeFaq";
import { START } from "@/lib/landing/siteMap";

const RCV = {
  stay: { src: "/assets/gift-receive.webp", alt: "저녁 거실 소파에서 휴대폰으로 받은 이야기를 읽으며 입가에 손을 대고 미소 짓는 어머니" },
  meet: { src: "/assets/receive-together.webp", alt: "아버지와 딸이 소파에 나란히 앉아 작은 책 속 사진 한 장을 함께 짚어 보는 모습" },
  keep: { src: "/assets/receive-keep.webp", alt: "책장 위 가족사진 액자와 작은 책 곁에 날짜 도장이 찍힌 카드를 세워 두는 손" },
};

export default function GiftReceive() {
  const [open, setOpen] = useState(false);
  return (
    <main id="content" tabIndex={-1} className="omx-page omx-rcv">
      <section className="omx-sec omx-rcv-hero" aria-labelledby="omx-rcv-h1">
        <p className="omx-eyebrow">받는 날 · 간직</p>
        <h1 id="omx-rcv-h1">건넨 이야기가<br />도착하는 날.</h1>
        <p className="omx-lead">나에게 쓰고, 너에게 쓰고, 함께 쓴 이야기가 여기서 만나요.</p>
      </section>

      <ol className="omx-rcv-steps">
        <li className="omx-rcv-step" aria-labelledby="omx-rcv-1">
          <div className="omx-rcv-vis arrive" aria-hidden="true">
            <div className={`omx-env${open ? " is-open" : ""}`}><span className="omx-env-back" /><span className="omx-env-card"><i /></span><span className="omx-env-front" /><span className="omx-env-flap" /><span className="omx-env-seal">엄마에게</span></div>
          </div>
          <div className="omx-rcv-txt">
            <p className="omx-rcv-no">1 · 도착</p>
            <h2 id="omx-rcv-1">링크 하나로, 바로 열려요</h2>
            <p>카톡으로 온 링크를 누르면 표지부터 펼쳐져요. 가입하지 않아도 돼요.</p>
            <button type="button" className="omx-chipbtn" aria-pressed={open} onClick={() => setOpen((v) => !v)}>{open ? "다시 닫기" : "눌러서 열어 보기"}</button>
          </div>
        </li>

        <li className="omx-rcv-step" aria-labelledby="omx-rcv-2">
          <div className="omx-rcv-vis">
            {RCV.stay.src ? <img src={RCV.stay.src} alt={RCV.stay.alt} loading="lazy" width={760} height={507} /> : (
              <div className="omx-rcv-read" aria-hidden="true"><div className="omx-forms-phone big"><span>엄마에게 · 서연</span><strong>그 전화가 참 좋았어요</strong><i /><i /><i /><i /><em>2 / 12</em></div><span className="omx-rcv-aa">가 <b>가</b></span></div>
            )}
          </div>
          <div className="omx-rcv-txt">
            <p className="omx-rcv-no">2 · 머무름</p>
            <h2 id="omx-rcv-2">한 장씩, 천천히</h2>
            <p>한 장씩 넘기며 읽어요. 글씨는 읽기 편한 크기로 키울 수 있어요. 다시 열어 읽어도 그대로예요.</p>
          </div>
        </li>

        <li className="omx-rcv-step" aria-labelledby="omx-rcv-3">
          <div className="omx-rcv-vis"><img src={RCV.meet.src} alt={RCV.meet.alt} loading="lazy" width={760} height={507} style={{ objectPosition: "50% 15%" }} /></div>
          <div className="omx-rcv-txt">
            <p className="omx-rcv-no">3 · 만남</p>
            <h2 id="omx-rcv-3">읽는 것으로 충분해요</h2>
            <p>답장은 선택이에요. 마음이 가면 한 줄로 답할 수 있고, 그 한 줄은 건넨 사람에게 조용히 도착해요.</p>
          </div>
        </li>

        <li className="omx-rcv-step" aria-labelledby="omx-rcv-4">
          <div className="omx-rcv-vis"><img src={RCV.keep.src} alt={RCV.keep.alt} loading="lazy" width={760} height={570} /></div>
          <div className="omx-rcv-txt">
            <p className="omx-rcv-no">4 · 간직</p>
            <h2 id="omx-rcv-4">건넨 이야기는, 나에게도 남아요</h2>
            <p>건넨 이야기는 내 기록에 그대로 남아요. 받은 분 곁에도 남고, 원하면 카드 · 책으로도 간직해요.</p>
          </div>
        </li>
      </ol>

      <section className="omx-sec" aria-labelledby="omx-rcv-r">
        <h2 id="omx-rcv-r">받는 기쁨은, 짐작보다 커요</h2>
        <p className="omx-two-research">마음을 전하는 사람은 받는 사람의 기쁨을 실제보다 작게 짐작하곤 해요.<span>Kumar &amp; Epley, 2018, Psychological Science</span></p>
        <div className="omx-chips-row"><a className="omx-chipbtn" href="/gift/">누구에게 건넬까요? →</a><a className="omx-chipbtn" href="/gift/how/">함께 쓰는 법 →</a><a className="omx-chipbtn" href="/gift/forms/">선물의 모습 →</a></div>
        <a className="omx-btn big" href={START("receive")} data-app-link>오늘 한 장면으로 시작하기 <span aria-hidden="true">↗</span></a>
      </section>
      <HomeClose />
    </main>
  );
}
