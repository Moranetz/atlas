import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atlas — a taxonomy of persuasion techniques",
  description:
    "35 mechanisms by which deals close, with evidence verdicts, folklore risk, and per-persona contraindication. Part of the Closer Foundation.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <header className="border-b border-border">
          <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <span className="text-xl text-brand-green leading-none">♞</span>
              <span className="font-extrabold tracking-tight text-base">
                Atlas
              </span>
              <span className="faint text-xs hidden sm:inline">·</span>
              <span className="faint text-xs hidden sm:inline">
                Closer Foundation
              </span>
            </Link>
            <nav className="flex items-center gap-5 text-sm">
              <Link href="/techniques" className="muted hover:text-brand-green">Techniques</Link>
              <Link href="/personas" className="muted hover:text-brand-green">Personas</Link>
              <Link href="/about" className="muted hover:text-brand-green">About</Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-border mt-24">
          <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col gap-3 text-xs faint">
            <div>
              Atlas v0.1 · Part of the{" "}
              <Link href="https://github.com/Moranetz" className="hover:text-brand-green">
                Closer Foundation
              </Link>{" "}
              research program · MIT licensed
            </div>
            <div>
              Sister artifacts:{" "}
              <a href="https://github.com/Moranetz/closer-sparring" className="hover:text-brand-green">closer-sparring</a> ·{" "}
              <a href="https://github.com/Moranetz/closer-curriculum" className="hover:text-brand-green">closer-curriculum</a> ·{" "}
              <a href="https://github.com/Moranetz/sales-instrument" className="hover:text-brand-green">sales-instrument</a> ·{" "}
              <a href="https://github.com/Moranetz/Persuasion-Max" className="hover:text-brand-green">Persuasion-Max</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
