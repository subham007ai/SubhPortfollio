# Subham Sarangi — Portfolio

![Subham Sarangi Portfolio](https://subh-portfollio.vercel.app/opengraph-image)

My personal portfolio and engineering notebook — built with **Next.js 14 (App Router)**, **TypeScript**, **Framer Motion**, and custom CSS. Focused on AI/ML projects, full-stack web builds, and short documentary work.

Live site: [subh-portfollio.vercel.app](https://subh-portfollio.vercel.app)

---

## Pages & Structure

- `/` — **Home**: Interactive cover banner (`Artwork`, `ASCII`, `Edges` live canvas modes), animated handwritten signature, bio, experience highlights, featured projects (desktop grid + swipeable mobile deck), interactive tool workbench, live GitHub activity matrix, certifications, and contact callout.
- `/work` & `/work/[slug]` — **Projects & Case Studies**: Filterable archive (`All`, `AI & ML`, `Web Development`) and deep-dive case studies featuring draggable 3D card-stack galleries, lightbox zoom, and interactive ML architecture/attention labs.
- `/about` — **About**: Background, engineering focus, interactive wave ridge toy, and personal notes.
- `/journey` — **Timeline**: Filterable academic history and project/internship milestones (2017–2028).
- `/journal` — **Journal**: Horizontal spring-animated carousel synced to my live YouTube RSS feed (`@by.subham`), plus upcoming written note pillars.
- `/resume` — **Resume**: Embedded interactive PDF viewer with direct download (`public/Subham_Sarangi.pdf`).
- `/contact` — **Contact**: Postcard-style mail sheet with one-click email copy, IST local clock, direct links, and resume download.

---

## Projects Included

1. **German-to-English Neural Machine Translation** — Compared LSTM and GRU seq2seq architectures (with and without Bahdanau attention) on Multi30k (`31.11 BLEU` / `50.86 chrF` on 1,000 held-out pairs), complete with loss curves, parameter/timing plots, attention heatmaps, an interactive alignment explorer, and [source repo](https://github.com/subham007ai/German-to-english-translator).
2. **Real-Time Face Mask Detection** — Four-member computer vision benchmark across `EfficientNetB0`, `MobileNetV2`, and `ResNet50` on `1,726` held-out images plus OpenCV/Flask webcam streaming (~30 FPS CPU display via async frame skipping).
3. **Odisha International Short Film Festival (OISFF)** — Official festival website designed and shipped during a six-week web development internship ([odishafilmsociety.in](https://www.odishafilmsociety.in/)).
4. **Sitora** — Creative agency site with custom SVG artwork and an interactive scope & cost estimator ([websiteagencydesign.vercel.app](https://websiteagencydesign.vercel.app/)).

---

## Key Details Built Into the Site

- **Morphing Scroll Header (`Nav.tsx`)**: Spans full viewport width at the top (`Subham` left, `Ctrl+K` / `Cmd+K` search + sound/theme toggles right) and springs smoothly into a centered `820px` frosted glass pill as you scroll.
- **Tactile Floating Dock (`TactileDock.tsx`)**: Neighbor-aware 3D floating navigation bar (`ThreeDIconButton`) across every route.
- **Handwritten SVG Signature (`Signature.tsx`)**: Renders glyph paths dynamically using `opentype.js` and animates strokes sequentially.
- **Procedural Web Audio Engine (`lib/sound.ts`)**: Synthesizes mechanical keycap presses, card-flip whooshes, two-note chimes, and theme-wipe sweeps directly via the Web Audio API (no external audio files), toggleable cleanly via header/mobile controls.
- **Live GitHub Contribution Matrix (`/api/github`)**: Fetches real contribution telemetry for `subham007ai` with `Pins` and `ASCII` (`· : + # @`) rendering modes, month filter pills, and streak calculations.
- **Live YouTube Carousel (`/api/youtube`)**: Pulls the latest uploads/reels from `@by.subham` into a swipeable Framer Motion deck linking directly to YouTube.
- **Vercel-Ready Visitor Counter (`/api/visits`)**: Supports `UPSTASH_REDIS_REST_URL` / `KV_REST_API_URL` in serverless production and falls back cleanly to local cache/temp storage during development.
- **Light & Dark Themes**: Persisted preference with View Transitions clip-path wipe from the toggle coordinates.

---

## Stack

- **Core**: Next.js 14.2, React 18, TypeScript 5.5
- **Styling & Motion**: Tailwind CSS 3, Framer Motion, Geist Sans & Mono, Instrument Serif, Caveat
- **Graphics & Icons**: Lucide React, `opentype.js`, HTML5 Canvas (ASCII/edge rendering)
- **Testing & Media Verification**: Node.js built-in test runner (`node --test`), ESLint, `sharp`

---

## Local Setup

```bash
git clone https://github.com/subham007ai/SubhPortfollio.git
cd SubhPortfollio
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

- `npm run dev` — Start development server on `0.0.0.0:3000`
- `npm test` — Run content, accessibility, link validation, and gallery image-dimension tests (`tests/*.test.mjs`)
- `npm run lint` — Run Next.js ESLint checks
- `npm run build` — Create production build
- `npm start` — Run production server

### Optional Vercel Environment Variables

To persist visitor metrics across serverless redeploys on Vercel, attach an Upstash Redis / Vercel KV store providing either:

- `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN`, or
- `KV_REST_API_URL` & `KV_REST_API_TOKEN`
