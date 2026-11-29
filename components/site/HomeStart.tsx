// D · 첫 화면(고객 피드백 11-30) — 왜 시작하는지 한 문장 · 시작하는 법은 그림 세 칸 · 결정한 분은 가장 큰 단추로 바로.
import { START, RECORDS } from "@/lib/landing/siteMap";
import { TRIAL_LINE, CONTINUE_LINE } from "@/lib/landing/features";

const Pen = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" /><path d="M13.5 6.5l4 4" /></svg>;
const Cards = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="15" rx="2" /><path d="M8 3h11a2 2 0 0 1 2 2v12" /></svg>;
const Gift = () => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="9" width="18" height="12" rx="1.5" /><path d="M12 9v12M3 13h18" /><path d="M12 9c-2-4-6-4-6-1.5S10 9 12 9Zm0 0c2-4 6-4 6-1.5S14 9 12 9Z" /></svg>;

export default function HomeStart() {
  return (
    <section className="omx-start" aria-labelledby="omx-start-h">
      <div className="omx-start-why">
        <h1 id="omx-start-h">오늘의 한 줄이<br />소중한 분에게 건네는<br />이야기가 돼요.</h1>
        <p>흩어지는 하루를 내 말 그대로 남기고,<br />원할 때 골라 선물해요.</p>
        <div className="omx-start-go">
          <a className="omx-btn big" href={START("home-start")} data-app-link>바로 시작하기 <span aria-hidden="true">↗</span></a>
          <p>{TRIAL_LINE}<br />{CONTINUE_LINE}</p>
        </div>
      </div>
      <div className="omx-start-how">
        <ol className="omx-steps" aria-label="시작하는 법 세 걸음">
          <li><span className="omx-step-ic"><Pen /></span><strong>① 한 줄 남기기</strong><span>말로 해도 돼요</span></li>
          <li><span className="omx-step-ic"><Cards /></span><strong>② 장면 고르기</strong><span>카드로 간직</span></li>
          <li><span className="omx-step-ic on"><Gift /></span><strong>③ 이야기로 건네기</strong><span>링크 · 책으로</span></li>
        </ol>
        <a className="omx-who-link" href="#who"><span><strong>누구에게 건넬까요?</strong><span>부모님 · 아이 · 동료 · 모임 · 나에게</span></span><span aria-hidden="true">→</span></a>
        <div className="omx-start-more">
          <a href="#tour">처음이라면, 1분 둘러보기 →</a>
          <a href={RECORDS} data-app-link>이미 쓰고 있어요 · 내 기록 →</a>
        </div>
      </div>
    </section>
  );
}
