"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit"
});

export default function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (!time) return null;
  return (
    <span className="local-time tabular">
      <span className="local-zone">·</span> {time} IST
    </span>
  );
}
