// 온순간 지도(2026-11-29) — 모든 랜딩 페이지의 위(지도) · 홈 요약 · 아래(전체 지도)가 이 한 곳에서 그려진다.
// 앞으로 여정별로 따로 만드는 랜딩도 여기에 한 줄 등록하면 위 · 아래 지도에 함께 걸린다(이 랜딩 = 그 페이지들을 품는 자리).
// 여정 이름은 MAIN_JOURNEYS(앱 정본과 같은 말)에서만 가져온다.
import { MAIN_JOURNEYS } from "./oneMain";

export const APP = process.env.NEXT_PUBLIC_APP_ORIGIN ?? "https://app.onmoment.kr";
export const START = (src: string) => `${APP}/start?src=${src}`;
export const RECORDS = `${APP}/?tab=history`;

export type MapLink = { href: string; label: string; short?: string; match?: string[] }; // short = 휴대폰 위 지도(여섯이 한 줄에 다 보이게)

/** 위 지도 — 늘 같은 자리, 다섯 갈래 + 공지. match = 이 갈래로 표시할 주소 앞부분 */
export const TOP_MAP: MapLink[] = [
  { href: "/record/", label: "나에게 쓰기", short: "나에게", match: ["/record/", "/keepsakes/", "/first-page-kit/"] },
  { href: "/gift/", label: "너에게 쓰기", short: "너에게", match: ["/gift/", "/journeys/"] },
  { href: "/gift/how/", label: "함께 쓰기", short: "함께", match: ["/gift/how/", "/gift/receive/", "/gift/together/", "/gift/remember/"] },
  { href: "/story/", label: "온순간 이야기", short: "소개", match: ["/story/", "/principles/", "/value/", "/compare/"] },
  { href: "/journal/", label: "저널", match: ["/journal/"] },
  { href: "/notice/", label: "공지", match: ["/notice/"] },
]

/** 아래 지도 — 전체 페이지를 묶음으로 */
/** 여정 → 받는 분 낱말(아래 지도 칩) — MAIN_JOURNEYS 의 who 를 짧게 */
const TO: Record<string, string> = { parents: "부모님", couple: "배우자 · 연인", retire: "동료 · 친구", beginnings: "우리 아이", together: "우리 모임", remember: "함께 기억", self: "나에게" };

export const FOOT_MAP: { title: string; lead?: string; chips?: MapLink[]; links: MapLink[] }[] = [
  {
    // 11-30: 받는 분 낱말 칩 일곱(누구에게 건네요?)
    title: "너에게 쓰기",
    lead: "누구에게 건네요?",
    chips: MAIN_JOURNEYS.map((j) => ({ href: `/gift/${j.key}/`, label: TO[j.key] ?? j.name })),
    links: [{ href: "/gift/", label: "이야기 선물" }, { href: "/gift/forms/", label: "선물의 모습 · 예시" }],
  },
  { title: "나에게 쓰기", links: [{ href: "/record/", label: "오늘 한 장" }, { href: "/keepsakes/", label: "간직하는 한 장" }, { href: "/first-page-kit/", label: "나의 첫 쪽" }] },
  { title: "함께 쓰기", links: [{ href: "/gift/how/", label: "함께 쓰는 법" }, { href: "/gift/receive/", label: "받는 날 · 간직" }, { href: "/gift/together/", label: "모임" }, { href: "/gift/remember/", label: "함께 기억" }] },
  { title: "온순간", links: [{ href: "/story/", label: "온순간의 이야기" }, { href: "/principles/", label: "기록을 대하는 방식" }, { href: "/journal/", label: "온순간 저널" }, { href: "/notice/", label: "공지" }] },
  { title: "안내", links: [{ href: "/privacy/", label: "개인정보 처리방침" }, { href: "/terms/", label: "이용약관" }] },
];

/** 지금 주소가 어느 갈래인가(가장 긴 일치) */
export function currentOf(path: string): string | null {
  const p = path.endsWith("/") ? path : `${path}/`;
  let best: { href: string; n: number } | null = null;
  for (const l of TOP_MAP) for (const m of l.match ?? [l.href]) if (p.startsWith(m) && (!best || m.length > best.n)) best = { href: l.href, n: m.length };
  return best?.href ?? null;
}

// ── 길 지도(11-30 · 시안 D · A · B · C 범님 승인) — 고객 피드백: 왜 시작하는지 · 글 대신 도식 · 결정한 분은 바로
/** C · 펼치는 지도 — 두 길(나에게 남기기 · 소중한 분에게 건네기)이 '받는 날 · 간직'에서 만난다 */
export const ROADS = {
  self: { title: "나에게 쓰기", stops: [
    { href: "/record/", t: "오늘 한 장", l: "하루를 말로 한 줄" },
    { href: "/keepsakes/", t: "간직하는 한 장", l: "내 말 그대로 카드 한 장" },
    { href: "/first-page-kit/", t: "나의 첫 쪽", l: "쌓인 장면이 한 쪽으로" },
  ] },
  give: { title: "너에게 쓰기", stops: [
    { href: "/gift/#who", t: "누구에게?", l: "부모님 · 아이 · 두 사람 …" },
    { href: "/keepsakes/", t: "카드 한 장 건네기", l: "링크로, 가입 없이 열려요" },
    { href: "/gift/", t: "이야기 선물", l: "한 문장 · 카드 · 이야기로" },
  ] },
  together: { title: "함께 쓰기", stops: [
    { href: "/gift/how/", t: "함께 쓰는 법", l: "초대 링크 하나로 한 장면씩" },
    { href: "/gift/together/", t: "모임", l: "이번 주 한 장면을 나눠요" },
    { href: "/gift/remember/", t: "함께 기억", l: "서로 다른 장면으로 한 사람을" },
  ] },
  meet: { href: "/gift/receive/", t: "받는 날 · 간직", l: "건넨 이야기는 나에게도 남아요" },
  more: [
    { href: "/story/", label: "온순간 이야기" },
    { href: "/principles/", label: "기록을 대하는 방식" },
    { href: "/journal/", label: "저널" },
    { href: "/notice/", label: "공지" },
    { href: "/gift/forms/", label: "선물의 모습 · 예시" },
  ] as MapLink[],
};

/** A · 1분 둘러보기 — 한 줄의 길 다섯 정거장 */
export const TOUR: { t: string; l: string; href: string; go: string }[] = [
  { t: "오늘 한 장", l: "하루에 남은 마음을 말로 한 줄", href: "/record/", go: "나에게 쓰기" },
  { t: "간직하는 한 장", l: "고른 장면이 날짜 도장과 함께 카드로", href: "/keepsakes/", go: "간직하는 한 장" },
  { t: "함께 쓰기", l: "초대하면 가족이 각자 휴대폰으로", href: "/gift/how/", go: "함께 쓰기" },
  { t: "이야기 선물", l: "모인 장면을 골라 소중한 분에게 한 권으로", href: "/#who", go: "누구에게 건넬까요" },
  { t: "받는 날", l: "링크 하나로 열리고, 건넨 이야기는 나에게도 남아요", href: "/gift/receive/", go: "받는 날 보기" },
];

/** B · 누구와의 여정 — 받는 분 별자리(여정 이름 · 때 · 예시는 MAIN_JOURNEYS 그대로) */
export const WHO = MAIN_JOURNEYS.map((j) => ({ key: j.key, label: TO[j.key] ?? j.name, name: j.name, moments: j.moments, episode: j.episode.replace(/^[“"]|[”"]$/g, ""), href: `/gift/${j.key}/` }));
