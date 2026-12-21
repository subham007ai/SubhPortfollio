import test from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import { projectLinks, webUrl } from "../lib/projectLinks.ts";
import { projects } from "../content/projects.ts";

test("private repositories never generate public links", () => {
  const links = [
    {label:"Live", href:"https://example.com/"},
    {label:"Source code", href:"https://example.com/source"},
    {label:"Preview", href:"https://github.com/example/demo"}
  ];
  assert.deepEqual(projectLinks({links, sourcePrivate:true}), [{href:"https://example.com/",source:false}]);
  assert.equal(projectLinks({links}).filter(l => l.source).length, 2);
});

test("preview URLs exclude unsupported protocols, credentials and repository profiles", () => {
  for (const url of ["", "/abc", "http://example.com", "data:text/html,test", "https://user:pass@example.com"]) {
    assert.equal(webUrl(url), undefined);
  }
  const links = [{label:"Live", href:"https://github.com/example/"}];
  assert.deepEqual(projectLinks({links}), []);
  for (const project of projects) {
    assert.equal(projectLinks(project).length, project.links.length);
  }
});

test("all gallery dimensions match the files, including charts and website captures", async () => {
  const items = projects.flatMap(p => p.screenshots ?? []);
  for (const item of items) {
    const { width, height } = await sharp("public" + item.src).metadata();
    assert.deepEqual([item.width,item.height], [width,height], item.src);
    assert.ok(item.caption);
  }
});

test("case-study paths are unique, readable URL segments", () => {
  const ids = projects.map(p => p.id);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
  assert.equal(new Set(ids).size, ids.length);
});
