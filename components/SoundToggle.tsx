"use client";

import { useEffect, useState } from "react";
import { Music2, Volume2, VolumeX } from "lucide-react";
import {
  getSoundMode,
  playKeycap,
  playTick,
  setSoundMode,
  subscribeSoundMode,
  type SoundMode
} from "@/lib/sound";

const NEXT_MODE: Record<SoundMode, SoundMode> = {
  sfx: "ambient",
  ambient: "off",
  off: "sfx"
};

export default function SoundToggle() {
  const [mode, setMode] = useState<SoundMode>("sfx");

  useEffect(() => {
    setMode(getSoundMode());
    return subscribeSoundMode(setMode);
  }, []);

  function handleCycle() {
    const next = NEXT_MODE[mode];
    setSoundMode(next);
    if (next === "sfx") playKeycap(360);
    else if (next === "ambient") playTick();
  }

  const label =
    mode === "sfx"
      ? "Sound: UI clicks (click for Ambient + SFX)"
      : mode === "ambient"
        ? "Sound: Ambient + UI (click to mute)"
        : "Sound: Muted (click to enable UI sounds)";

  const title =
    mode === "sfx"
      ? "SFX on · Click for Ambient"
      : mode === "ambient"
        ? "Ambient + SFX on"
        : "Sound muted";

  return (
    <button
      type="button"
      className={mode === "ambient" ? "icon-action sound-switch sound-ambient-on pressable" : "icon-action sound-switch pressable"}
      onClick={handleCycle}
      aria-pressed={mode !== "off"}
      aria-label={label}
      title={title}
    >
      <span className="icon-swap" aria-hidden="true">
        <span className={`icon-swap-layer ${mode === "sfx" ? "icon-swap-shown" : "icon-swap-hidden"}`}>
          <Volume2 size={17} />
        </span>
        <span className={`icon-swap-layer ${mode === "ambient" ? "icon-swap-shown" : "icon-swap-hidden"}`}>
          <Music2 size={17} />
        </span>
        <span className={`icon-swap-layer ${mode === "off" ? "icon-swap-shown" : "icon-swap-hidden"}`}>
          <VolumeX size={17} />
        </span>
      </span>
    </button>
  );
}
