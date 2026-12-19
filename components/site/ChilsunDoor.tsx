"use client";
import { useEffect, useRef, useState } from "react";
import { ASKS, askMessage, blankDraft, carried, carriedText, DRAFT_KEY, handoffHash, linesOf, OLD_KEY, readDraft, sampleLetters, wouldChange, type Draft, type Who } from "@/lib/landing/chilsun";

// 칠순 문 (시안 Chilsun 12-07 · 세 질문 · 내 글과 건넬 글 · 부탁말 = 인박스 12-17) — 상태만 · AI · 서버 호출 없음. 물빛은 소목 고정.
//   쓴 글은 이 기기에만. 앱으로는 내가 고른 줄만 # 뒤로 간다(서버로 가지 않음) — 그분이 한 말(l)과 내가 본 장면(s)은 다른 칸으로.
const APP = process.env.NEXT_PUBLIC_APP_ORIGIN ?? "https://app.onmoment.kr";

export default function ChilsunDoor() {
  const [d, setD] = useState<Draft>(blankDraft);
  const [who, setWho] = useState<Who>("엄마");
  const [kind, setKind] = useState(0);
  const [left, setLeft] = useState(false);
  const [note, setNote] = useState("");
  const [polite, setPolite] = useState(false);
  const [due, setDue] = useState("");
  const [copied, setCopied] = useState<"" | "ok" | "no">("");
  const [check, setCheck] = useState<"" | "go" | "copy">(""); // 앱으로 가기 전 확인 · 그대로 옮길 수 없는 글은 복사
  const [kept, setKept] = useState(true); // 이 휴대폰에 저장됐는지
  const [page, setPage] = useState(0); // 예시 편지 — 0 표지 · 1~3 편지 · 4 답할 자리
  const pages = useRef<HTMLElement>(null), confirm = useRef<HTMLDivElement>(null);

  useEffect(() => { try { setD(readDraft(localStorage.getItem(DRAFT_KEY), localStorage.getItem(OLD_KEY))); } catch {} }, []);
  const save = (next: Draft) => { setD(next); setNote(""); setCheck(""); try { localStorage.setItem(DRAFT_KEY, JSON.stringify(next)); setKept(true); } catch { setKept(false); } };
  // 부르는 이가 바뀌면 건넬 줄을 다시 고른다 — 엄마께 고른 줄이 아빠께 가지 않게
  const callTo = (w: Who) => { if (w === who) return; setWho(w); setCopied(""); if (d.pick.length) { save({ ...d, pick: [] }); setNote(`${w}께 건넬 줄을 새로 골라 주세요.`); } };

  const letters = sampleLetters(who);
  const ask = ASKS[kind], text = d.text[ask.id];
  const all = linesOf(d), give = carried(d);
  const said = give.filter((x) => x.id === "said"), saw = give.filter((x) => x.id !== "said");
  const next = `/prepare?j=parents&o=seventy&to=${encodeURIComponent(who)}`;
  const plain = `${APP}/start?src=journey-parents&next=${encodeURIComponent(next)}`;
  const message = askMessage({ who, polite, due });

  const toggle = (k: string) => save({ ...d, pick: d.pick.includes(k) ? d.pick.filter((x) => x !== k) : [...d.pick, k] });
  const start = () => {
    if (!give.length) { setNote("건넬 줄을 하나 골라 주세요. 고른 줄만 앱으로 가요."); pages.current?.querySelector("h2")?.scrollIntoView({ block: "start" }); return; }
    setNote(""); setCheck(wouldChange(d) ? "copy" : "go"); setTimeout(() => confirm.current?.focus(), 0);
  };
  // 글이 든 주소는 누르는 순간에만 만든다(화면의 링크에 남기지 않음) · # 뒤라 서버로 가지 않고, 앱이 읽자마자 지운다
  const go = () => { window.location.assign(plain + handoffHash(d)); };
  const copy = async () => { try { await navigator.clipboard.writeText(message); setCopied("ok"); } catch { setCopied("no"); } };
  const copyMine = async () => { try { await navigator.clipboard.writeText(carriedText(d)); setNote("복사했어요. 앱의 글 쓰는 칸에 붙여 넣어 주세요."); } catch { setNote("위 글을 길게 눌러 복사해 주세요."); } };
  const clear = () => { try { localStorage.removeItem(DRAFT_KEY); localStorage.removeItem(OLD_KEY); } catch {} setD(blankDraft()); setLeft(false); setNote(""); };

  return (
    <div className="omc" id="ch-door">
      <div className="omc-in">
        <section className="omc-sec first" aria-labelledby="omc-ch-h1" style={{ paddingTop: 40 }}>
          <span className="omc-t15">{who} 칠순을 준비해요</span>
          <h1 id="omc-ch-h1">{who}의 칠순에, 우리의 기억을 선물해요</h1>
          <p className="omc-t17">{who}와의 한 줄을 적어 보세요. 형제자매의 편지를 모아 한 묶음으로 드려요. 내 한 통만으로도 선물이 돼요.</p>
        </section>

        <section className="omc-try" aria-label="한 줄 적기">
          <div role="group" aria-label="누구의 칠순" className="omc-pill-row">
            {(["엄마", "아빠"] as const).map((w) => <button key={w} type="button" className="omc-pill" aria-pressed={who === w} onClick={() => callTo(w)}>{who === w ? `✓ ${w}` : w}</button>)}
          </div>
          <div role="group" aria-label="무엇부터 적을까요" className="omc-pill-row omc-asks">
            {ASKS.map((a, i) => <button key={a.id} type="button" data-ask={a.id} className="omc-pill" aria-pressed={kind === i} onClick={() => setKind(i)}>{a.name(who)}</button>)}
          </div>
          <label htmlFor="ch-line" className="omc-t17">{ask.ask(who)}</label>
          <textarea id="ch-line" rows={Math.max(3, text.split("\n").length + 1)} value={text} placeholder={ask.hint(who)}
            onChange={(e) => save({ ...d, text: { ...d.text, [ask.id]: e.target.value }, pick: d.pick.filter((k) => !k.startsWith(`${ask.id}:`)) })} />
          <p className="omc-t15">한두 줄이면 충분해요. 줄을 바꿔 쓰면 건넬 줄을 따로 고를 수 있어요. 쓴 글은 이 휴대폰에만 있어요. 여럿이 쓰는 휴대폰이면 맨 아래에서 지울 수 있어요.</p>
          {!kept && <p role="alert" className="omc-t17" data-ch-unsaved>이 휴대폰에 저장할 자리가 모자라요. 쓴 글을 복사해 두면 안전해요.</p>}
        </section>

        <section ref={pages} className="omc-sec" style={{ paddingTop: 40 }} aria-labelledby="omc-ch-two">
          <h2 id="omc-ch-two">내 글에서, 건넬 줄만 골라요</h2>
          <div className="omc-two">
            <div className="omc-page" data-page="mine">
              <span className="omc-t15">나만 보는 글</span>
              {all.length ? all.map((x) => (
                <button key={x.key} type="button" className="omc-pick" role="checkbox" aria-checked={d.pick.includes(x.key)} onClick={() => toggle(x.key)}>
                  <span aria-hidden="true" className="omc-box">{d.pick.includes(x.key) ? "✓" : ""}</span><span className="omc-serif18">{x.text}</span>
                </button>
              )) : <p className="omc-t17">위에 한 줄을 적으면 여기에 놓여요.</p>}
              {all.length > 1 && give.length < all.length && <button type="button" className="omc-text" onClick={() => save({ ...d, pick: all.map((x) => x.key) })}>모두 고르기</button>}
            </div>
            <div className="omc-card ch" data-page="give" aria-live="polite">
              <span className="omc-serif20">{who}께 건넬 글</span>
              {give.length ? <>
                {said.length > 0 && <div><p className="omc-serif26">“{said.map((x) => x.text).join("\n")}”</p><span className="omc-t15">{who}가 하신 말</span></div>}
                {saw.length > 0 && <div><p className="omc-serif20">{saw.map((x) => x.text).join("\n")}</p><span className="omc-t15">내가 기억하는 장면과 마음</span></div>}
              </> : <p className="omc-t17">아직 비어 있어요. 고른 줄만 여기로 와요.</p>}
            </div>
          </div>
          {note && <p role="alert" className="omc-t17" data-ch-note>{note}</p>}
          {check ? (
            <div ref={confirm} tabIndex={-1} className="omc-page" data-ch-confirm={check}>
              {check === "go" ? <>
                <p className="omc-t17">앱으로 이 글이 가요.</p>
                <p className="omc-ask">{carriedText(d)}</p>
                <p className="omc-t15">앱의 준비 화면에 놓여요. {who}께 건네는 건 그다음, 내가 정해요.</p>
                <button type="button" className="omc-btn" data-ch-go onClick={go}>이 글로 앱 열기</button>
              </> : <>
                <p className="omc-t17">글이 길어서, 그대로 옮기려면 복사해 가는 편이 안전해요.</p>
                <button type="button" className="omc-btn" data-ch-copy onClick={() => void copyMine()}>고른 글 복사하기</button>
                <a href={plain} className="omc-text omc-link">앱 열기</a>
              </>}
              <button type="button" className="omc-text" onClick={() => setCheck("")}>조금 더 고를게요</button>
            </div>
          ) : all.length ? <button type="button" onClick={start} data-ch-start className="omc-btn" style={{ marginTop: 10 }}>고른 줄로 시작하기</button>
            : <a href={plain} data-ch-start className="omc-btn" style={{ marginTop: 10 }}>선물 준비하러 가기</a>}
          <p className="omc-t15">가입은 준비 공간을 만들 때 해요. 고르지 않은 줄은 이 휴대폰에 그대로 남아요.</p>
        </section>

        <section className="omc-sec" style={{ paddingTop: 48 }} aria-labelledby="omc-ch-ask">
          <h2 id="omc-ch-ask">형제자매에게는, 이렇게 부탁해요</h2>
          <div role="group" aria-label="말투" className="omc-pill-row">
            <button type="button" className="omc-pill" aria-pressed={!polite} onClick={() => { setPolite(false); setCopied(""); }}>편하게</button>
            <button type="button" className="omc-pill" aria-pressed={polite} onClick={() => { setPolite(true); setCopied(""); }}>높임말로</button>
          </div>
          <label htmlFor="ch-due" className="omc-t17">언제까지 받을까요? <span className="omc-t15">정하지 않아도 돼요</span></label>
          <input id="ch-due" type="date" className="omc-date" value={due} onChange={(e) => { setDue(e.target.value); setCopied(""); }} />
          <div className="omc-page"><p className="omc-ask" data-ask-message>{message}</p></div>
          <button type="button" className="omc-btn omc-btn-quiet" onClick={() => void copy()}>부탁말 복사하기</button>
          <p className="omc-t15" role="status">{copied === "ok" ? "복사했어요. 개인 톡에 붙여 넣어 보내 주세요." : copied === "no" ? "위 글을 길게 눌러 복사해 주세요." : "내가 쓴 글은 들어가지 않아요. 답이 오면 준비 공간에서 그분 이름으로 옮겨 적어요. 준비 공간의 초대 링크로 받으면, 가족이 바로 써 넣을 수 있어요."}</p>
        </section>

        <section className="omc-sec" style={{ paddingTop: 48 }} aria-labelledby="omc-ch-h2">
          <h2 id="omc-ch-h2">칠순 아침에는 이렇게 열려요</h2>
          <span className="omc-t15">예시 · 지어낸 이야기예요</span>
          <div className="omc-card ch omc-sample" data-sample={page} aria-live="polite">
            {page === 0 ? <p className="omc-serif26">{who}의 칠순에</p>
              : page <= letters.length ? <><p className="omc-serif20">{letters[page - 1].text}</p><span className="omc-t15">{letters[page - 1].by}</span></>
              : <><p className="omc-serif20">{who}의 말</p><span className="omc-slot">{who}가 직접 적어 줄 자리예요. 비워 두어도 좋아요.</span></>}
          </div>
          <div className="omc-pill-row">
            <button type="button" className="omc-pill" disabled={page === 0} onClick={() => setPage(page - 1)}>앞 장</button>
            <button type="button" className="omc-pill" data-sample-next disabled={page > letters.length} onClick={() => setPage(page + 1)}>다음 장</button>
          </div>
          <p className="omc-t17">휴대폰으로 열어 드려도 되고, A5 종이로 뽑아 손에 쥐여 드려도 돼요.</p>
        </section>

        <section className="omc-sec" style={{ paddingTop: 48 }} aria-labelledby="omc-ch-days" data-ch-days>
          <h2 id="omc-ch-days">생신 날짜는, 한 번만 적어 두어요</h2>
          <p className="omc-t17">앱의 나 탭 &lsquo;소중한 날들&rsquo;에 {who} 생신을 적어 두면, 음력이어도 해마다 그해 날짜로 맞춰 두어요.</p>
          <p className="omc-t17">그날 아침에는 {who}를 떠올리는 물음 하나가 와요. 적은 줄은 {who}께 건네도 되고, 나에게만 두어도 돼요.</p>
        </section>

        <section className="omc-trust" style={{ paddingTop: 48 }} aria-label="믿음 두 줄">
          <p>고른 줄만, 고른 분께 건네져요.</p>
          <p>기록하고 다시 읽는 일은 늘 열려 있어요. AI와 함께 짓는 자리와 실물 책은 함께해 주시는 마음으로 이어 가요.</p>
          <div className="omc-note" style={{ paddingTop: 18 }}>
            <button type="button" className="omc-text" onClick={() => setLeft(true)}>오늘은 여기까지</button>
            {left && <p className="omc-t17" role="status">적은 줄은 이 휴대폰에 그대로 있어요. 칠순 전에 언제든 이어서 써요.</p>}
            {all.length > 0 && <button type="button" className="omc-text" data-ch-clear onClick={clear}>이 휴대폰에서 쓴 글 지우기</button>}
          </div>
        </section>
        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}
