"use client";
import { useEffect, useState } from "react";
import { RECORDS } from "@/lib/landing/siteMap";

// 코어 해 보기 (시안 Main 12-07) — 상태만 · AI · 서버 호출 없음. 적은 줄은 이 기기(localStorage 'omc:line')에만.
const APP = process.env.NEXT_PUBLIC_APP_ORIGIN ?? "https://app.onmoment.kr";
const KEY = "omc:line";
const FIRST_Q = "오늘, 마음에 남은 한 줄은요?";
const FIRST_EX = "엄마 걸음이 오늘은 조금 느렸다. 나도 천천히 걸었다.";
const FIRST_PH = "엄마 걸음이 오늘은 조금 느렸다";

type Door = { key: string; label: string; q?: string; ex?: string; href?: string; /** 고른 뒤 '앱에서는 이렇게 이어져요' 한두 줄 — 지금 앱에 있는 것만 */ then?: string[] };
const GROUPS: { name: string; dot: string; doors: Door[] }[] = [
  { name: "너에게", dot: "var(--omc-somok)", doors: [
    { key: "parents", label: "엄마 칠순 · 부모님 생신이 다가와요", href: "/new/parents/" },
    { key: "beginnings", label: "아이의 첫돌 · 입학을 남겨 주고 싶어요", q: "그 아이의 첫 장면 하나는요?", ex: "처음 '엄마' 한 날, 너는 숟가락을 쥐고 있었어" },
    { key: "teen", label: "사춘기 아이와 마음을 나눠요", href: "/gift/teen/" }, // 사춘기는 독립 랜딩과 두 갈래를 그대로(인박스 AZ §5)
    { key: "couple", label: "결혼 · 기념일에 마음을 건네요", q: "둘만 아는 사소한 반복 하나는요?", ex: "우리는 늘 마지막 한 입을 서로에게 미룬다" },
    { key: "retire", label: "떠나는 동료를 보내요", q: "그분과 일하며 본 동작 하나는요?", ex: "부장님은 회의 전에 늘 창문을 한 뼘 여셨다" },
    { key: "remember", label: "떠나신 분을 기려요", q: "그분이 남긴 습관 하나는요?", ex: "할머니는 사탕을 꼭 두 개씩 쥐여 주셨다" } ] },
  { name: "우리에게", dot: "var(--omc-jjok)", doors: [
    { key: "together", label: "칠순 · 결혼 · 송별 자리를 함께 준비해요", q: "그분께 건넬 내 한 줄은요?", ex: "아버지, 정류장까지 늘 바래다주셔서 고마웠어요" },
    { key: "qt", label: "목장 · QT에서 말씀을 나눠요", q: "오늘 말씀에서 마음에 남은 한 줄은요?", ex: "오늘은 '두려워하지 말라'가 오래 남았다",
      then: ["모임 방에서 받은 링크 하나를 단톡방에 두면, 날마다 그 링크로 오늘 한 줄을 적어요. 적은 줄은 내 기록에 쌓이고, 모임 분들과 방에서 함께 봐요.", "기도제목에는 '기도했어요'를 누를 수 있어요. 함께 기도한 분은 쓴 분만 봐요."] },
    { key: "reading", label: "독서모임에서 밑줄을 나눠요", q: "이번 책에서 밑줄 그은 한 줄은요?", ex: "같은 쪽에 우리 셋이 다른 줄을 그었다" },
    { key: "learn", label: "상담 · 교육에서 배운 걸 남겨요", q: "오늘 나에게만 남길 한 줄은요?", ex: "말하지 못한 한 줄을 오늘은 적어 두었다" } ] },
  { name: "받은 분", dot: "var(--omc-ssuk)", doors: [
    { key: "received", label: "받은 마음이 있어요", q: "받은 마음에 건네고 싶은 한 줄은요?", ex: "그 편지, 세 번 읽었어요" } ] },
  { name: "나에게", dot: "var(--omc-ink)", doors: [
    { key: "today", label: "오늘을 남기고 싶어요" },
    { key: "turning", label: "삶의 한 고비를 지나고 있어요", q: "지금 지나고 있는 한 장면은요?", ex: "퇴사 첫날, 아침 알람을 끄지 못했다" },
    { key: "writings", label: "써 둔 글 · 일기를 모아 두고 싶어요", q: "써 둔 글에서 다시 보고 싶은 한 줄은요?", ex: "작년 일기장 첫 장에 '천천히'라고 써 있었다" } ] },
];

export default function CoreTry() {
  const [text, setText] = useState("");
  const [door, setDoor] = useState<Door | null>(null);
  const [left, setLeft] = useState(false);
  const [peeked, setPeeked] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    const d = new Date();
    setToday(`${d.getMonth() + 1}월 ${d.getDate()}일`);
    try { const v = localStorage.getItem(KEY); if (v) setText(v); } catch {}
  }, []);

  const typed = text.trim();
  const q = door?.q ?? FIRST_Q;
  const ex = door?.ex ?? FIRST_EX;
  const ph = door?.ex ?? FIRST_PH;
  const line = typed || ex;
  const src = door ? `core-${door.key}` : "core-try";
  const href = `${APP}/start?src=${src}${typed ? `#l=${encodeURIComponent(typed)}` : ""}`;

  const onText = (v: string) => {
    setText(v);
    try { localStorage.setItem(KEY, v); } catch {}
  };
  const toTry = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("try")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  const pick = (d: Door) => { setDoor(d.q ? d : null); setTimeout(toTry, 0); };

  return (
    <div className="omc">
      <div className="omc-in">
        <section className="omc-sec first" aria-labelledby="omc-h1">
          <h1 id="omc-h1">오늘 적은 한 줄이, 그대로 한 장이 됩니다</h1>
          <p className="omc-t17">설명 대신, 지금 한 줄만 적어 보세요. 30초면 내 말이 든 카드가 보여요.</p>
        </section>

        <section id="try" className="omc-try">
          {door?.q && (
            <p className="omc-t15 omc-asknote">
              {door.label}에 맞춘 질문이에요
              <button type="button" className="omc-text" onClick={() => setDoor(null)}>처음 질문으로</button>
            </p>
          )}
          <label htmlFor="core-line" className="omc-t17">{q}</label>
          <textarea id="core-line" rows={2} value={text} onChange={(e) => onText(e.target.value)} placeholder={ph} />

          <div className="omc-card">
            <div className="omc-row">
              {today ? <span className="omc-stamp">{today}</span> : <span />}
              {!typed && <span className="omc-t15">예시</span>}
            </div>
            <p className="omc-serif20">{line}</p>
            <span className="omc-t15">내가 쓴 그대로 · 먹으로 남긴 한 장</span>
          </div>

          {door?.then && <div className="omc-then" data-door-then>{door.then.map((x) => <p key={x} className="omc-t15">{x}</p>)}</div>}
          <a href={href} className="omc-btn">이 줄로 시작하기</a>
          <p className="omc-t15">앱이 열리면 이 줄이 이미 들어가 있어요. 가입은 카드를 간직할 때 해요. 그전에는 이 기기에만 머물러요.</p>
          <button type="button" className="omc-text" onClick={() => setLeft(true)}>오늘은 여기까지</button>
          {left && <p className="omc-t17" role="status">적은 줄은 이 기기에 그대로 있어요. 또 오고 싶을 때 오면 돼요.</p>}
        </section>

        <section className="omc-sec" aria-labelledby="omc-h2">
          <h2 id="omc-h2">쌓이면, 책 한 쪽이 돼요</h2>
          <p className="omc-t17">지어내지 않아요. 내 줄은 책 속에서도 내가 쓴 그대로예요. 눌러 보세요.</p>
          <div className="omc-page">
            <span className="omc-t15">셋째 장 · 느리게 걷는 법</span>
            <p className="omc-serif18" style={{ color: "var(--omc-ink2)" }}>그 무렵 나는 늘 앞서 걸었다. 기다리는 일이 서툴렀다.</p>
            <button type="button" className="omc-peek" aria-expanded={peeked} onClick={() => setPeeked(!peeked)}>{line}</button>
            {peeked && <span className="omc-stamp">{today} · 내가 쓴 그대로</span>}
            <p className="omc-serif18" style={{ color: "var(--omc-ink2)" }}>그날부터 나는 한 걸음 뒤에서 걸었다.</p>
            <span className="omc-t15">앞뒤 문장은 예시예요</span>
          </div>
        </section>

        <section id="who" className="omc-sec" style={{ gap: 10 }} aria-labelledby="omc-h3">{/* 옛 누구에게(#who) 앵커를 이어받음 — 사이트 지도 /#who */}
          <h2 id="omc-h3">지금 내 자리는요?</h2>
          <p className="omc-t17" style={{ marginBottom: 6 }}>고르면 그 자리에 맞는 질문 하나로 시작해요.</p>
          {GROUPS.map((g, gi) => (
            <div className="omc-grp" key={g.name}>
              <span className="omc-t15 omc-gname"><span className="omc-dot" aria-hidden="true" style={{ background: g.dot }} />{g.name}</span>
              {g.doors.map((d, di) => {
                const first = gi === 0 && di === 0;
                const cls = `omc-door${first ? " first" : ""}`;
                return d.href ? (
                  <a key={d.key} href={d.href} className={cls}>{d.label}<span aria-hidden="true">›</span></a>
                ) : (
                  <button key={d.key} type="button" className={cls} onClick={() => pick(d)}>{d.label}<span aria-hidden="true">›</span></button>
                );
              })}
            </div>
          ))}
        </section>

        <section className="omc-trust" aria-label="믿음 세 줄">
          <p>언제, 얼마나 쓸지 내가 정해요. 오지 않는 날도 그대로 괜찮아요.</p>
          <p>내가 고른 줄만, 내가 고른 분께 건네져요.</p>
          <p>기록하고 다시 읽는 일은 늘 열려 있어요. AI와 함께 짓는 자리와 실물은 함께해 주시는 마음으로 이어 가요.</p>
          <p><a className="omx-quiet" href={RECORDS} data-app-link>이미 쓰고 있어요 · 내 기록 →</a></p>{/* 지금 첫 화면에서 이어받음 */}
        </section>
        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}
