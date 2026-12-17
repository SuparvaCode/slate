import assert from 'node:assert/strict';
import test from 'node:test';
import { loadPrefs, workRect } from '../src/prefs.ts';

test('the Work window fits narrow panes even with a saved desktop position', () => {
  for (const vw of [240, 280, 300]) {
    const rect = workRect({ ...loadPrefs(), workPos: { x: 600, y: 64 } }, vw, 720);
    assert.ok(rect.w > 0);
    assert.ok(rect.x >= 12 && rect.x + rect.w <= vw - 12, `Work window overflows at ${vw}px`);
  }
});

test('the Work window keeps its usual desktop size and saved position', () => {
  const rect = workRect({ ...loadPrefs(), workPos: { x: 500, y: 80 } }, 1200, 800);
  assert.equal(rect.w, 372);
  assert.equal(rect.x, 500);
  assert.equal(rect.y, 80);
});
