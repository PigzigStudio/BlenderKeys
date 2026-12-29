const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (name) => JSON.parse(fs.readFileSync(path.join(root, name), 'utf8'));
const blender = read('assets/json/shortcuts.json');
const corel = read('assets/json/coreldraw.json');
const illustrator = read('assets/json/illustrator.json');
const photoshop = read('assets/json/photoshop.json');
const aftereffects = read('assets/json/aftereffects.json');
const premierepro = read('assets/json/premierepro.json');
const autocad = read('assets/json/autocad.json');
const sketchup = read('assets/json/sketchup.json');
const apps = read('assets/json/apps.json').apps;
const count = (data) => Object.values(data).reduce((sum, items) => sum + items.filter((item) => item.description).length, 0);
const entry = (data, category, description) => data[category].find((item) => item.description === description);
const keys = (item) => item.shortcut.map((part) => part.key).join(' ');

for (const [name, data] of [['Blender', blender], ['CorelDRAW', corel], ['Illustrator', illustrator], ['Photoshop', photoshop], ['After Effects', aftereffects], ['Premiere Pro', premierepro], ['SketchUp', sketchup]]) {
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
assert.equal(Object.keys(corel).length, 15);
assert.equal(Object.keys(illustrator).length, 14);
assert.equal(Object.keys(photoshop).length, 13);
assert.equal(Object.keys(aftereffects).length, 9);
assert.equal(count(aftereffects), 91);
assert.equal(Object.keys(premierepro).length, 12);
assert.equal(count(premierepro), 193);
assert.equal(count(corel), 158);
assert.equal(count(illustrator), 261);
assert.equal(count(photoshop), 175);
assert.equal(keys(entry(photoshop, 'Filters & Panels', 'Actions Panel')), 'F9');
assert.equal(keys(entry(photoshop, 'Brush & Painting', 'Previous Brush')), ',');
assert.equal(keys(entry(photoshop, 'Brush & Painting', 'Next Brush')), '.');
assert.equal(keys(entry(corel, 'Drawing Tools', 'Polygon Tool')), 'Y');
assert.equal(keys(entry(corel, 'Drawing Tools', 'Spiral Tool')), 'A');
assert.equal(keys(entry(corel, 'Drawing Tools', 'LiveSketch Tool')), 'S');
assert.equal(keys(entry(corel, 'Drawing Tools', 'Smart Drawing Tool')), 'Shift + S');
assert.equal(keys(entry(corel, 'Drawing Tools', 'Pan Tool')), 'H');
assert.equal(keys(entry(illustrator, 'Selection & Object Management', 'Make a Clipping Mask')), 'Ctrl + 7');
assert.equal(keys(entry(illustrator, 'Selection & Object Management', 'Release a Clipping Mask')), 'Alt + Ctrl + 7');

assert.equal(apps.length, 8);
assert.deepEqual(new Set(apps.map((app) => app.id)), new Set(['blender', 'coreldraw', 'illustrator', 'photoshop', 'aftereffects', 'premierepro', 'autocad', 'sketchup']));
assert.equal(new Set(apps.map((app) => app.dataset)).size, 8, 'each app must keep an independent dataset');
assert.equal(apps.find((app) => app.id === 'aftereffects').dataset, 'assets/json/aftereffects.json');
assert.equal(apps.find((app) => app.id === 'premierepro').dataset, 'assets/json/premierepro.json');
assert.equal(apps.find((app) => app.id === 'autocad').dataset, 'assets/json/autocad.json');
assert.equal(apps.find((app) => app.id === 'sketchup').dataset, 'assets/json/sketchup.json');
assert.equal(Object.keys(sketchup).length, 11);
assert.equal(count(sketchup), 49);
assert.equal(keys(entry(sketchup, 'File & Editing Commands (Windows)', 'Select All')), 'Ctrl + A');
assert.equal(keys(entry(sketchup, 'File & Editing Commands (Windows)', 'Deselect All')), 'Ctrl + T');
assert.equal(keys(entry(sketchup, 'File & Editing Commands (Windows)', 'Undo')), 'Alt + Backspace');
assert.equal(keys(entry(sketchup, 'Selection Modifiers (Contextual)', 'Add to Selection')), 'Ctrl');
assert.equal(keys(entry(sketchup, 'Selection Modifiers (Contextual)', 'Subtract from Selection')), 'Shift + Ctrl');
assert.equal(keys(entry(sketchup, 'Inference & Axis Locking (Contextual)', 'Lock Inference to Blue Axis')), 'Up Arrow');
assert.equal(keys(entry(sketchup, 'Inference & Axis Locking (Contextual)', 'Lock Inferred Face Plane')), 'Shift + Alt');
assert.equal(keys(entry(sketchup, 'Selection', 'Select')), 'Spacebar');
assert.equal(keys(entry(sketchup, 'Drawing & Shapes', 'Line')), 'L');
assert.equal(keys(entry(sketchup, 'Editing & Modification', 'Push/Pull')), 'P');
assert.equal(keys(entry(sketchup, 'Camera & Navigation', 'Orbit')), 'O');
assert.equal(keys(entry(sketchup, 'Camera & Navigation', 'Pan')), 'H');
assert.equal(keys(entry(sketchup, 'Camera & Navigation', 'Zoom')), 'Z');
assert.equal(keys(entry(sketchup, 'Search & Commands', 'Search')), 'Shift + S');
assert.equal(Object.keys(autocad).length, 6);
assert.equal(count(autocad), 130);
assert.equal(keys(entry(autocad, 'Additional Keyboard Shortcuts', 'Toggle 3D Object Snap')), 'Ctrl + Shift + Y');
assert.equal(keys(entry(aftereffects, 'General, Project & Panel Navigation (Additional)', 'Open Preferences')), 'Ctrl + Alt + ;');
assert.equal(keys(entry(premierepro, 'Panel Navigation (Contextual)', 'Cycle Panels Clockwise')), 'Ctrl + Shift + .');
assert.equal(keys(entry(photoshop, 'Channel Selection (Mouse + Keyboard)', 'Add Channel to Selection (Ctrl+Shift+Click)')), 'Ctrl + Shift');
assert.ok(entry(photoshop, 'Channel Selection (Mouse + Keyboard)', 'Add Channel to Selection (Ctrl+Shift+Click)').note.startsWith('Mouse + keyboard action:'));
assert.equal(keys(entry(corel, 'Help & Support', 'Product Help Topics')), 'F1');
assert.equal(count(autocad), 130);
for (const [category, items] of Object.entries(autocad)) {
  for (const item of items) {
    assert.ok(item.description_thai && item.description_thai.trim(), 'AutoCAD Thai description missing: ' + category + '/' + item.description);
    assert.ok(Array.isArray(item.shortcut) && item.shortcut.length, 'AutoCAD shortcut/alias token missing: ' + category + '/' + item.description);
    assert.ok(!/[?\uFFFD]/.test(item.description_thai), 'AutoCAD Thai text corrupted: ' + item.description);
  }
}
assert.equal(keys(entry(autocad, 'Popular Shortcuts', 'Save Drawing')), 'Ctrl + S');
assert.equal(keys(entry(autocad, 'Function Keys & Drafting Toggles', 'Object Snap')), 'F3');
assert.equal(keys(entry(autocad, 'Function Keys & Drafting Toggles', 'Ortho Mode')), 'F8');
assert.equal(keys(entry(autocad, 'Function Keys & Drafting Toggles', 'Dynamic Input')), 'F12');
const aliases = autocad['Command Aliases (Command Line)'];
assert.equal(aliases.length, 26);
assert.ok(aliases.every((item) => item.note && item.note.startsWith('Command alias')));
assert.equal(keys(entry(autocad, 'Command Aliases (Command Line)', 'LINE')), 'L');
assert.equal(keys(entry(autocad, 'Command Aliases (Command Line)', 'CIRCLE')), 'C');
assert.equal(keys(entry(autocad, 'Command Aliases (Command Line)', 'TRIM')), 'TR');
assert.equal(keys(entry(premierepro, 'Project & File Management', 'New Sequence')), 'Ctrl + N');
assert.equal(keys(entry(premierepro, 'Project & File Management', 'Open Project')), 'Ctrl + O');
assert.equal(keys(entry(premierepro, 'Project & File Management', 'Export Media')), 'Ctrl + M');
assert.equal(keys(entry(premierepro, 'Sequence & Timeline', 'Add Edit')), 'Ctrl + K');
assert.equal(keys(entry(premierepro, 'Markers & Navigation', 'Add Marker')), 'M');
assert.equal(keys(entry(aftereffects, 'Popular Shortcuts', 'Open Keyboard Shortcuts Editor')), "Ctrl + Alt + '");
assert.equal(keys(entry(aftereffects, 'Layer Editing', 'Split Selected Layers')), 'Ctrl + Shift + D');
assert.equal(keys(entry(aftereffects, 'Timeline & Time Navigation', 'Next Frame')), 'Page Down');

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
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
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
console.log('Counts:', JSON.stringify({ blender: count(blender), coreldraw: count(corel), illustrator: count(illustrator), photoshop: count(photoshop), aftereffects: count(aftereffects), premierepro: count(premierepro), autocad: count(autocad), sketchup: count(sketchup) }));
