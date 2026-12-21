import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const experienceHighlights = [
  {
    year: "2026",
    title: "Web Development Internship — OISFF",
    detail: "Spent six weeks designing and shipping the official Odisha International Short Film Festival site — festival pages, schedules, and entry flows.",
    href: "/work/oisff"
  },
  {
    year: "2026",
    title: "Freelance & Independent Web Work",
    detail: "Building fast, clean frontends and interactive tools for clients and independent builds like Sitora.",
    href: "/work/sitora"
  }
];

export default function HomeMilestones() {
  return (
    <section id="journey-preview" className="band home-block" aria-labelledby="milestones-heading">
      <div className="inset">
        <div className="section-line">
          <div className="section-line-title">
            <span className="dot-matrix">01 · Experience</span>
            <h2 id="milestones-heading">Experience</h2>
          </div>
          <Link href="/journey" className="pressable">
            <span>Full timeline</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <ol className="home-timeline">
          {experienceHighlights.map(item => (
            <li key={item.title} className="home-timeline-row">
              <div className="home-timeline-date tabular">{item.year}</div>
              <div className="home-timeline-body">
                <h3>
                  <Link href={item.href}>
                    <span>{item.title}</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </h3>
                <p>{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
