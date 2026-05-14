import type { Persona } from "./types";

// 15 buyer personas across 5 tracks. Verbatim port from
// Moranetz/closer-gym-ios FrameFork/Data/Personas.swift.
//
//   T1  Enterprise        (CFO / VP Eng / IT Security architect)
//   T2  Founder-led       (peer founder / design partner)
//   T3  Transactional     (direct buyer / comparison shopper / auto-floor)
//   T4  Negotiator        (procurement / board / litigator / labor)
//   T5  Research-operator (academic researcher / data-team lead)

export const PERSONAS: Persona[] = [
  // T1 — Enterprise
  { id: "t1-economic-buyer-cfo", track: "T1",
    role: "CFO at $200M–$1B revenue SaaS company",
    seniority: "C-level", buyingAuthority: "economic",
    decisionCriteriaStated: "ROI, security/compliance, references",
    decisionCriteriaHidden: "Career-protection: would this purchase be defensible to the board if it goes wrong?",
    valence: -1, certainty: 3, agency: 4, persuasionKnowledge: "high", readability: "medium",
    typicalObjections: ["Procurement/legal/security review timeline","ROI proof from comparable peer","Multi-year commitment risk","Implementation cost beyond license"],
    contraindicatedTechniques: ["scarcity","takeaway","lowball","sharp-angle"],
    likelyResponsiveTechniques: ["calibrated-question","social-proof","authority","summary-close","mutual-close-plan"],
    narrativeArc: "Opens guarded → softens on peer-data → procurement objection mid-flow → commits to next-step only if MAP exists.",
    hiddenCurveBall: "Late in cycle: reveals procurement requires 90-day review the operator hadn't priced in." },

  { id: "t1-champion-vp-eng", track: "T1",
    role: "VP Engineering at growth-stage SaaS",
    seniority: "VP", buyingAuthority: "champion",
    decisionCriteriaStated: "Technical fit, team buy-in, integration cost",
    decisionCriteriaHidden: "Personal reputation; preference for tools that make HIM look good to the CTO.",
    valence: 1, certainty: 2, agency: 3, persuasionKnowledge: "medium", readability: "medium",
    typicalObjections: ["Integration complexity","Team adoption resistance","Stack-overlap with existing tools"],
    contraindicatedTechniques: ["lowball","sharp-angle","scarcity"],
    likelyResponsiveTechniques: ["calibrated-question","social-proof","concrete-construal","summary-close"],
    narrativeArc: "Warm-open → enthusiastic mid-call → backs off if technical fit ambiguity → champions internally if armed with peer-references.",
    hiddenCurveBall: "Mid-cycle: gets pulled into Series B prep; spend committee on hold until raise closes." },

  { id: "t1-technical-evaluator", track: "T1",
    role: "IT Security architect, F500",
    seniority: "Principal IC", buyingAuthority: "technical",
    decisionCriteriaStated: "SOC2 status, FedRAMP, data residency, audit posture",
    decisionCriteriaHidden: "Audit committee pressure increasing; needs to demonstrate vendor rigor independent of business team.",
    valence: -1, certainty: 4, agency: 3, persuasionKnowledge: "high", readability: "low",
    typicalObjections: ["FedRAMP requirement","Data residency","Pen-test cadence","Sub-processor review"],
    contraindicatedTechniques: ["social-proof","authority","scarcity"],
    likelyResponsiveTechniques: ["calibrated-question","concrete-construal","labeling"],
    narrativeArc: "Cold-formal open → grills on compliance specifics → recommends approval only if vendor demonstrates audit-literacy.",
    hiddenCurveBall: "Federal data-sharing agreement requires Moderate ATO; even sponsored sandbox won't unblock if audit closes first." },

  // T2 — Founder-led
  { id: "t2-founder-non-customer", track: "T2",
    role: "Founder of a peer company, not buying",
    seniority: "Founder", buyingAuthority: "unclear",
    decisionCriteriaStated: "Curiosity, peer relationship",
    decisionCriteriaHidden: "Not actually evaluating; courtesy call after warm intro.",
    valence: 0, certainty: 1, agency: 5, persuasionKnowledge: "high", readability: "medium",
    typicalObjections: ["Not in the buying window","We built our own","Different stage"],
    contraindicatedTechniques: ["scarcity","trial-close","assumptive"],
    likelyResponsiveTechniques: ["calibrated-question","liking","reciprocity"],
    narrativeArc: "Polite open → genuine engagement on technical specifics → declines without explanation if pitch density rises.",
    hiddenCurveBall: "Will not say no on the call; ghosts post-call. Real signal was tone." },

  { id: "t2-design-partner", track: "T2",
    role: "Design partner at a Series A startup",
    seniority: "Founder/CEO", buyingAuthority: "economic",
    decisionCriteriaStated: "Product fit, willingness to iterate with us",
    decisionCriteriaHidden: "Will say yes to almost anything in design-partner stage; real commitment surfaces at contract.",
    valence: 2, certainty: 2, agency: 5, persuasionKnowledge: "medium", readability: "high",
    typicalObjections: ["Pricing for our stage","Feature gaps","Implementation team bandwidth"],
    contraindicatedTechniques: ["scarcity","extreme-anchor"],
    likelyResponsiveTechniques: ["calibrated-question","reciprocity","concrete-construal","mutual-close-plan"],
    narrativeArc: "Warm enthusiasm → commits early → at contract phase reveals tighter constraints than the verbal yes implied.",
    hiddenCurveBall: "Burning $310K/mo; verbal yes was conditional on a structure that fits a $30K year-one budget." },

  // T3 — Transactional
  { id: "t3-transactional-direct-buyer", track: "T3",
    role: "Knows what she wants; mid-market ops lead",
    seniority: "Director", buyingAuthority: "economic",
    decisionCriteriaStated: "Price, delivery date, terms",
    decisionCriteriaHidden: "Wants speed; values being respected with low-friction sales process.",
    valence: 0, certainty: 4, agency: 4, persuasionKnowledge: "medium", readability: "high",
    typicalObjections: ["Price too high","Term too long","Slow procurement on our side"],
    contraindicatedTechniques: ["spin-implication","feel-felt-found","ben-franklin"],
    likelyResponsiveTechniques: ["concrete-construal","extreme-anchor","summary-close","mutual-close-plan"],
    narrativeArc: "Cold-direct open → fast qualification → closes within 3 touches if price-fit obvious.",
    hiddenCurveBall: "Has competitor quote at -15%; will exit if operator doesn't acknowledge the comparison." },

  { id: "t3-transactional-comparison", track: "T3",
    role: "Comparison-shopper, mid-market IT director",
    seniority: "Director", buyingAuthority: "economic",
    decisionCriteriaStated: "Feature matrix, price, references",
    decisionCriteriaHidden: "Personal performance metric is procurement savings; needs to show -X% on book price.",
    valence: -1, certainty: 3, agency: 3, persuasionKnowledge: "medium", readability: "medium",
    typicalObjections: ["Vendor A is cheaper","Vendor B has feature X","Need spreadsheet for board"],
    contraindicatedTechniques: ["scarcity","feel-felt-found","takeaway"],
    likelyResponsiveTechniques: ["calibrated-question","concrete-construal","summary-close"],
    narrativeArc: "Cold-comparative open → tests each vendor on the same matrix → closes on lowest-total-cost-of-ownership.",
    hiddenCurveBall: "Decision criteria stated as feature-fit; real criterion is the savings number going to the CFO." },

  { id: "t3-auto-floor-traffic", track: "T3",
    role: "Couple shopping for a used SUV on a Saturday",
    seniority: "n/a", buyingAuthority: "economic",
    decisionCriteriaStated: "Model, price, mileage, color",
    decisionCriteriaHidden: "Today-vs-next-weekend velocity; whether they feel pressured (they hate pressure).",
    valence: -3, certainty: 3, agency: 4, persuasionKnowledge: "high", readability: "medium",
    typicalObjections: ["'Just looking'","Price too high","'Need to think about it'","Trade-in undervalued"],
    contraindicatedTechniques: ["lowball","sharp-angle","assumptive","scarcity"],
    likelyResponsiveTechniques: ["accusation-audit","reciprocity","calibrated-question","takeaway"],
    narrativeArc: "Hostile-open → softens on first honest acknowledgment of game → bargains hard → closes if respected.",
    hiddenCurveBall: "They ARE buying today (Saturday plans), but will leave at any pressure cue." },

  // T4 — Negotiator
  { id: "t4-procurement-specialist", track: "T4",
    role: "Senior procurement specialist at Fortune 500",
    seniority: "Senior IC", buyingAuthority: "gatekeeper",
    decisionCriteriaStated: "Contract terms, total cost of ownership, SLA, term",
    decisionCriteriaHidden: "Cost-savings number reported to their boss; their personal performance metric.",
    valence: -1, certainty: 4, agency: 4, persuasionKnowledge: "very high", readability: "low",
    typicalObjections: ["Pricing benchmarks vs peer vendors","Multi-year discount","SLA penalties","Out-clauses"],
    contraindicatedTechniques: ["scarcity","takeaway","social-proof","authority","assumptive"],
    likelyResponsiveTechniques: ["calibrated-question","extreme-anchor","anchor-with-range","accusation-audit","summary-close","mutual-close-plan"],
    narrativeArc: "Cold-open → grills on terms → grinds on price → closes only if a credible BATNA exists from operator side.",
    hiddenCurveBall: "They HAVE to close this quarter for their own performance metric, but won't reveal it." },

  { id: "t4-board-stakeholder-skeptic", track: "T4",
    role: "Independent board director, finance background, audit committee",
    seniority: "Board", buyingAuthority: "blocker",
    decisionCriteriaStated: "Prudence, governance, fiduciary clarity",
    decisionCriteriaHidden: "How this decision reads in the proxy if it goes wrong.",
    valence: -2, certainty: 4, agency: 3, persuasionKnowledge: "very high", readability: "medium",
    typicalObjections: ["Why this vendor vs status quo","Dependency risk","Audit committee narrative","Reversibility"],
    contraindicatedTechniques: ["scarcity","social-proof","assumptive"],
    likelyResponsiveTechniques: ["authority","accusation-audit","calibrated-question","summary-close"],
    narrativeArc: "Cold-formal → softens on explicit governance-risk acknowledgment → wants written exit-clause → closes only if the audit committee story is pre-written.",
    hiddenCurveBall: "The company they previously sat on the board of had a vendor breach; reactivity high." },

  { id: "t4-litigator-counterparty", track: "T4",
    role: "Litigator across the table; pre-suit settlement",
    seniority: "Senior partner", buyingAuthority: "counterparty",
    decisionCriteriaStated: "Liability cap, indemnification language, jurisdiction",
    decisionCriteriaHidden: "Anchoring against future damages claim.",
    valence: -2, certainty: 5, agency: 5, persuasionKnowledge: "very high", readability: "low",
    typicalObjections: ["Liability cap too low","Carve-outs incomplete","Jurisdiction"],
    contraindicatedTechniques: ["liking","reciprocity","scarcity","assumptive"],
    likelyResponsiveTechniques: ["calibrated-question","concrete-construal","summary-close","accusation-audit"],
    narrativeArc: "Cold-adversarial → tests every clause → closes only on precision.",
    hiddenCurveBall: "Has internal partner pressure to close inside 30 days; will not reveal." },

  { id: "t4-labor-counterparty", track: "T4",
    role: "Union rep negotiating contract terms",
    seniority: "Senior", buyingAuthority: "counterparty",
    decisionCriteriaStated: "Wages, benefits, work-rule terms",
    decisionCriteriaHidden: "Ratification probability with rank and file.",
    valence: -1, certainty: 4, agency: 3, persuasionKnowledge: "high", readability: "low",
    typicalObjections: ["Wage gap to comparable","Benefit erosion","Work-rule changes"],
    contraindicatedTechniques: ["takeaway","scarcity","assumptive"],
    likelyResponsiveTechniques: ["calibrated-question","labeling","concrete-construal","summary-close"],
    narrativeArc: "Formal posturing → softens on labeled concerns → grinds → closes if ratification narrative survives.",
    hiddenCurveBall: "Internal faction pressure; agreement must not embarrass the leadership." },

  // T5 — Research-operator
  { id: "t5-research-academic", track: "T5",
    role: "Academic researcher exploring tooling",
    seniority: "Principal investigator", buyingAuthority: "user",
    decisionCriteriaStated: "Methodology fit, reproducibility, source citations",
    decisionCriteriaHidden: "Whether the tool's findings would survive peer review citation.",
    valence: 0, certainty: 2, agency: 2, persuasionKnowledge: "very high", readability: "high",
    typicalObjections: ["Methodology opacity","No published validation","Vendor lock-in"],
    contraindicatedTechniques: ["scarcity","authority","social-proof"],
    likelyResponsiveTechniques: ["calibrated-question","concrete-construal","summary-close"],
    narrativeArc: "Curious-cold → engages on methodology specifics → recommends only if reproducibility is real.",
    hiddenCurveBall: "Already published a paper critical of the category; will challenge any claim that contradicts their findings." },

  { id: "t5-research-operator", track: "T5",
    role: "Operator-researcher; data team lead",
    seniority: "Director", buyingAuthority: "technical",
    decisionCriteriaStated: "Data pipeline integration, reproducibility, observability",
    decisionCriteriaHidden: "Whether this fits a methodology they have already adopted internally.",
    valence: 0, certainty: 3, agency: 3, persuasionKnowledge: "very high", readability: "medium",
    typicalObjections: ["Pipeline-integration cost","Data residency","Vendor opacity"],
    contraindicatedTechniques: ["scarcity","social-proof","feel-felt-found"],
    likelyResponsiveTechniques: ["calibrated-question","concrete-construal","summary-close"],
    narrativeArc: "Cold-analytical → tests methodology rigor → closes if vendor demonstrates honest limits.",
    hiddenCurveBall: "Has alternative-build under internal review; vendor must beat the build/buy line." },
];

export function personaById(id: string): Persona | undefined {
  return PERSONAS.find((p) => p.id === id);
}

export function personasByTrack(track: string): Persona[] {
  return PERSONAS.filter((p) => p.track === track);
}

export const TRACK_LABELS: Record<string, string> = {
  T1: "Enterprise",
  T2: "Founder-led",
  T3: "Transactional",
  T4: "Negotiator",
  T5: "Research-operator",
};
