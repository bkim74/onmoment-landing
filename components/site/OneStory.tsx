// 하나의 이야기(예전 홈 #one-story 개념 · 11-30 범님: 좋은 개념은 지금 톤으로) — 한 사람의 삶이 하나의 계정에 이어지는 길.
// 11-30 범님 '여정과 겹치는 곳 · 빠지는 곳': 여정 여덟에 한 걸음씩 — 같은 페이지로 가는 두 걸음 없음 · 빠진 여정 없음(두 사람 · 우리 모임 더함)
const STEPS = [
  { label: "기다림 · 첫돌", sub: "우리 아이 이야기", href: "/gift/beginnings/" },
  { label: "사춘기", sub: "사춘기 아이와 함께", href: "/gift/teen/" },
  { label: "두 사람의 날", sub: "결혼기념일 · 생일", href: "/gift/couple/" },
  { label: "부모님 칠순", sub: "부모님 이야기", href: "/gift/parents/" },
  { label: "함께한 시간", sub: "은퇴 · 송별", href: "/gift/retire/" },
  { label: "우리 모임", sub: "모임 · 여행", href: "/gift/together/" },
  { label: "함께 기억", sub: "기일 · 가족의 기억", href: "/gift/remember/" },
  { label: "오늘의 나", sub: "나의 이야기", href: "/gift/self/" },
];
const NOTES = ["어느 여정으로 시작해도 내 기록 한 곳에 쌓여요.", "같은 사람의 카드는 그 사람의 이야기로 모여요.", "간직한 장면은 카드에서 이야기 초상으로, 책으로 자라요.", "나에게 남기는 말은 늘 나에게만 남아요."];

export default function OneStory({ image = false }: { image?: boolean }) {
  return (
    <section id="one-story-path" className="omx-sec omx-one" aria-labelledby="omx-one-h">
      <p className="omx-eyebrow">하나의 이야기</p>
      <h2 id="omx-one-h">어디서 시작해도,<br />이야기는 하나로 이어져요.</h2>
      {image && <figure className="omx-one-fig"><img src="/gift-v6/story-parents.webp" alt="식탁에서 과일을 나누고, 함께 웃고, 그림을 건네는 엄마와 딸의 세 장면" loading="lazy" width={1600} height={533} /><figcaption>같은 사람과의 장면들이 모여 그 사람의 이야기가 돼요 · 이야기 초상 예시</figcaption></figure>}
      <p className="omx-sec-note">예시 · 한 사람의 이야기가 이어지는 모습</p>
      <ol className="omx-one-path">{STEPS.map((s, i) => <li key={s.label}><a href={s.href}><span className="omx-one-dot" aria-hidden="true">{i + 1}</span><strong>{s.label}</strong><span>{s.sub}</span></a></li>)}</ol>
      <ul className="omx-one-notes">{NOTES.map((n) => <li key={n}>{n}</li>)}</ul>
    </section>
  );
}
