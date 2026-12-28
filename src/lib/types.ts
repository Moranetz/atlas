// Atlas taxonomy — TypeScript port of the FrameFork iOS app's Technique model.
// Each technique carries its mechanism, evidence verdict, folklore risk,
// canonical source, primary failure mode, and contraindication. Cross-linked
// to the 15-persona schema via per-persona contraindicated/responsive lists.

export type ClusterId =
  | "compliance"
  | "cialdini"
  | "framing"
  | "structural-close"
  | "question-form"
  | "negotiation-anchor"
  | "post-objection"
  | "closing-environment";

export interface Cluster {
  id: ClusterId;
  label: string;
  letter: string;     // A / B / C / D / E / F / G / H
  blurb: string;      // one-line summary of the cluster's mechanism family
  accent: string;     // hex, used for the cluster's color stripe in the UI
}

export type AtlasVerdict =
  | "well-studied"          // Replication-tested, durable effect
  | "partially-studied"     // Some evidence, contested or context-dependent
  | "untested-in-database"  // No direct test found; the search had gaps
  | "replication-failed";   // Original effect did not replicate

export type FolkloreRisk =
  | "low"
  | "low-medium"
  | "medium"
  | "medium-high"
  | "high";

export interface Technique {
  id: string;
  name: string;
  cluster: ClusterId;
  mechanism: string;
  atlasVerdict: AtlasVerdict;
  folkloreRisk: FolkloreRisk;
  canonicalSource: string;
  primaryFailureMode: string;
  contraindication: string;
}

export type Track = "T1" | "T2" | "T3" | "T4" | "T5";

export type BuyingAuthority =
  | "economic" | "technical" | "user" | "champion" | "mobilizer"
  | "blocker" | "gatekeeper" | "counterparty" | "unclear";

export type PersuasionKnowledge =
  | "low" | "low-medium" | "medium" | "high" | "very high";

export type Readability = "low" | "medium" | "high";

export interface Persona {
  id: string;
  track: Track;
  role: string;
  seniority: string;
  buyingAuthority: BuyingAuthority;
  decisionCriteriaStated: string;
  decisionCriteriaHidden: string;
  valence: number;       // -3 to +3
  certainty: number;     // 0-5
  agency: number;        // 0-5
  persuasionKnowledge: PersuasionKnowledge;
  readability: Readability;
  typicalObjections: string[];
  contraindicatedTechniques: string[];
  likelyResponsiveTechniques: string[];
  narrativeArc: string;
  hiddenCurveBall: string;
}

export const CLUSTERS: Cluster[] = [
  { id: "compliance",           letter: "A", label: "Compliance-gaining",   blurb: "Sequenced-request engines (FITD, DITF, lowball). Highly studied in lab; brittle in repeat-game commercial contexts.", accent: "#C24A4A" },
  { id: "cialdini",             letter: "B", label: "Cialdini's six",       blurb: "Influence (1984)'s six principles: reciprocity, scarcity, authority, social proof, liking, commitment. The taxonomy that became canon.", accent: "#7B5BD6" },
  { id: "framing",              letter: "C", label: "Framing",              blurb: "Loss-vs-gain, regulatory fit, construal-level. Kahneman / Tversky / Higgins / Trope. The decision-architecture cluster.", accent: "#D58F2C" },
  { id: "structural-close",     letter: "D", label: "Structural close",     blurb: "Assumptive / alternative-choice / takeaway / sharp-angle. Sales-folklore-heavy cluster. Most untested in Atlas database.", accent: "#A4262C" },
  { id: "question-form",        letter: "E", label: "Question form",        blurb: "Calibrated questions, labeling, mirroring, accusation audit, SPIN. The Voss / Rackham backbone — high-density signal extraction with low-density assertion.", accent: "#3E8E41" },
  { id: "negotiation-anchor",   letter: "F", label: "Negotiation anchor",   blurb: "Extreme / precise / range / bracketing. Galinsky / Mason / Ames / Voss. The numerical-frame moves.", accent: "#1F8DB5" },
  { id: "post-objection",       letter: "G", label: "Post-objection",       blurb: "Feel-felt-found / isolate / boomerang. Folklore-heavy; persuasion-knowledge-high buyers pattern-match these immediately.", accent: "#9B5A2A" },
  { id: "closing-environment",  letter: "H", label: "Closing environment",  blurb: "Silence / MAP / multi-threading. Structural-context moves, not single-utterance techniques. Best-evidenced in commercial data, not lab.", accent: "#1BAAA6" },
];

export function clusterById(id: ClusterId): Cluster {
  return CLUSTERS.find((c) => c.id === id)!;
}

export function verdictLabel(v: AtlasVerdict): string {
  return { "well-studied": "Well studied", "partially-studied": "Partially studied", "untested-in-database": "No direct sales test found", "replication-failed": "Replication failed" }[v];
}

export function folkloreLabel(r: FolkloreRisk): string {
  return { "low": "Low", "low-medium": "Low–medium", "medium": "Medium", "medium-high": "Medium–high", "high": "High" }[r];
}
