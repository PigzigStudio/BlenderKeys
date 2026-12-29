const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'assets/json/sketchup.json'), 'utf8'));
const count = Object.values(data).reduce((n, rows) => n + rows.filter((row) => row.description).length, 0);
assert.equal(Object.keys(data).length, 11, 'SketchUp Windows library should keep default commands and contextual modifiers in separate categories');
assert.equal(count, 49, 'SketchUp library includes 22 published tool defaults, 3 Windows commands, and 24 contextual modifier/tool controls');
assert.equal(data['Tool Modifiers (Contextual)'].length, 15, 'Tool-specific contextual modifiers must remain separate from default command shortcuts');
assert.equal(data['Tool Modifiers (Contextual)'].find((row) => row.description === 'Sample Material (Paint Bucket)').shortcut[0].key, 'Alt');
assert.equal(data['Tool Modifiers (Contextual)'].find((row) => row.description === 'Cycle Tape Measure Mode').shortcut[0].key, 'Ctrl');
for (const [category,rows] of Object.entries(data)) for (const row of rows) {
  if (!row.description) continue;
  assert.ok(row.description_thai?.trim(), `${category}/${row.description}: Thai description missing`);
  assert.ok(Array.isArray(row.shortcut) && row.shortcut.length > 0, `${category}/${row.description}: default shortcut missing`);
  assert.ok(row.shortcut.every((part) => typeof part.key === 'string' && part.key.trim()), `${category}/${row.description}: malformed key token`);
}
