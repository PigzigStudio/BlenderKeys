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

assert.match(html, /<meta http-equiv="refresh" content="0; url=\.\/lab\/">/i, "the root page must redirect to KeyHub Lab");
assert.match(html, /location\.replace\('\.\/lab\/' \+ location\.search \+ location\.hash\)/, "the redirect must preserve query and hash while keeping the Pages subpath relative");
const labStylesVersion = labHtml.match(/href="\.\/styles\.css\?v=(\d+)"/)?.[1];
assert.equal(labStylesVersion, "30", "Lab CSS must use cache-busted version 30");
assert.ok(labHtml.includes(`./app.js?v=${labStylesVersion}`), "Lab JavaScript must use the same cache-busted version");
assert.match(checker, /navigator\.serviceWorker\.register\(["']\.\/sw\.js["']/, "the refresh checker must register the service worker");
assert.match(checker, /cache:\s*["']no-store["']/, "version checks must bypass the browser HTTP cache");
assert.match(checker, /setInterval\(checkForUpdate/, "open tabs must periodically check for a new release");
assert.match(checker, /location\.replace/, "a newer release must trigger a cache-busted navigation");
assert.match(worker, /request\.mode\s*===\s*["']navigate["']/, "the worker must intercept document navigations");
assert.match(worker, /cache:\s*["']no-store["']/, "the worker must fetch app resources without stale HTTP cache entries");
assert.match(worker, /caches\.match/, "the worker must retain an offline fallback");

console.log("Cache refresh regression checks passed.");
