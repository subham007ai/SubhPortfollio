"use client";

import { useState, type ReactNode } from "react";
import { FileText, Github, Mail, Youtube } from "lucide-react";
import { profile } from "@/content/profile";
import { playTick } from "@/lib/sound";

export function XIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.9 2H22l-7.7 8.8L23.4 22h-7.1l-5.6-7.3L4.3 22H1.1l8.1-9.4L.5 2h7.2l5.1 6.7L18.9 2Zm-1.1 18h1.8L6.7 3.9H4.8Z" />
    </svg>
  );
}

function LinkedInBoxIcon() {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 11v5" />
      <path d="M8 8v.01" />
      <path d="M12 16v-5" />
      <path d="M16 16v-3a2 2 0 0 0-4 0" />
    </svg>
  );
}

type DockEntry = {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  download?: boolean;
  handle: string;
  domain: string;
  note: string;
  icon: ReactNode;
};

export default function SocialDock({ expanded = false }: { expanded?: boolean }) {
  const [hovered, setHovered] = useState<string | null>(null);

  const compactItems: DockEntry[] = [
    {
      id: "github",
      label: "GitHub",
      href: profile.socials.github,
      external: true,
      handle: "@subham007ai on GitHub",
      domain: "github.com",
      note: "AI/ML & web source code",
      icon: <Github size={17} />
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: profile.socials.linkedin,
      external: true,
      handle: "Subham Sarangi on LinkedIn",
      domain: "linkedin.com",
      note: "Experience & academic profile",
      icon: <LinkedInBoxIcon />
    },
    {
      id: "x",
      label: "X",
      href: profile.socials.x,
      external: true,
      handle: "@subhm0x on X",
      domain: "x.com",
      note: "Short notes & AI updates",
      icon: <XIcon />
    },
    {
      id: "youtube",
      label: "YouTube",
      href: profile.socials.youtube,
      external: true,
      handle: "@by.subham on YouTube",
      domain: "youtube.com",
      note: "Documentary tech & business",
      icon: <Youtube size={18} />
    }
  ];

  const fullItems: DockEntry[] = [
    compactItems[2], // X
    compactItems[1], // LinkedIn
    compactItems[0], // GitHub
    compactItems[3], // YouTube
    {
      id: "mail",
      label: "Email",
      href: `mailto:${profile.email}`,
      handle: profile.email,
      domain: "mailto",
      note: "Direct email inquiry",
      icon: <Mail size={17} />
    },
    {
      id: "resume",
      label: "Resume PDF",
      href: profile.resume,
      download: true,
      handle: "Subham Sarangi — CV",
      domain: "Subham_Sarangi.pdf",
      note: "Download latest resume",
      icon: <FileText size={17} />
    }
  ];

  const items = expanded ? fullItems : compactItems;

  return (
    <ul
      className={expanded ? "socials socials-expanded" : "socials"}
      aria-label="Social and quick links"
      onMouseLeave={() => setHovered(null)}
    >
      {items.map(item => {
        const isShown = expanded && hovered === item.id;

        return (
          <li key={item.id} className="social-item-wrap">
            <a
              className="icon-action pressable social-glyph"
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noreferrer" : undefined}
              download={item.download || undefined}
              aria-label={item.label}
              title={!expanded ? item.label : undefined}
              onMouseEnter={() => {
                if (expanded) setHovered(item.id);
              }}
              onFocus={() => {
                if (expanded) setHovered(item.id);
              }}
              onBlur={() => setHovered(prev => (prev === item.id ? null : prev))}
              onClick={() => playTick()}
            >
              {item.icon}
              {isShown && (
                <span className="social-hover-card" role="status">
                  <span className="social-hover-banner" aria-hidden="true">
                    <span className="social-hover-badge">{item.icon}</span>
                    <span className="social-hover-note">{item.note}</span>
                  </span>
                  <strong>{item.handle}</strong>
                  <span className="social-hover-domain">{item.domain}</span>
                </span>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
