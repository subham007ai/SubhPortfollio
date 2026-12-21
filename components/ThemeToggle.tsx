"use client";

import type { MouseEvent } from "react";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { restoreTheme, setTheme } from "@/lib/theme";
import { playWipe } from "@/lib/sound";

type Transition = { finished: Promise<void>; skipTransition: () => void };
let transition: Transition | undefined;

function suppressTransitionsDuringSwitch(apply: () => void) {
  const style = document.createElement("style");
  style.append(document.createTextNode("*,*::before,*::after{transition:none !important}"));
  document.head.append(style);
  apply();
  void document.body.offsetHeight;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => style.remove());
  });
}

function toggle(event: MouseEvent<HTMLButtonElement>) {
  const root = document.documentElement;
  const rect = event.currentTarget.getBoundingClientRect();
  const cx = Math.round(rect.left + rect.width / 2);
  const cy = Math.round(rect.top + rect.height / 2);
  root.style.setProperty("--wipe-x", `${cx}px`);
  root.style.setProperty("--wipe-y", `${cy}px`);

  const next = root.dataset.theme === "dark" ? "light" : "dark";
  const doc = document as Document & { startViewTransition?: (update: () => void) => Transition };
  playWipe(next === "light");
  transition?.skipTransition();
  if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    suppressTransitionsDuringSwitch(() => setTheme(next));
    return;
  }
  const current = doc.startViewTransition(() => setTheme(next));
  transition = current;
  current.finished.finally(() => {
    if (current === transition) transition = undefined;
  });
}

export default function ThemeToggle() {
  const path = usePathname();
  useEffect(restoreTheme, [path]);

  return (
    <button
      type="button"
      className="icon-action theme-switch pressable"
      onClick={toggle}
      aria-label="Toggle color theme"
      title="Toggle color theme"
    >
      <span className="icon-swap" aria-hidden="true">
        <span className="icon-swap-layer theme-icon-moon">
          <Moon size={18} />
        </span>
        <span className="icon-swap-layer theme-icon-sun">
          <Sun size={18} />
        </span>
      </span>
      <span className="sr-only">Switch between light and dark theme</span>
    </button>
  );
}
