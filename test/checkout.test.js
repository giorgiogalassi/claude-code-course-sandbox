import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createCart, addItem } from '../src/cart/cart.js';
import { checkout } from '../src/checkout/checkout.js';

before(() => {
  process.env.ORDERS_FILE = join(mkdtempSync(join(tmpdir(), 'shop-')), 'orders.json');
});

const now = new Date('2026-11-27T10:00:00Z');
const cartOf = (...items) => {
  const cart = createCart();
  for (const [id, qty] of items) addItem(cart, id, qty);
  return cart;
};

test('total for Italy: subtotal + shipping, then 22% VAT', () => {
  const { order } = checkout(cartOf(['mug', 2], ['tee', 1]), { country: 'IT', now });
  assert.equal(order.subtotalCents, 4499);
  assert.equal(order.shippingCents, 490);
  assert.equal(order.totalCents, 6087);
});

test('a coupon is applied before shipping and VAT', () => {
  const { order } = checkout(cartOf(['mug', 2], ['tee', 1]), { country: 'it', couponCode: 'welcome10', now });
  assert.equal(order.discountCents, 450);
  assert.equal(order.totalCents, 5538);
});

test('shipping is free from 60 euros in Italy', () => {
  const { order } = checkout(cartOf(['poster', 3]), { country: 'IT', now });
  assert.equal(order.shippingCents, 0);
  assert.equal(order.totalCents, 8784);
});

test('errors: expired coupon, minimum total, out of stock, unknown country', () => {
  const cart = cartOf(['mug', 2], ['tee', 1]);
  assert.throws(() => checkout(cart, { country: 'IT', couponCode: 'SUMMER15', now }), { code: 'COUPON_EXPIRED' });
  assert.throws(() => checkout(cart, { country: 'IT', couponCode: 'ROMA20', now }), { code: 'COUPON_MIN_TOTAL' });
  assert.throws(() => checkout(cartOf(['coffee', 1]), { country: 'IT', now }), { code: 'OUT_OF_STOCK' });
  assert.throws(() => checkout(cart, { country: 'US', now }), { code: 'UNKNOWN_COUNTRY' });
});

test('the receipt lists lines and the total', () => {
  const { receipt } = checkout(cartOf(['mug', 2]), { country: 'IT', now });
  assert.match(receipt, /2 x Ceramic mug\s+€25\.00/);
  assert.match(receipt, /Total\s+€36\.48/);
});
