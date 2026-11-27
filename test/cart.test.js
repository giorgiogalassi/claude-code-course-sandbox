import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCart, addItem, updateQuantity, removeItem, cartLines } from '../src/cart/cart.js';

test('addItem adds a line, and merges the same product', () => {
  const cart = createCart();
  addItem(cart, 'mug', 2);
  addItem(cart, 'mug');
  assert.deepEqual(cart.items, [{ productId: 'mug', qty: 3 }]);
});

test('addItem rejects an unknown product', () => {
  assert.throws(() => addItem(createCart(), 'nope'), /unknown product/);
});

test('updateQuantity changes the quantity', () => {
  const cart = addItem(createCart(), 'tee', 1);
  updateQuantity(cart, 'tee', 4);
  assert.equal(cart.items[0].qty, 4);
});

test('updateQuantity to 0 removes the line (issue #1)', () => {
  const cart = addItem(addItem(createCart(), 'tee', 2), 'mug');
  updateQuantity(cart, 'tee', 0);
  assert.deepEqual(cart.items, [{ productId: 'mug', qty: 1 }]);
});

test('updateQuantity rejects a missing, negative or fractional quantity', () => {
  const cart = addItem(createCart(), 'tee', 2);
  for (const qty of [undefined, -1, 1.5]) {
    assert.throws(() => updateQuantity(cart, 'tee', qty), RangeError);
  }
  assert.equal(cart.items[0].qty, 2);
});

test('removeItem removes the line', () => {
  const cart = addItem(addItem(createCart(), 'tee'), 'mug');
  removeItem(cart, 'tee');
  assert.deepEqual(cart.items, [{ productId: 'mug', qty: 1 }]);
});

test('cartLines adds name and price', () => {
  const cart = addItem(createCart(), 'tee', 2);
  assert.deepEqual(cartLines(cart), [{ productId: 'tee', name: 'Cotton T-shirt', price: 19.99, qty: 2 }]);
});
