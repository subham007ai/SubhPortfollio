import { projects } from "@/content/projects";
import SectionHeading from "./SectionHeading";
import ProjectGrid from "./ProjectGrid";

export default function FeaturedWork() {
  const selected = projects.filter(project => project.featured);
  if (!selected.length) return null;
  return (
    <section id="selected-work" className="band home-block" tabIndex={-1}>
      <div className="inset">
        <SectionHeading index="02 · Selected Projects" title="Favorite Projects" href="/work" action="Browse all projects" />
        <ProjectGrid items={selected} />
      </div>
    </section>
  );
}
