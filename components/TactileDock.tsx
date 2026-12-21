"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BookOpen, FolderGit2, Home, Mail, User } from "lucide-react";
import { threeDIconButtonClass } from "./buttons/three-d-icon-button";
import { playKeycap } from "@/lib/sound";

const DOCK_ITEMS = [
  { href: "/", label: "Index", icon: Home },
  { href: "/about", label: "About", icon: User },
  { href: "/work", label: "Work", icon: FolderGit2 },
  { href: "/journal", label: "Journal", icon: BookOpen },
  { href: "/contact", label: "Contact", icon: Mail }
];

const SPRING = { type: "spring", stiffness: 460, damping: 26, mass: 0.55 } as const;

export default function TactileDock() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [tappedIdx, setTappedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (tappedIdx === null) return;
    const timer = window.setTimeout(() => setTappedIdx(null), 650);
    return () => window.clearTimeout(timer);
  }, [tappedIdx]);

  useEffect(() => {
    setHoveredIdx(null);
  }, [pathname]);

  return (
    <nav className="tactile-dock-float" aria-label="Floating page navigation">
      <motion.div
        className="tactile-dock-tray"
        initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 28 }}
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {DOCK_ITEMS.map(({ href, label, icon: Icon }, idx) => {
          const active = href === "/"
            ? pathname === "/"
            : href === "/contact"
              ? pathname === "/contact" || pathname === "/resume"
              : pathname === href || pathname.startsWith(href + "/");
          const isFocused = hoveredIdx === idx || tappedIdx === idx;
          const isNeighbor = hoveredIdx !== null && Math.abs(hoveredIdx - idx) === 1;

          const targetAnimate = reduceMotion
            ? { y: 0, scale: 1 }
            : isFocused
              ? { y: -7, scale: 1.16 }
              : isNeighbor
                ? { y: -2, scale: 1.06 }
                : { y: 0, scale: 1 };

          return (
            <Link
              key={href}
              href={href}
              className="tactile-dock-item"
              aria-label={label}
              aria-current={active ? "page" : undefined}
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(prev => (prev === idx ? null : prev))}
              onPointerDown={() => setTappedIdx(idx)}
              onClick={() => playKeycap(320)}
            >
              <span className="tactile-dock-tooltip-pos" aria-hidden="true">
                <AnimatePresence>
                  {isFocused && (
                    <motion.span
                      className="tactile-dock-tooltip"
                      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.94 }}
                      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 28 }}
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>

              <motion.span
                className={threeDIconButtonClass(
                  active ? "solid" : "soft",
                  "tactile-dock-tile transition-[background-color,box-shadow,color]"
                )}
                data-slot="3d-icon-button"
                data-variant={active ? "solid" : "soft"}
                animate={targetAnimate}
                whileTap={reduceMotion ? undefined : { scale: 0.9, y: 1 }}
                transition={SPRING}
              >
                <Icon size={17} />
              </motion.span>

              {active && (
                <motion.span
                  layoutId="dock-active-dot"
                  className="tactile-dock-dot"
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 450, damping: 32 }}
                  aria-hidden="true"
                />
              )}
            </Link>
          );
        })}
      </motion.div>
    </nav>
  );
}
