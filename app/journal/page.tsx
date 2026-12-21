import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { writing } from "@/content/pages";
import YouTubeSection from "@/components/YouTubeSection";

export const metadata: Metadata = {
  title: "Journal — Subham Sarangi",
  alternates: { canonical: "/journal" },
  openGraph: { title: "Journal — Subham Sarangi", description: writing.intro },
  description: writing.intro
};

const themes = [
  {
    index: "01",
    title: "AI Systems in Practice",
    detail: "What actually holds up when you train models, inspect failure cases, and check metrics instead of guessing."
  },
  {
    index: "02",
    title: "Tech & Money",
    detail: "Plain-English breakdowns of software tools, business incentives, and why some products stick."
  },
  {
    index: "03",
    title: "Short Documentaries",
    detail: "Reels and visual essays turning messy technical or real-world stories into tight three-minute watches."
  }
];

export default function JournalPage() {
  return (
    <article className="writing">
      <div className="inside inset">
        <header className="journal-hero">
          <div className="dot-matrix reveal">Journal</div>
          <h1 className="reveal reveal-1">{writing.title}</h1>
          <p className="lead reveal reveal-2">{writing.intro}</p>
        </header>

        <YouTubeSection />

        <section className="chapter reveal reveal-3" aria-label="Topics I cover">
          <div className="yt-head">
            <div>
              <span className="dot-matrix">Read · Next Up</span>
              <h2>Written Notes</h2>
            </div>
          </div>
          <div className="writing-pillars">
            {themes.map(item => (
              <div key={item.index} className="pillar-card">
                <span>{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="chapter reveal reveal-4">
          <Link href="/contact" className="secondary-action pressable" data-sfx="keycap">
            <span>Got a topic or want to collaborate</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
