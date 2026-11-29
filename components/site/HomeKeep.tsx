// 내 것이 되는 과정(11-30 범님: 상품이 아니라 '내 말이 이렇게 남는구나, 갖고 싶다') — 내 한 줄 → 날짜 도장 카드 → 펼친 책 한 쪽. 예시는 모두 가상.
export default function HomeKeep() {
  return (
    <section className="omx-sec omx-keep" aria-labelledby="omx-keep-h">
      <p className="omx-eyebrow">내 것이 되는 과정</p>
      <h2 id="omx-keep-h">내 말이, 이렇게 남아요</h2>
      <ol className="omx-keep-flow">
        <li>
          <span className="omx-keep-step">내 한 줄</span>
          <div className="omx-keep-line">퇴근길에 엄마랑 통화했다. 별말 없었는데 오래 웃었다.</div>
        </li>
        <li>
          <span className="omx-keep-step">간직한 카드 한 장</span>
          <figure className="omx-keep-card">
            <span className="omx-stamp" aria-hidden="true">11.28</span>
            <blockquote>“별말 없었는데<br />오래 웃었다.”</blockquote>
            <figcaption>엄마와 · 오늘의 한 장면</figcaption>
          </figure>
        </li>
        <li>
          <span className="omx-keep-step">건네는 이야기 한 쪽</span>
          <figure className="omx-keep-book">
            <div className="omx-keep-page"><p className="omx-keep-ch">엄마에게</p><p>엄마, 그 전화가 참 좋았어요.<br />별말 없었는데 오래 웃었던 그 저녁.</p></div>
            <div className="omx-keep-page right"><p>그날의 나는<br />조금 지쳐 있었고,<br />엄마는 그걸 알았던 것 같아요.</p></div>
          </figure>
        </li>
      </ol>
      <p className="omx-sec-note">예시는 모두 가상의 장면이에요. 남는 것은 늘 내 말 그대로예요.</p>
    </section>
  );
}
