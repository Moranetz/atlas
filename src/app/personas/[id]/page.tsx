import Link from "next/link";
import { notFound } from "next/navigation";
import { PERSONAS, personaById, TRACK_LABELS } from "@/lib/personas";
import { techniqueById } from "@/lib/techniques";
import { FrameForkCTA } from "@/components/FrameForkCTA";

export function generateStaticParams() {
  return PERSONAS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = personaById(id);
  if (!p) return {};
  return {
    title: `${p.role} — Atlas Persona`,
    description: p.decisionCriteriaStated,
  };
}

export default async function PersonaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = personaById(id);
  if (!p) notFound();

  return (
    <article className="max-w-3xl mx-auto px-6 pt-14 pb-12">
      <Link href="/" className="eyebrow muted hover:text-brand-green inline-block mb-6">
        ← Atlas
      </Link>

      <div className="flex items-center gap-2 mb-3">
        <span className="tag">{p.track} · {TRACK_LABELS[p.track]}</span>
        <span className="tag">{p.seniority}</span>
        <span className="tag">{p.buyingAuthority}</span>
      </div>

      <h1 className="display mb-3 leading-tight">{p.role}</h1>

      <p className="body mb-10 max-w-2xl">
        <span className="muted">Persuasion-knowledge</span> · {p.persuasionKnowledge}{" "}
        <span className="faint mx-2">·</span>
        <span className="muted">Readability</span> · {p.readability}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
        <Stat label="Valence" value={p.valence >= 0 ? `+${p.valence}` : `${p.valence}`} range="-3 to +3" />
        <Stat label="Certainty" value={`${p.certainty}/5`} />
        <Stat label="Agency" value={`${p.agency}/5`} />
      </div>

      <Section title="Decision criteria · stated">
        <p className="body">{p.decisionCriteriaStated}</p>
      </Section>

      <Section title="Decision criteria · hidden">
        <p className="body">{p.decisionCriteriaHidden}</p>
      </Section>

      <Section title="Typical objections">
        <ul className="body space-y-1">
          {p.typicalObjections.map((o, i) => (
            <li key={i}>· {o}</li>
          ))}
        </ul>
      </Section>

      <Section title="Narrative arc">
        <p className="body">{p.narrativeArc}</p>
      </Section>

      <Section title="Hidden curve ball">
        <p className="body">{p.hiddenCurveBall}</p>
      </Section>

      <div className="hairline mt-10 mb-10" />

      <h2 className="h1 mb-2" style={{ color: "var(--brand-green)" }}>Atlas response</h2>
      <p className="muted text-sm mb-6">
        Which techniques tend to land and which tend to backfire on this persona.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <TechniqueBucket
          title="Contraindicated"
          tone="danger"
          ids={p.contraindicatedTechniques}
          empty="No contraindicated techniques listed."
        />
        <TechniqueBucket
          title="Responsive"
          tone="accent"
          ids={p.likelyResponsiveTechniques}
          empty="No responsive techniques listed."
        />
      </div>

      <FrameForkCTA variant="persona" personaRole={p.role} />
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

function Stat({ label, value, range }: { label: string; value: string; range?: string }) {
  return (
    <div className="border border-border bg-bg-panel rounded-md p-4">
      <p className="eyebrow mb-1">{label}</p>
      <p className="text-xl font-extrabold tracking-tight">{value}</p>
      {range && <p className="faint text-xs mt-0.5">{range}</p>}
    </div>
  );
}

function TechniqueBucket({
  title,
  tone,
  ids,
  empty,
}: {
  title: string;
  tone: "accent" | "danger";
  ids: string[];
  empty: string;
}) {
  return (
    <div className="border border-border bg-bg-panel rounded-md p-4">
      <p className={`eyebrow mb-3 ${tone === "danger" ? "text-[color:var(--danger)]" : "text-[color:var(--brand-green)]"}`}>
        {title} · {ids.length}
      </p>
      {ids.length === 0 ? (
        <p className="text-xs faint">{empty}</p>
      ) : (
        <ul className="space-y-1.5">
          {ids.map((id) => {
            const t = techniqueById(id);
            if (!t) return null;
            return (
              <li key={id}>
                <Link href={`/techniques/${id}`} className="text-sm hover:text-brand-green leading-snug block">
                  {t.name}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
