// 공지(2026-11-29) — 이벤트 · 바뀐 점 · 안내. 지금은 이 파일이 원본이다(공지 관리 화면이 생기면 그 화면이 원본이 되고, 이 목록은 비상용 사본).
// 새 공지는 맨 위에. 날짜는 YYYY-MM-DD · 링크는 앱이면 절대 주소. 끝난 이벤트는 지우거나 ended: true(목록 아래 '지난 공지'로).
export type Notice = { id: string; date: string; title: string; body: string; link?: { href: string; label: string }; ended?: boolean };

export const NOTICES: Notice[] = [];
