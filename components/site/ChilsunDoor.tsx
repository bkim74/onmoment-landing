"use client";
import { useEffect, useState } from "react";

// 칠순 문 (시안 Chilsun 12-07) — 상태만 · AI · 서버 호출 없음. 물빛은 소목 고정. 적은 줄은 이 기기('omc:line:parents')에만.
const APP = process.env.NEXT_PUBLIC_APP_ORIGIN ?? "https://app.onmoment.kr";
const KEY = "omc:line:parents";

export default function ChilsunDoor() {
  const [text, setText] = useState("");
  const [who, setWho] = useState<"엄마" | "아빠">("엄마");
  const [left, setLeft] = useState(false);

  useEffect(() => {
    try { const v = localStorage.getItem(KEY); if (v) setText(v); } catch {}
  }, []);

  const mom = who === "엄마";
  const other = mom ? "아빠" : "엄마";
  const typed = text.trim();
  const line = typed || (mom ? "밥은 먹고 다니니" : "천천히 가도 늦지 않다");
  // 칠순 문 → 앱의 선물 준비(/prepare)로 바로 · 호칭(to=엄마 · 아빠)과 행사(o=seventy)를 함께 · 적은 줄은 # 뒤(l=)로만(서버로 가지 않음 · 12-09)
  const next = `/prepare?j=parents&o=seventy&to=${encodeURIComponent(who)}`;
  const href = `${APP}/start?src=journey-parents&next=${encodeURIComponent(next)}${typed ? `#l=${encodeURIComponent(typed)}` : ""}`;
  const onText = (v: string) => {
    setText(v);
    try { localStorage.setItem(KEY, v); } catch {}
  };

  return (
    <div className="omc" id="ch-door">
      <div className="omc-in">
        <section className="omc-sec first" aria-labelledby="omc-ch-h1" style={{ paddingTop: 40 }}>
          <span className="omc-t15">{who} 칠순을 준비해요</span>
          <h1 id="omc-ch-h1">{who}의 말 한마디로 시작하는 칠순 선물</h1>
          <p className="omc-t17">{who}가 늘 하시던 말이 선물의 제목이 되고, 칠순 아침에 열려요.</p>
        </section>

        <section className="omc-try">
          <div role="group" aria-label="누구의 칠순" className="omc-pill-row">
            <button type="button" className="omc-pill" aria-pressed={mom} onClick={() => setWho("엄마")}>{mom ? "✓ 엄마" : "엄마"}</button>
            <button type="button" className="omc-pill" aria-pressed={!mom} onClick={() => setWho("아빠")}>{!mom ? "✓ 아빠" : "아빠"}</button>
          </div>
          <label htmlFor="ch-line" className="omc-t17">{who}가 늘 하시던 말 하나는요?</label>
          <textarea id="ch-line" rows={2} value={text} onChange={(e) => onText(e.target.value)} placeholder="밥은 먹고 다니니" />

          <div className="omc-card ch">
            <div className="omc-row">
              <span className="omc-serif20">{who}께</span>
              {!typed && <span className="omc-t15">예시</span>}
            </div>
            <p className="omc-serif26">“{line}”</p>
            <span className="omc-t15">{who}가 늘 하시던 말 · 내가 쓴 그대로</span>
            <div className="omc-foot">
              <span className="omc-dyechip" aria-hidden="true" />
              <span className="omc-t15" style={{ color: "var(--omc-ink2)" }}>칠순 아침에 열려요</span>
            </div>
          </div>
        </section>

        <section className="omc-sec" style={{ paddingTop: 48 }} aria-labelledby="omc-ch-h2">
          <h2 id="omc-ch-h2">이렇게 이어져요</h2>

          <div className="omc-step">
            <span className="omc-t15">1 · 나에게 먼저 받아 봐요</span>
            <div className="omc-mock" aria-hidden="true">
              <div className="omc-mock-bar">소목물을 들여 건넨 한 장</div>
              <div className="omc-mock-body">
                <span className="omc-serif18">“{line}”</span>
                <span className="omc-chip">마음에 담았어요</span>
              </div>
            </div>
            <span className="omc-t15">{who}보다 먼저 내 휴대폰으로 받는 기분을 봐요.</span>
          </div>

          <div className="omc-step">
            <span className="omc-t15">2 · 가족에게도 한 줄씩 받아요</span>
            <div className="omc-share" aria-hidden="true">
              <div className="omc-share-top"><span className="omc-serif18">“{line}”</span></div>
              <div className="omc-share-bot">
                <strong>{who} 칠순에 한 줄씩 모아요</strong>
                <span style={{ color: "var(--omc-ink3)" }}>가입 없이 한 줄이면 돼요 · 온순간</span>
              </div>
            </div>
            <span className="omc-t15">가족 단톡방에 링크 하나. 가입 없이 써요.</span>
          </div>

          <div className="omc-step">
            <span className="omc-t15">3 · 칠순 아침, 한 장씩 함께 열려요</span>
            <div className="omc-open" aria-hidden="true">
              <span className="omc-serif18">“{line}”</span>
              <span className="omc-slot">누나의 한 줄</span>
              <span className="omc-slot">{other}의 한 줄</span>
            </div>
            <span className="omc-t15">한 사람의 말이 한 장씩. 지어내지 않아요. 이름은 예시예요.</span>
          </div>

          <a href={href} className="omc-btn" style={{ marginTop: 18 }}>이 줄로 시작하기</a>
          <p className="omc-t15">앱이 열리면 이 줄이 ‘그때 그분이 한 말’ 칸에 들어가 있어요. 가입은 준비 공간을 만들 때 해요. 그전에는 이 기기에만 머물러요.</p>
        </section>

        <section className="omc-trust" style={{ paddingTop: 48 }} aria-label="믿음 두 줄">
          <p>고른 줄만, 고른 분께 건네져요.</p>
          <p>기본은 무료예요. AI와 함께 짓는 자리와 실물 책만 값이 있어요.</p>
          <div className="omc-note" style={{ paddingTop: 18 }}>
            <button type="button" className="omc-text" onClick={() => setLeft(true)}>오늘은 여기까지</button>
            {left && <p className="omc-t17" role="status">적은 줄은 이 기기에 그대로 있어요. 칠순 전에 언제든 이어서 써요.</p>}
          </div>
        </section>
        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}
