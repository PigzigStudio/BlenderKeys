const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const scripts = fs.readFileSync(path.join(root, "assets/scripts/scripts.js"), "utf8");
const styles = fs.readFileSync(path.join(root, "assets/css/styles.css"), "utf8");

assert.match(styles, /\.keycap:hover,\s*\.keycap:focus-visible/, "each keyboard keycap must keep its own hover state");
assert.doesNotMatch(styles, /\.key-group:hover\s+\.mouse-icon/, "hovering one key must not highlight every mouse icon in the group");
assert.match(styles, /\.mouse-icon:hover\s*\{[^}]*transform:\s*translateY\(-3px\)\s*scale\(1\.1\)/s, "mouse action icons must highlight only when individually hovered");
assert.match(scripts, /image\.style\.pointerEvents\s*=\s*["']auto["']/, "mouse action icons must receive their own pointer events");

console.log("Independent key and mouse-icon hover regression checks passed.");
