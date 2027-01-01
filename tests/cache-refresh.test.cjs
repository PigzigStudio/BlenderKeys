const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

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
assert.match(html, /href="\.\/lab\/styles\.css\?v=34"/, "root stylesheet must be cache-busted");
assert.match(html, /src="\.\/lab\/app\.js\?v=34"/, "root app module must be cache-busted");
assert.match(html, /src="\.\/assets\/scripts\/cache-refresh\.js\?v=20270101-5"[^>]*data-app-version="20270101-5"/, "root must load the cache refresh checker with its release version");
assert.ok(html.indexOf("assets/scripts/cache-refresh.js") < html.indexOf("lab/app.js"), "cache refresh must load before the app module");
assert.match(labHtml, /noindex,follow/, "/lab must remain a noindex compatibility route");
assert.match(labHtml, /location\.replace\("\.\.\/" \+ location\.search \+ location\.hash\)/, "/lab must redirect to root");
assert.match(checker, /navigator\.serviceWorker\.register\(["']\.\/sw\.js["']/, "the refresh checker must register the service worker");
assert.match(checker, /cache:\s*["']no-store["']/, "version checks must bypass the browser HTTP cache");
assert.match(checker, /setInterval\(checkForUpdate/, "open tabs must periodically check for a new release");
assert.match(checker, /location\.replace/, "a newer release must trigger a cache-busted navigation");
assert.match(worker, /request\.mode\s*===\s*["']navigate["']/, "the worker must intercept document navigations");
assert.match(worker, /cache:\s*["']no-cache["']/, "the worker must revalidate app resources with conditional requests");
assert.match(worker, /cache\.match\(cacheRequest,\s*\{\s*ignoreSearch:\s*true\s*\}\)/, "offline lookup must ignore tracking query strings");
assert.match(worker, /cacheKeyUrl\.search\s*=\s*[""]/, "cached resources must use query-free canonical keys");
assert.match(worker, /keyhub-runtime-20270101-5/, "the runtime cache version must advance");
assert.match(worker, /const cachedResponse = await cachedPromise;\n\s*if \(cachedResponse\) return cachedResponse;/, "app code/data must be served from cache first for fast repeat loads");
const appSource = fs.readFileSync(path.join(root, "lab/app.js"), "utf8");
assert.match(appSource, /function resolveProjectAsset\(/, "module assets must resolve from the module URL");
assert.doesNotMatch(appSource, /src=\.\.\/assets\//, "app markup must not embed parent-relative paths under the /BlenderKeys/ base");

(async () => {
  const listeners = {};
  const entries = new Map();
  let offline = false;
  const cache = {
    async put(request, response) { entries.set(new URL(request.url).pathname, response); },
    async match(request, options) {
      assert.equal(options.ignoreSearch, true);
      return entries.get(new URL(request.url).pathname);
    },
  };
  const self = { location: { origin: "https://example.test" }, addEventListener: (name, fn) => { listeners[name] = fn; }, clients: { claim: async () => {} }, skipWaiting: async () => {} };
  vm.runInNewContext(worker, {
    self, URL, Request, Response, Headers, Date,
    caches: { open: async () => cache, keys: async () => [], delete: async () => true },
    fetch: async () => { if (offline) throw new Error("offline"); return new Response("cached homepage", { status: 200 }); },
  });
  async function request(url) {
    let responsePromise;
    listeners.fetch({ request: { url, method: "GET", mode: "navigate", headers: new Headers(), credentials: "same-origin" }, respondWith(value) { responsePromise = value; } });
    return responsePromise;
  }
  await request("https://example.test/BlenderKeys/?fbclid=first");
  assert.ok(entries.has("/BlenderKeys/"), "successful tracked navigation must be stored under a clean URL");
  offline = true;
  const fallback = await request("https://example.test/BlenderKeys/?fbclid=second&_aem=share");
  assert.equal(await fallback.text(), "cached homepage", "a different tracking query must use the cached homepage offline");
  console.log("Cache refresh regression checks passed, including tracked-query offline fallback.");
})().catch((error) => { console.error(error); process.exitCode = 1; });
