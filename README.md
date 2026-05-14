# Atlas

> A taxonomy of persuasion techniques. Thirty-five mechanisms by which deals close, with evidence verdicts, folklore risk, and per-persona contraindication.

Part of the [Closer Foundation](https://github.com/Moranetz) research program. Sister artifacts:

- [closer-sparring](https://github.com/Moranetz/closer-sparring) — drill harness against the 15-persona schema
- [closer-curriculum](https://github.com/Moranetz/closer-curriculum) — pedagogy layer
- [sales-instrument](https://github.com/Moranetz/sales-instrument) — assessment instrument
- [Persuasion-Max](https://github.com/Moranetz/Persuasion-Max) — voice and house style
- [closer-gym-ios](https://github.com/Moranetz/closer-gym-ios) — Frame & Fork, the iOS sparring app

## What's inside

```
35 techniques  ·  8 clusters  ·  15 personas
```

**Clusters** (A–H, ordered by mechanism family, not by who wrote them down first):

- **A. Compliance-gaining** — sequenced-request engines (FITD, DITF, lowball, TNA, D-T-R)
- **B. Cialdini's six** — reciprocity, scarcity, authority, social proof, liking, commitment
- **C. Framing** — loss / gain / regulatory-fit / construal
- **D. Structural close** — assumptive / alt-choice / takeaway / sharp-angle / etc.
- **E. Question form** — calibrated questions, labeling, mirroring, accusation audit, SPIN
- **F. Negotiation anchor** — extreme / precise / range / bracketing
- **G. Post-objection** — feel-felt-found / isolate / reverse
- **H. Closing environment** — silence / MAP / multi-threading

Each technique carries:

- **Mechanism** — what the technique does, mechanistically
- **Canonical source** — who named it, in which book or paper
- **Atlas verdict** — `well-studied` / `partially-studied` / `untested-in-database` / `replication-failed`
- **Folklore risk** — how far the technique's commercial reputation outruns its empirical base
- **Primary failure mode** — what breaks first when the technique is deployed wrong
- **Contraindication** — when not to use it

Cross-linked to the 15-persona schema: every technique surfaces the buyer-types for whom it lands and the buyer-types for whom it backfires.

## Stack

- Next.js 16.2 (App Router, awaited dynamic params)
- React 19
- TypeScript
- Tailwind v4
- Static-generated; deploys to Vercel as a zero-server site

## Run locally

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # static build; 68 pages
```

## Contributing

Atlas is a working reference, not a finished textbook. Pull requests welcome. The bar for a citation is a primary-source line — Voss, Klaff, Rackham, Cialdini, Higgins, Trope & Liberman, Tversky & Kahneman, Galinsky, Mason, Ames — not a self-cite or a "according to my LinkedIn post."

## License

MIT — see `LICENSE`.
