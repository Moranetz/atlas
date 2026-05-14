import Link from "next/link";
import { CLUSTERS } from "@/lib/types";
import { TECHNIQUES } from "@/lib/techniques";
import { PERSONAS, TRACK_LABELS } from "@/lib/personas";
import { FrameForkCTA } from "@/components/FrameForkCTA";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-16 pb-12">
      {/* Manifesto */}
      <section className="max-w-3xl">
        <p className="eyebrow mb-3" style={{ color: "var(--brand-green)" }}>
          The Atlas
        </p>
        <h1 className="display mb-5">
          A taxonomy of persuasion <span style={{ color: "var(--brand-green)" }}>techniques.</span>
        </h1>
        <p className="body max-w-2xl">
          Thirty-five mechanisms by which deals close, each anchored to its canonical
          source and to its Atlas verdict on the underlying evidence. Cross-linked to
          fifteen buyer personas — every technique carries the buyer-types for whom it
          lands and the buyer-types for whom it backfires. No motivational copy. No
          cherry-picked anecdotes. The structure does the work.
        </p>

        <div className="mt-8 flex items-center gap-3 text-xs muted">
          <span className="tag tag-accent">v0.1</span>
          <span>·</span>
          <span>{TECHNIQUES.length} techniques · {CLUSTERS.length} clusters · {PERSONAS.length} personas</span>
        </div>

        <FrameForkCTA variant="home" />
      </section>

      <div className="hairline mt-14 mb-10" />

      {/* Cluster grid */}
      <section>
        <p className="eyebrow mb-5">Eight clusters</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CLUSTERS.map((c) => {
            const count = TECHNIQUES.filter((t) => t.cluster === c.id).length;
            return (
              <Link
                key={c.id}
                href={`/clusters/${c.id}`}
                className="group block border border-border bg-bg-panel hover:border-border-strong transition-colors rounded-md p-5 relative overflow-hidden"
              >
                <span
                  className="absolute left-0 top-0 bottom-0 w-1"
                  style={{ background: c.accent }}
                />
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="mono text-xs font-bold" style={{ color: c.accent }}>
                    {c.letter}
                  </span>
                  <h2 className="h2">{c.label}</h2>
                  <span className="ml-auto faint text-xs mono">{count}</span>
                </div>
                <p className="text-sm muted leading-relaxed mt-1.5">{c.blurb}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="hairline mt-14 mb-10" />

      {/* Full technique index */}
      <section>
        <p className="eyebrow mb-5">All techniques</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5">
          {TECHNIQUES.map((t) => {
            const cluster = CLUSTERS.find((c) => c.id === t.cluster)!;
            return (
              <Link
                key={t.id}
                href={`/techniques/${t.id}`}
                className="flex items-baseline gap-3 py-1.5 border-b border-border hover:border-border-strong group"
              >
                <span className="mono text-xs font-bold flex-shrink-0 w-4" style={{ color: cluster.accent }}>
                  {cluster.letter}
                </span>
                <span className="text-sm group-hover:text-brand-green transition-colors flex-1 truncate">
                  {t.name}
                </span>
                <span className="faint text-xs">
                  {t.atlasVerdict === "well-studied"
                    ? "well-studied"
                    : t.atlasVerdict === "partially-studied"
                    ? "partial"
                    : t.atlasVerdict === "replication-failed"
                    ? "fails replication"
                    : "untested"}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="hairline mt-14 mb-10" />

      {/* Persona tracks */}
      <section>
        <p className="eyebrow mb-5">Fifteen personas, five tracks</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {(["T1", "T2", "T3", "T4", "T5"] as const).map((t) => {
            const inTrack = PERSONAS.filter((p) => p.track === t);
            return (
              <div key={t} className="border border-border bg-bg-panel rounded-md p-4">
                <div className="flex items-baseline justify-between mb-3">
                  <span className="mono text-xs faint">{t}</span>
                  <span className="text-xs muted font-semibold">{TRACK_LABELS[t]}</span>
                </div>
                <ul className="space-y-1.5">
                  {inTrack.map((p) => (
                    <li key={p.id}>
                      <Link href={`/personas/${p.id}`} className="text-xs hover:text-brand-green leading-snug block">
                        {p.role}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
