import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toCents, formatCents } from '../src/billing/money.js';

test('toCents rounds to the nearest cent', () => {
  assert.equal(toCents(19.99), 1999);
  assert.equal(toCents(0.29), 29);
});

test('formatCents', () => {
  assert.equal(formatCents(1999), '€19.99');
});
