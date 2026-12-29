import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getAppStats, searchShortcuts, normalizeQuery } from "../v2/core.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => JSON.parse(fs.readFileSync(path.join(root, name), "utf8"));
const apps = read("assets/json/apps.json").apps;
const datasets = Object.fromEntries(await Promise.all(apps.map(async (app) => [
  app.id, read(app.dataset)
])));
assert.equal(apps.length, 8);
assert.deepEqual(apps.map((app) => app.id), ["blender", "coreldraw", "illustrator", "photoshop", "aftereffects", "premierepro", "autocad", "sketchup"]);
assert.equal(new Set(apps.map((app) => app.dataset)).size, 8);

const stats = getAppStats(apps, datasets);
assert.deepEqual(stats.map(({ id, categories, shortcuts }) => ({ id, categories, shortcuts })), [
  { id: "blender", categories: 41, shortcuts: 443 },
  { id: "coreldraw", categories: 15, shortcuts: 158 },
  { id: "illustrator", categories: 14, shortcuts: 261 },
  { id: "photoshop", categories: 13, shortcuts: 175 },
  { id: "aftereffects", categories: 9, shortcuts: 91 },
  { id: "premierepro", categories: 12, shortcuts: 193 },
  { id: "autocad", categories: 6, shortcuts: 130 },
  { id: "sketchup", categories: 11, shortcuts: 49 }
]);
assert.equal(stats.reduce((sum, app) => sum + app.shortcuts, 0), 1500);
assert.ok(searchShortcuts(apps, datasets, "push pull", "sketchup").some((result) => result.item.description === "Push/Pull"));
const clipping = searchShortcuts(apps, datasets, "clipping mask");
assert.equal(clipping.length, 3);
assert.ok(clipping.every((result) => ["illustrator", "photoshop"].includes(result.app.id)));

const thai = searchShortcuts(apps, datasets, "รูปหลายเหลี่ยม");
assert.ok(thai.some((result) => result.item.description === "Polygon Tool"));
const key = searchShortcuts(apps, datasets, "ctrl 7", "illustrator");
assert.equal(key.length, 2);
assert.equal(searchShortcuts(apps, datasets, "not-a-real-command").length, 0);
assert.equal(searchShortcuts(apps, datasets, "polygon", "blender").length, 0);
assert.equal(normalizeQuery("  CTRL   ＋  7 "), "ctrl + 7");
const html = fs.readFileSync(path.join(root, "v2/index.html"), "utf8");
assert.match(html, /href="\.\/styles\.css"/);
assert.match(html, /src="\.\/app\.js"/);
assert.match(html, /data-version="v2"/);
const appSource = fs.readFileSync(path.join(root, "v2/app.js"), "utf8");
assert.match(appSource, /\.\.\/assets\/json\/apps\.json/);
assert.match(appSource, /\.\.\/assets\/json/);
assert.doesNotMatch(appSource, /assets\/scripts\/scripts\.js/);
console.log("KeyHub V2 regression checks passed.");
console.log("Data totals:", stats.reduce((sum, app) => sum + app.shortcuts, 0));
