// 온순간에서 할 수 있는 것 — 서비스 사실표(lib/landing/features.ts)에서 그린다. 지금 누구나 되는 것만.
import { FEATURES, GROUPS, type Feature } from "@/lib/landing/features";

export default function HomeFeatures() {
  const groups = (Object.keys(GROUPS) as Feature["group"][]).map((g) => ({ g, title: GROUPS[g], items: FEATURES.filter((f) => f.group === g && f.state === "now") }));
  return (
    <section className="omx-sec" aria-labelledby="omx-feat-h">
      <p className="omx-eyebrow">온순간에서 할 수 있는 것</p>
      <h2 id="omx-feat-h">남기고, 건네고, 함께 써요</h2>
      <div className="omx-feat">
        {groups.map(({ g, title, items }) => (
          <div key={g} className="omx-feat-col">
            <p className="omx-feat-t">{title}</p>
            <ul>{items.map((f) => <li key={f.key}><a href={f.href}><strong>{f.title}</strong><span>{f.line}</span></a></li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
