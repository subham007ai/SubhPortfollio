import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/Hero";
import HomeMilestones from "@/components/HomeMilestones";
import FeaturedWork from "@/components/FeaturedWork";
import ToolWorkbench from "@/components/ToolWorkbench";
import ContributionMatrix from "@/components/ContributionMatrix";

export default function Home() {
  return (
    <>
      <Hero />
      <HomeMilestones />
      <FeaturedWork />
      <ToolWorkbench />
      <ContributionMatrix />
      <section className="band invitation-band" aria-labelledby="invitation-heading">
        <div className="inset invitation-inner">
          <div>
            <span className="dot-matrix">05 · Say Hi</span>
            <h2 id="invitation-heading">
              Got a project or <span className="hand-highlight">internship</span> in mind?
            </h2>
            <p>Always down to talk ML systems, messy engineering problems, or ship something real together.</p>
          </div>
          <Link href="/contact" className="contact-action pressable" data-sfx="keycap">
            <span>Get in touch</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
