"use client";

import Scene from "./scenes/SpaceDither";

/**
 * Space Spiral — a tilted logarithmic spiral viewed from a low ridge.
 */
export default function SpaceSpiral({ className = "" }: { className?: string }) {
  return <Scene scene="spiral" className={className} />;
}
