"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { playPurrHop } from "@/lib/sound";

function BrunoSprite({ awake, blinking }: { awake: boolean; blinking: boolean }) {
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
        <rect x="4" y="7" width="1" height="1" fill={coat} />
        <rect x="7" y="7" width="1" height="1" fill={coat} />
        <rect x="3" y="8" width="9" height="1" fill={coat} />
        <rect x="2" y="9" width="11" height="4" fill={coat} />
        <rect x="3" y="13" width="10" height="1" fill={coat} />
        {/* CRT pixel texture */}
        <rect x="9" y="10" width="1" height="1" fill={shade} />
        <rect x="11" y="10" width="1" height="1" fill={shade} />
        <rect x="10" y="11" width="1" height="1" fill={shade} />
        <rect x="8" y="12" width="1" height="1" fill={shade} />
        {/* Closed warm-amber eyes */}
        <rect x="4" y="10" width="1" height="1" fill={eye} />
        <rect x="6" y="10" width="1" height="1" fill={eye} />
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

export default function CompanionCat() {
  const [awake, setAwake] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const reduceMotion = useReducedMotion();
  const sleepTimerRef = useRef<number | null>(null);
  const blinkTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
      if (blinkTimerRef.current) window.clearTimeout(blinkTimerRef.current);
    };
  }, []);

  function wakeBruno() {
    playPurrHop();
    setAwake(true);
    setBlinking(false);

    if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
    if (blinkTimerRef.current) window.clearTimeout(blinkTimerRef.current);

    blinkTimerRef.current = window.setTimeout(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 160);
    }, 950);

    sleepTimerRef.current = window.setTimeout(() => {
      setAwake(false);
    }, 3200);
  }

  return (
    <div className="bruno-perch">
      <AnimatePresence>
        {awake ? (
          <motion.div
            key="bruno-bubble"
            className="bruno-bubble"
            role="status"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 4, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 2, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            I am <span>Bruno</span>.
          </motion.div>
        ) : (
          <span key="bruno-zzz" className="bruno-zzz" aria-hidden="true">
            zZz
          </span>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="bruno-btn"
        aria-label="Wake sleeping cat Bruno"
        onClick={wakeBruno}
      >
        <BrunoSprite awake={awake} blinking={blinking} />
      </button>
    </div>
  );
}
