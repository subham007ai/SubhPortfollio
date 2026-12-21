import type { Metadata } from "next";
import { journey } from "@/content/journey";
import PageTitle from "@/components/PageTitle";
import JourneyExplorer from "@/components/JourneyExplorer";

export const metadata: Metadata = {
  title: "Journey — Subham Sarangi",
  description: journey.intro
};

export default function JourneyPage() {
  return (
    <article className="inside inset path">
      <PageTitle eyebrow="Timeline & Credentials" title={journey.title} subtitle={journey.intro} seed={4} />
      <JourneyExplorer />
    </article>
  );
}
