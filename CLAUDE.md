# onmoment-landing — CLAUDE.md

공개 브랜드 랜딩 (onmoment.kr). Next.js static export.

## Commands

- `/check` — 중간 검증 (commit 없음)
- `/ship`  — 마감 (verify:assets + tsc + build + commit + push)
- `pnpm run typecheck` — 빠른 tsc 확인
- `pnpm run check` — 전체 검증 (verify:assets + tsc + build)

## Domain Rule

- `onmoment.kr` = 이 repo (브랜드 랜딩)
- `app.onmoment.kr` = 별도 repo (PWA 앱) — 코드 공유 없음

## Protected Assets

`/ship` 전 반드시: `pnpm run check`

- `app/favicon.ico` · `app/icon.svg` — create-next-app 기본 ICO 덮어쓰기 금지
- CTA: 반드시 절대 URL `https://app.onmoment.kr/?src=…`(앱 시작 버튼 — src 는 유입 출처 표시뿐. 운영 앱에 /start 가 생기면 그때 바꾼다), `https://app.onmoment.kr/today`, `https://app.onmoment.kr/install` (`href="#"` 금지). 프리뷰 빌드만 `NEXT_PUBLIC_APP_ORIGIN` 으로 앱 주소를 바꾼다
- 초대 링크: `https://onmoment.kr/?code=…&src=…` — `public/landing/invite-link.js` 가 이 탭의 앱 버튼을 `app.onmoment.kr/invite` 로 바꾼다. 코드 없는 방문자는 그대로
- `scripts/fonts/` · `.env*` 커밋 금지
- 프리뷰 URL (`onmoment-feature.vercel.app`, `localhost`) landing copy 잔존 금지
- 문구 기준 = 앱과 같은 `docs/17-brand-voice-contract.md`(onmoment 저장소 · 낮추는 말 금지 · 청함 → 충분 → 결과 → 선택) · 커밋 전 `scripts/verify-assets.sh` 부정문 검사 통과
- Privacy/Terms 법적 고지 부정문 유지 (예외)
- Landing 확정 표현 원복 금지: "있는 그대로 담습니다" · "이야기로 남습니다" · "내가 정합니다" · "나만의 공간으로 시작합니다"

## 한 곳만 고치기 (11-30 · 개발이 빨라도 랜딩이 따라오게)
- 사이트의 뼈대 = **세 가지 쓰기**(나에게 · 너에게 · 함께 쓰기 · 범님 11-30) — `features.ts` WAYS · 위 지도 · 펼치는 지도 · 아래 지도 · 공통 띠(WaysBand: 홈 · 법적 고지 제외 모든 페이지에 세 가지 쓰기 + 하나의 이야기)가 이것을 따른다.

- **서비스 사실(기능 · 자주 묻는 것 · 확정 표현 · 무료 한 줄 · 여정 페이지 내용)은 `lib/landing/features.ts` 에서만.** 운영 앱에서 지금 누구나 되는 것만 `state: "now"`. 앱 기능이 바뀌면 이 파일 한 줄 → 모든 페이지가 따라온다.
- **지도(위 · 펼치는 지도 · 아래 · 1분 둘러보기 · 누구에게)는 `lib/landing/siteMap.ts` 에서만.** 새 여정 랜딩은 여기에 한 줄 등록.
- **한 페이지 한 톤** — 부품은 `components/site/*` · 스타일은 `app/site.css`(omx-). 다른 톤의 내용은 홈에 섞지 않고 따로 페이지로.
- **가격 · 상품 · 월 요금은 랜딩에 두지 않는다**(11-30 범님: 우선은 기록하고 선물을 건네게 — 구매하게 하는 것이 아님). 지금은 모두 무료.

## Always Ignore

`tests/` `playwright*` `sentry*` `analytics*`

Do NOT: add new pages without approval · change domain/DNS · modify app.onmoment.kr code · add i18n library · add locale switcher.
