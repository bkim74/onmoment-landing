// 홈 요약(고객 피드백 11-29: 내용이 풍성해진 만큼 고르기 어렵다 → 머리 아래 한눈에) — 할 수 있는 것 넷, 누르면 그 자리로.
import { SUMMARY } from "@/lib/landing/siteMap";

export default function SiteSummary() {
  return (
    <nav className="omx-sum" aria-label="온순간에서 할 수 있는 것">
      <ul>
        {SUMMARY.map((s) => (
          <li key={s.href}>
            <a href={s.href}>
              <strong>{s.title}</strong>
              <span>{s.line}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
