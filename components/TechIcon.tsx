export function TechIcon({ name }: { name: string }) {
  const baseName = name.replace(/\s+\d+(?:\.\d+)*$/, "");
  const props = {
    width: 15,
    height: 15,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const
  };

  switch (baseName) {
    case "Python":
      return (
        <svg {...props}>
          <path d="M12 3c-3 0-4.5 1.3-4.5 3.5V9h5v1.2H6.2C4.2 10.2 3 11.7 3 14s1.2 3.8 3.2 3.8H8v-2.2c0-1.9 1.3-3.4 3.4-3.4h4.2c1.6 0 2.9-1.2 2.9-2.8V6.5C18.5 4.3 16 3 12 3Z" />
          <path d="M12 21c3 0 4.5-1.3 4.5-3.5V15h-5v-1.2h6.3c2 0 3.2-1.5 3.2-3.8s-1.2-3.8-3.2-3.8H16v2.2c0 1.9-1.3 3.4-3.4 3.4H8.4c-1.6 0-2.9 1.2-2.9 2.8v2.9C5.5 19.7 8 21 12 21Z" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 11.5h4.5M9.75 11.5V17" />
          <path d="M14.5 16.4c.5.4 1.2.6 1.9.6 1.1 0 1.8-.5 1.8-1.3 0-.8-.6-1.1-1.7-1.4-1-.3-1.7-.7-1.7-1.5 0-.8.8-1.4 1.9-1.4.7 0 1.3.2 1.7.5" />
        </svg>
      );
    case "JavaScript":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10.5 11v4.6c0 1-.6 1.5-1.6 1.5-.6 0-1.1-.2-1.4-.6" />
          <path d="M14 16.4c.5.4 1.1.6 1.8.6 1 0 1.7-.5 1.7-1.3 0-.8-.6-1.1-1.6-1.4-1-.3-1.6-.7-1.6-1.5 0-.8.7-1.4 1.8-1.4.6 0 1.2.2 1.6.5" />
        </svg>
      );
    case "HTML":
      return (
        <svg {...props}>
          <path d="M4 3l1.5 15.5L12 21l6.5-2.5L20 3H4Z" />
          <path d="M8.5 8h7l-.3 3H9l.3 3 2.7.9 2.7-.9.2-1.5" />
        </svg>
      );
    case "CSS":
      return (
        <svg {...props}>
          <path d="M4 3l1.5 15.5L12 21l6.5-2.5L20 3H4Z" />
          <path d="M8.5 8h7l-.5 6.5L12 15.5l-3-1" />
        </svg>
      );
    case "TensorFlow":
      return (
        <svg {...props}>
          <path d="M12 3L4 7.5v4l4-2.2V19l4 2.2V9.8l4-2.2v3.8l4-2.2V7.5L12 3Z" />
        </svg>
      );
    case "Keras":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8.5 7v10M15.5 7L9.5 12l6 5" />
        </svg>
      );
    case "scikit-learn":
      return (
        <svg {...props}>
          <circle cx="9.5" cy="14" r="5" />
          <circle cx="15.5" cy="9.5" r="4" />
        </svg>
      );
    case "OpenCV":
      return (
        <svg {...props}>
          <circle cx="12" cy="7" r="3" />
          <circle cx="7.5" cy="16" r="3" />
          <circle cx="16.5" cy="16" r="3" />
        </svg>
      );
    case "NumPy":
      return (
        <svg {...props}>
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="M8.5 15.5v-7l7 7v-7" />
        </svg>
      );
    case "Pandas":
      return (
        <svg {...props}>
          <path d="M7 4v7M7 15v5M12 7v10M17 4v5M17 13v7" />
        </svg>
      );
    case "Matplotlib":
    case "Seaborn":
      return (
        <svg {...props}>
          <path d="M4 19h16M4 19V5" />
          <path d="M7 15l4-5 3.5 2.5L19 7" />
        </svg>
      );
    case "React":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "Next.js":
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 15.5V8.5l7.5 9.5M15 8.5v4.5" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg {...props}>
          <path d="M7 10c1-2.5 2.7-3.5 5-3.5 3.2 0 3.7 2.5 5.2 2.8 1.1.2 2-.2 2.8-1.3-1 2.5-2.7 3.5-5 3.5-3.2 0-3.7-2.5-5.2-2.8-1.1-.2-2 .2-2.8 1.3Z" />
          <path d="M4 15.5c1-2.5 2.7-3.5 5-3.5 3.2 0 3.7 2.5 5.2 2.8 1.1.2 2-.2 2.8-1.3-1 2.5-2.7 3.5-5 3.5-3.2 0-3.7-2.5-5.2-2.8-1.1-.2-2 .2-2.8 1.3Z" />
        </svg>
      );
    case "Flask":
      return (
        <svg {...props}>
          <path d="M9 3h6M10 3v5l-4.5 9.5A2 2 0 0 0 7.3 20h9.4a2 2 0 0 0 1.8-2.5L14 8V3" />
          <path d="M7.5 15h9" />
        </svg>
      );
    case "Streamlit":
      return (
        <svg {...props}>
          <path d="M12 4l8 5-8 11L4 9l8-5Z" />
          <path d="M4 9l8 4 8-4" />
        </svg>
      );
    case "Framer Motion":
      return (
        <svg {...props}>
          <path d="M5 4h14v6H11L5 4ZM5 10h6l8 8H5v-8ZM5 18h6v3l-6-3Z" />
        </svg>
      );
    case "Lenis":
      return (
        <svg {...props}>
          <path d="M4 16c4-8 12-8 16 0" />
          <circle cx="12" cy="10" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Zod":
      return (
        <svg {...props}>
          <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3Z" />
          <path d="M6 12.5h12l-10 6h10" />
        </svg>
      );
    case "React Hook Form":
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8 9h8M8 13h5M8 17h3" />
        </svg>
      );
    case "Git":
      return (
        <svg {...props}>
          <circle cx="7" cy="6" r="2" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="11" r="2" />
          <path d="M7 8v8M9 6.5l6.5 3.5" />
        </svg>
      );
    case "GitHub":
      return (
        <svg {...props}>
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
        </svg>
      );
    case "VS Code":
      return (
        <svg {...props}>
          <path d="M16.5 3.5L20 5.2v13.6l-3.5 1.7-9-8.5 9-8.5Z" />
          <path d="M4 8.5l3.5 3.5L4 15.5" />
        </svg>
      );
    case "Jupyter":
      return (
        <svg {...props}>
          <ellipse cx="12" cy="12" rx="8.5" ry="4.5" transform="rotate(-18 12 12)" />
          <circle cx="6.5" cy="6.5" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="17.5" cy="17.5" r="1.3" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Vercel":
      return (
        <svg {...props}>
          <path d="M12 4l9 15H3L12 4Z" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}
