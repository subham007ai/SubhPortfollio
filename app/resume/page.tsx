"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { profile } from "@/content/profile";
import { playClick } from "@/lib/sound";

export default function ResumePage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setLoaded(true), 700);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <article className="inside inset resume-viewer-page">
      <div className="study-nav reveal">
        <Link href="/" className="text-action pressable" onClick={() => playClick()}>
          <ArrowLeft size={15} />
          <span>Back home</span>
        </Link>
        <span className="study-nav-meta">Curriculum Vitae · PDF</span>
      </div>

      <div className="resume-page-head reveal reveal-1">
        <div>
          <h1>Resume</h1>
          <p className="lead">Education, the ML systems I have trained, and software I have shipped.</p>
        </div>
        <div className="resume-page-actions">
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="secondary-action pressable"
            onClick={() => playClick()}
          >
            <span>Open PDF</span>
            <ExternalLink size={15} />
          </a>
          <a
            href={profile.resume}
            download
            className="contact-action pressable"
            onClick={() => playClick()}
          >
            <Download size={15} />
            <span>Download</span>
          </a>
        </div>
      </div>

      <div className="resume-frame-wrap reveal reveal-2">
        {!loaded && (
          <div className="resume-skeleton" aria-hidden="true">
            <div className="skeleton-line skeleton-lg" />
            <div className="skeleton-line skeleton-md" />
            <div className="skeleton-line skeleton-full" />
            <div className="skeleton-line skeleton-full" />
            <div className="skeleton-line skeleton-sm" />
          </div>
        )}
        <iframe
          title="Subham Sarangi Resume PDF"
          src={profile.resume + "#view=FitH"}
          className={loaded ? "resume-iframe resume-iframe-ready" : "resume-iframe"}
          onLoad={() => setLoaded(true)}
        />
      </div>
    </article>
  );
}
