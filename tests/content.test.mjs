import test from "node:test";
import assert from "node:assert/strict";
import { projects } from "../content/projects.ts";
import { education, milestones } from "../content/journey.ts";
import { certs } from "../content/roadmap.ts";
import { fullStack, tools } from "../content/skills.ts";
import { profile } from "../content/profile.ts";
import { introduction, bio } from "../content/pages.ts";

test("approved projects retain their order and only three appear on the homepage", () => {
  const ids = ["neural-machine-translation", "face-mask-detection", "oisff", "sitora"];
  assert.deepEqual(projects.map(p => p.id), ids);
  assert.deepEqual(projects.filter(p => p.featured).map(p => p.id), ids.slice(0,3));
  assert.deepEqual(projects.map(p => p.links.length), [1,1,1,2]);
  assert.deepEqual(projects.map(p => p.stack.length), [12,13,5,8]);
  assert.ok(projects.every(p => p.year === "2026"));
  for (const m of milestones) {
    if (m.href?.startsWith("/work/")) assert.ok(ids.includes(m.href.slice(6)));
  }
});

test("team results and CPU streaming keep their evaluation context", () => {
  const [translation,mask] = projects;
  assert.match(translation.outcome[0], /31\.11 BLEU and 50\.86 chrF on the 1,000 held-out sentence pairs/);
  assert.equal(translation.team, "2 members");
  assert.equal(mask.team, "4 members");
  assert.deepEqual(mask.results.map(r => r.accuracy), ["100%", "99.59%", "99.54%"]);
  assert.match(mask.approach, /1,726 images/);
  assert.match(mask.outcome[1], /approximately 30 FPS webcam video streaming on the tested CPU/);
  assert.match(mask.contribution, /Other team members handled model training/);
});

test("academic records use the corrected marks and approved credentials", () => {
  assert.deepEqual(education[2].notes, ["Class 10, 2022 — 88%", "Class 12, 2024 — 66%"]);
  assert.equal(education[3].year, "2024–2028 (expected)");
  assert.equal(milestones.length, 6);
  assert.deepEqual(certs.map(c => c.name), ["Python Full Course","Learn HTML & CSS","AI Tools Workshop","Excel for Beginners"]);
});

test("the approved positioning and tool list are consistent", () => {
  assert.equal(profile.role, "AI/ML Developer");
  assert.equal(tools.length, 16);
  assert.ok(tools.every(name => fullStack.some(group => group.items.includes(name))));
  assert.doesNotMatch(JSON.stringify({profile,bio,introduction,projects,education,milestones,fullStack}), /Minskey|credo2|Upastithi|Riverbank|ShareRoom|Diabetes|Nalanda|Ideathon|semester|FastAPI|Docker|PyTorch|Node\.js|SQL/i);
});
