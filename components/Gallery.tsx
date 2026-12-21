"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo, type Variants } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Picture } from "@/content/projects";
import { ThreeDIconButton } from "./buttons/three-d-icon-button";
import { playCardFlip, playKeycap, playTick } from "@/lib/sound";

const DECK_SPRING = { type: "spring", stiffness: 360, damping: 28, mass: 0.8 } as const;

const cardVariants: Variants = {
  enter: (dir: number) => ({
    x: dir * 44,
    y: 10,
    scale: 0.95,
    opacity: 0,
    rotate: dir * 2.5
  }),
  exit: (dir: number) => ({
    x: -dir * 210,
    opacity: 0,
    scale: 0.92,
    rotate: -dir * 5,
    transition: { duration: 0.22, ease: [0.32, 0.72, 0, 1] }
  })
};

export default function Gallery({ items }: { items: Picture[]; compact?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const reduceMotion = useReducedMotion();

  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);

  if (!items.length) return null;

  const total = items.length;
  const current = items[active];
  const modalItem = lightboxIndex === null ? null : items[lightboxIndex];

  function go(delta: number) {
    if (total <= 1) return;
    playCardFlip(delta >= 0 ? 1 : -1);
    setDirection(delta >= 0 ? 1 : -1);
    setActive(i => (i + delta + total) % total);
  }

  function jumpTo(target: number) {
    if (target === active || total <= 1) return;
    playCardFlip(target > active ? 1 : -1);
    setDirection(target > active ? 1 : -1);
    setActive(target);
  }

  function stepModal(delta: number) {
    playTick();
    setLightboxIndex(i => ((i ?? 0) + delta + total) % total);
    setZoom(false);
    viewport.current?.scrollTo(0, 0);
  }

  function openLightbox(idx: number, opener?: HTMLButtonElement | null) {
    playKeycap(350);
    trigger.current = opener ?? null;
    setLightboxIndex(idx);
    setZoom(false);
    dialog.current?.showModal();
  }

  function handleDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (total <= 1) return;
    const swipedLeft = info.offset.x < -55 || info.velocity.x < -380;
    const swipedRight = info.offset.x > 55 || info.velocity.x > 380;
    if (swipedLeft) go(1);
    else if (swipedRight) go(-1);
  }

  // Visible stack layers from back to front (up to 3 cards)
  const visibleLayers = total === 1
    ? [0]
    : Array.from({ length: Math.min(3, total) }, (_, k) => Math.min(2, total - 1) - k);

  return (
    <div
      className="deck-gallery"
      tabIndex={total > 1 ? 0 : undefined}
      role={total > 1 ? "region" : undefined}
      aria-roledescription={total > 1 ? "carousel" : undefined}
      aria-label={total > 1 ? "Project screenshots stack" : undefined}
      onKeyDown={e => {
        if (total <= 1 || dialog.current?.open) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(-1);
        }
      }}
    >
      <div className={total > 1 ? "deck-stage" : "deck-stage deck-stage-single"}>
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          {visibleLayers.map(offset => {
            const idx = (active + offset) % total;
            const item = items[idx];
            const isFront = offset === 0;
            const tilt = offset === 0 ? 0 : offset === 1 ? 1.4 : -1.5;
            const isChart = /comparison|heatmap|loss_curves|radar_chart|eda_sample/i.test(item.src);

            return (
              <motion.div
                key={item.src}
                custom={direction}
                variants={cardVariants}
                className={isFront ? "deck-card deck-card-front" : "deck-card deck-card-back"}
                style={{ zIndex: 10 - offset }}
                initial={isFront && !reduceMotion ? "enter" : false}
                animate={{
                  x: 0,
                  y: offset * 11,
                  scale: 1 - offset * 0.038,
                  opacity: isFront ? 1 : offset === 1 ? 0.68 : 0.36,
                  rotate: tilt
                }}
                exit={isFront && !reduceMotion ? "exit" : { opacity: 0 }}
                transition={reduceMotion ? { duration: 0 } : DECK_SPRING}
                drag={isFront && total > 1 && !reduceMotion ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.45}
                onDragEnd={isFront ? handleDragEnd : undefined}
                whileDrag={isFront ? { scale: 0.985, cursor: "grabbing" } : undefined}
                onClick={!isFront && offset === 1 ? () => go(1) : undefined}
              >
                <div className={isChart ? "deck-frame deck-frame-chart" : "deck-frame"}>
                  <Image
                    src={item.src}
                    width={item.width}
                    height={item.height}
                    alt={isFront ? item.caption : ""}
                    loading="eager"
                    draggable={false}
                    sizes="(max-width: 860px) 94vw, 820px"
                  />
                  {isFront && (
                    <ThreeDIconButton
                      label={"Expand " + item.caption}
                      variant="solid"
                      className="deck-expand-btn"
                      onPointerDown={e => e.stopPropagation()}
                      onClick={e => {
                        e.stopPropagation();
                        openLightbox(idx, e.currentTarget);
                      }}
                    >
                      <Expand size={15} />
                    </ThreeDIconButton>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="deck-footer">
        <div className="deck-meta">
          <span className="deck-count tabular">
            {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <p className="deck-caption" aria-live="polite">
            {current.caption}
          </p>
        </div>

        {total > 1 && (
          <div className="deck-controls">
            <div className="deck-pips" aria-label="Choose slide">
              {items.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`Slide ${idx + 1}: ${item.caption}`}
                  aria-current={idx === active ? "true" : undefined}
                  className={idx === active ? "deck-pip deck-pip-active" : "deck-pip"}
                  onClick={() => jumpTo(idx)}
                />
              ))}
            </div>
            <div className="deck-nav-btns">
              <ThreeDIconButton
                label="Previous screenshot"
                variant="soft"
                onClick={() => go(-1)}
              >
                <ArrowLeft size={16} />
              </ThreeDIconButton>
              <ThreeDIconButton
                label="Next screenshot"
                variant="soft"
                onClick={() => go(1)}
              >
                <ArrowRight size={16} />
              </ThreeDIconButton>
            </div>
          </div>
        )}
      </div>

      <dialog
        ref={dialog}
        className="viewer"
        aria-label="Image viewer"
        onClose={() => { setLightboxIndex(null); trigger.current?.focus({ preventScroll: true }); }}
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}
        onKeyDown={event => {
          if (zoom && event.target === viewport.current) return;
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            stepModal(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className="viewer-bar">
          <button className="icon-action pressable" type="button" aria-label="Close viewer" onClick={() => dialog.current?.close()}>
            <X size={20} />
          </button>
          <button
            className="icon-action pressable"
            type="button"
            aria-label={zoom ? "Fit image" : "Zoom in"}
            onClick={() => {
              setZoom(!zoom);
              viewport.current?.scrollTo(0, 0);
              if (!zoom) viewport.current?.focus({ preventScroll: true });
            }}
          >
            {zoom ? <ZoomOut size={19} /> : <ZoomIn size={19} />}
          </button>
          {total > 1 && (
            <>
              <button type="button" aria-label="Previous image" className="icon-action pressable" onClick={() => stepModal(-1)}>
                <ArrowLeft size={19} />
              </button>
              <span>{(lightboxIndex ?? 0) + 1} / {total}</span>
              <button type="button" aria-label="Next image" className="icon-action pressable" onClick={() => stepModal(1)}>
                <ArrowRight size={19} />
              </button>
            </>
          )}
        </div>
        <div
          ref={viewport}
          className="viewer-body"
          data-zoom={zoom}
          tabIndex={zoom ? 0 : -1}
          role="region"
          aria-label={zoom ? "Zoomed image. Scroll to pan." : "Image"}
        >
          {modalItem && (
            <Image
              src={modalItem.src}
              width={modalItem.width}
              height={modalItem.height}
              alt={modalItem.caption}
              key={modalItem.src}
              unoptimized
              loading="eager"
            />
          )}
        </div>
        <p aria-live="polite">{modalItem?.caption}</p>
      </dialog>
    </div>
  );
}
