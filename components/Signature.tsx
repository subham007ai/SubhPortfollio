"use client";

import { useEffect, useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import opentype from "opentype.js";

interface SignatureProps {
  /** Text to generate signature for */
  text?: string;
  /** Color of the signature path */
  color?: string;
  /** Font size of the signature */
  fontSize?: number;
  /** Animation duration in seconds */
  duration?: number;
  /** Delay before animation starts in seconds */
  delay?: number;
  /** Additional CSS classes */
  className?: string;
  /** Only animate when in view */
  inView?: boolean;
  /** Only animate once */
  once?: boolean;
  /** Custom font URL to load */
  fontUrl?: string;
}

export function Signature({
  text = "Subham",
  color = "currentColor",
  fontSize = 30,
  duration = 0.85,
  delay = 0,
  className,
  inView = false,
  once = true,
  fontUrl,
}: SignatureProps) {
  const [paths, setPaths] = useState<string[]>([]);
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number }>({
    x: 0,
    y: 0,
    w: Math.round(text.length * fontSize * 0.56),
    h: Math.round(fontSize * 1.2)
  });
  const maskId = `signature-reveal-${useId().replace(/:/g, "")}`;
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        let font;
        const fontPaths = fontUrl
          ? [fontUrl]
          : ["/CaveatSignature.woff", "/LastoriaBoldRegular.otf"];

        for (const path of fontPaths) {
          try {
            const res = await fetch(path);
            if (!res.ok) continue;
            const buf = await res.arrayBuffer();
            font = opentype.parse(buf);
            if (font) break;
          } catch {
            // Try next path
          }
        }

        if (!font || cancelled) return;

        let x = 0;
        const baseline = fontSize;
        const newPaths: string[] = [];
        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;

        for (const char of text) {
          const glyph = font.charToGlyph(char);
          const path = glyph.getPath(x, baseline, fontSize);
          const bb = path.getBoundingBox();
          if (bb.x2 > bb.x1 && bb.y2 > bb.y1) {
            minX = Math.min(minX, bb.x1);
            minY = Math.min(minY, bb.y1);
            maxX = Math.max(maxX, bb.x2);
            maxY = Math.max(maxY, bb.y2);
          }
          newPaths.push(path.toPathData(2));

          const advanceWidth = glyph.advanceWidth ?? font.unitsPerEm;
          x += advanceWidth * (fontSize / font.unitsPerEm);
        }

        if (!cancelled && Number.isFinite(minX)) {
          const pad = 4;
          setPaths(newPaths);
          setBox({
            x: Math.floor(minX - pad),
            y: Math.floor(minY - pad),
            w: Math.ceil(maxX - minX + pad * 2),
            h: Math.ceil(maxY - minY + pad * 2)
          });
        }
      } catch (error) {
        console.error("Signature component font load error:", error);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [text, fontSize, fontUrl]);

  const variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1 },
  };

  if (!paths.length) {
    return (
      <span
        className={className}
        style={{
          display: "inline-flex",
          alignItems: "center",
          height: box.h,
          fontFamily: "var(--font-serif)",
          fontStyle: "italic",
          fontSize: Math.round(fontSize * 0.95),
          color,
          lineHeight: 1
        }}
      >
        {text}
      </span>
    );
  }

  return (
    <motion.svg
      key={paths.length}
      width={box.w}
      height={box.h}
      viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
      fill="none"
      className={["signature-svg", className].filter(Boolean).join(" ")}
      initial={reduceMotion ? "visible" : "hidden"}
      whileInView={inView ? "visible" : undefined}
      animate={inView ? undefined : "visible"}
      viewport={{ once }}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          {paths.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              stroke="white"
              strokeWidth={fontSize * 0.34}
              fill="none"
              variants={variants}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      pathLength: {
                        delay: delay + i * 0.1,
                        duration,
                        ease: "easeOut",
                      },
                      opacity: {
                        delay: delay + i * 0.1 + 0.01,
                        duration: 0.01,
                      },
                    }
              }
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </mask>
      </defs>

      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={color}
          strokeOpacity={0.35}
          strokeWidth={0.75}
          fill="none"
          variants={variants}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  pathLength: {
                    delay: delay + i * 0.1,
                    duration,
                    ease: "easeOut",
                  },
                  opacity: {
                    delay: delay + i * 0.1 + 0.01,
                    duration: 0.01,
                  },
                }
          }
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}

      <g mask={`url(#${maskId})`}>
        {paths.map((d, i) => (
          <path key={i} d={d} fill={color} />
        ))}
      </g>
    </motion.svg>
  );
}
