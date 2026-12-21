// The same small line drawing appears on the page headings and in the sketchbook.
export default function Ridges({ seed = 1, height = 68 }: { seed?: number; height?: number }) {
  const outline = (n: number) => {
    const points = Array.from({ length: 101 }, (_, i) => {
      const x = i * 4;
      const t = i / 100;
      const a = (x + seed * 73 - n * .85);
      const ridge = .6 + .19 * Math.sin(a / 39) + .13 * Math.cos(a / 17) + .07 * Math.sin(a / 6)
        + .04 * Math.cos(a * 2.51) + .023 * Math.sin(a * .47);
      const slope = Math.pow(Math.sin(Math.PI * t), .55);
      return x + "," + (123 - slope * (height * ridge + 18) * (1 - n / 23)).toFixed(1);
    });
    return "M" + points.join("L");
  };
  return (
    <svg aria-hidden="true" className="ridges" viewBox="0 0 400 132" fill="none">
      <circle cx="268" cy="42" r="27" className="celestial" />
      <path d="M119 31q7 1 9 5 4-6 11-7m11-9q5 0 8 3 2-4 8-5m-5 24q4 0 6 3 2-4 7-4" stroke="currentColor" strokeWidth="1.6" />
      <path d={outline(0) + "Z"} fill="var(--paper,var(--bg))" />
      <g stroke="var(--accent)" strokeWidth="1.05" strokeLinejoin="round">
        {Array.from({ length: 23 }, (_, n) => <path key={n} opacity={.95 - n * .018} d={outline(n)} />)}
      </g>
    </svg>
  );
}
