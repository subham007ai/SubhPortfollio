"use client";

import { useState } from "react";
import { playTick } from "@/lib/sound";

const nmtArchitectures = [
  {
    id: "lstm-attn",
    label: "LSTM + Bahdanau Attention",
    status: "Best reported",
    summary: "31.11 BLEU · 50.86 chrF · 16.56M params on 1,000 held-out Multi30k sentence pairs.",
    note: "Additive attention lets the decoder re-weight German source states at every output step, cutting validation loss to ~2.22 and doubling BLEU over non-attention baselines."
  },
  {
    id: "gru-attn",
    label: "GRU + Bahdanau Attention",
    status: "Runner-up",
    summary: "28.54 BLEU · 48.13 chrF · 16.30M params across 8 training epochs.",
    note: "Converges fastest among attention variants with fewer recurrent gates, landing within 2.57 BLEU of LSTM + Attention."
  },
  {
    id: "lstm-base",
    label: "LSTM (No Attention)",
    status: "Baseline",
    summary: "15.62 BLEU · 34.65 chrF · 12.59M params across 14 epochs.",
    note: "Compresses the full German sentence into one fixed hidden vector, making word alignment harder on longer phrases."
  },
  {
    id: "gru-base",
    label: "GRU (No Attention)",
    status: "Baseline",
    summary: "13.82 BLEU · 32.81 chrF · 12.32M params · fastest inference.",
    note: "Smallest parameter count and fastest 1,000-sentence decoding (~232s), but weakest translation fidelity without dynamic alignment."
  }
];

const sourceTokens = ["Ein", "kleiner", "Hund", "läuft", "im", "Park"];
const targetTokens = [
  { word: "A", weights: [0.85, 0.1, 0.03, 0.01, 0.01, 0.0] },
  { word: "small", weights: [0.08, 0.84, 0.06, 0.01, 0.01, 0.0] },
  { word: "dog", weights: [0.04, 0.08, 0.86, 0.01, 0.01, 0.0] },
  { word: "runs", weights: [0.01, 0.02, 0.06, 0.84, 0.05, 0.02] },
  { word: "in", weights: [0.0, 0.01, 0.02, 0.07, 0.82, 0.08] },
  { word: "the", weights: [0.02, 0.01, 0.01, 0.03, 0.65, 0.28] },
  { word: "park", weights: [0.0, 0.0, 0.02, 0.04, 0.12, 0.82] }
];

const visionModels = [
  {
    id: "efficientnet",
    name: "EfficientNetB0",
    badge: "Selected for demo",
    accuracy: "100%",
    accuracyNum: 100,
    sizeMb: 49,
    note: "Balanced observed test-set classification with a practical ~49 MB weight footprint for CPU deployment."
  },
  {
    id: "mobilenet",
    name: "MobileNetV2",
    badge: "Smallest weights",
    accuracy: "99.59%",
    accuracyNum: 99.59,
    sizeMb: 27,
    note: "Smallest documented weight file at approximately 27 MB while remaining close in test-set accuracy."
  },
  {
    id: "resnet",
    name: "ResNet50",
    badge: "Heaviest footprint",
    accuracy: "99.54%",
    accuracyNum: 99.54,
    sizeMb: 283,
    note: "Significantly larger (~283 MB) weight file without improving over EfficientNetB0 on the 1,726-image test set."
  }
];

export default function CaseStudyLab({ slug }: { slug: string }) {
  const [archId, setArchId] = useState(nmtArchitectures[0].id);
  const [tokenIdx, setTokenIdx] = useState(2);
  const [visionId, setVisionId] = useState(visionModels[0].id);

  if (slug === "neural-machine-translation") {
    const activeArch = nmtArchitectures.find(a => a.id === archId) ?? nmtArchitectures[0];
    const activeTarget = targetTokens[tokenIdx];

    return (
      <section className="ml-lab" aria-label="Interactive NMT architecture and attention explorer">
        <div className="ml-lab-head">
          <span className="dot-matrix">Interactive Lab · Sequence Alignment</span>
          <span className="ochre tabular ml-lab-metric">31.11 BLEU · 50.86 chrF</span>
        </div>

        <div className="ml-lab-grid">
          <div className="ml-lab-pane">
            <p className="ml-lab-label">Evaluated Architectures (Multi30k)</p>
            <div className="ml-lab-tabs" role="group" aria-label="Select NMT architecture">
              {nmtArchitectures.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className="ml-lab-tab pressable"
                  aria-pressed={archId === item.id}
                  onClick={() => { playTick(); setArchId(item.id); }}
                >
                  <span>{item.label}</span>
                  <span className="ml-lab-badge">{item.status}</span>
                </button>
              ))}
            </div>
            <div className="ml-lab-detail">
              <strong>{activeArch.summary}</strong>
              <p>{activeArch.note}</p>
            </div>
          </div>

          <div className="ml-lab-pane">
            <p className="ml-lab-label">Illustrative Bahdanau Soft Alignment (DE → EN)</p>
            <div className="attn-row">
              <span className="attn-tag">Target (EN)</span>
              <div className="attn-tokens" role="group" aria-label="Select target English token">
                {targetTokens.map((t, i) => (
                  <button
                    key={t.word + i}
                    type="button"
                    className="attn-btn pressable"
                    aria-pressed={tokenIdx === i}
                    onMouseEnter={() => setTokenIdx(i)}
                    onFocus={() => setTokenIdx(i)}
                    onClick={() => { playTick(); setTokenIdx(i); }}
                  >
                    {t.word}
                  </button>
                ))}
              </div>
            </div>
            <div className="attn-row">
              <span className="attn-tag">Source (DE)</span>
              <div className="attn-bars">
                {sourceTokens.map((tok, i) => {
                  const w = activeTarget.weights[i];
                  return (
                    <div key={tok} className="attn-cell">
                      <span className="attn-source">{tok}</span>
                      <div className="attn-bar-track" aria-hidden="true">
                        <div className="attn-bar-fill" style={{ width: `${Math.round(w * 100)}%` }} />
                      </div>
                      <span className="attn-weight tabular">{w.toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <p className="ml-lab-caption">
              Conceptual illustration showing how additive attention shifts weight across source tokens for each decoded word.
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (slug === "face-mask-detection") {
    const activeModel = visionModels.find(m => m.id === visionId) ?? visionModels[0];

    return (
      <section className="ml-lab" aria-label="Interactive model footprint and accuracy trade-off explorer">
        <div className="ml-lab-head">
          <span className="dot-matrix">Interactive Lab · Model Selection Trade-off</span>
          <span className="ochre tabular ml-lab-metric">1,726 Test Images · ~30 FPS Stream</span>
        </div>

        <div className="ml-lab-tabs-row" role="group" aria-label="Compare vision models">
          {visionModels.map(m => (
            <button
              key={m.id}
              type="button"
              className="ml-lab-tab pressable"
              aria-pressed={visionId === m.id}
              onClick={() => { playTick(); setVisionId(m.id); }}
            >
              <span>{m.name}</span>
              <span className="ml-lab-badge">{m.badge}</span>
            </button>
          ))}
        </div>

        <div className="vision-stats">
          <div className="vision-stat">
            <span className="dot-matrix">Held-out Test Accuracy</span>
            <strong className="tabular ochre">{activeModel.accuracy}</strong>
            <div className="score-track" aria-hidden="true">
              <div className="score-fill" style={{ width: `${activeModel.accuracyNum}%` }} />
            </div>
          </div>
          <div className="vision-stat">
            <span className="dot-matrix">Approx. Weight Size</span>
            <strong className="tabular">~{activeModel.sizeMb} MB</strong>
            <div className="score-track" aria-hidden="true">
              <div className="score-fill score-fill-ochre" style={{ width: `${Math.round((activeModel.sizeMb / 283) * 100)}%` }} />
            </div>
          </div>
        </div>
        <p className="ml-lab-caption">{activeModel.note}</p>
      </section>
    );
  }

  return null;
}
