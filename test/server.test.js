import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createApp } from '../src/server.js';

let server;
let base;
before(async () => {
  process.env.ORDERS_FILE = join(mkdtempSync(join(tmpdir(), 'shop-')), 'orders.json');
  server = createApp().listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://localhost:${server.address().port}`;
});
after(() => server.close());

const call = async (method, path, body) => {
  const res = await fetch(base + path, {
    method,
    headers: { 'content-type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
};

test('a customer checks out: cart, items, checkout, order saved', async () => {
  const cart = await call('POST', '/carts');
  assert.equal(cart.status, 201);
  await call('POST', `/carts/${cart.body.id}/items`, { productId: 'book', qty: 2 });
  const done = await call('POST', `/carts/${cart.body.id}/checkout`, { country: 'IT' });
  assert.equal(done.status, 201);
  assert.equal(done.body.order.totalCents, 4014);
  const orders = await call('GET', '/orders');
  assert.equal(orders.body.length, 1);
});

test('a checkout error comes back as 422 with its code', async () => {
  const cart = await call('POST', '/carts');
  await call('POST', `/carts/${cart.body.id}/items`, { productId: 'coffee', qty: 1 });
  const res = await call('POST', `/carts/${cart.body.id}/checkout`, { country: 'IT' });
  assert.equal(res.status, 422);
  assert.equal(res.body.error, 'OUT_OF_STOCK');
});
