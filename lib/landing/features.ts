// 온순간 서비스 사실표(11-30 · 범님: 앱의 현재 기능에 맞추고, 개발이 빨라도 한 곳만 고치게) — 랜딩의 기능 · 가격 · 자주 묻는 것은 여기서만.
// 원칙: 운영 앱에서 지금 누구나 되는 것만 'now'. 일부만(초대 · 시범) · 준비 중은 그렇게 적는다. 기능이 바뀌면 이 파일 한 줄만 고친다(모든 페이지가 따라온다).
// 근거: 운영 앱(app.onmoment.kr) 코드 · 화면 이름(src/lib/brand/copy.ts) — 확인일을 checked 에.

export type FeatureState = "now" | "some" | "soon";
export type Feature = { key: string; title: string; line: string; href: string; state: FeatureState; group: "self" | "give" | "together" };
export const FEATURES_CHECKED = "2026-11-30";

/** 운영 앱 사실표(11-30 · 코드로 확인) — 지금 누구나 되는 것만. 일부만 · 준비 중은 랜딩에 약속하지 않는다 */
export const FEATURES: Feature[] = [
  // 나에게 남기기 — 하루 리추얼(낮 · 밤 · 아침)과 기록
  { key: "day", group: "self", state: "now", title: "낮, 한 장면 담기", line: "글로, 사진으로, 말로 해도 글로 적혀요.", href: "/record/" },
  { key: "night", group: "self", state: "now", title: "밤, 한 편으로 간직", line: "고른 장면에 물음 하나 — 한 편으로 엮어 카드 한 장으로 남아요.", href: "/record/" },
  { key: "morning", group: "self", state: "now", title: "아침, 어제의 한 줄", line: "어제 남긴 한 줄이 아침에 돌아와요.", href: "/record/" },
  { key: "records", group: "self", state: "now", title: "기록 · 책장 · 연대기", line: "간직한 카드를 사람별 · 날짜별로 다시 펼치고, 골라 한 편으로 펴내요.", href: "/record/" },
  // 소중한 분에게 건네기
  { key: "card", group: "give", state: "now", title: "카드 한 장 건네기", line: "카톡이나 링크로. 받는 분은 가입 없이 열고, 건넨 것은 언제든 거둘 수 있어요.", href: "/keepsakes/" },
  { key: "gift", group: "give", state: "now", title: "이야기 선물", line: "부모님 · 아이 · 동료 · 두 사람 · 모임 · 함께 기억 · 나에게 — 한 문장, 카드, 디지털 책으로.", href: "/gift/" },
  // 함께
  { key: "cowrite", group: "together", state: "now", title: "함께 쓰기", line: "초대 링크 하나로 가족이 각자 휴대폰에서. 쓰는 분은 가입 없이 말이나 글로 남겨요.", href: "/gift/how/" },
  { key: "circle", group: "together", state: "now", title: "모임", line: "함께 탭에서 모임을 만들고 단톡방에 초대해요. 이번 주 한 장면을 나누고, 모임의 이야기 선물로 엮어요.", href: "/gift/together/" },
];
export const GROUPS: Record<Feature["group"], string> = { self: "나에게 남기기", give: "소중한 분에게 건네기", together: "함께" };

/** 가격 — 랜딩에 두지 않는다(11-30 범님: "우선은 기록하고 선물을 건네게 — 구매하게 하는 것이 아니다" · 11-16: 월 요금은 랜딩에 두지 않음). 지금은 모두 무료 */
export const FREE_LINE = "지금은 기록도, 선물도 모두 무료예요.";

/** 자주 묻는 것 — 홈의 확정 답(11-16)을 그대로 · 긍정문으로 */
export const FAQ: { q: string; a: string }[] = [
  { q: "매일 써야 하나요?", a: "떠오른 날에 한 장면이면 충분해요. 글 한 줄이나 사진 한 장도 하루의 장면이에요." },
  { q: "내가 쓴 기록은 누가 보나요?", a: "내 기록은 기본적으로 나만 봐요. 일부를 선물로 고를 때는 보낼 내용을 한 번 더 확인해요." },
  { q: "초대받은 사람도 가입해야 하나요?", a: "초대 링크로 바로 쓸 수 있어요. 쓴 글을 내 기록에도 간직하고 싶을 때만 로그인해요." },
  { q: "돈이 드나요?", a: "지금은 기록도, 선물도 모두 무료예요. 함께 쓰는 가족과 받는 분도 가입 없이 링크로 열어요." },
  { q: "모임에서도 쓸 수 있나요?", a: "함께 탭에서 모임을 만들어 단톡방에 초대하면, 이번 주 한 장면을 서로 나누고 모임의 이야기 선물로 엮을 수 있어요." },
];

/** 랜딩 확정 표현(원복 금지 · CLAUDE.md) — 홈 마무리 */
export const PROMISES = ["나만의 공간으로 시작합니다", "오늘의 마음을 있는 그대로 담습니다", "오늘의 문장은 점수가 아니라 이야기로 남습니다", "무엇을 남기고 누구에게 건넬지는 내가 정합니다"];
