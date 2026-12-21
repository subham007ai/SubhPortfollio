import Link from "next/link";
import type { Metadata } from "next";
import { projects } from "@/content/projects";
import ProjectGrid from "@/components/ProjectGrid";
import { work } from "@/content/pages";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "Selected Projects — Subham Sarangi",
  description: work.intro,
  alternates: { canonical: "/work" }
};

export default function WorkPage({ searchParams }: { searchParams: { type?: string | string[] } }) {
  const categories = Array.from(new Set(projects.map(p => p.kind)));
  const active = categories.find(kind => kind === searchParams.type);
  const results = projects.filter(p => !active || p.kind === active);
  return (
    <div className="inside inset archive">
      <PageTitle eyebrow="Work Archive" title={work.title} subtitle={work.intro} seed={2} />
      {categories.length > 1 && (
        <nav className="filters reveal reveal-1" aria-label="Filter projects">
          {["All", ...categories].map(label => (
            <Link
              key={label}
              scroll={false}
              className="pressable"
              data-sfx="tick"
              href={label === "All" ? "/work" : "/work?type=" + encodeURIComponent(label)}
              aria-current={label === (active || "All") ? "true" : undefined}
            >
              {label}
            </Link>
          ))}
          <span role="status">{results.length} {results.length === 1 ? "project" : "projects"}</span>
        </nav>
      )}
      {results.length ? (
        <div className="reveal reveal-2">
          <ProjectGrid items={results} archive filter={active} />
        </div>
      ) : (
        <Link className="text-action pressable" href="/journey">Explore my experience →</Link>
      )}
    </div>
  );
}
