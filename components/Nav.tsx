"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CornerDownLeft, Search, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import SoundToggle from "./SoundToggle";
import { Signature } from "./Signature";
import { routes } from "@/lib/routes";
import { profile } from "@/content/profile";
import { playClick, playTick } from "@/lib/sound";

export default function Nav({ projectPages }: { projectPages: { href: string; label: string }[] }) {
  const entries = [...routes, { href: "/resume", label: "Resume" }, ...projectPages];
  const pathname = usePathname();
  const search = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [query, setQuery] = useState("");
  const [mac, setMac] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [headerWidth, setHeaderWidth] = useState(0);
  const reducedMotion = useReducedMotion();
  const term = query.trim().toLowerCase();
  const matches = entries.filter(({ label, href }) =>
    label.toLowerCase().includes(term) ||
    href.split("/").pop()?.includes(term) ||
    (term === "nmt" && href === "/work/neural-machine-translation")
  );

  function openSearch() {
    playClick();
    search.current?.showModal();
    input.current?.focus();
  }

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const node = headerRef.current;
    let observer: ResizeObserver | null = null;
    if (node) {
      const updateWidth = () => setHeaderWidth(node.clientWidth);
      updateWidth();
      if (typeof ResizeObserver !== "undefined") {
        observer = new ResizeObserver(updateWidth);
        observer.observe(node);
      } else {
        window.addEventListener("resize", updateWidth);
      }
    }

    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (document.querySelector(".viewer[open]")) return;
        if (search.current?.open) search.current.close();
        else openSearch();
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
      document.removeEventListener("keydown", shortcut);
    };
  }, []);

  useEffect(() => {
    search.current?.close();
  }, [pathname]);

  const pillWidth = headerWidth > 0 ? Math.min(820, Math.max(320, headerWidth - 32)) : 820;
  const edgePad = headerWidth > 0 ? Math.min(52, Math.max(20, Math.round(headerWidth * 0.036))) : 36;

  return (
    <header ref={headerRef} className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <motion.div
        className="site-header-inner"
        initial={false}
        animate={
          headerWidth > 0
            ? {
                width: scrolled ? pillWidth : headerWidth,
                paddingLeft: scrolled ? 20 : edgePad,
                paddingRight: scrolled ? 16 : edgePad,
                height: scrolled ? 54 : 64,
                y: scrolled ? 10 : 0,
                borderRadius: scrolled ? 18 : 0
              }
            : {
                y: scrolled ? 10 : 0,
                borderRadius: scrolled ? 18 : 0
              }
        }
        transition={
          reducedMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 250, damping: 28, mass: 0.85 }
        }
      >
        <Link className="brand pressable" href="/" onClick={() => playTick()} aria-label={profile.name + " — Index"}>
          <Signature text="Subham" fontSize={30} duration={0.8} color="var(--fg)" />
        </Link>

        <div className="nav-actions">
          <button
            type="button"
            className="search-trigger pressable"
            aria-label="Search portfolio"
            aria-haspopup="dialog"
            onClick={openSearch}
          >
            <Search size={14} />
            <span>Search</span>
            <kbd>{mac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <SoundToggle />
          <ThemeToggle />
        </div>
      </motion.div>

      <dialog
        className="site-search"
        ref={search}
        aria-label="Search portfolio"
        onClose={() => setQuery("")}
        onClick={e => { if (e.target === search.current) search.current.close(); }}
        onKeyDown={event => {
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
          const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("input, a"));
          if (!items.length) return;
          const index = items.indexOf(document.activeElement as HTMLElement);
          event.preventDefault();
          items[(index + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
        }}
      >
        <div className="dialog-surface">
          <div className="dialog-top">
            <Search size={18} className="search-icon-muted" aria-hidden="true" />
            <input
              ref={input}
              aria-label="Search pages and projects"
              placeholder="Search pages, case studies, NMT…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={event => {
                if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
                event.preventDefault();
                search.current?.querySelector("a")?.click();
              }}
            />
            <button type="button" className="icon-action pressable" aria-label="Close search" onClick={() => search.current?.close()}>
              <X size={18} />
            </button>
          </div>
          <div className="search-results">
            {matches.map(({ href, label }) => (
              <Link href={href} key={href} className="pressable" onClick={() => { playTick(); search.current?.close(); }}>
                <span>{label}</span>
                <span className="search-kind">
                  {href.startsWith("/work/") ? "Case study" : "Page"}
                  {href.startsWith("/work/") ? <ArrowUpRight size={15} /> : <CornerDownLeft size={14} />}
                </span>
              </Link>
            ))}
            {!matches.length && <p role="status">No matching pages or projects for &ldquo;{query.trim()}&rdquo;.</p>}
          </div>
        </div>
      </dialog>
    </header>
  );
}
