export type Picture = { src: string; caption: string; width: number; height: number };
export type Clip = { src: string; caption: string; poster: string; subtitles?: string };
export type Project = {
  id: string;
  title: string;
  kind: "AI & ML" | "Web Development";
  year: string;
  date: string;
  summary: string;
  problem: string;
  approach: string;
  contribution: string;
  outcome: string[];
  results?: { model: string; accuracy: string }[];
  evaluation?: string[];
  stack: string[];
  links: { label: string; href: string }[];
  featured: boolean;
  preview: string;
  screenshots?: Picture[];
  team?: string;
  duration?: string;
  role?: string;
  context: string;
  sourcePrivate?: boolean;
  video?: Clip;
  demo?: { url: string; title: string };
};

export const projects: Project[] = [
  {
    id: "neural-machine-translation",
    title: "German-to-English Neural Machine Translation",
    kind: "AI & ML",
    year: "2026",
    date: "2026",
    featured: true,
    context: "Academic team project",
    team: "2 members",
    summary: "Tested four LSTM and GRU seq2seq setups (with and without attention) on German-to-English translation, plus a small Streamlit app to compare outputs.",
    problem: "Fixed-vector encoders struggle when sentences get longer or word order shifts across languages. We wanted to see how much additive attention actually helps small recurrent models.",
    approach: "Two of us trained four LSTM and GRU sequence-to-sequence models on Multi30k, with and without Bahdanau attention, then scored all four on 1,000 held-out sentence pairs using BLEU and chrF.",
    contribution: "Split the work across our two-member team — comparing the recurrent setups, running evaluation checks, and putting the results together.",
    outcome: [
      "LSTM with Bahdanau attention came out on top at 31.11 BLEU and 50.86 chrF on the 1,000 held-out sentence pairs, and we built a Streamlit demo to inspect translations side by side.",
      "Those scores only reflect Multi30k. With a closed training vocabulary, unfamiliar words still trip it up."
    ],
    stack: [
      "Python",
      "TensorFlow",
      "Keras",
      "Hugging Face Datasets",
      "SacreBLEU",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Streamlit",
      "LSTM",
      "GRU",
      "Bahdanau Attention"
    ],
    evaluation: [
      "BLEU",
      "chrF",
      "Multi30k"
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/subham007ai/German-to-english-translator"
      }
    ],
    preview: "/projects/neural-machine-translation/overview.png",
    screenshots: [
      {
        src: "/projects/neural-machine-translation/bleu_chrf_comparison.png",
        width: 4170,
        height: 1485,
        caption: "BLEU & chrF comparison across 1,000 Multi30k test sentences — LSTM + Attention leads at 31.11 BLEU and 50.86 chrF"
      },
      {
        src: "/projects/neural-machine-translation/lstm_attention_heatmap.png",
        width: 2778,
        height: 1465,
        caption: "LSTM + Bahdanau attention alignment for \"Vier schwarze Männer sitzen auf den Stufen einer Kirche.\""
      },
      {
        src: "/projects/neural-machine-translation/gru_attention_heatmap.png",
        width: 2778,
        height: 1465,
        caption: "GRU + Bahdanau attention alignment on the same German test sentence"
      },
      {
        src: "/projects/neural-machine-translation/all_models_loss_curves.png",
        width: 4170,
        height: 2955,
        caption: "Training and validation loss curves across all four seq2seq variants"
      },
      {
        src: "/projects/neural-machine-translation/model_parameter_comparison.png",
        width: 2969,
        height: 1466,
        caption: "Model parameter footprints — from 12.32M (GRU) to 16.56M (LSTM + Attention)"
      },
      {
        src: "/projects/neural-machine-translation/model_time_comparison.png",
        width: 3270,
        height: 1466,
        caption: "Training time vs. 1,000-sentence inference latency across all four setups"
      }
    ]
  },
  {
    id: "face-mask-detection",
    title: "Real-Time Face Mask Detection",
    kind: "AI & ML",
    year: "2026",
    date: "May 2026",
    featured: true,
    context: "Academic team project",
    team: "4 members",
    role: "Data preprocessing and exploratory data analysis",
    summary: "Benchmarked EfficientNetB0, MobileNetV2, and ResNet50 on mask classification and wired the winner into a lightweight CPU webcam stream using OpenCV and Flask.",
    problem: "Heavy vision models look great in benchmarks until you try running them on a normal laptop CPU. We wanted to compare accuracy against weight size and build something usable on a regular webcam.",
    approach: "Our four-member team put together a balanced dataset and tested three transfer-learning CNNs (EfficientNetB0, MobileNetV2, and ResNet50) on a held-out test set of 1,726 images (863 per class).",
    contribution: "I handled dataset curation, exploratory data analysis, class balance checks, preprocessing, and data generators. Other team members handled model training, comparisons, and the Flask webcam app.",
    outcome: [
      "We picked EfficientNetB0 for the live demo — it hit 100% on our test split at ~49 MB, whereas ResNet50 weighed ~283 MB and MobileNetV2 came in lighter at ~27 MB.",
      "The Flask stream ran at approximately 30 FPS webcam video streaming on the tested CPU using async inference and frame skipping — meaning smooth video, not a fresh prediction on every single frame.",
      "That 100% score is strictly on our held-out test set; real-world lighting and camera angles are always noisier."
    ],
    results: [
      {
        model: "EfficientNetB0",
        accuracy: "100%"
      },
      {
        model: "MobileNetV2",
        accuracy: "99.59%"
      },
      {
        model: "ResNet50",
        accuracy: "99.54%"
      }
    ],
    stack: [
      "Python",
      "TensorFlow",
      "Keras",
      "OpenCV",
      "Flask",
      "Pandas",
      "NumPy",
      "Computer Vision",
      "EDA",
      "Transfer Learning",
      "EfficientNetB0",
      "MobileNetV2",
      "ResNet50"
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/subham007ai/Face-Mask-detection"
      }
    ],
    preview: "/projects/face-mask-detection/overview.png",
    screenshots: [
      {
        src: "/projects/face-mask-detection/eda_sample_grid.webp",
        width: 992,
        height: 885,
        caption: "Training and test samples from both classes"
      },
      {
        src: "/projects/face-mask-detection/radar_chart.webp",
        width: 1571,
        height: 1355,
        caption: "Model comparison across five reported metrics"
      },
      {
        src: "/projects/face-mask-detection/roc_curve_comparison.webp",
        width: 2572,
        height: 2100,
        caption: "ROC curves on the held-out test set"
      },
      {
        src: "/projects/face-mask-detection/pr_curve_comparison.webp",
        width: 2539,
        height: 2100,
        caption: "Precision–recall curves on the held-out test set"
      },
      {
        src: "/projects/face-mask-detection/metrics_heatmap.webp",
        width: 1982,
        height: 877,
        caption: "Reported classification metrics by model"
      }
    ]
  },
  {
    id: "oisff",
    title: "Odisha International Short Film Festival",
    kind: "Web Development",
    year: "2026",
    date: "2026",
    featured: true,
    context: "Web development internship",
    role: "Web Developer — Design & Development",
    duration: "Six weeks",
    summary: "Built the official website for the Odisha International Short Film Festival during a six-week internship.",
    problem: "The festival needed one clean place for filmmakers and attendees to check schedules, film categories, and submit entries — with a visual tone rooted in Odisha.",
    approach: "Built eight responsive sections in Next.js, React, TypeScript, and Tailwind CSS — covering festival details, program tracks, categories, a countdown, and entry forms.",
    contribution: "Owned the frontend design and build over a six-week internship, from layout structure to responsive interactions.",
    outcome: [
      "Shipped and launched the live festival site on schedule during the six-week internship."
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Responsive Design"
    ],
    links: [
      {
        label: "Live website",
        href: "https://www.odishafilmsociety.in/"
      }
    ],
    preview: "/projects/oisff/site-hero.webp",
    screenshots: [
      {
        src: "/projects/oisff/site-hero.webp",
        width: 1600,
        height: 1000,
        caption: "Live site · Hero section with countdown and festival branding"
      },
      {
        src: "/projects/oisff/site-about.webp",
        width: 1600,
        height: 1000,
        caption: "About · Mission grid and festival initiatives"
      },
      {
        src: "/projects/oisff/site-mid.webp",
        width: 1600,
        height: 1000,
        caption: "Programs · Community cinema, workshops, and feature-film incubator"
      },
      {
        src: "/projects/oisff/site-categories.webp",
        width: 1600,
        height: 1000,
        caption: "Submissions · Category directory and entry forms"
      }
    ]
  },
  {
    id: "sitora",
    title: "Sitora — Creative Agency Website",
    kind: "Web Development",
    year: "2026",
    date: "June 2026",
    featured: false,
    context: "Independent web development project",
    role: "Web Developer",
    summary: "An independent agency site with scroll-reactive sections, custom SVG artwork, and a live scope & cost calculator.",
    problem: "Most agency sites are static brochures. I wanted to build one with tactile motion and a practical estimator clients can actually play with before reaching out.",
    approach: "Built with Next.js, React, and Tailwind CSS — pairing Framer Motion and Lenis smooth scroll with an interactive scope estimator, currency switch, and Zod-validated inquiry form.",
    contribution: "Designed and built the entire frontend and estimator logic myself as an independent project.",
    outcome: [
      "Shipped a fast, responsive showcase with an interactive pricing flow."
    ],
    stack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS 3",
      "Framer Motion",
      "Lenis",
      "Zod",
      "React Hook Form"
    ],
    links: [
      {
        label: "Live website",
        href: "https://websiteagencydesign.vercel.app/"
      },
      {
        label: "GitHub",
        href: "https://github.com/subham007ai/websiteagencydesign"
      }
    ],
    preview: "/projects/sitora/site-hero.webp",
    screenshots: [
      {
        src: "/projects/sitora/site-hero.webp",
        width: 1600,
        height: 1000,
        caption: "Live site — Hero section with kinetic reveals"
      },
      {
        src: "/projects/sitora/site-pricing.webp",
        width: 1600,
        height: 1000,
        caption: "Pricing — Interactive slider-driven cost calculator"
      },
      {
        src: "/projects/sitora/site-mid.webp",
        width: 1600,
        height: 1000,
        caption: "Selected work — Case study grid"
      }
    ]
  }
];
