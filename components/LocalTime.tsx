"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit"
});

const hourFmt = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  hour12: false
});

export type IstPresence = {
  label: string;
  catLine: string;
  tone: "night" | "morning" | "active";
};

export function getIstPresence(now = new Date()): IstPresence {
  const hour = Number(hourFmt.format(now)) % 24;
  if (hour < 6) {
    return { label: "Late-night builds", catLine: "Late-night shift.", tone: "night" };
  }
  if (hour < 12) {
    return { label: "Morning studio", catLine: "Early morning watch.", tone: "morning" };
  }
  if (hour < 18) {
    return { label: "Afternoon focus", catLine: "Shipping mode.", tone: "active" };
  }
  return { label: "Evening shipping", catLine: "Starlit hours.", tone: "active" };
}

export default function LocalTime() {
  const [time, setTime] = useState("");
  const [presence, setPresence] = useState<IstPresence | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(clock.format(now));
      setPresence(getIstPresence(now));
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (!time || !presence) return null;
  return (
    <span className="local-time-wrap" tabIndex={0}>
      <span className="local-time tabular">
        <span className="local-zone">·</span> {time} IST
      </span>
      <span className={`local-presence-pop is-${presence.tone}`} role="status">
        <i aria-hidden="true" />
        <span>{presence.label}</span>
      </span>
    </span>
  );
}
