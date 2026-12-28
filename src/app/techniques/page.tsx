import Link from "next/link";
import { CLUSTERS } from "@/lib/types";
import { TECHNIQUES } from "@/lib/techniques";

export const metadata = {
  title: "Techniques — Atlas",
  description: "Every technique, grouped into eight clusters.",
};

export default function TechniquesIndex() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-14 pb-12">
      <Link href="/" className="eyebrow muted hover:text-brand-green inline-block mb-6">← Atlas</Link>
      <h1 className="display mb-3">Techniques</h1>
      <p className="body max-w-2xl mb-10">
        {TECHNIQUES.length} techniques, grouped by cluster. Each carries its canonical
        source, Atlas evidence verdict, folklore risk, primary failure mode, and
        contraindication.
      </p>

      {CLUSTERS.map((c) => {
        const inCluster = TECHNIQUES.filter((t) => t.cluster === c.id);
        return (
          <section key={c.id} className="mb-10">
            <Link href={`/clusters/${c.id}`} className="flex items-baseline gap-3 mb-3 group">
              <span className="mono text-sm font-extrabold" style={{ color: c.accent }}>{c.letter}</span>
              <h2 className="h2 group-hover:text-brand-green">{c.label}</h2>
              <span className="faint text-xs ml-auto">{inCluster.length}</span>
            </Link>
            <ul className="space-y-1.5">
              {inCluster.map((t) => (
                <li key={t.id} className="border-b border-border">
                  <Link href={`/techniques/${t.id}`} className="flex items-baseline justify-between gap-3 py-2 hover:text-brand-green">
                    <span className="text-sm">{t.name}</span>
                    <span className="faint text-xs">
                      {t.atlasVerdict === "well-studied" ? "well-studied"
                        : t.atlasVerdict === "partially-studied" ? "partial"
                        : t.atlasVerdict === "replication-failed" ? "fails replication"
                        : "no direct test"}
                    </span>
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
