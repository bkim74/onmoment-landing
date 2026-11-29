"use client";
// 두 시선(예전 홈 #first-page 개념) — 같은 장면이 건네는 한 쪽과 나에게 남는 한 쪽이 된다. 보낼 문장은 내가 고른다(눌러서 바꿔 볼 수 있음 · 가상 예시).
import { useState } from "react";

const LINES = [
  "처음 혼자 살던 때, 찌개가 너무 짜서 엄마에게 전화했어요.",
  "엄마, 그날은 찌개보다 엄마랑 통화한 게 더 좋았어요.",
  "사실 그때 많이 외로웠다는 건, 아직 나만 알고 싶어요.",
];
const KEEP_EXTRA = ["쓰다 보니, 나는 조리법보다 같이 웃었던 목소리를 기억하고 있었다.", "혼자 해내야 한다고 생각하던 때에도 이렇게 물어볼 사람이 있었구나."];

export default function TwoViews() {
  const [sent, setSent] = useState([true, true, false]);
  const toggle = (i: number) => setSent((s) => s.map((v, k) => (k === i ? !v : v)));
  return (
    <section className="omx-sec omx-two" aria-labelledby="omx-two-h">
      <p className="omx-eyebrow">건네는 동안, 나에게도</p>
      <h2 id="omx-two-h">건네는 한 쪽, 나에게 남는 한 쪽</h2>
      <p className="omx-lead">같은 장면이 소중한 분께 가는 한 쪽과 나에게 남는 한 쪽이 돼요. 보낼 문장은 내가 골라요.</p>
      <div className="omx-two-pick" role="group" aria-label="보낼 문장 고르기 · 가상 예시">
        {LINES.map((l, i) => (
          <button key={l} type="button" aria-pressed={sent[i]} onClick={() => toggle(i)}>
            <span className="omx-two-mark" aria-hidden="true">{sent[i] ? "✓" : "○"}</span>{l}
          </button>
        ))}
        <p className="omx-sec-note">눌러서 바꿔 보세요. 빼 둔 문장은 나에게만 남아요.</p>
      </div>
      <div className="omx-two-pages">
        <figure className="omx-two-page give">
          <figcaption>소중한 분께 건네는 한 쪽</figcaption>
          <p className="omx-keep-ch">엄마에게 · 서연</p>
          <p className="omx-two-title">그 전화가 참 좋았어요</p>
          {LINES.filter((_, i) => sent[i]).map((l) => <p key={l}>{l}</p>)}
        </figure>
        <figure className="omx-two-page keep">
          <figcaption>나에게 남는 한 쪽</figcaption>
          <p className="omx-keep-ch">그때의 나를 · 오늘의 내가</p>
          <p className="omx-two-title">혼자 해내지 않아도 됐던 날</p>
          {LINES.filter((_, i) => !sent[i]).map((l) => <p key={l}>{l}</p>)}
          {KEEP_EXTRA.map((l) => <p key={l}>{l}</p>)}
        </figure>
      </div>
      <p className="omx-sec-note">내가 쓴 원문은 그대로 두고, 무엇을 보내고 무엇을 남길지는 내가 정해요. 예시는 모두 가상의 장면이에요.</p>
      <p className="omx-two-research">마음을 전하는 사람은 받는 사람의 기쁨을 실제보다 작게 짐작하곤 해요.<span>Kumar &amp; Epley, 2018, Psychological Science</span></p>
    </section>
  );
}
