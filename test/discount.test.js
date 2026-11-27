import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyDiscount } from '../src/billing/discount.js';

test('applyDiscount', () => {
  assert.equal(applyDiscount(1000, 15), 850);
});

test('a discount over 100% gives 0, never a negative price', () => {
  assert.equal(applyDiscount(1000, 120), 0);
});
