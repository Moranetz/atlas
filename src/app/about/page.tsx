import Link from "next/link";

export const metadata = {
  title: "About Atlas",
  description: "Why Atlas exists and how it's built.",
};

export default function About() {
  return (
    <article className="max-w-2xl mx-auto px-6 pt-14 pb-12">
      <Link href="/" className="eyebrow muted hover:text-brand-green inline-block mb-6">← Atlas</Link>
      <h1 className="display mb-6">About Atlas</h1>

      <section className="space-y-5 body">
        <p>
          Atlas is a working taxonomy of the techniques by which deals close,
          maintained as a reference work rather than a textbook. The aim is
          mechanistic, not motivational: every technique is anchored to the
          empirical record that supports it, the canonical source that named
          it, and the buyer-types for whom it lands or backfires.
        </p>
        <p>
          The catalog draws on Cialdini&apos;s six (1984), the SPIN program
          (Rackham 1988), construal-level and regulatory-fit (Trope &amp;
          Liberman 2010; Higgins 1997), tactical empathy (Voss 2016), and the
          structural-close folklore of Hopkins, Tracy, Belfort, and Sandler —
          ordered into eight clusters by underlying mechanism rather than by
          who wrote them down first.
        </p>
        <p>
          Each entry carries an <span className="text-brand-green font-semibold">Atlas verdict</span>{" "}
          on the underlying evidence (well-studied / partially-studied /
          no direct sales test found) and a{" "}
          <span className="text-warning font-semibold">folklore-risk</span>{" "}
          rating reflecting how much the technique&apos;s commercial
          reputation outruns its empirical base. &ldquo;No direct sales test found&rdquo; means my search found no test of whether it helps sell. The search
          missed studies it should have found, so read it as &ldquo;none found yet&rdquo;.
        </p>
        <p>
          Atlas is part of the{" "}
          <Link href="https://github.com/Moranetz" className="text-brand-green">Closer Foundation</Link>{" "}
          research program. Sister artifacts:
        </p>
        <ul className="space-y-1.5 pl-4 list-disc list-outside marker:text-text-faint">
          <li><a href="https://github.com/Moranetz/closer-sparring" className="hover:text-brand-green">closer-sparring</a>: practice against AI buyers</li>
          <li><a href="https://github.com/Moranetz/closer-curriculum" className="hover:text-brand-green">closer-curriculum</a>: lessons</li>
          <li><a href="https://github.com/Moranetz/sales-instrument" className="hover:text-brand-green">sales-instrument</a>: a planned outreach test</li>
          <li><a href="https://github.com/Moranetz/Persuasion-Max" className="hover:text-brand-green">Persuasion-Max</a>: the persuasion engine</li>
        </ul>
        <p>
          The code and entries are MIT licensed. If an entry is wrong, open an issue with the
          paper.
        </p>
      </section>
    </article>
  );
}
