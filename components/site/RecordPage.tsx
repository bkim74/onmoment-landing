// 나에게 남기는 기록(11-30 · 홈과 한 톤 · 사실표 기준) — 예전 메인(끝난 이벤트 · 오픈베타)을 대신한다.
import HomeKeep from "./HomeKeep";
import { HomeClose } from "./HomeFaq";
import { START } from "@/lib/landing/siteMap";
import { FEATURES } from "@/lib/landing/features";

export default function RecordPage() {
  const self = FEATURES.filter((f) => f.group === "self" && f.state === "now");
  return (
    <main id="content" tabIndex={-1} className="omx-page">
      <section className="omx-sec omx-ghero">
        <p className="omx-eyebrow">나에게 남기는 기록</p>
        <h1>하루 한 장면,<br />내 말 그대로.</h1>
        <p className="omx-lead">낮에 한 장면을 담고, 밤에 한 편으로 간직하고, 아침에 어제의 한 줄을 다시 만나요. 쌓인 장면은 언제든 골라 건넬 수 있어요.</p>
        <a className="omx-btn big omx-center" href={START("record")} data-app-link>오늘 한 줄 남기기 <span aria-hidden="true">↗</span></a>
      </section>
      <section className="omx-sec" aria-labelledby="omx-rd-h">
        <p className="omx-eyebrow">하루의 결</p>
        <h2 id="omx-rd-h">낮 · 밤 · 아침</h2>
        <ul className="omx-roles">{self.map((f) => <li key={f.key}><strong>{f.title}</strong><span>{f.line}</span></li>)}</ul>
      </section>
      <HomeKeep />
      <HomeClose />
    </main>
  );
}
