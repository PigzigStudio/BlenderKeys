const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const count = (data) => Object.values(data).reduce((n, rows) => n + rows.filter((row) => row.description).length, 0);
const targets = [['Illustrator','assets/json/illustrator.json',261],['Photoshop','assets/json/photoshop.json',175],['After Effects','assets/json/aftereffects.json',91],['Premiere Pro','assets/json/premierepro.json',191]];
const afterEffects = read('assets/json/aftereffects.json')['General, Project & Panel Navigation (Additional)'];
assert.equal(afterEffects.length, 31, 'After Effects must include the 31 additional documented Windows defaults');
const aeKeys = (name) => afterEffects.find((row) => row.description === name)?.shortcut.map((part) => part.key).join(' ');
assert.equal(aeKeys('Open Preferences'), 'Ctrl + Alt + ;');
assert.equal(aeKeys('Open Project Flowchart Panel'), 'Ctrl + F11');
const photoshopContext = read('assets/json/photoshop.json')['Channel Selection (Mouse + Keyboard)'];
assert.equal(photoshopContext.length, 3, 'Photoshop channel-selection modifiers must be contextual mouse+keyboard actions');
assert.ok(photoshopContext.every((row) => row.note?.startsWith('Mouse + keyboard action:')), 'Photoshop channel actions must not be mislabeled as standalone key chords');
for (const [name,file,minimum] of targets) {
  const data = read(file);
  assert.ok(count(data) >= minimum, `${name}: expected at least ${minimum} verified baseline records, found ${count(data)}`);
  for (const [category,rows] of Object.entries(data)) for (const row of rows) {
    if (!row.description) continue;
    assert.ok(row.description_thai?.trim(), `${name}/${category}/${row.description}: Thai description missing`);
    assert.ok(Array.isArray(row.shortcut) && row.shortcut.length > 0, `${name}/${category}/${row.description}: default mapping missing`);
    assert.ok(row.shortcut.every((part) => typeof part.key === 'string' && part.key.trim()), `${name}/${category}/${row.description}: malformed key token`);
  }
}
