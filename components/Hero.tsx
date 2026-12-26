import Image from "next/image";
import Link from "next/link";
import { FileText, MapPin, MessageCircle, Skull } from "lucide-react";
import { profile } from "@/content/profile";
import { introduction } from "@/content/pages";
import SpaceLightfall from "./backgrounds/SpaceLightfall";
import CompanionCat from "./CompanionCat";
import LocalTime from "./LocalTime";
import SocialDock from "./SocialDock";
import SoundToggle from "./SoundToggle";
import ThemeToggle from "./ThemeToggle";

export default function Hero() {
  const leadParts = introduction[0].split("Artificial Intelligence and Machine Learning");

  return (
    <section id="hero-section" className="band hero-band" aria-labelledby="intro">
      <div className="inset hero-shell">
        <div className="hero-cover-stage">
          <div className="cover-wrap">
            <div className="cover-inner cover-inner-space">
              <SpaceLightfall className="cover-space-canvas" />
              <div className="cover-fade" aria-hidden="true" />
            </div>
          </div>
          <CompanionCat />
        </div>

        <div className="hero-top-bar reveal">
          <div className="avatar-trigger">
            <div className="avatar-frame">
              <Image
                src="/portrait-crt.jpg"
                alt={profile.name}
                fill
                sizes="84px"
                priority
              />
            </div>
          </div>

          <div className="hero-top-right">
            <span className="place-trigger hero-clock-line">
              <MapPin size={13} aria-hidden="true" />
              <span>{profile.city}</span>
              <LocalTime />
            </span>

            <div className="mobile-theme-slot">
              <SoundToggle />
              <ThemeToggle />
            </div>
          </div>
        </div>

        <div className="hero-identity-stack reveal">
          <div className="hero-name-row">
            <h1 id="intro" className="hero-title">{profile.headline}</h1>
            <Skull size={20} className="hero-skull" aria-hidden="true" />
          </div>
          <div className="hero-role-row">
            <p className="hero-role-line">{profile.role}</p>
            <span className="hero-status">
              <span className="availability-dot" aria-hidden="true" />
              <span>Open to internships</span>
            </span>
          </div>

          <div className="hero-pill-actions reveal reveal-1">
            <a
              className="hero-pill hero-pill-primary pressable"
              href={profile.resume} download
              data-sfx="confirm"
              aria-label="Download Resume (PDF)"
            >
              <FileText size={15} />
              <span>Resume</span>
            </a>
            <Link
              className="hero-pill hero-pill-secondary pressable"
              href="/contact"
              data-sfx="keycap"
            >
              <MessageCircle size={15} />
              <span>Let&apos;s Talk</span>
            </Link>
          </div>

          <div className="hero-social-strip reveal reveal-1">
            <SocialDock expanded />
          </div>
        </div>

        <div className="hero-bio-block reveal reveal-2">
          <p className="hero-lead">
            {leadParts.length === 2 ? (
              <>
                {leadParts[0]}
                <span className="hand-highlight">Artificial Intelligence &amp; Machine Learning</span>
                {leadParts[1]}
              </>
            ) : introduction[0]}
          </p>
          <div className="hero-body">
            <p>
              {introduction[2].map(part =>
                typeof part === "string" ? part : (
                  <Link key={part.href} href={part.href} className="hand-highlight hero-hand-link">
                    {part.text}
                  </Link>
                )
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
