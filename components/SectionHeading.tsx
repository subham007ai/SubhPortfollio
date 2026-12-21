import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({ title, href, action, index }: {
  title: string;
  href: string;
  action: string;
  index?: string;
}) {
  return (
    <div className="section-line">
      <div className="section-line-title">
        {index && <span className="dot-matrix">{index}</span>}
        <h2>{title}</h2>
      </div>
      <Link href={href} className="pressable">
        <span>{action}</span>
        <ArrowRight size={15} />
      </Link>
    </div>
  );
}
