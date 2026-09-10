"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

export default function NotFoundView() {
  const router = useRouter();
  const [canGoBack, setCanGoBack] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleBack = useCallback(() => {
    if (canGoBack) {
      router.back();
    } else {
      router.push("/");
    }
  }, [canGoBack, router]);

  useEffect(() => {
    // Check if the user navigated here from within the site/history
    if (typeof window !== "undefined" && window.history.length > 1) {
      setCanGoBack(true);
    }

    // Keyboard shortcut: Escape to return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleBack();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleBack]);


  // Spring physics conforming to platform-visual-standards
  const springStandard = {
    type: "spring" as const,
    stiffness: 340,
    damping: 24,
    mass: 1.0,
  };

  const springDrop = {
    type: "spring" as const,
    stiffness: 240,
    damping: 16,
    mass: 1.2,
  };

  return (
    <main
      role="main"
      aria-label="404 Page Not Found"
      className="relative min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-4 sm:px-6 select-none overflow-hidden"
    >
      <h1 className="sr-only">404 - Page Not Found</h1>

      {/* Typographic Numbers Grid */}
      <div
        className="flex flex-col items-center leading-none tracking-tight font-sans font-bold"
        style={{
          fontSize: "clamp(120px, 24vw, 320px)",
          color: "var(--fg)",
        }}
        aria-hidden="true"
      >
        {/* Top Row: Two 4s with center gap */}
        <div className="flex items-center justify-between w-[2.2em] max-w-full">
          <motion.span
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springStandard}
            className="inline-block"
          >
            4
          </motion.span>

          <motion.span
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springStandard, delay: 0.07 }}
            className="inline-block"
          >
            4
          </motion.span>
        </div>

        {/* Bottom Row: Displaced 0 dropped between the 4s */}
        <div className="flex justify-center -mt-[0.22em] relative z-10">
          <motion.div
            drag
            dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
            dragElastic={0.35}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -120, scale: 0.92 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...springDrop, delay: 0.16 }}
            className="inline-block cursor-grab active:cursor-grabbing touch-none select-none"
            title="Drag or nudge me"
          >
            0
          </motion.div>
        </div>
      </div>

      {/* Action / Navigation Flow */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className="mt-8 sm:mt-12 flex flex-col items-center gap-2"
      >
        <button
          onClick={handleBack}
          type="button"
          className="group relative inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-sm sm:text-base font-sans font-medium text-fg/80 hover:text-fg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-md"
        >
          <span className="relative">
            Go back
            <span
              className="absolute -bottom-0.5 left-0 w-0 h-px bg-fg/70 transition-all duration-200 group-hover:w-full group-focus-visible:w-full"
              aria-hidden="true"
            />
          </span>
        </button>

        <span className="text-[11px] dot-matrix tracking-wider text-muted/60 select-none">
          Press Esc to return
        </span>
      </motion.div>
    </main>
  );
}
