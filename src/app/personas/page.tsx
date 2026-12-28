import Link from "next/link";
import { PERSONAS, TRACK_LABELS } from "@/lib/personas";

export const metadata = {
  title: "Personas — Atlas",
  description: "Fourteen buyer personas across five tracks, each carrying its contraindicated and responsive Atlas techniques.",
};

export default function PersonasIndex() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-14 pb-12">
      <Link href="/" className="eyebrow muted hover:text-brand-green inline-block mb-6">← Atlas</Link>
      <h1 className="display mb-3">Personas</h1>
      <p className="body max-w-2xl mb-10">
        Fourteen buyer types across five tracks. Each persona is a decomposed
        buyer model: stated criteria, hidden criteria, persuasion-knowledge level,
        contraindicated and responsive Atlas techniques, narrative arc, hidden
        curve ball.
      </p>

      {(["T1", "T2", "T3", "T4", "T5"] as const).map((t) => {
        const inTrack = PERSONAS.filter((p) => p.track === t);
        return (
          <section key={t} className="mb-10">
            <div className="flex items-baseline gap-3 mb-3">
              <span className="mono text-sm font-extrabold faint">{t}</span>
              <h2 className="h2">{TRACK_LABELS[t]}</h2>
              <span className="faint text-xs ml-auto">{inTrack.length}</span>
            </div>
            <ul className="space-y-2">
              {inTrack.map((p) => (
                <li key={p.id} className="border border-border bg-bg-panel rounded-md p-4 hover:border-border-strong">
                  <Link href={`/personas/${p.id}`} className="block group">
                    <div className="flex items-baseline justify-between gap-3 mb-1">
                      <h3 className="text-base font-bold group-hover:text-brand-green">{p.role}</h3>
                      <span className="faint text-xs flex-shrink-0">PK · {p.persuasionKnowledge}</span>
                    </div>
                    <p className="text-sm muted leading-snug">{p.decisionCriteriaStated}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
