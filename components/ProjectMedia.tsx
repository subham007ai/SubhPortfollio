"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { Clip } from "@/content/projects";

export function ProjectVideo({ clip }: { clip: Clip }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const element = ref.current!;
    const pause = () => { if (document.hidden) element.pause(); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setNear(true);
      else element.pause();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", pause);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pause);
    };
  }, []);
  return (
    <figure className="clip">
      <video ref={ref} controls playsInline preload="none" poster={near ? clip.poster : undefined}
        src={near ? clip.src : undefined} aria-label={clip.caption}>
        {clip.subtitles && <track src={clip.subtitles} kind="captions" srcLang="en" label="English" default />}
      </video>
      <figcaption>{clip.caption}</figcaption>
    </figure>
  );
}

export function Demo({ title, url }: { title: string; url: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="demo">
      <button type="button" className="text-action" onClick={() => setOpen(!open)} aria-expanded={open}>
        {!open && <Play size={16} />}{open ? "Close demo" : "Try the demo"}
      </button>
      {open && <iframe title={title} loading="lazy" src={url} sandbox="allow-scripts" referrerPolicy="no-referrer" />}
    </div>
  );
}
