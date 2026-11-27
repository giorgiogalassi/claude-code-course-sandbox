import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addTax } from '../src/billing/tax.js';

test('addTax treats rate as a percentage', () => {
  assert.equal(addTax(1000, 22), 1220);
  assert.equal(addTax(999, 10), 1099);
});
