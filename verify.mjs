import { readFileSync, existsSync, globSync } from "node:fs";
import assert from "node:assert/strict";
const base = process.env.SITE_BASE || "/";
const event = JSON.parse(readFileSync("src/content/event.json", "utf8"));
const pages = globSync("dist/**/index.html");
assert.equal(pages.length, 16);
for (const file of pages) {
  const html = readFileSync(file, "utf8");
  assert(html.includes(file.includes("/bn/") ? 'lang="bn"' : 'lang="en"'));
  const contact = file.endsWith("/contact/index.html");
  assert.equal(html.includes(event.phone), contact, file);
  assert.equal(html.includes("tel:"), contact, file);
  const links = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  assert(links.includes(event.vendorForm), file);
  assert(!links.some((link) => link.endsWith("#vendors")), file);
  if (file.endsWith("/eid-mela/index.html")) {
    const section = html.split('id="vendors"')[1].split("</section>")[0];
    const buttons = [...section.matchAll(/href="([^"]+)"/g)];
    assert.equal(buttons.length, 2);
    assert.equal(buttons[0][1], event.vendorForm);
    assert.equal(buttons[1][1].split("?")[0], "mailto:" + event.email);
  }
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
