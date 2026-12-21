"use client";

import { useEffect } from "react";
import { getSoundMode, playConfirm, playKeycap, playTick, startAmbient, stopAmbient } from "@/lib/sound";

export default function SoundListeners() {
  useEffect(() => {
    function onDocClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>("[data-sfx]");
      if (!el) return;
      const kind = el.dataset.sfx;
      if (kind === "keycap") playKeycap();
      else if (kind === "confirm") playConfirm();
      else if (kind === "tick") playTick();
    }

    function onVisibility() {
      if (document.hidden) {
        stopAmbient();
      } else if (getSoundMode() === "ambient") {
        startAmbient();
      }
    }

    document.addEventListener("click", onDocClick);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("visibilitychange", onVisibility);
      stopAmbient();
    };
  }, []);

  return null;
}
