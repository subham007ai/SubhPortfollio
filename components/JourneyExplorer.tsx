"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";
import { education, milestones } from "@/content/journey";
import { certs } from "@/content/roadmap";
import { playTick } from "@/lib/sound";

type Tab = "all" | "milestones" | "education" | "certifications";

const tabs: { id: Tab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "milestones", label: "Milestones" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" }
];

export default function JourneyExplorer() {
  const [tab, setTab] = useState<Tab>("all");

  return (
    <>
      <div className="journey-tabs reveal reveal-1" role="group" aria-label="Filter journey sections">
        {tabs.map(item => (
          <button
            key={item.id}
            type="button"
            className="journey-tab pressable"
            aria-pressed={tab === item.id}
            onClick={() => { playTick(); setTab(item.id); }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {(tab === "all" || tab === "education") && (
        <section className="chapter reveal reveal-2">
          <h2>Education Timeline</h2>
          <ol className="timeline">
            {education.map(item => (
              <li key={item.school}>
                <span>{item.year}</span>
                <div>
                  <h3>{item.school}</h3>
                  <p>{item.detail}</p>
                  {item.notes.map(note => <p key={note}>{note}</p>)}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {(tab === "all" || tab === "milestones") && (
        <section className="chapter reveal reveal-2">
          <h2>Professional &amp; Academic Milestones</h2>
          <ol className="timeline">
            {milestones.map(item => (
              <li key={item.title}>
                <span>{item.year}</span>
                <div>
                  <h3>
                    {item.href ? (
                      <Link href={item.href}>
                        <span>{item.title}</span>
                        <ArrowUpRight size={16} />
                      </Link>
                    ) : item.title}
                  </h3>
                  <p>{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {(tab === "all" || tab === "certifications") && (
        <section className="chapter reveal reveal-3">
          <h2>Certifications</h2>
          <ul className="milestones">
            {certs.map(item => (
              <li key={item.name}>
                <div className="milestone-icon"><Award size={20} /></div>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.by}</p>
                </div>
                <span>{item.date}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
