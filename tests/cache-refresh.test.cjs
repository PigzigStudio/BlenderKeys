const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const labHtml = fs.readFileSync(path.join(root, "lab/index.html"), "utf8");
const checkerPath = path.join(root, "assets/scripts/cache-refresh.js");
const workerPath = path.join(root, "sw.js");
assert.ok(fs.existsSync(checkerPath), "the automatic cache refresh checker must exist");
assert.ok(fs.existsSync(workerPath), "the cache-aware service worker must exist");
const checker = fs.readFileSync(checkerPath, "utf8");
const worker = fs.readFileSync(workerPath, "utf8");

assert.match(html, /<base href="\/BlenderKeys\/">/, "root must use the GitHub Pages project base URL");
assert.match(html, /<main class="main-panel">/, "root must serve the actual KeyHub interface");
assert.doesNotMatch(html, /http-equiv="refresh"|location\.replace\(['"]\.\/lab\//, "root must not redirect to /lab/");
assert.match(html, /href="\.\/lab\/styles\.css\?v=32"/, "root stylesheet must be cache-busted");
assert.match(html, /src="\.\/lab\/app\.js\?v=32"/, "root app module must be cache-busted");
assert.match(labHtml, /noindex,follow/, "/lab must remain a noindex compatibility route");
assert.match(labHtml, /location\.replace\("\.\.\/" \+ location\.search \+ location\.hash\)/, "/lab must redirect to root");
assert.match(checker, /navigator\.serviceWorker\.register\(["']\.\/sw\.js["']/, "the refresh checker must register the service worker");
assert.match(checker, /cache:\s*["']no-store["']/, "version checks must bypass the browser HTTP cache");
assert.match(checker, /setInterval\(checkForUpdate/, "open tabs must periodically check for a new release");
assert.match(checker, /location\.replace/, "a newer release must trigger a cache-busted navigation");
assert.match(worker, /request\.mode\s*===\s*["']navigate["']/, "the worker must intercept document navigations");
assert.match(worker, /cache:\s*["']no-store["']/, "the worker must fetch app resources without stale HTTP cache entries");
assert.match(worker, /caches\.match/, "the worker must retain an offline fallback");

console.log("Cache refresh regression checks passed.");
