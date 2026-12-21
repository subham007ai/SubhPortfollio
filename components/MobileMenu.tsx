"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import SoundToggle from "./SoundToggle";
import ThemeToggle from "./ThemeToggle";
import { routes } from "@/lib/routes";
import { playClick, playTick } from "@/lib/sound";

const mobileLinks = [
  ...routes,
  { href: "/resume", label: "Resume" }
];

export function MobileMenuTrigger() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    dialogRef.current?.close();
    setOpen(false);
  }, [pathname]);

  function openMenu() {
    playClick();
    setOpen(true);
    dialogRef.current?.showModal();
  }

  function closeMenu() {
    playTick();
    dialogRef.current?.close();
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        className="icon-action pressable mobile-menu-btn"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={openMenu}
      >
        <Menu size={16} />
      </button>

      <dialog
        ref={dialogRef}
        className="phone-menu"
        aria-label="Site navigation"
        onClose={() => setOpen(false)}
        onClick={e => {
          if (e.target === dialogRef.current) closeMenu();
        }}
      >
        <div className="dialog-surface">
          <div className="dialog-top">
            <span className="dot-matrix">Navigation</span>
            <button type="button" className="icon-action pressable" aria-label="Close navigation menu" onClick={closeMenu}>
              <X size={17} />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {mobileLinks.map(item => {
              const current = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="pressable"
                  aria-current={current ? "page" : undefined}
                  onClick={closeMenu}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={14} />
                </Link>
              );
            })}
          </nav>
        </div>
      </dialog>
    </>
  );
}

export function MobileSubpageDock() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <div className="mobile-subpage-dock" aria-label="Audio and theme controls">
      <SoundToggle />
      <ThemeToggle />
    </div>
  );
}
