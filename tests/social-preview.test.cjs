const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const canonical = "https://pigzigstudio.github.io/BlenderKeys/lab/";
const image = "https://pigzigstudio.github.io/BlenderKeys/assets/images/hero-abstract-orange.jpg";
const pages = [
  ["root", fs.readFileSync(path.join(root, "index.html"), "utf8")],
  ["lab", fs.readFileSync(path.join(root, "lab/index.html"), "utf8")]
];

for (const [name, html] of pages) {
  assert.match(html, /<link rel="canonical" href="https:\/\/pigzigstudio\.github\.io\/BlenderKeys\/lab\/">/, name + " canonical URL");
  for (const property of ["og:type", "og:site_name", "og:locale", "og:title", "og:description", "og:url", "og:image", "og:image:alt"]) {
    const count = [...html.matchAll(new RegExp('property="' + property + '"', "g"))].length;
    assert.equal(count, 1, name + " must define " + property + " exactly once");
  }
  assert.ok(html.includes('<meta property="og:url" content="' + canonical + '">'), name + " og:url must be canonical");
  assert.ok(html.includes('<meta property="og:image" content="' + image + '">'), name + " preview image must use the public absolute URL");
  assert.match(html, /<meta name="twitter:card" content="summary_large_image">/, name + " large social card");
  assert.doesNotMatch(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] || "", /[?&]fbclid=/i, name + " canonical URL must exclude tracking parameters");
}

console.log("Social preview metadata regression checks passed.");
