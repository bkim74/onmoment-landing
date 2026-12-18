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
export const GROUPS: Record<Feature["group"], string> = { self: "나에게 쓰기", give: "너에게 쓰기", together: "함께 쓰기" };
/** 세 가지 쓰기(11-30 범님: 나에게 · 너에게 · 함께 쓰기로 하면 모든 여정이 직관적으로) — 사이트의 뼈대 */
export const WAYS = [
  { key: "self", title: "나에게 쓰기", short: ["끄적였던 메모를", "내 이야기의 첫 장으로"], line: "하루 한 장면을 내 말 그대로. 간직하고, 아침에 다시 만나요.", href: "/record/" },
  { key: "give", title: "너에게 쓰기", short: ["그날 미처 못 한 말을", "너에게 건넬 편지로"], line: "소중한 한 사람에게 한 문장 · 카드 · 이야기로 건네요.", href: "/gift/" },
  { key: "together", title: "함께 쓰기", short: ["같은 날, 서로 다른 기억을", "우리 모임의 책으로"], line: "가족 · 동료 · 모임이 링크 하나로 한 장면씩 모아요.", href: "/gift/how/" },
] as const;

/** 가격 — 랜딩에 두지 않는다(11-30 범님: "우선은 기록하고 선물을 건네게 — 구매하게 하는 것이 아니다" · 11-16: 월 요금은 랜딩에 두지 않음). 지금은 모두 무료 */
export const TRIAL_LINE = "시범 운영 중이라, 지금은 온순간이 모두 선물로 열어 두었어요."; // 화면 표기 하나(11-30 범님 · 앱 첫 화면 '시범 운영 중이에요'와 같은 말 · 안에서는 '오픈 베타') · 12-18 돈의 말(보이스 계약 §9.11 · 12-10 범님): '무료'를 화면에 내지 않고 선물로
export const CONTINUE_LINE = "남긴 기록은 정식 서비스로 그대로 이어져요."; // 11-30 범님 확정
export const FREE_LINE = `${TRIAL_LINE} ${CONTINUE_LINE}`;
export const PRODUCT_NOTE = "화면 속 책과 카드는 예시예요. 더 알찬 선물 상품으로 곧 찾아뵐게요."; // 11-30 범님: 상품은 예시일 뿐 · 더 경쟁력 있는 상품으로 곧

/** 자주 묻는 것 — 홈의 확정 답(11-16)을 그대로 · 긍정문으로 */
export const FAQ: { q: string; a: string }[] = [
  { q: "매일 써야 하나요?", a: "떠오른 날에 한 장면이면 충분해요. 글 한 줄이나 사진 한 장도 하루의 장면이에요." },
  { q: "내가 쓴 기록은 누가 보나요?", a: "내 기록은 기본적으로 나만 봐요. 일부를 선물로 고를 때는 보낼 내용을 한 번 더 확인해요." },
  { q: "초대받은 사람도 가입해야 하나요?", a: "초대 링크로 바로 쓸 수 있어요. 쓴 글을 내 기록에도 간직하고 싶을 때만 로그인해요." },
  { q: "돈이 드나요?", a: "기록하고 다시 읽는 일은 늘 열려 있어요. 시범 운영 중이라 지금은 AI와 함께하는 자리도 온순간이 선물로 열어 두었어요. 함께 쓰는 가족과 받는 분도 가입 없이 링크로 열어요." },
  { q: "시범 운영이 끝나면 내 기록은요?", a: "남긴 기록은 정식 서비스로 그대로 이어져요. 간직한 카드와 건넨 이야기도 그대로예요." },
  { q: "모임에서도 쓸 수 있나요?", a: "함께 탭에서 모임을 만들어 단톡방에 초대하면, 이번 주 한 장면을 서로 나누고 모임의 이야기 선물로 엮을 수 있어요." },
];

/** 랜딩 확정 표현(원복 금지 · CLAUDE.md) — 홈 마무리 */
export const PROMISES = ["나만의 공간으로 시작합니다", "오늘의 마음을 있는 그대로 담습니다", "오늘의 문장은 점수가 아니라 이야기로 남습니다", "무엇을 남기고 누구에게 건넬지는 내가 정합니다"];

// ── 이야기 선물 여정 페이지(11-30 · 한 톤 · 사실표 기준) — 여정 이름 · 때 · 예시는 MAIN_JOURNEYS(앱 정본과 같은 말)
import { MAIN_JOURNEYS, SELF_SIDE } from "./oneMain";
export type JourneyView = { key: string; name: string; moments: string; episode: string; who: string; image: string; alt: string; line: string; journeyKey: string };
const TEEN: JourneyView = { key: "teen", journeyKey: "beginnings", name: "사춘기 아이와 함께", moments: "사춘기 · 말이 줄어든 요즘", episode: "편의점 앞, 집으로 가는 길", who: "부모 → 자녀", image: "/teen-portrait/ice.webp", alt: "서로 다른 맛 아이스크림을 든 부모와 아이", line: "아이도 자라는 중. 나도 자라는 중." };
export const JOURNEY_VIEWS: JourneyView[] = [
  ...MAIN_JOURNEYS.map((j) => ({ key: j.key, journeyKey: j.key, name: j.name, moments: j.moments, episode: j.episode.replace(/^[“"]|[”"]$/g, ""), who: j.who, image: j.image.startsWith("/") ? j.image : `/assets/${j.image}`, alt: j.alt, line: SELF_SIDE.find((s) => s.key === j.key)?.line ?? j.name })),
  TEEN,
];
/** 함께 쓰는 법 — 세 사람의 자리(사실표: 준비하는 분만 로그인 · 쓰는 분 · 받는 분은 가입 없이 링크로) */
export const ROLES = [
  { who: "준비하는 분", does: "여정을 고르고 첫 장면을 써요. 그다음 초대 링크를 단톡방에 붙여 넣어요.", note: "준비 공간을 만들 때만 로그인해요." },
  { who: "함께 쓰는 분", does: "링크를 열고 그분과의 한 장면을 말이나 글로 남겨요.", note: "가입 없이 바로 남겨요." },
  { who: "받는 분", does: "완성된 이야기를 링크 하나로 열어 읽어요.", note: "가입 없이 열려요." },
];
export const GIFT_STEPS = [
  { t: "여정 고르기", l: "누구에게 건넬지 정해요" },
  { t: "첫 장면 쓰기", l: "그분과의 한 장면, 한 문장부터" },
  { t: "함께 쓰기 초대", l: "링크 하나로 가족 · 친구가 각자 휴대폰에서" },
  { t: "모으고 고르기", l: "준비하는 분이 정한 날까지 장면이 모여요" },
  { t: "미리 보고 건네기", l: "한 문장 · 카드 · 디지털 책으로 — 받는 링크가 생겨요" },
];
/** 앱으로 — 이 여정으로 선물 준비(로그인 뒤 준비 공간) · 나에게 먼저 남기기 */
export const giftStart = (app: string, journeyKey: string) => `${app}/start?src=journey-${journeyKey}&next=${encodeURIComponent(`/prepare?j=${journeyKey}`)}`;
