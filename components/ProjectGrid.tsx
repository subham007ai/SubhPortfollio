"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type PanInfo, type Variants } from "framer-motion";
import { Github, Globe } from "lucide-react";
import type { Project } from "@/content/projects";
import { projectLinks } from "@/lib/projectLinks";
import { playCardFlip, playTick } from "@/lib/sound";
import { TechIcon } from "./TechIcon";

const cardMeta: Record<string, { subtitle: string; badge: string; tone: "ocean" | "amber" | "violet" | "emerald" }> = {
  "neural-machine-translation": {
    subtitle: "Seq2Seq + Bahdanau Attention",
    badge: "31.11 BLEU",
    tone: "ocean"
  },
  "face-mask-detection": {
    subtitle: "Real-Time CPU Vision Pipeline",
    badge: "100% test acc",
    tone: "emerald"
  },
  "oisff": {
    subtitle: "Official Film Festival Platform",
    badge: "Shipped · 6 wks",
    tone: "amber"
  },
  "sitora": {
    subtitle: "Agency Showcase & Cost Estimator",
    badge: "Interactive",
    tone: "violet"
  }
};

const specLines: Record<string, string[]> = {
  "neural-machine-translation": [
    "+ arch: LSTM + Bahdanau Attention",
    "+ eval: 31.11 BLEU · 50.86 chrF",
    "~ data: Multi30k · 1,000 held-out pairs"
  ],
  "face-mask-detection": [
    "+ model: EfficientNetB0 (~49 MB)",
    "+ eval: 100% on 1,726 test images",
    "~ demo: ~30 FPS CPU async Flask stream"
  ],
  "oisff": [
    "+ stack: Next.js · React · TypeScript",
    "+ scope: 8 responsive festival sections",
    "~ term: 6-week web dev internship"
  ],
  "sitora": [
    "+ stack: Next.js 15 · React 19 · Lenis",
    "+ feat: Interactive scope cost estimator",
    "~ work: Independent agency showcase"
  ]
};

const DECK_SPRING = { type: "spring", stiffness: 360, damping: 28, mass: 0.8 } as const;

const mobileCardVariants: Variants = {
  enter: (dir: number) => ({
    x: dir * 44,
    y: 10,
    scale: 0.95,
    opacity: 0,
    rotate: dir * 2.5
  }),
  exit: (dir: number) => ({
    x: -dir * 210,
    opacity: 0,
    scale: 0.92,
    rotate: -dir * 5,
    transition: { duration: 0.22, ease: [0.32, 0.72, 0, 1] }
  })
};

export default function ProjectGrid({ items, archive = false, filter }: {
  items: Project[]; archive?: boolean; filter?: string;
}) {
  const reduceMotion = useReducedMotion();
  const draggedRef = useRef(false);
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const Heading = archive ? "h2" : "h3";
  const total = items.length;

  function go(delta: number) {
    if (total <= 1) return;
    playCardFlip(delta >= 0 ? 1 : -1);
    setDirection(delta >= 0 ? 1 : -1);
    setActive(i => (i + delta + total) % total);
  }

  function handleDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (Math.abs(info.offset.x) > 8) {
      draggedRef.current = true;
      window.setTimeout(() => { draggedRef.current = false; }, 120);
    }
    if (total <= 1) return;
    const swipedLeft = info.offset.x < -50 || info.velocity.x < -360;
    const swipedRight = info.offset.x > 50 || info.velocity.x > 360;
    if (swipedLeft) go(1);
    else if (swipedRight) go(-1);
  }

  const visibleLayers = total <= 1
    ? [0]
    : Array.from({ length: Math.min(3, total) }, (_, k) => Math.min(2, total - 1) - k);

  return (
    <>
      <div className={archive ? "preview-grid" : "preview-grid preview-grid-desktop"}>
        {items.map((project, idx) => {
          const url = "/work/" + project.id + (filter ? "?from=" + encodeURIComponent(filter) : "");
          const links = projectLinks(project);
          const hasLive = links.some(l => !l.source);
          const visibleTags = project.stack.slice(0, 2);
          const extraTags = project.stack.length - visibleTags.length;
          const specs = specLines[project.id] ?? [];
          const meta = cardMeta[project.id] ?? { subtitle: project.kind, badge: project.year, tone: "ocean" as const };
          const isPlate = project.preview.endsWith("overview.png");

          return (
            <article className="work-preview" key={project.id}>
              <Link href={url} className="preview-link" aria-label={project.title}>
                <div className={`preview-art preview-tone-${meta.tone}${isPlate ? " preview-art-plate" : ""}`}>
                  <div className="preview-stage">
                    <Image
                      src={project.preview}
                      fill
                      alt=""
                      priority={!archive && idx === 0}
                      sizes={
                        !archive && idx === 0
                          ? "(max-width: 760px) 100vw, 480px"
                          : "(max-width: 720px) 100vw, 400px"
                      }
                    />
                  </div>
                  <span className="preview-pill">
                    <i aria-hidden="true" />
                    {meta.badge}
                  </span>
                  {specs.length > 0 && (
                    <div className="preview-spec-overlay" aria-hidden="true">
                      {specs.map(line => (
                        <span
                          key={line}
                          className={line.startsWith("+") ? "spec-add" : "spec-note"}
                        >
                          {line}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="preview-body">
                  <div className="preview-head">
                    <div className="preview-titles">
                      <Heading>{project.title}</Heading>
                      <p className="preview-subtitle">{meta.subtitle}</p>
                    </div>
                    <span className={hasLive ? "preview-status is-live" : "preview-status"}>
                      <i aria-hidden="true" />
                      {hasLive ? "Live" : project.year}
                    </span>
                  </div>
                  <p className="card-detail">{project.summary}</p>
                </div>
              </Link>
              <div className="preview-footer">
                <ul className="tags" aria-label="Technologies">
                  {visibleTags.map(tool => (
                    <li key={tool}>
                      <TechIcon name={tool} />
                      <span>{tool}</span>
                    </li>
                  ))}
                  {extraTags > 0 && <li className="tags-more">+{extraTags}</li>}
                </ul>
                {!!links.length && (
                  <div className="card-links">
                    {links.map(({ href, source }) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="card-icon-link pressable"
                        aria-label={(source ? "GitHub" : "Live") + " — " + project.title}
                        title={source ? "Source on GitHub" : "Open live site"}
                      >
                        {source ? <Github size={16} /> : <Globe size={16} />}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {!archive && total > 0 && (
        <div
          className="mobile-project-deck"
          role={total > 1 ? "region" : undefined}
          aria-roledescription={total > 1 ? "carousel" : undefined}
          aria-label="Favorite projects stack"
        >
          <div className="mobile-deck-stage">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              {visibleLayers.map(offset => {
                const idx = (active + offset) % total;
                const project = items[idx];
                const url = "/work/" + project.id;
                const links = projectLinks(project);
                const hasLive = links.some(l => !l.source);
                const visibleTags = project.stack.slice(0, 2);
                const extraTags = project.stack.length - visibleTags.length;
                const meta = cardMeta[project.id] ?? { subtitle: project.kind, badge: project.year, tone: "ocean" as const };
                const isFront = offset === 0;
                const isPlate = project.preview.endsWith("overview.png");
                const tilt = offset === 0 ? 0 : offset === 1 ? 1.4 : -1.5;

                return (
                  <motion.article
                    key={project.id}
                    custom={direction}
                    variants={mobileCardVariants}
                    className={isFront ? "work-preview mobile-deck-card mobile-deck-front" : "work-preview mobile-deck-card mobile-deck-back"}
                    style={{ zIndex: 10 - offset }}
                    initial={isFront && !reduceMotion ? "enter" : false}
                    animate={{
                      x: 0,
                      y: offset * 11,
                      scale: 1 - offset * 0.038,
                      opacity: isFront ? 1 : offset === 1 ? 0.68 : 0.36,
                      rotate: tilt
                    }}
                    exit={isFront && !reduceMotion ? "exit" : { opacity: 0 }}
                    transition={reduceMotion ? { duration: 0 } : DECK_SPRING}
                    drag={isFront && total > 1 && !reduceMotion ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.45}
                    onDragStart={isFront ? () => { draggedRef.current = false; } : undefined}
                    onDragEnd={isFront ? handleDragEnd : undefined}
                    whileDrag={isFront ? { scale: 0.985, cursor: "grabbing" } : undefined}
                    onClick={!isFront && offset === 1 ? () => go(1) : undefined}
                  >
                    <Link
                      href={url}
                      className="preview-link"
                      aria-label={project.title}
                      tabIndex={isFront ? undefined : -1}
                      draggable={false}
                      onClick={e => {
                        if (!isFront || draggedRef.current) {
                          e.preventDefault();
                        } else {
                          playTick();
                        }
                      }}
                    >
                      <div className={`preview-art preview-tone-${meta.tone}${isPlate ? " preview-art-plate" : ""}`}>
                        <div className="preview-stage">
                          <Image
                            src={project.preview}
                            fill
                            alt=""
                            draggable={false}
                            sizes="92vw"
                          />
                        </div>
                        <span className="preview-pill">
                          <i aria-hidden="true" />
                          {meta.badge}
                        </span>
                      </div>
                      <div className="preview-body">
                        <div className="preview-head">
                          <div className="preview-titles">
                            <Heading>{project.title}</Heading>
                            <p className="preview-subtitle">{meta.subtitle}</p>
                          </div>
                          <span className={hasLive ? "preview-status is-live" : "preview-status"}>
                            <i aria-hidden="true" />
                            {hasLive ? "Live" : project.year}
                          </span>
                        </div>
                        <p className="card-detail">{project.summary}</p>
                      </div>
                    </Link>
                    <div className="preview-footer">
                      <ul className="tags" aria-label="Technologies">
                        {visibleTags.map(tool => (
                          <li key={tool}>
                            <TechIcon name={tool} />
                            <span>{tool}</span>
                          </li>
                        ))}
                        {extraTags > 0 && <li className="tags-more">+{extraTags}</li>}
                      </ul>
                      {!!links.length && (
                        <div className="card-links">
                          {links.map(({ href, source }) => (
                            <a
                              key={href}
                              href={href}
                              target="_blank"
                              rel="noreferrer"
                              className="card-icon-link pressable"
                              tabIndex={isFront ? undefined : -1}
                              onPointerDown={e => e.stopPropagation()}
                              aria-label={(source ? "GitHub" : "Live") + " — " + project.title}
                              title={source ? "Source on GitHub" : "Open live site"}
                            >
                              {source ? <Github size={16} /> : <Globe size={16} />}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      )}
    </>
  );
}
