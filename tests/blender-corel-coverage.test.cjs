const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const count = (data) => Object.values(data).reduce((n, rows) => n + rows.filter((row) => row.description).length, 0);
const targets = [['Blender','assets/json/shortcuts.json',443],['CorelDRAW','assets/json/coreldraw.json',157]];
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
