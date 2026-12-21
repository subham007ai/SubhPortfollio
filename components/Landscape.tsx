"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { playClick, playTick } from "@/lib/sound";

type VisionMode = "artwork" | "ascii" | "edges";

const GLYPHS = [" ", ".", ":", "-", "=", "+", "*", "#", "%", "@"];

export default function Landscape({ showMeta = false }: { showMeta?: boolean }) {
  const [mode, setMode] = useState<VisionMode>("artwork");
  const [playing, setPlaying] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pixelsRef = useRef<{
    w: number;
    h: number;
    luma: Float32Array;
    edges: Float32Array;
    r: Uint8ClampedArray;
    g: Uint8ClampedArray;
    b: Uint8ClampedArray;
  } | null>(null);
  const pointerRef = useRef({ x: 0.58, y: 0.44, active: false });

  useEffect(() => {
    const img = new window.Image();
    img.src = "/cover-ascii.jpg";
    img.onload = () => {
      const sampleW = 180;
      const sampleH = Math.round((img.height / img.width) * sampleW);
      const off = document.createElement("canvas");
      off.width = sampleW;
      off.height = sampleH;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.drawImage(img, 0, 0, sampleW, sampleH);
      const data = octx.getImageData(0, 0, sampleW, sampleH).data;
      const total = sampleW * sampleH;
      const luma = new Float32Array(total);
      const rArr = new Uint8ClampedArray(total);
      const gArr = new Uint8ClampedArray(total);
      const bArr = new Uint8ClampedArray(total);

      for (let i = 0; i < total; i++) {
        const idx = i * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        rArr[i] = r;
        gArr[i] = g;
        bArr[i] = b;
        luma[i] = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      }

      const edges = new Float32Array(total);
      for (let y = 1; y < sampleH - 1; y++) {
        for (let x = 1; x < sampleW - 1; x++) {
          const i = y * sampleW + x;
          const gx =
            -luma[i - sampleW - 1] + luma[i - sampleW + 1]
            - 2 * luma[i - 1] + 2 * luma[i + 1]
            - luma[i + sampleW - 1] + luma[i + sampleW + 1];
          const gy =
            -luma[i - sampleW - 1] - 2 * luma[i - sampleW] - luma[i - sampleW + 1]
            + luma[i + sampleW - 1] + 2 * luma[i + sampleW] + luma[i + sampleW + 1];
          edges[i] = Math.min(1, Math.hypot(gx, gy) * 0.92);
        }
      }

      pixelsRef.current = { w: sampleW, h: sampleH, luma, edges, r: rArr, g: gArr, b: bArr };
      window.dispatchEvent(new Event("cover-pixels-ready"));
    };
  }, []);

  useEffect(() => {
    const box = containerRef.current;
    const canvas = canvasRef.current;
    if (!box || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let t = 0;

    function render(timeVal: number) {
      if (!box || !canvas || !ctx) return;
      const rect = box.getBoundingClientRect();
      width = Math.max(200, Math.round(rect.width));
      height = Math.max(120, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const pxData = pixelsRef.current;
      if (!pxData) return;

      const showFullOverlay = mode !== "artwork";
      const showLens = mode === "artwork" && pointerRef.current.active && !reduceMotion.matches;
      const sweepPhase = (timeVal * 0.14) % 1.4 - 0.2;

      if (!showFullOverlay && !showLens) {
        // Subtle ambient microclip sweep across the vertical lines when playing
        if (playing && !reduceMotion.matches) {
          const sx = sweepPhase * width;
          const grad = ctx.createLinearGradient(sx - 90, 0, sx + 90, 0);
          grad.addColorStop(0, "rgba(230, 180, 80, 0)");
          grad.addColorStop(0.5, "rgba(230, 180, 80, 0.12)");
          grad.addColorStop(1, "rgba(230, 180, 80, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, width, height);
        }
        return;
      }

      if (showFullOverlay) {
        ctx.fillStyle = "#060e10";
        ctx.fillRect(0, 0, width, height);
      } else if (showLens) {
        ctx.save();
        ctx.beginPath();
        const lx = pointerRef.current.x * width;
        const ly = pointerRef.current.y * height;
        const radius = Math.min(width, height) * 0.36;
        ctx.arc(lx, ly, radius, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = "rgba(6, 14, 16, 0.94)";
        ctx.fillRect(0, 0, width, height);
      }

      const imgAspect = pxData.w / pxData.h;
      const boxAspect = width / height;
      let drawW = width;
      let drawH = height;
      let drawX = 0;
      let drawY = 0;
      if (boxAspect > imgAspect) {
        drawW = width;
        drawH = width / imgAspect;
        drawY = (height - drawH) * 0.38;
      } else {
        drawH = height;
        drawW = height * imgAspect;
        drawX = (width - drawW) * 0.5;
      }

      const cellW = width < 540 ? 8 : 9;
      const cellH = width < 540 ? 11 : 12;
      const cols = Math.floor(width / cellW);
      const rows = Math.floor(height / cellH);

      ctx.font = `600 ${width < 540 ? 9.5 : 10.5}px var(--font-geist-mono), ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const useEdges = mode === "edges" || (showLens && mode === "artwork");

      for (let r = 0; r < rows; r++) {
        const cy = r * cellH + cellH * 0.5;
        const sy = Math.floor(((cy - drawY) / drawH) * pxData.h);
        if (sy < 0 || sy >= pxData.h) continue;

        for (let c = 0; c < cols; c++) {
          const cx = c * cellW + cellW * 0.5;
          const sx = Math.floor(((cx - drawX) / drawW) * pxData.w);
          if (sx < 0 || sx >= pxData.w) continue;

          const idx = sy * pxData.w + sx;
          const val = mode === "edges" ? pxData.edges[idx] : (useEdges ? Math.max(pxData.edges[idx] * 0.85, pxData.luma[idx] * 0.7) : pxData.luma[idx]);
          if (val < 0.08) continue;

          const glyph = GLYPHS[Math.min(GLYPHS.length - 1, Math.floor(val * (GLYPHS.length - 1)))];
          if (glyph === " ") continue;

          if (mode === "edges") {
            ctx.fillStyle = val > 0.52 ? "#e6b450" : "#e0743a";
            ctx.globalAlpha = Math.min(1, 0.35 + val * 0.65);
          } else {
            ctx.fillStyle = `rgb(${pxData.r[idx]}, ${pxData.g[idx]}, ${pxData.b[idx]})`;
            ctx.globalAlpha = 0.94;
          }
          ctx.fillText(glyph, cx, cy);
        }
      }

      if (showLens) {
        const lx = pointerRef.current.x * width;
        const ly = pointerRef.current.y * height;
        const radius = Math.min(width, height) * 0.36;
        ctx.restore();
        ctx.beginPath();
        ctx.arc(lx, ly, radius, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(230, 180, 80, 0.6)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    function step() {
      if (!playing || reduceMotion.matches || document.hidden) {
        raf = 0;
        return;
      }
      t += 0.016;
      render(t);
      raf = requestAnimationFrame(step);
    }

    function onPointerMove(e: PointerEvent) {
      if (e.pointerType !== "mouse" || !box || reduceMotion.matches) return;
      const rect = box.getBoundingClientRect();
      pointerRef.current = {
        x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
        y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
        active: true
      };
      if (mode === "artwork" && !playing) render(t);
    }

    function onPointerLeave() {
      pointerRef.current.active = false;
      if (mode === "artwork" && !playing) render(t);
    }

    const ro = new ResizeObserver(() => render(t));
    ro.observe(box);
    window.addEventListener("cover-pixels-ready", () => render(t));
    box.addEventListener("pointermove", onPointerMove);
    box.addEventListener("pointerleave", onPointerLeave);

    render(t);
    if (playing && !reduceMotion.matches) raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      box.removeEventListener("pointermove", onPointerMove);
      box.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [mode, playing]);

  return (
    <div className="cover-wrap" ref={containerRef}>
      <div className="cover-inner">
        <Image
          src="/cover-ascii.jpg"
          alt="Vertical ASCII-shaded classical architectural ruins and statue"
          fill
          priority
          sizes="(max-width: 860px) 96vw, 790px"
          className={mode === "artwork" ? "plate-img" : "plate-img plate-img-dim"}
        />
        <canvas ref={canvasRef} className="plate-canvas" aria-hidden="true" />
        <div className="cover-fade" aria-hidden="true" />
      </div>

      {showMeta && (
        <div className="cover-toolbar">
          <div className="plate-controls" role="group" aria-label="Vision lens mode">
            {(["artwork", "ascii", "edges"] as VisionMode[]).map(m => (
              <button
                key={m}
                type="button"
                className="plate-mode-btn pressable"
                aria-pressed={mode === m}
                onClick={() => {
                  playTick();
                  setMode(m);
                }}
              >
                {m === "artwork" ? "Artwork" : m === "ascii" ? "ASCII" : "Edges"}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="cover-play-btn pressable"
            aria-label={playing ? "Pause cover microclip" : "Play cover microclip"}
            aria-pressed={playing}
            onClick={() => {
              playClick();
              setPlaying(p => !p);
            }}
          >
            {playing ? <Pause size={12} /> : <Play size={12} />}
          </button>
        </div>
      )}
    </div>
  );
}
