const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (name) => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
const blender = read('assets/json/shortcuts.json');
const corel = read('assets/json/coreldraw.json');
const illustrator = read('assets/json/illustrator.json');
const apps = read('assets/json/apps.json').apps;
const count = (data) => Object.values(data).reduce((sum, items) => sum + items.filter((item) => item.description).length, 0);
const entry = (data, category, description) => data[category].find((item) => item.description === description);
const keys = (item) => item.shortcut.map((part) => part.key).join(' ');

for (const [name, data] of [['Blender', blender], ['CorelDRAW', corel], ['Illustrator', illustrator]]) {
  for (const [category, items] of Object.entries(data)) {
    for (const item of items.filter((row) => row.description)) {
      assert.ok(item.description_thai && item.description_thai.trim(), name + ': missing Thai description in ' + category + '/' + item.description);
      assert.ok(!/[?\uFFFD]/.test(item.description_thai), name + ': corrupted Thai description in ' + category + '/' + item.description);
      assert.ok(!/[?\uFFFD]/.test(item.note || ''), name + ': corrupted context note in ' + category + '/' + item.description);
      assert.ok(Array.isArray(item.shortcut) && item.shortcut.length, name + ': missing shortcut array in ' + category + '/' + item.description);
      assert.ok(item.shortcut.every((part) => typeof part.key === 'string' && part.key.length), name + ': invalid key token in ' + category + '/' + item.description);
    }
  }
}
assert.equal(Object.keys(blender).length, 41);
assert.equal(count(blender), 443);
assert.equal(Object.keys(corel).length, 14);
assert.equal(Object.keys(illustrator).length, 14);
assert.equal(count(corel), 157);
assert.equal(count(illustrator), 261);
assert.equal(keys(entry(corel, 'Drawing Tools', 'Polygon Tool')), 'Y');
assert.equal(keys(entry(corel, 'Drawing Tools', 'Spiral Tool')), 'A');
assert.equal(keys(entry(corel, 'Drawing Tools', 'LiveSketch Tool')), 'S');
assert.equal(keys(entry(corel, 'Drawing Tools', 'Smart Drawing Tool')), 'Shift + S');
assert.equal(keys(entry(corel, 'Drawing Tools', 'Pan Tool')), 'H');
assert.equal(keys(entry(illustrator, 'Selection & Object Management', 'Make a Clipping Mask')), 'Ctrl + 7');
assert.equal(keys(entry(illustrator, 'Selection & Object Management', 'Release a Clipping Mask')), 'Alt + Ctrl + 7');

assert.equal(apps.length, 4);
assert.deepEqual(new Set(apps.map((app) => app.id)), new Set(['blender', 'coreldraw', 'illustrator', 'photoshop']));
assert.equal(new Set(apps.map((app) => app.dataset)).size, 4, 'each app must keep an independent dataset');

assert.equal(keys(entry(blender, 'Navigation', 'Top View')), 'Numpad7');
assert.equal(keys(entry(blender, 'Navigation', 'Front View')), 'Numpad1');
assert.equal(keys(entry(blender, 'Navigation', 'Right View')), 'Numpad3');
assert.equal(keys(entry(blender, 'Navigation', 'Ortho View')), 'Numpad5');
assert.equal(keys(entry(blender, 'Navigation', 'Bottom View')), 'Ctrl + Numpad7');
assert.equal(keys(entry(blender, 'Navigation', 'Opposite View (Numpad 9)')), 'Numpad9');
assert.equal(keys(entry(blender, 'Navigation', 'Back / Left View')), 'Ctrl + Numpad1 / Ctrl + Numpad3');
assert.equal(keys(entry(blender, 'Navigation', 'Pan View (Numpad)')), 'Ctrl + Numpad2 / 4 / 6 / 8');
assert.equal(keys(entry(blender, 'Navigation', 'Zoom View (Numpad)')), 'NumpadPlus / NumpadMinus');
assert.ok(entry(blender, 'Navigation', 'Remove from Local View'));

assert.ok(entry(blender, 'Selection', 'Select Next Active'));
assert.equal(keys(entry(blender, 'Selection', 'Select Next Active')), 'Shift + Ctrl + NumpadPlus');
assert.ok(entry(blender, 'Selection', 'Select Previous Active'));
assert.equal(keys(entry(blender, 'Selection', 'Select Previous Active')), 'Shift + Ctrl + NumpadMinus');
assert.ok(keys(entry(blender, 'General', 'Repeat Last')).includes('Shift + R'));
assert.ok(keys(entry(blender, 'General', 'Delete')).includes('Delete'));
assert.ok(keys(entry(blender, 'Mesh Modeling', 'Delete Mesh Elements')).includes('Delete'));
assert.equal(entry(blender, 'UI', 'Toggle Quad View') && keys(entry(blender, 'UI', 'Toggle Quad View')), 'Ctrl + Alt + Q');
assert.equal(entry(blender, 'UI', 'Orthographic projection'), undefined, 'Ctrl+Alt+Q must not be mislabeled as orthographic projection');
assert.equal(entry(blender, 'Rendering', 'Properties Menu'), undefined, 'N toggles an editor sidebar, not a Properties menu');

const scripts = fs.readFileSync(path.join(root, 'assets/scripts/scripts.js'), 'utf8');
assert.match(scripts, /const searchText = \[item\.description, item\.description_thai, \.\.\.shortcut\.map\(\(entry\) => entry\.key\)\]/, 'search corpus must include English, Thai and key tokens');
assert.match(scripts, /byId\("appSelector"\)\.addEventListener\("change"/, 'app selector must remain wired');
assert.match(scripts, /function setAppNavActive\(appId\)/, 'application navigation must expose active state');
assert.match(scripts, /byId\("appNav"\)\.addEventListener\("click"/, 'application navigation must be wired');
assert.match(scripts, /document\.body\.dataset\.view === "library" && !isEditable/, 'slash search shortcut must be scoped to library view and non-editable targets');
assert.match(scripts, /target\.isContentEditable/, 'slash search shortcut must not hijack contenteditable input');
const html = fs.readFileSync(path.join(root, 'lab/index.html'), 'utf8');
const labScripts = fs.readFileSync(path.join(root, 'lab/app.js'), 'utf8');
const styles = fs.readFileSync(path.join(root, 'lab/styles.css'), 'utf8');
assert.match(html, /id="lab-app-switcher"/, 'Lab application navigation must exist');
assert.match(html, /id="view-landing"/, 'Lab landing view must exist');
assert.match(html, /id="view-lab"/, 'Lab shortcut view must exist');
assert.match(labScripts, /function renderAppSwitcher\(/, 'Lab application navigation must be rendered');
assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/, 'reduced-motion preference must be supported');
assert.match(styles, /body\[data-app="illustrator"\]/, 'Illustrator must have a distinct application theme');
assert.match(styles, /@media \(max-width: 980px\)/, 'tablet layout must constrain the main canvas');
console.log('Shortcut library regression checks passed.');
console.log('Counts:', JSON.stringify({ blender: count(blender), coreldraw: count(corel), illustrator: count(illustrator) }));
