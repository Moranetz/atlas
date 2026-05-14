import Link from "next/link";
import { notFound } from "next/navigation";
import { TECHNIQUES, techniqueById } from "@/lib/techniques";
import { clusterById, verdictLabel, folkloreLabel } from "@/lib/types";
import { personasFor } from "@/lib/cross-links";
import { FrameForkCTA } from "@/components/FrameForkCTA";

export function generateStaticParams() {
  return TECHNIQUES.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = techniqueById(id);
  if (!t) return {};
  return {
    title: `${t.name} — Atlas`,
    description: t.mechanism,
  };
}

export default async function TechniquePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const t = techniqueById(id);
  if (!t) notFound();

  const c = clusterById(t.cluster);
  const { contraindicated, responsive } = personasFor(id);

  const verdictTone =
    t.atlasVerdict === "well-studied"
      ? "tag-accent"
      : t.atlasVerdict === "partially-studied"
      ? "tag-info"
      : t.atlasVerdict === "replication-failed"
      ? "tag-danger"
      : "tag-warning";

  const folkloreTone =
    t.folkloreRisk === "low" || t.folkloreRisk === "low-medium"
      ? "tag-accent"
      : t.folkloreRisk === "medium"
      ? "tag-info"
      : "tag-danger";

  return (
    <article className="max-w-3xl mx-auto px-6 pt-14 pb-12">
      <Link href="/" className="eyebrow muted hover:text-brand-green inline-block mb-6">
        ← Atlas
      </Link>

      <div className="flex items-center gap-2 mb-3">
        <Link
          href={`/clusters/${c.id}`}
          className="tag"
          style={{ color: c.accent, borderColor: `${c.accent}40` }}
        >
          {c.letter} · {c.label}
        </Link>
      </div>

      <h1 className="display mb-4">{t.name}</h1>

      <p className="body mb-6 max-w-2xl">{t.mechanism}</p>

      <div className="flex flex-wrap gap-2 mb-12">
        <span className={`tag ${verdictTone}`}>{verdictLabel(t.atlasVerdict)}</span>
        <span className={`tag ${folkloreTone}`}>Folklore risk · {folkloreLabel(t.folkloreRisk)}</span>
      </div>

      <Section title="Canonical source">
        <p className="body">{t.canonicalSource}</p>
      </Section>

      <Section title="Primary failure mode">
        <p className="body">{t.primaryFailureMode}</p>
      </Section>

      <Section title="Contraindication">
        <p className="body">{t.contraindication}</p>
      </Section>

      <div className="hairline mt-12 mb-10" />

      <h2 className="h1 mb-2" style={{ color: "var(--brand-green)" }}>Persona response</h2>
      <p className="muted text-sm mb-6">
        How the fifteen Atlas personas tend to receive this technique. Drawn from the
        per-persona contraindicated / responsive lists in the Closer Foundation persona
        schema.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <PersonaBucket
          title="Likely backfires"
          tone="danger"
          personas={contraindicated}
          empty="No personas mark this technique as contraindicated."
        />
        <PersonaBucket
          title="Likely lands"
          tone="accent"
          personas={responsive}
          empty="No personas mark this technique as a responsive lever."
        />
      </div>

      <FrameForkCTA variant="technique" techniqueName={t.name} />

      <div className="hairline mt-6 mb-8" />

      <NeighborNav currentId={t.id} />
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-7">
      <p className="eyebrow mb-2">{title}</p>
      {children}
    </div>
  );
}

function PersonaBucket({
  title,
  tone,
  personas,
  empty,
}: {
  title: string;
  tone: "accent" | "danger";
  personas: { id: string; role: string; track: string }[];
  empty: string;
}) {
  return (
    <div className="border border-border bg-bg-panel rounded-md p-4">
      <p className={`eyebrow mb-3 ${tone === "danger" ? "text-[color:var(--danger)]" : "text-[color:var(--brand-green)]"}`}>
        {title} · {personas.length}
      </p>
      {personas.length === 0 ? (
        <p className="text-xs faint">{empty}</p>
      ) : (
        <ul className="space-y-2">
          {personas.map((p) => (
            <li key={p.id}>
              <Link href={`/personas/${p.id}`} className="text-sm hover:text-brand-green block leading-snug">
                <span className="mono text-xs faint mr-2">{p.track}</span>
                {p.role}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function NeighborNav({ currentId }: { currentId: string }) {
  const idx = TECHNIQUES.findIndex((t) => t.id === currentId);
  const prev = idx > 0 ? TECHNIQUES[idx - 1] : null;
  const next = idx < TECHNIQUES.length - 1 ? TECHNIQUES[idx + 1] : null;

  return (
    <div className="flex items-center justify-between text-sm">
      {prev ? (
        <Link href={`/techniques/${prev.id}`} className="muted hover:text-brand-green">
          ← {prev.name}
        </Link>
      ) : <span />}
      {next ? (
        <Link href={`/techniques/${next.id}`} className="muted hover:text-brand-green text-right">
          {next.name} →
        </Link>
      ) : <span />}
    </div>
  );
}
