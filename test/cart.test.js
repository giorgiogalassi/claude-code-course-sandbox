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

test('removeItem removes the line', () => {
  const cart = addItem(addItem(createCart(), 'tee'), 'mug');
  removeItem(cart, 'tee');
  assert.deepEqual(cart.items, [{ productId: 'mug', qty: 1 }]);
});

test('cartLines adds name and price', () => {
  const cart = addItem(createCart(), 'tee', 2);
  assert.deepEqual(cartLines(cart), [{ productId: 'tee', name: 'Cotton T-shirt', price: 19.99, qty: 2 }]);
});
