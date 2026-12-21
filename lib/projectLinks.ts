import type { Project } from "../content/projects";

export function webUrl(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return;
    return url;
  } catch { return; }
}

export function projectLinks(project: Pick<Project, "links" | "sourcePrivate">) {
  return project.links.flatMap(({ href, label }) => {
    const url = webUrl(href);
    if (!url) return [];
    const repository = /^(www\.)?(github\.com|gitlab\.com|bitbucket\.org)$/.test(url.hostname);
    const source = repository || /github|repo|source|code/i.test(label);
    if (source && project.sourcePrivate) return [];
    if (repository && url.pathname.split("/").filter(Boolean).length < 2) return [];
    return [{ href: url.href, source }];
  });
}
