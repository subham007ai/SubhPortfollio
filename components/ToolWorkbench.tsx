import { fullStack } from "@/content/skills";
import { TechIcon } from "./TechIcon";

const groups = [
  {
    label: "Languages",
    items: fullStack.find(g => g.label === "Languages")?.items ?? []
  },
  {
    label: "AI, ML & Data",
    items: [
      ...(fullStack.find(g => g.label === "Machine Learning & Deep Learning")?.items ?? []),
      ...(fullStack.find(g => g.label === "Computer Vision")?.items ?? []),
      ...(fullStack.find(g => g.label === "Data Analysis")?.items ?? [])
    ]
  },
  {
    label: "Frameworks & Tooling",
    items: [
      ...(fullStack.find(g => g.label === "Frontend")?.items ?? []),
      ...(fullStack.find(g => g.label === "Backend & AI Interfaces")?.items ?? []),
      ...(fullStack.find(g => g.label === "UI & Interaction")?.items ?? []),
      ...(fullStack.find(g => g.label === "Development Tools")?.items ?? [])
    ]
  }
];

export default function ToolWorkbench() {
  return (
    <section id="stack-index" className="band home-block" aria-labelledby="workbench-heading">
      <div className="inset">
        <div className="section-line">
          <div className="section-line-title">
            <span className="dot-matrix">03 · Skills</span>
            <h2 id="workbench-heading">Skills</h2>
          </div>
        </div>

        <div className="skills-groups">
          {groups.map(group => (
            <div key={group.label} className="skills-group">
              <h3 className="skills-group-label">{group.label}</h3>
              <ul className="skills-chip-row">
                {group.items.map(name => (
                  <li key={name} className="skill-badge">
                    <TechIcon name={name} />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
