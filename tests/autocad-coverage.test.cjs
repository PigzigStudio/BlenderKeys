const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'assets/json/autocad.json'), 'utf8'));
const temporary = data['Temporary Override Keys'];
assert.ok(Array.isArray(temporary), 'AutoCAD must include a separate Temporary Override Keys category');
assert.equal(temporary.length, 28, 'AutoCAD 2026 default temporary override key reference contains 28 entries');
assert.ok(temporary.every((row) => row.note?.startsWith('Temporary override')), 'Temporary override mappings must be explicitly labeled and not confused with permanent shortcuts');
for (const [category,rows] of Object.entries(data)) for (const row of rows) {
  if (!row.description) continue;
  assert.ok(row.description_thai?.trim(), `${category}/${row.description}: Thai description missing`);
  assert.ok(Array.isArray(row.shortcut) && row.shortcut.length > 0, `${category}/${row.description}: key mapping missing`);
}
const aliases = data['Command Aliases (Command Line)'];
assert.ok(Array.isArray(aliases) && aliases.every((row) => row.note?.startsWith('Command alias')), 'Command aliases must remain separate and labeled as command-line aliases');
assert.ok(temporary.some((row) => row.description === 'Object Snap Override: Endpoint' && row.shortcut.map((part) => part.key).join(' ') === 'Shift + E'), 'Endpoint override must be present');
assert.ok(temporary.some((row) => row.description === 'Disable All Snapping and Tracking' && row.shortcut.map((part) => part.key).join(' ') === 'Shift + D'), 'Disable snapping override must be present');
const additional = data['Additional Keyboard Shortcuts'];
assert.ok(Array.isArray(additional), 'AutoCAD must keep additional default keyboard shortcuts separate');
assert.equal(additional.length, 43, 'Autodesk 2026 reference comparison identified 43 additional missing default combinations');
assert.ok(additional.every((row) => row.description_thai?.trim() && row.shortcut?.length), 'All additional AutoCAD shortcuts require Thai descriptions and key tokens');
assert.ok(additional.some((row) => row.description === 'Toggle 3D Object Snap' && row.note === 'AutoCAD only.'), 'AutoCAD-only shortcuts must be explicitly qualified');
