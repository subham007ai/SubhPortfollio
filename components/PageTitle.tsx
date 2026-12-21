import Ridges from "./Ridges";

export default function PageTitle({ title, subtitle, seed, eyebrow }: {
  title: string;
  subtitle: string;
  seed: number;
  eyebrow?: string;
}) {
  return (
    <div className="page-intro reveal">
      <div>
        {eyebrow && <span className="dot-matrix page-intro-eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <Ridges seed={seed} height={88} />
    </div>
  );
}
