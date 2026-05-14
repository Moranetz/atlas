import {
  FRAME_AND_FORK_APP_STORE_URL,
  FRAME_AND_FORK_SOURCE_URL,
} from "@/lib/constants";

interface Props {
  variant: "technique" | "persona" | "home";
  /** For technique variant — the technique name to interpolate. */
  techniqueName?: string;
  /** For persona variant — the persona role to interpolate. */
  personaRole?: string;
}

/** Cross-link CTA from Atlas → Frame & Fork.
 *
 * Atlas is the reference; Frame & Fork is the practice. Each technique and
 * persona page surfaces a one-line link to the corresponding drill surface.
 * On the home page the CTA is broader ("practice the Atlas").
 */
export function FrameForkCTA({ variant, techniqueName, personaRole }: Props) {
  let heading: string;
  let body: string;
  let cta: string;

  if (variant === "technique" && techniqueName) {
    heading = "Practice this technique";
    body = `Frame & Fork is the iOS sparring app built on Atlas rails. Drill ${techniqueName} against 15 buyer personas with per-turn detector + Glicko-2 closing ELO.`;
    cta = "Frame & Fork on the App Store";
  } else if (variant === "persona" && personaRole) {
    heading = "Spar against this persona";
    body = `Frame & Fork's Pro tier ladder includes this persona at its calibrated ELO. Free-text live drill with on-turn Atlas detection and post-game review.`;
    cta = "Frame & Fork on the App Store";
  } else {
    heading = "Practice the Atlas";
    body = `Atlas is the reference. Frame & Fork is the practice — a daily-drill iOS app with 100 Atlas-tagged puzzles, 15 personas, and a Glicko-2 closing ELO.`;
    cta = "Frame & Fork on the App Store";
  }

  return (
    <aside className="border border-border bg-bg-banner rounded-md p-5 my-10">
      <div className="flex items-baseline gap-3 mb-2">
        <span className="text-brand-green text-base leading-none">♞</span>
        <p className="eyebrow" style={{ color: "var(--brand-green)" }}>
          {heading}
        </p>
      </div>
      <p className="body text-sm mb-4 max-w-xl">{body}</p>
      <div className="flex flex-wrap gap-3 text-xs">
        <a
          href={FRAME_AND_FORK_APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border font-semibold"
          style={{
            color: "var(--brand-green)",
            borderColor: "color-mix(in srgb, var(--brand-green) 40%, transparent)",
            background: "color-mix(in srgb, var(--brand-green) 8%, transparent)",
          }}
        >
          {cta} →
        </a>
        <a
          href={FRAME_AND_FORK_SOURCE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-border muted hover:text-brand-green"
        >
          Source on GitHub
        </a>
      </div>
    </aside>
  );
}
