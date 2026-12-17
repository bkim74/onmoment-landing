// 칠순 문의 순수 규칙(인박스 12-17 '엄마의 칠순에') — 화면 · 앱으로 넘기는 값이 함께 쓴다. 부탁말은 내 글을 받지 않는다(함수 인자에 없음).
export type Who = "엄마" | "아빠";
export type AskId = "said" | "scene" | "thanks";
export const ASKS: { id: AskId; name: (w: Who) => string; ask: (w: Who) => string; hint: (w: Who) => string }[] = [
  { id: "said", name: (w) => `${w}의 말`, ask: (w) => `${w}가 늘 하시던 말 하나는요?`, hint: (w) => (w === "엄마" ? "밥은 먹고 다니니" : "천천히 가도 늦지 않다") },
  { id: "scene", name: () => "함께한 장면", ask: (w) => `${w}와 마주 앉았던 날, 식탁 위엔 뭐가 있었나요?`, hint: () => "귤을 한 쪽 먼저 맛보고, 달면 내 손에 올려 주던 겨울밤." },
  { id: "thanks", name: () => "뒤늦은 고마움", ask: (w) => `살아 보니 이제야 ${w}에게 고마운 일은요?`, hint: () => "나도 아이에게 제일 단 한 쪽을 골라 주다가, 그날이 생각났어." },
];
export type Draft = { text: Record<AskId, string>; pick: string[] };
export type Line = { key: string; id: AskId; text: string };
export const DRAFT_KEY = "omc:draft:parents", OLD_KEY = "omc:line:parents"; // OLD = 한 칸이던 때 적은 줄(그분의 말)
export const SLOT_MAX = 300; // 앱이 한 칸에 받는 길이(src/lib/firstLine/handoff.ts) — 넘으면 자르지 않고 알린다

export const blankDraft = (): Draft => ({ text: { said: "", scene: "", thanks: "" }, pick: [] });
export function readDraft(raw: string | null, old: string | null): Draft {
  const b = blankDraft();
  try {
    const v = JSON.parse(raw ?? "null") as Partial<Draft> | null;
    if (v?.text) { for (const a of ASKS) if (typeof v.text[a.id] === "string") b.text[a.id] = v.text[a.id]; if (Array.isArray(v.pick)) b.pick = v.pick.filter((x): x is string => typeof x === "string"); return b; }
  } catch { /* 새로 시작 */ }
  if (old) b.text.said = old;
  return b;
}
/** 쓴 줄 모두 — 빈 줄만 빼고 쓴 그대로 */
export const linesOf = (d: Draft): Line[] => ASKS.flatMap((a) => d.text[a.id].split("\n").map((text, i) => ({ key: `${a.id}:${i}`, id: a.id, text })).filter((x) => x.text.trim()));
/** 건넬 줄 — 고른 것만 · 쓴 차례대로 */
export const carried = (d: Draft): Line[] => linesOf(d).filter((x) => d.pick.includes(x.key));
const slot = (d: Draft, said: boolean) => carried(d).filter((x) => (x.id === "said") === said).map((x) => x.text).join("\n").trim();
/** 앱이 받을 때 달라질 글인가 — 길어서 잘리거나 보이지 않는 글자가 지워지면 자동으로 넘기지 않고 복사를 권한다 */
export const wouldChange = (d: Draft): boolean => [slot(d, true), slot(d, false)].some((v) => v.length > SLOT_MAX || /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(v));
export const carriedText = (d: Draft): string => carried(d).map((x) => x.text).join("\n");
/** 앱으로 — 그분이 한 말(l)과 내가 본 장면 · 마음(s)은 다른 칸. 고르지 않은 글은 들어가지 않는다 */
export function handoffHash(d: Draft): string {
  if (wouldChange(d)) return "";
  const l = slot(d, true), s = slot(d, false);
  const q = [l && `l=${encodeURIComponent(l)}`, s && `s=${encodeURIComponent(s)}`].filter(Boolean).join("&");
  return q ? `#${q}` : "";
}
export function askMessage({ who, polite, due }: { who: Who; polite: boolean; due: string }): string {
  const m = /^\d{4}-(\d{2})-(\d{2})$/.exec(due), by = m ? `${Number(m[1])}월 ${Number(m[2])}일까지 ` : "";
  return polite
    ? `${who} 칠순에 우리 편지를 모아 한 묶음으로 드리려고 해요.\n${who}가 자주 하시던 말이나 함께 웃었던 날, 제일 먼저 떠오르는 것 하나면 돼요.\n한두 줄이면 충분해요. ${by}저한테 개인 톡으로 보내 주세요.\n${who}와 가족이 함께 읽어도 괜찮으면 ‘실어도 돼요’라고 덧붙여 주세요. 바쁘시면 편히 넘기셔도 돼요.`
    : `${who} 칠순에 우리 편지를 모아서 선물하려고 해.\n${who}가 자주 하시던 말이나 같이 웃었던 날, 하나만 떠올려 줄래?\n한두 줄이면 돼. ${by}나한테 개인 톡으로 보내 줘.\n${who}랑 가족이 같이 읽어도 괜찮으면 ‘실어도 돼’라고 덧붙여 줘. 바쁘면 그냥 넘어가도 괜찮아.`;
}

/** 예시 편지 — 지어낸 이야기(인박스 12-17 Mom70 · 화면에 늘 '예시'로 적는다). 내 초안과 섞지 않는다 */
export const sampleLetters = (w: Who): { by: string; text: string }[] => [
  { by: "큰딸이", text: `${w}, 겨울이면 우리 셋이 이불 속에 발을 넣고 귤을 까먹었지.\n\n${w}는 꼭 한 쪽을 먼저 맛보고, 달면 우리 손에 올려줬어.` },
  { by: "둘째가", text: `${w}, 나는 여태 ${w}가 신 귤을 좋아하는 줄 알았어.\n\n나도 아이에게 제일 단 한 쪽을 골라 주다가, 문득 그날의 ${w}를 만났어.` },
  { by: "막내가", text: `오늘은 내가 귤을 한 상자 사 갈게.\n\n제일 달콤한 한 쪽은 ${w} 거야. 우리 오래오래 같이 먹자.` },
];
