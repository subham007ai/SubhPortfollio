import type { Metadata } from "next";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import { fullStack, languages } from "@/content/skills";
import { bio, focus, interests } from "@/content/pages";

export const metadata: Metadata = {
  title: "About — Subham Sarangi",
  description: profile.shortBio
};

export default function AboutPage() {
  return (
    <article className="inside inset bio">
      <div className="bio-head reveal">
        <div>
          <span className="dot-matrix page-intro-eyebrow">About</span>
          <h1>Building, testing, shipping.</h1>
          <p className="place">
            <MapPin size={15} aria-hidden="true" />
            <span>{profile.city}</span>
          </p>
        </div>
        <div className="bio-portrait">
          <div className="bio-portrait-inner">
            <Image src="/portrait-light.webp" alt="Line-art portrait of Subham Sarangi" fill priority sizes="128px" className="light-only" />
            <Image src="/portrait-dark.webp" alt="Line-art portrait of Subham Sarangi" fill priority sizes="128px" className="dark-only" />
          </div>
        </div>
      </div>

      <div className="bio-copy reveal reveal-1">
        {bio.map(text => <p key={text}>{text}</p>)}
      </div>

      <section className="chapter reveal reveal-2">
        <h2>Key Focus Areas</h2>
        <dl className="toolkit">
          {focus.map(item => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="chapter reveal reveal-3">
        <h2>Technologies &amp; Tools</h2>
        <dl className="toolkit">
          {fullStack.map(group => (
            <div key={group.label}>
              <dt>{group.label}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="bio-notes reveal reveal-3">
        <section className="bio-card">
          <h2>Spoken Languages</h2>
          <ul>
            {languages.map(l => <li key={l.name}>{l.name} — {l.level}</li>)}
          </ul>
        </section>
        <section className="bio-card">
          <h2>Areas of Interest</h2>
          <ul>
            {interests.map(item => <li key={item}>{item}</li>)}
          </ul>
        </section>
      </div>
    </article>
  );
}
