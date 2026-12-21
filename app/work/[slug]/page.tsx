import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Github, Lock } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { projectLinks, webUrl } from "@/lib/projectLinks";
import Gallery from "@/components/Gallery";
import ArchiveLink from "@/components/ArchiveLink";
import { Demo, ProjectVideo } from "@/components/ProjectMedia";
import CaseStudyLab from "@/components/CaseStudyLab";

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.id }));
}

type Props = { params: { slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  const p = projects.find(x => x.id === params.slug);
  if (!p) return { title: "Not found — Subham Sarangi" };
  const title = `${p.title} — Subham Sarangi`;
  const images = [p.preview];
  return {
    title,
    description: p.summary,
    alternates: { canonical: "/work/" + p.id },
    openGraph: { title, description: p.summary, images },
    twitter: { card: "summary_large_image", title, description: p.summary, images }
  };
}

export default function CaseStudyPage({ params }: Props) {
  const index = projects.findIndex(p => p.id === params.slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const links = projectLinks(p);
  const details = [
    ["Type", p.context],
    ["Team", p.team],
    ["Role", p.role],
    ["Duration", p.duration]
  ].filter(([, value]) => value);
  const demo = p.demo && webUrl(p.demo.url);

  return (
    <article className="inside inset study">
      <div className="study-nav reveal">
        <Suspense fallback={<Link className="text-action" href="/work">All work</Link>}>
          <ArchiveLink category={p.kind} />
        </Suspense>
        <span className="study-nav-meta">{p.kind} · {p.date}</span>
      </div>

      <h1 className="reveal reveal-1">{p.title}</h1>
      <p className="lead reveal reveal-1">{p.summary}</p>

      {Boolean(links.length || p.sourcePrivate) && (
        <div className="study-links reveal reveal-2">
          {links.map(({ href, source }) => (
            <a
              key={href}
              className={(source ? "secondary-action" : "contact-action") + " pressable"}
              href={href}
              target="_blank"
              rel="noreferrer"
            >
              {source ? <><Github size={16} /><span>GitHub</span></> : <span>Live website</span>}
              <ArrowUpRight size={15} />
            </a>
          ))}
          {p.sourcePrivate && <span><Lock size={14} />Private source</span>}
        </div>
      )}

      <div className="study-cover-frame reveal reveal-2">
        <div className="study-cover">
          <Image src={p.preview} priority fill alt="" sizes="(max-width: 1240px) 94vw, 1120px" />
        </div>
      </div>

      <dl className="facts reveal reveal-3">
        {details.map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <CaseStudyLab slug={p.id} />

      <div className="story reveal reveal-3">
        <section>
          <h2>Problem</h2>
          <p>{p.problem}</p>
        </section>
        <section>
          <h2>Approach</h2>
          <p>{p.approach}</p>
        </section>
        <section>
          <h2>My contribution</h2>
          <p>{p.contribution}</p>
        </section>
        <section>
          <h2>Outcome</h2>
          <div>
            {p.results && (
              <div className="scores-card">
                <table className="scores">
                  <caption>Held-out test set · 1,726 images</caption>
                  <thead>
                    <tr>
                      <th scope="col">Model</th>
                      <th scope="col" className="score-bar-cell">Relative score</th>
                      <th scope="col">Accuracy</th>
                    </tr>
                  </thead>
                  <tbody>
                    {p.results.map(row => {
                      const pct = parseFloat(row.accuracy) || 0;
                      return (
                        <tr key={row.model}>
                          <th scope="row">{row.model}</th>
                          <td className="score-bar-cell">
                            <div className="score-track" aria-hidden="true">
                              <div className="score-fill" style={{ width: `${pct}%` }} />
                            </div>
                          </td>
                          <td>{row.accuracy}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
            {p.outcome.map(text => <p key={text}>{text}</p>)}
          </div>
        </section>
        <section>
          <h2>Technologies</h2>
          <ul className="tags">{p.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
        </section>
        {p.evaluation && (
          <section>
            <h2>Evaluation</h2>
            <p>{p.evaluation.join(" · ")}</p>
          </section>
        )}
      </div>

      {p.video && <ProjectVideo clip={p.video} />}
      {p.demo && demo && <Demo url={demo.href} title={p.demo.title} />}

      {!!p.screenshots?.length && (
        <section className="chapter">
          <h2>Project gallery</h2>
          <Gallery items={p.screenshots} />
        </section>
      )}

      {next && (
        <Link href={"/work/" + next.id} className="next-work pressable">
          <span>
            Next project
            <strong>{next.title}</strong>
          </span>
          <ArrowRight size={22} />
        </Link>
      )}
    </article>
  );
}
