import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { writing } from "@/content/pages";
import YouTubeSection from "@/components/YouTubeSection";
import NotesShelf from "@/components/NotesShelf";

export const metadata: Metadata = {
  title: "Journal — Subham Sarangi",
  alternates: { canonical: "/journal" },
  openGraph: { title: "Journal — Subham Sarangi", description: writing.intro },
  description: writing.intro
};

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

        <NotesShelf />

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
