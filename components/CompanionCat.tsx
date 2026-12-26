"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { playPurrHop } from "@/lib/sound";
import { getIstPresence } from "./LocalTime";

function BrunoSprite({
  awake,
  blinking,
  peeking
}: {
  awake: boolean;
  blinking: boolean;
  peeking: boolean;
}) {
  const coat = "var(--fg)";
  const shade = "var(--muted)";
  const eye = "var(--hand-ink)";
  const line = "var(--line-strong)";

  if (!awake) {
    return (
      <svg
        width="32"
        height="32"
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        aria-hidden="true"
        className="bruno-svg"
      >
        {/* Curled sleeping CRT pixel cat */}
        <rect x="4" y={peeking ? 6 : 7} width="1" height={peeking ? 2 : 1} fill={coat} />
        <rect x="7" y="7" width="1" height="1" fill={coat} />
        <rect x="3" y="8" width="9" height="1" fill={coat} />
        <rect x="2" y="9" width="11" height="4" fill={coat} />
        <rect x="3" y="13" width="10" height="1" fill={coat} />
        {/* CRT pixel texture */}
        <rect x="9" y="10" width="1" height="1" fill={shade} />
        <rect x="11" y="10" width="1" height="1" fill={shade} />
        <rect x="10" y="11" width="1" height="1" fill={shade} />
        <rect x="8" y="12" width="1" height="1" fill={shade} />
        {/* Closed eyes — or one curious eye peeking at cursor dust */}
        <rect x="4" y="10" width="1" height={peeking ? 2 : 1} fill={eye} />
        <rect x="6" y="10" width="1" height="1" fill={eye} opacity={peeking ? 0.55 : 1} />
        {/* Curled tail */}
        <rect x="13" y="11" width="2" height="1" fill={coat} />
        <rect x="13" y="12" width="1" height="1" fill={shade} />
      </svg>
    );
  }

  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="bruno-svg"
    >
      {/* Upright ears */}
      <rect x="3" y="2" width="2" height="1" fill={coat} />
      <rect x="8" y="2" width="2" height="1" fill={coat} />
      <rect x="3" y="3" width="3" height="1" fill={coat} />
      <rect x="7" y="3" width="3" height="1" fill={coat} />
      <rect x="4" y="3" width="1" height="1" fill={eye} opacity="0.65" />
      <rect x="8" y="3" width="1" height="1" fill={eye} opacity="0.65" />

      {/* Head */}
      <rect x="3" y="4" width="7" height="4" fill={coat} />
      <rect x="2" y="5" width="1" height="2" fill={coat} />
      <rect x="10" y="5" width="1" height="2" fill={coat} />
      <rect x="3" y="7" width="1" height="1" fill={shade} />

      {/* Warm-ochre CRT eyes */}
      {blinking ? (
        <>
          <rect x="4" y="6" width="2" height="1" fill={shade} />
          <rect x="8" y="6" width="2" height="1" fill={shade} />
        </>
      ) : (
        <>
          <rect x="4" y="5" width="1" height="2" fill={eye} />
          <rect x="8" y="5" width="1" height="2" fill={eye} />
        </>
      )}

      {/* Torso & tail */}
      <rect x="4" y="8" width="7" height="4" fill={coat} />
      <rect x="11" y="9" width="1" height="3" fill={coat} />
      <rect x="9" y="9" width="1" height="1" fill={shade} />
      <rect x="10" y="10" width="1" height="1" fill={shade} />
      <rect x="8" y="10" width="1" height="1" fill={line} />
      <rect x="12" y="9" width="2" height="1" fill={coat} />
      <rect x="13" y="8" width="1" height="1" fill={shade} />

      {/* Resting paws */}
      <rect x="4" y="12" width="2" height="2" fill={coat} />
      <rect x="7" y="12" width="2" height="2" fill={coat} />
      <rect x="10" y="12" width="2" height="2" fill={coat} />
    </svg>
  );
}

function PixelHeart() {
  return (
    <svg width="10" height="9" viewBox="0 0 7 6" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="1" y="0" width="2" height="1" fill="currentColor" />
      <rect x="4" y="0" width="2" height="1" fill="currentColor" />
      <rect x="0" y="1" width="7" height="2" fill="currentColor" />
      <rect x="1" y="3" width="5" height="1" fill="currentColor" />
      <rect x="2" y="4" width="3" height="1" fill="currentColor" />
      <rect x="3" y="5" width="1" height="1" fill="currentColor" />
    </svg>
  );
}

export default function CompanionCat({ variant = "hero" }: { variant?: "hero" | "lost" }) {
  const isLost = variant === "lost";
  const [awake, setAwake] = useState(isLost);
  const [blinking, setBlinking] = useState(false);
  const [peeking, setPeeking] = useState(false);
  const [petCount, setPetCount] = useState(0);
  const [heartBurst, setHeartBurst] = useState(0);
  const [isNight, setIsNight] = useState(false);
  const [istLine, setIstLine] = useState("Shipping mode.");
  const reduceMotion = useReducedMotion();
  const perchRef = useRef<HTMLDivElement>(null);
  const sleepTimerRef = useRef<number | null>(null);
  const blinkTimerRef = useRef<number | null>(null);
  const peekTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const syncIst = () => {
      const presence = getIstPresence();
      setIsNight(presence.tone === "night");
      setIstLine(presence.catLine);
    };
    syncIst();
    const timer = window.setInterval(syncIst, 60000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isLost) return;
    const stage = perchRef.current?.closest(".hero-cover-stage");
    if (!stage) return;

    const onMove = () => {
      setPeeking(true);
      if (peekTimerRef.current) window.clearTimeout(peekTimerRef.current);
      peekTimerRef.current = window.setTimeout(() => setPeeking(false), 1200);
    };
    const onLeave = () => {
      if (peekTimerRef.current) window.clearTimeout(peekTimerRef.current);
      setPeeking(false);
    };

    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave, { passive: true });
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, [isLost]);

  useEffect(() => {
    return () => {
      if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
      if (blinkTimerRef.current) window.clearTimeout(blinkTimerRef.current);
      if (peekTimerRef.current) window.clearTimeout(peekTimerRef.current);
    };
  }, []);

  function getLine(nextCount: number) {
    if (isLost) {
      const lostLines = [
        <>Wrong ridge. <span>Esc</span> goes back.</>,
        <>I am <span>Bruno</span>. Still lost.</>,
        <>Try <span>⌘K</span> to jump anywhere.</>
      ];
      return lostLines[(nextCount - 1) % lostLines.length];
    }

    const step = (nextCount - 1) % 5;
    if (step === 0) return <>I am <span>Bruno</span>.</>;
    if (step === 1) return <>Guarding the <span>spiral</span>.</>;
    if (step === 2) return <>Try <span>⌘K</span> to jump fast.</>;
    if (step === 3) return <><span>IST:</span> {istLine}</>;
    return <><span>Purring...</span></>;
  }

  function wakeBruno() {
    playPurrHop();
    const next = petCount + 1;
    setPetCount(next);
    setAwake(true);
    setBlinking(false);
    setPeeking(false);

    if (next % 5 === 0) {
      setHeartBurst(b => b + 1);
    }

    if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
    if (blinkTimerRef.current) window.clearTimeout(blinkTimerRef.current);

    blinkTimerRef.current = window.setTimeout(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 160);
    }, 950);

    if (!isLost) {
      sleepTimerRef.current = window.setTimeout(() => {
        setAwake(false);
      }, 3600);
    }
  }

  const showBubble = isLost || awake;

  return (
    <div ref={perchRef} className={isLost ? "bruno-perch bruno-perch-lost" : "bruno-perch"}>
      <AnimatePresence>
        {heartBurst > 0 && !reduceMotion && (
          <motion.div
            key={`hearts-${heartBurst}`}
            className="bruno-hearts"
            aria-hidden="true"
            initial={{ opacity: 0, y: 2 }}
            animate={{ opacity: [0, 1, 0], y: -22 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          >
            <PixelHeart />
            <PixelHeart />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {showBubble ? (
          <motion.div
            key={`bruno-bubble-${petCount}`}
            className="bruno-bubble"
            role="status"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 4, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 2, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {petCount === 0 && isLost ? (
              <>Wrong ridge. <span>Esc</span> goes back.</>
            ) : (
              getLine(petCount || 1)
            )}
          </motion.div>
        ) : (
          <span key="bruno-zzz" className="bruno-zzz" aria-hidden="true">
            {peeking ? "!" : isNight ? "zZzZ" : "zZz"}
          </span>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="bruno-btn"
        aria-label={isLost ? "Pet trail guide cat Bruno" : "Wake sleeping cat Bruno"}
        onClick={wakeBruno}
      >
        <BrunoSprite awake={awake} blinking={blinking} peeking={peeking} />
      </button>
    </div>
  );
}
