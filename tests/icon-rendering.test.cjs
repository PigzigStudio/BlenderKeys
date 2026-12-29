const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const apps = JSON.parse(fs.readFileSync(path.join(root, 'assets/json/apps.json'), 'utf8')).apps;
const expectedCategories = {
  blender: '3D',
  coreldraw: 'VECTOR',
  illustrator: 'VECTOR',
  photoshop: 'RASTER',
  aftereffects: 'MOTION GRAPHICS / VFX',
  premierepro: 'VIDEO EDITING',
  autocad: 'CAD / DRAFTING',
  sketchup: '3D MODELING',
};
const adobeIconUrls = {
  illustrator: 'https://main--federal--adobecom.aem.page/federal/assets/svgs/illustrator-64.svg',
  photoshop: 'https://main--federal--adobecom.aem.page/federal/assets/svgs/photoshop-64.svg',
  aftereffects: 'https://main--federal--adobecom.aem.page/federal/assets/svgs/after-effects-64.svg',
  premierepro: 'https://main--federal--adobecom.aem.page/federal/assets/svgs/premiere-pro-64.svg',
};
const autocadIconUrl = 'assets/images/autocad-product-mark.svg';
const sketchupIconUrl = 'https://cdn.simpleicons.org/sketchup/0D6AA8';

assert.equal(apps.length, 8, 'the built-in application registry must contain eight apps');
for (const app of apps) {
  assert.equal(app.categoryLabel, expectedCategories[app.id], app.name + ': category overlay must be explicit');
  assert.ok(app.icon, app.name + ': explicit icon source required');
  if (adobeIconUrls[app.id]) {
    assert.equal(app.icon, adobeIconUrls[app.id], app.name + ': use the matching official Adobe 2025 icon family');
  } else if (app.id === 'autocad') {
    assert.equal(app.icon, autocadIconUrl, 'AutoCAD must use the official product mark cropped to its square icon');
  } else if (app.id === 'sketchup') {
    assert.equal(app.icon, sketchupIconUrl, 'SketchUp must use its actual blue brand mark, not a generic KeyHub icon');
    assert.equal(app.color, '#0d6aa8', 'SketchUp accent must match the blue brand mark');
    assert.equal(app.surface, '#111b24', 'SketchUp must use its dedicated dark workspace surface');
  } else {
    assert.ok(app.icon.startsWith('assets/images/'), app.name + ': keep non-Adobe logo assets local');
    assert.ok(fs.existsSync(path.join(root, app.icon)), app.name + ': icon asset missing');
  }
}

const autocad = apps.find((app) => app.id === 'autocad');
assert.ok(autocad, 'AutoCAD must be registered');
assert.equal(autocad.icon, autocadIconUrl, 'AutoCAD must use its verified square-cropped product mark, not a generic KeyHub mark');
assert.equal(autocad.color, '#e51050', 'AutoCAD registry accent must match the official product mark');
assert.equal(autocad.surface, '#1b1117', 'AutoCAD registry surface must use its dark product workspace');

const cssSource = fs.readFileSync(path.join(root, 'assets/css/styles.css'), 'utf8');
assert.match(cssSource, /body\[data-app="autocad"\][^{]*\{[^}]*--autocad-red:\s*#e51050/i, 'AutoCAD theme must use the red from the product mark');
assert.match(cssSource, /body\[data-app="autocad"\][^{]*\{[^}]*--autocad-rose:\s*#e85984/i, 'AutoCAD theme must preserve the logo rose accent');
assert.match(cssSource, /body\[data-app="autocad"\][^{]*\{[^}]*--autocad-maroon:\s*#78082a/i, 'AutoCAD theme must preserve the logo dark red');

const appSource = fs.readFileSync(path.join(root, 'lab/app.js'), 'utf8');
assert.match(appSource, /app\.categoryLabel/, 'landing overlay must read category metadata from the registry');
assert.match(appSource, /tag\.textContent !== app\.categoryLabel/, 'category overlay observer must avoid redundant DOM mutations');
assert.match(appSource, /app\.icon\.startsWith\("http"\)/, 'brand icon resolver must support official absolute URLs');
console.log('Application logo family and category overlay checks passed.');
