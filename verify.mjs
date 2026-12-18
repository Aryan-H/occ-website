import { readFileSync, existsSync, globSync } from "node:fs";
import assert from "node:assert/strict";
const base = process.env.SITE_BASE || "/";
const pages = globSync("dist/**/index.html");
assert.equal(pages.length, 16);
for (const file of pages) {
  const html = readFileSync(file, "utf8");
  assert(html.includes(file.includes("/bn/") ? 'lang="bn"' : 'lang="en"'));
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    assert(url.startsWith(base), url);
    const [path, fragment] = url.slice(base.length).split("#");
    const target =
      "dist/" + path + (!path || path.endsWith("/") ? "index.html" : "");
    assert(existsSync(target), file + " links to missing " + target);
    if (fragment)
      assert(
        readFileSync(target, "utf8").includes('id="' + fragment + '"'),
        url,
      );
  }
}
const event = JSON.parse(readFileSync("src/content/event.json", "utf8"));
const ics = readFileSync("dist/mela.ics", "utf8");
for (const key of ["start", "end"]) {
  const stamp =
    new Date(event[key]).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  assert(ics.includes("DT" + key.toUpperCase() + ":" + stamp));
}
console.log(
  "Verified 16 pages, internal links, assets, anchor targets and calendar times at " +
    base,
);
