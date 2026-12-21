"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Youtube } from "lucide-react";
import { profile } from "@/content/profile";
import { ThreeDIconButton } from "@/components/buttons/three-d-icon-button";
import { playCardFlip, playKeycap, playTick } from "@/lib/sound";

type YouTubeVideo = {
  id: string;
  title: string;
  url: string;
  published: string;
  thumbnail: string;
  summary: string;
  isShort: boolean;
};

type FeedData = {
  channelName: string;
  handle: string;
  channelUrl: string;
  videos: YouTubeVideo[];
};

const GAP_PX = 18;
const CAROUSEL_SPRING = { type: "spring" as const, stiffness: 310, damping: 32, mass: 0.85 };

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function YouTubeSection() {
  const [feed, setFeed] = useState<FeedData | null>(null);
  const [failed, setFailed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const draggedRef = useRef(false);

  useEffect(() => {
    let active = true;
    fetch("/api/youtube")
      .then(res => (res.ok ? res.json() : null))
      .then((data: FeedData | null) => {
        if (!active) return;
        if (data && Array.isArray(data.videos)) {
          setFeed(data);
        } else {
          setFailed(true);
        }
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;
    const measure = () => setViewportWidth(node.clientWidth);
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [feed]);

  const videos = feed?.videos ?? [];
  const isMobile = viewportWidth > 0 && viewportWidth <= 700;
  const visibleCount = isMobile ? 1 : 2;
  const maxIndex = Math.max(0, videos.length - visibleCount);
  const safeIndex = clamp(activeIndex, 0, maxIndex);
  const cardWidth =
    viewportWidth > 0
      ? visibleCount === 1
        ? viewportWidth
        : (viewportWidth - GAP_PX) / 2
      : 0;
  const stepPx = cardWidth > 0 ? cardWidth + GAP_PX : 0;
  const channelUrl = feed?.channelUrl ?? profile.socials.youtube;

  function go(delta: -1 | 1) {
    if (maxIndex === 0) return;
    const next = clamp(safeIndex + delta, 0, maxIndex);
    if (next === safeIndex) return;
    playCardFlip(delta);
    setActiveIndex(next);
  }

  function jumpTo(index: number) {
    const next = clamp(index, 0, maxIndex);
    if (next === safeIndex) return;
    playKeycap(340);
    setActiveIndex(next);
  }

  function handleDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (stepPx <= 0 || maxIndex === 0) return;
    const currentOffset = -(safeIndex * stepPx);
    const projected = currentOffset + info.offset.x + info.velocity.x * 0.16;
    const next = clamp(Math.round(-projected / stepPx), 0, maxIndex);
    if (next !== safeIndex) {
      playCardFlip(next > safeIndex ? 1 : -1);
      setActiveIndex(next);
    }
    window.setTimeout(() => {
      draggedRef.current = false;
    }, 60);
  }

  return (
    <section className="yt-section reveal reveal-2" aria-labelledby="youtube-heading">
      <div className="yt-head">
        <div>
          <span className="dot-matrix">Watch</span>
          <h2 id="youtube-heading">Latest Videos</h2>
          <p className="yt-sub">Short-form documentaries</p>
        </div>
        <a
          href={channelUrl}
          target="_blank"
          rel="noreferrer"
          className="secondary-action pressable"
          onClick={() => playKeycap(340)}
        >
          <Youtube size={16} />
          <span>{feed?.handle ?? "@by.subham"}</span>
          <ArrowUpRight size={14} />
        </a>
      </div>

      {videos.length > 0 ? (
        <div
          className="yt-carousel"
          tabIndex={0}
          onKeyDown={e => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              go(-1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              go(1);
            }
          }}
        >
          <div className="yt-viewport" ref={viewportRef}>
            <motion.div
              className="yt-track"
              style={{ gap: `${GAP_PX}px` }}
              animate={{ x: -(safeIndex * stepPx) }}
              transition={CAROUSEL_SPRING}
              drag={maxIndex > 0 && stepPx > 0 ? "x" : false}
              dragConstraints={{ left: -(maxIndex * stepPx), right: 0 }}
              dragElastic={0.14}
              dragMomentum={false}
              onDragStart={() => {
                draggedRef.current = false;
              }}
              onDrag={(_, info) => {
                if (Math.abs(info.offset.x) > 8) {
                  draggedRef.current = true;
                }
              }}
              onDragEnd={handleDragEnd}
            >
              {videos.map(video => (
                <a
                  key={video.id}
                  href={video.url}
                  target="_blank"
                  rel="noreferrer"
                  className="yt-card yt-slide pressable"
                  style={cardWidth > 0 ? { width: `${cardWidth}px` } : undefined}
                  draggable={false}
                  onClick={e => {
                    if (draggedRef.current) {
                      e.preventDefault();
                      return;
                    }
                    playTick();
                  }}
                >
                  <div className="yt-thumb">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      sizes="(max-width: 700px) 92vw, 390px"
                      draggable={false}
                    />
                    <span className="yt-badge" aria-hidden="true">
                      {video.isShort ? "Short" : "Video"}
                      <ArrowUpRight size={12} />
                    </span>
                  </div>
                  <div className="yt-body">
                    <span className="yt-date tabular">{video.published}</span>
                    <h3>{video.title}</h3>
                    {video.summary && <p>{video.summary}</p>}
                  </div>
                </a>
              ))}
            </motion.div>
          </div>

          {maxIndex > 0 && (
            <div className="yt-controls">
              <div className="yt-progress">
                <span className="yt-counter tabular">
                  {String(safeIndex + 1).padStart(2, "0")} / {String(videos.length).padStart(2, "0")}
                </span>
                <div className="yt-pips" role="tablist" aria-label="Choose video slide">
                  {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={idx === safeIndex}
                      aria-label={`Show upload ${idx + 1}`}
                      className={`yt-pip ${idx === safeIndex ? "is-active" : ""}`}
                      onClick={() => jumpTo(idx)}
                    />
                  ))}
                </div>
              </div>

              <div className="yt-arrows">
                <ThreeDIconButton
                  label="Previous uploads"
                  variant="soft"
                  className="yt-arrow-btn"
                  onClick={() => go(-1)}
                  disabled={safeIndex === 0}
                >
                  <ArrowLeft size={16} />
                </ThreeDIconButton>
                <ThreeDIconButton
                  label="Next uploads"
                  variant="soft"
                  className="yt-arrow-btn"
                  onClick={() => go(1)}
                  disabled={safeIndex >= maxIndex}
                >
                  <ArrowRight size={16} />
                </ThreeDIconButton>
              </div>
            </div>
          )}
        </div>
      ) : failed ? (
        <div className="yt-fallback">
          <p>Couldn&apos;t load the live feed right now — check out all reels and videos straight on YouTube.</p>
          <a
            href={channelUrl}
            target="_blank"
            rel="noreferrer"
            className="text-action pressable"
            onClick={() => playTick()}
          >
            <span>Open YouTube channel</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      ) : (
        <div className="yt-grid" aria-hidden="true">
          <div className="yt-skeleton" />
          <div className="yt-skeleton" />
        </div>
      )}
    </section>
  );
}
