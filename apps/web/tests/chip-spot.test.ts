import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chipSpot } from '../src/chipSpot.ts';

const writing = { x: 60, y: 220, w: 180, h: 45 };
const phone = { w: 375, h: 800 };

test('a phone-width chip uses the clear spot above the writing', () => {
  assert.deepEqual(chipSpot(writing, null, phone), { left: 20, top: 166, clear: true });
});

test('phone placement skips a clear-looking spot that overlaps another answer', () => {
  const answer = { x: 15, y: 166, w: 70, h: 25 };
  assert.deepEqual(chipSpot(writing, null, phone, undefined, undefined, undefined, [answer]),
    { left: 20, top: 277, clear: true });
});

test('desktop placement stays aligned with the writing', () => {
  assert.deepEqual(chipSpot(writing, null, { w: 1024, h: 800 }),
    { left: 60, top: 166, clear: true });
});
