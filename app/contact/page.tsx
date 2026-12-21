import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import { contactCopy } from "@/content/pages";
import LocalTime from "@/components/LocalTime";
import { XIcon } from "@/components/SocialDock";
import CopyEmail from "@/components/CopyEmail";

export const metadata: Metadata = {
  title: "Contact — Subham Sarangi",
  description: contactCopy[0]
};

export default function ContactPage() {
  const { github, linkedin, x } = profile.socials;
  const links = [
    { label: "GitHub", url: github, icon: <Github size={19} /> },
    { label: "LinkedIn", url: linkedin, icon: <Linkedin size={19} /> },
    { label: "X", url: x, icon: <XIcon /> }
  ];
  return (
    <div className="inside inset contact">
      <div className="letter paper reveal">
        <div className="stamp" aria-hidden="true">
          <div className="stamp-art" />
          <svg viewBox="0 0 130 70" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="93" cy="35" r="32" />
            <circle cx="93" cy="35" r="27" />
            <text x="93" y="40" fill="currentColor" stroke="none" textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="var(--font-serif)" fontStyle="italic">Subham</text>
            {[15, 25, 35, 45, 55].map(y => <path key={y} d={`M1 ${y}c18-13 37 14 60 0`} />)}
          </svg>
        </div>
        <span className="availability"><i aria-hidden="true" />Open to internships</span>
        <h1>Let&apos;s connect.</h1>
        {contactCopy.map(text => <p key={text} className="lead">{text}</p>)}
        <a className="address" href={"mailto:" + profile.email}>{profile.email}</a>
        <div className="mail-actions">
          <a href={"mailto:" + profile.email} className="contact-action pressable">
            <Mail size={16} />
            <span>Write email</span>
          </a>
          <CopyEmail email={profile.email} />
        </div>
        <div className="place">
          <MapPin size={15} aria-hidden="true" />
          <span>{profile.city}</span>
          <LocalTime />
        </div>
      </div>

      <section className="chapter resume-block reveal reveal-1">
        <div>
          <h2>Resume</h2>
          <p>The short version — my coursework, ML benchmarks, and shipped client work on one page.</p>
        </div>
        <div className="resume-block-actions">
          <Link className="secondary-action pressable" href="/resume">
            <FileText size={16} />
            <span>View Resume</span>
            <ArrowUpRight size={15} />
          </Link>
          <a className="contact-action pressable" href={profile.resume} download>
            <Download size={16} />
            <span>Download Resume</span>
            <span className="sr-only"> (PDF)</span>
          </a>
        </div>
      </section>

      <section className="chapter reveal reveal-2">
        <h2>Elsewhere</h2>
        <div className="network-list">
          {links.map(link => link.url && (
            <a key={link.label} className="network pressable" href={link.url} target="_blank" rel="noreferrer">
              {link.icon}
              <strong>{link.label}</strong>
              <span>@{new URL(link.url).pathname.split("/").filter(Boolean).pop()}</span>
              <ArrowUpRight size={17} />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
