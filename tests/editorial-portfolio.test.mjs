import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const read = (file) => readFile(new URL("../" + file, import.meta.url), "utf8");

test("project membership and order come from content, not the homepage", async () => {
  const page = await read("app/page.tsx");
  const work = await read("components/FeaturedWork.tsx");
  assert.match(page, /<Hero \/>[\s\S]+<FeaturedWork \/>/);
  assert.doesNotMatch(page, /TechStack|GitHubActivity/);
  assert.match(work, /project\.featured/);
  assert.match(await read("components/ProjectGrid.tsx"), /"\/work\/" \+ project\.id/);
});

test("the profile shows the approved greeting and contact action", async () => {
  const hero = await read("components/Hero.tsx");
  assert.match(hero, /<h1.*profile\.headline/);
  assert.match(hero, /href="\/contact"/);
  assert.doesNotMatch(await read("components/SocialDock.tsx"), /instagram\.com\/?"/);
});

test("there is a single main landmark and a keyboard skip link", async () => {
  const shell = await read("app/layout.tsx");
  assert.match(shell, /href="#content"/);
  assert.match(shell, /<main id="content" tabIndex=\{-1\}>/);
  for (const path of ["app/page.tsx", "components/NotFoundView.tsx"]) {
    assert.doesNotMatch(await read(path), /<main\b|role="main"/);
  }
});

test("the primary navigation and sitemap include Journal and preserve old links", async () => {
  assert.match(await read("lib/routes.ts"), /href: "\/journal", label: "Journal"/);
  assert.match(await read("app/journal/page.tsx"), /title: "Journal — Subham Sarangi"/);
  const { default: config } = await import("../next.config.mjs");
  const redirects = await config.redirects();
  assert.ok(redirects.some(r => r.source === "/notes" && r.destination === "/journal" && r.permanent));
  const sitemap = await read("app/sitemap.ts");
  assert.match(sitemap, /routes\.map/);
  assert.match(sitemap, /projects\.map/);
  for (const path of ["lib/routes.ts", "app/robots.ts", "app/sitemap.ts", "app/layout.tsx"]) {
    assert.doesNotMatch(await read(path), /subhamsarangi\.vercel\.app/);
  }
});

test("cover and project preview files exist", async () => {
  const content = await read("content/projects.ts");
  const paths = Array.from(content.matchAll(/(?:cover|preview|src): "(\/projects\/[^"]+)"/g), match => match[1]);
  assert.ok(paths.length > 0);
  for (const path of [...paths, "/ridges-day.webp", "/ridges-night.webp"]) {
    await access(new URL("../public" + path, import.meta.url));
  }
});

test("no fabricated visitor telemetry or generic repository preview", async () => {
  assert.doesNotMatch(await read("components/Footer.tsx"), /Visitors:|Last visit:|ROUTES ·/);
  assert.doesNotMatch(await read("content/projects.ts"), /label: "Live Preview", href: "https:\/\/github\.com\/subham007ai"/);
});

test("missing pages retain the accessible go-back action", async () => {
  const view = await read("components/NotFoundView.tsx");
  assert.match(view, /Go back/);
  assert.match(view, /404 - Page Not Found/);
  assert.match(view, /handleBack/);
  assert.match(view, /Escape/);
});

test("the homepage and Contact offer the same downloadable PDF", async () => {
  const { profile } = await import("../content/profile.ts");
  const pdf = await readFile(new URL("../public" + profile.resume, import.meta.url));
  assert.equal(pdf.subarray(0,5).toString(), "%PDF-");
  for (const path of ["components/Hero.tsx", "app/contact/page.tsx"]) {
    const page = await read(path);
    assert.match(page, /href=\{profile\.resume\} download/);
    assert.doesNotMatch(page, /Resume%20request|Request my resume by email/i);
  }
});
