// 홈 본문의 '세 가지 쓰기'(서버 컴포넌트 · 공통 띠와 같은 사실표 WAYS)
import { WAYS } from "@/lib/landing/features";
export function WaysOnHome() {
  return (
    <section className="omx-sec omx-ways" aria-labelledby="omx-ways-h">
      <p className="omx-eyebrow">온순간에서 쓰는 세 가지</p>
      <h2 id="omx-ways-h">나에게 · 너에게 · 함께 쓰기</h2>
      <ul className="omx-ways-list">{WAYS.map((w, i) => (
        <li key={w.key} className={w.key}><a href={w.href}><span className="omx-one-dot" aria-hidden="true">{i + 1}</span><strong>{w.title}</strong><span>{w.line}</span></a></li>
      ))}</ul>
    </section>
  );
}
