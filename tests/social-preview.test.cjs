const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const canonical = "https://pigzigstudio.github.io/BlenderKeys/";
const image = canonical + "assets/images/hero-abstract-orange.jpg";
const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
const legacy = fs.readFileSync(path.join(root, "lab/index.html"), "utf8");

assert.match(home, /<base href="\/BlenderKeys\/">/);
assert.match(home, /<main class="main-panel">/);
assert.match(home, /id="view-landing"/);
assert.match(home, /id="view-lab"/);
assert.match(home, /href="\.\/lab\/styles\.css\?v=32"/);
assert.match(home, /src="\.\/lab\/app\.js\?v=32"/);
assert.doesNotMatch(home, /http-equiv="refresh"|location\.replace\(['"]\.\/lab\//);
assert.ok(home.includes('<link rel="canonical" href="' + canonical + '">'));
assert.ok(home.includes('<meta property="og:url" content="' + canonical + '">'));
assert.ok(home.includes('<meta property="og:image" content="' + image + '">'));
assert.doesNotMatch(home, /\.\.\/assets\//, "root page must not use parent-relative project assets");
for (const property of ["og:type", "og:site_name", "og:locale", "og:title", "og:description", "og:url", "og:image", "og:image:alt"]) {
  assert.equal([...home.matchAll(new RegExp('property="' + property + '"', "g"))].length, 1);
}
assert.match(home, /<meta name="twitter:card" content="summary_large_image">/);
assert.match(legacy, /noindex,follow/);
assert.match(legacy, /location\.replace\("\.\.\/" \+ location\.search \+ location\.hash\)/);
assert.doesNotMatch(legacy, /rel="canonical"|og:url/);

console.log("Root homepage and social preview regression checks passed.");
