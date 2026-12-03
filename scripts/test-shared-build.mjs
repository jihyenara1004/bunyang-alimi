import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { build } from './build-quick-actions.mjs';
const ui = fs.readFileSync('outputs/portal/quick-actions.js', 'utf8');
const protection = fs.readFileSync('outputs/portal/boraware-protection.js', 'utf8');
const original = fs.readFileSync('outputs/portal/lead-form.js', 'utf8');
const built = build(original, ui, protection);
assert.equal(build(built, ui, protection), built, 'Rebuild must be idempotent');
assert.ok(build(built + '\n// unrelated following code\n', ui, protection).endsWith('// unrelated following code\n'));
assert.equal(built.split('// BEGIN GENERATED SHARED QUICK ACTIONS')[0], original.split('// BEGIN GENERATED SHARED QUICK ACTIONS')[0], 'Form logic changed');
assert.throws(() => build('// BEGIN GENERATED SHARED QUICK ACTIONS\nbroken', ui, protection));
for (const [host, existing, expected] of [
  ['bunyang-alimi.com', false, 1], ['gdmetro.bunyang-alimi.com', false, 1],
  ['xn--ph1603.example', false, 0], ['bunyang-alimi.com.evil.example', false, 0],
  ['bunyang-alimi.com', true, 0],
]) {
  const loaded = [];
  const document = { querySelector: () => existing || loaded.some(x => x.src),
    createElement: () => ({}), head: { appendChild: x => loaded.push(x) } };
  const context = { location: { hostname: host }, document, window: {} };
  vm.runInNewContext(protection, context);
  vm.runInNewContext(protection, context);
  assert.equal(loaded.filter(x => x.src).length, expected, host);
}
console.log('Rebuild preserves following code and form logic; loader host and duplicate checks passed.');
