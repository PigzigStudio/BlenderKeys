import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { shortcutText } from "../v2/core.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const app = fs.readFileSync(path.join(root, "v2/app.js"), "utf8");
const css = fs.readFileSync(path.join(root, "v2/styles.css"), "utf8");

assert.match(css, /\.category-index\{[^}]*position:\s*sticky/, "category navigation must remain reachable while scrolling");
assert.ok(app.includes("renderCategoryIndex([...groups.keys()])"), "category navigation must reflect visible result groups");
assert.ok(app.includes("b.dataset.category=category"), "category buttons must carry category identity");
assert.ok(app.includes("Object.keys(datasets[activeApp.id]).indexOf(category)"), "category targets must resolve by category identity");
assert.ok(app.includes("function copyToClipboard("), "copy must have a dedicated clipboard helper");
assert.ok(app.includes('document.execCommand("copy")'), "copy must provide a fallback when Clipboard API is unavailable");
assert.ok(app.includes('description=[item.description,item.description_thai]'), "copy must support command descriptions as well as shortcuts");
assert.equal(shortcutText({ shortcut: [{ key: "<img src='assets/icon/mouse.svg' alt='Mouse Left Click'>" }, { key: "Shift" }, { key: "+" }, { key: "A" }] }), "Mouse Left Click Shift + A", "mouse-action icons must copy as readable text");
assert.equal(shortcutText({ shortcut: [{ key: "Ctrl" }, { key: "+" }, { key: "7" }] }), "Ctrl + 7");
console.log("KeyHub V2 interaction regression checks passed.");
