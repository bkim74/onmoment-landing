// 미리 그린 HTML 페이지(v4 · 사춘기 등)의 자체 머리 · 바닥을 걷어낸다 — 위 · 아래 지도는 모든 페이지가 같은 부품(components/site)을 쓴다.
// 생성기(scripts/landing/build_v4.py)를 다시 돌려도 그대로 동작하게, 원본 JSON 이 아니라 그릴 때 걷어낸다.
export function stripChrome(html: string): string {
  let out = html;
  const h = out.search(/<header[\s>]/);
  if (h >= 0 && h < 400) { const e = out.indexOf("</header>", h); if (e > 0) out = out.slice(0, h) + out.slice(e + 9); }
  const f = out.lastIndexOf("<footer");
  if (f >= 0 && f > out.length * 0.6) { const e = out.indexOf("</footer>", f); if (e > 0 && out.slice(e + 9).trim().length < 400) out = out.slice(0, f) + out.slice(e + 9); }
  return out;
}
