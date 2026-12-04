const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');

function readText(name) {
  return fs.readFileSync(path.join(root, name), 'utf8');
}

test('browser sprite matrix stays a 16 by 16 indexed bitmap', () => {
  const app = readText('app.js');
  const match = app.match(/const SPRITE_IDLE = (\[[\s\S]*?\n\]);/);
  assert.ok(match, 'SPRITE_IDLE matrix is present');
  const sprite = vm.runInNewContext(match[1], Object.create(null));
  assert.equal(sprite.length, 16);
  for (const row of sprite) {
    assert.equal(row.length, 16);
    assert.ok(row.every((value) => Number.isInteger(value) && value >= 0 && value <= 6));
  }
});

// Social preview meta tags name absolute URLs for link unfurlers. The browser
// never requests them, so they are left out of the external URL check.
const SOCIAL_META = /<meta (?:property="og:(?:url|image)"|name="twitter:image") content="[^"]*" \/>/g;

test('browser entry uses local static assets only', () => {
  const html = readText('index.html');
  assert.match(html, /<link rel="stylesheet" href="styles\.css" \/>/);
  assert.match(html, /<script src="app\.js"><\/script>/);
  for (const name of ['index.html', 'app.js', 'styles.css']) {
    const source = readText(name).replace(SOCIAL_META, '');
    assert.doesNotMatch(source, /https?:\/\//, `${name} has no external URL`);
    assert.doesNotMatch(source, /fetch\(|XMLHttpRequest/, `${name} has no network request API`);
  }
});

test('desktop runner keeps the same 16 by 16 sprite contract', () => {
  const python = readText('pet_desktop.py');
  const match = python.match(/SPRITE_IDLE = \[\n([\s\S]*?)\n\]/);
  assert.ok(match, 'desktop SPRITE_IDLE matrix is present');
  const rows = match[1].trim().split('\n').filter((line) => line.trim().startsWith('['));
  assert.equal(rows.length, 16);
  for (const row of rows) {
    assert.match(row, /^\s*\[[0-6](?:,[0-6]){15}\],?\s*$/);
  }
});
