"use client";

import { useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Ridges from "./Ridges";
import CompanionCat from "./CompanionCat";

export default function NotFoundView() {
  const router = useRouter();
  const handleBack = useCallback(() => {
    if (window.history.length > 1) router.back();
    else router.replace("/");
  }, [router]);

  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && !e.defaultPrevented && !document.querySelector("dialog[open]")) handleBack();
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [handleBack]);

  return (
    <section className="lost inside inset">
      <div className="lost-ridge-stage">
        <Ridges seed={6} height={100} />
        <CompanionCat variant="lost" />
      </div>
      <h1 aria-label="404 - Page Not Found">Page not found</h1>
      <p className="lead">404 · This link is missing or out of date.</p>
      <div className="lost-actions">
        <button type="button" className="contact-action pressable" onClick={handleBack}>
          <ArrowLeft size={16} />
          <span>Go back</span>
        </button>
        <Link href="/" className="text-action pressable">
          <span>Home</span>
          <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  );
}
