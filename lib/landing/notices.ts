// 공지(2026-11-29) — 원본은 앱의 공지 관리(app.onmoment.kr/admin/notices). 이 목록은 앱을 못 읽을 때 처음 보이는 사본(비워 둬도 된다).
// 새 공지는 맨 위에. 날짜는 YYYY-MM-DD · 링크는 앱이면 절대 주소. 끝난 이벤트는 지우거나 ended: true(목록 아래 '지난 공지'로).
export type Notice = { id: string; date: string; title: string; body: string; link?: { href: string; label: string }; ended?: boolean; pinned?: boolean };

export const NOTICES: Notice[] = [];
