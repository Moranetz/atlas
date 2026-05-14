import Link from "next/link";
import { notFound } from "next/navigation";
import { CLUSTERS, clusterById, verdictLabel } from "@/lib/types";
import { techniquesByCluster } from "@/lib/techniques";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = CLUSTERS.find((x) => x.id === id);
  if (!c) return {};
  return { title: `${c.label} — Atlas Cluster ${c.letter}`, description: c.blurb };
}

export default async function ClusterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const c = CLUSTERS.find((x) => x.id === id);
  if (!c) notFound();

  const techniques = techniquesByCluster(c.id);

  return (
    <article className="max-w-3xl mx-auto px-6 pt-14 pb-12">
      <Link href="/" className="eyebrow muted hover:text-brand-green inline-block mb-6">
        ← Atlas
      </Link>

      <div className="flex items-baseline gap-3 mb-3">
        <span className="mono text-2xl font-extrabold" style={{ color: c.accent }}>
          {c.letter}
        </span>
        <p className="eyebrow">Cluster</p>
      </div>

      <h1 className="display mb-4">{c.label}</h1>
      <p className="body max-w-2xl mb-10">{c.blurb}</p>

      <p className="eyebrow mb-4">{techniques.length} techniques</p>
      <ul className="space-y-2">
        {techniques.map((t) => (
          <li key={t.id} className="border border-border bg-bg-panel rounded-md p-4 hover:border-border-strong">
            <Link href={`/techniques/${t.id}`} className="block group">
              <div className="flex items-baseline justify-between gap-3 mb-1">
                <h2 className="h2 group-hover:text-brand-green">{t.name}</h2>
                <span className="faint text-xs flex-shrink-0">{verdictLabel(t.atlasVerdict)}</span>
              </div>
              <p className="text-sm muted leading-snug">{t.mechanism}</p>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
