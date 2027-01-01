const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const source = fs.readFileSync(path.join(root, "assets/scripts/clean-tracking-params.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const legacy = fs.readFileSync(path.join(root, "lab/index.html"), "utf8");

function clean(href) {
  const calls = [];
  const window = { location: { href }, history: { state: { keep: true }, replaceState: (...args) => calls.push(args) } };
  vm.runInNewContext(source, { window, URL });
  return calls;
}

assert.deepEqual(clean("https://example.test/BlenderKeys/?fbclid=abc&_aem=facebook-share&utm_source=facebook&view=lab#top")[0],
  [{ keep: true }, "", "/BlenderKeys/?view=lab#top"]);
assert.deepEqual(clean("https://example.test/BlenderKeys/?view=lab&category=tools#top"), []);
assert.deepEqual(clean("https://example.test/BlenderKeys/?MIBEXTID=share&GCLID=abc")[0].slice(2), ["/BlenderKeys/"]);
assert.match(html, /assets\/scripts\/clean-tracking-params\.js/);
assert.match(legacy, /assets\/scripts\/clean-tracking-params\.js/);
assert.match(legacy, /location\.replace\("\.\.\/" \+ location\.search \+ location\.hash\)/);

console.log("Facebook and campaign tracking parameter cleanup checks passed.");
