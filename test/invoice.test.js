import { test } from 'node:test';
import assert from 'node:assert/strict';
import { subtotal } from '../src/billing/invoice.js';

test('subtotal multiplies price by quantity', () => {
  assert.equal(subtotal([{ price: 2.5, qty: 3 }, { price: 19.99, qty: 1 }]), 2749);
});
