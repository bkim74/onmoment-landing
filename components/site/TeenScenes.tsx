"use client";
// 사춘기 이야기 초상(예전 /gift/teen 시안) — 장면 하나에 원문 · 아이에게 건네는 말 · 나에게 남기는 말 · 아이의 한 줄 · 다음에 해 보고 싶은 일. 가상 예시.
import { useState } from "react";
import stories from "@/lib/landing/journeyStories.json";

type Scene = { tab: string; title: string; img: string; alt: string; orig: string; give: string; keep: string; child: string; next: string };
const T = (stories as unknown as { teen: { scenesH2: string; scenes: Scene[] } }).teen;

export default function TeenScenes() {
  const [on, setOn] = useState(0); const s = T.scenes[on];
  return (
    <section className="omx-sec omx-teen" aria-labelledby="omx-teen-h">
      <p className="omx-eyebrow">이야기 초상 · 가상 예시</p>
      <h2 id="omx-teen-h" style={{ whiteSpace: "pre-line" }}>{T.scenesH2}</h2>
      <div className="omx-chips-row" role="group" aria-label="장면 고르기">{T.scenes.map((x, i) => <button key={x.tab} type="button" aria-pressed={on === i} className="omx-chipbtn" onClick={() => setOn(i)}>{x.tab}</button>)}</div>
      <div className="omx-teen-card">
        <figure><img src={s.img} alt={s.alt} width={724} height={724} /><figcaption>{s.title}</figcaption></figure>
        <dl>
          <div><dt>부모가 남긴 원문</dt><dd className="omx-words">{s.orig}</dd></div>
          <div className="give"><dt>아이에게 건네는 말</dt><dd className="omx-words">{s.give}</dd></div>
          <div className="keep"><dt>나에게 남기는 말</dt><dd className="omx-words">{s.keep}</dd></div>
          {s.child && <div><dt>아이가 직접 나눈 한 줄</dt><dd className="omx-words">“{s.child}”</dd></div>}
          <div className="next"><dt>다음에 해 보고 싶은 일이 있다면</dt><dd className="omx-words">{s.next}</dd></div>
        </dl>
      </div>
    </section>
  );
}
