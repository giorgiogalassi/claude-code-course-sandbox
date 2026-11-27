import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { listProducts } from './catalog/products.js';
import { createCart, addItem, updateQuantity, removeItem, cartLines } from './cart/cart.js';
import { checkout, CheckoutError } from './checkout/checkout.js';
import { listOrders } from './store/orders.js';

// The shop's HTTP API. Carts live in memory; orders go to the JSON file in src/store.
//
//   GET    /products
//   POST   /carts                          -> new cart
//   GET    /carts/:id
//   POST   /carts/:id/items                { productId, qty }
//   PATCH  /carts/:id/items/:productId     { qty }
//   DELETE /carts/:id/items/:productId
//   POST   /carts/:id/checkout             { country, couponCode? }
//   GET    /orders

const carts = new Map();

function send(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(body));
}

async function readJson(req) {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : {};
}

function cartView(cart) {
  return { id: cart.id, items: cartLines(cart) };
}

async function route(req, res) {
  const parts = new URL(req.url, 'http://localhost').pathname.split('/').filter(Boolean);
  const [resource, id, sub, productId] = parts;

  if (req.method === 'GET' && resource === 'products' && parts.length === 1) {
    return send(res, 200, listProducts());
  }
  if (req.method === 'GET' && resource === 'orders' && parts.length === 1) {
    return send(res, 200, listOrders());
  }
  if (resource !== 'carts') return send(res, 404, { error: 'not found' });

  if (req.method === 'POST' && parts.length === 1) {
    const cart = createCart();
    carts.set(cart.id, cart);
    return send(res, 201, cartView(cart));
  }

  const cart = carts.get(id);
  if (!cart) return send(res, 404, { error: `no cart ${id}` });

  if (req.method === 'GET' && parts.length === 2) {
    return send(res, 200, cartView(cart));
  }
  if (req.method === 'POST' && sub === 'items' && parts.length === 3) {
    const body = await readJson(req);
    addItem(cart, body.productId, body.qty);
    return send(res, 200, cartView(cart));
  }
  if (req.method === 'PATCH' && sub === 'items' && productId) {
    const body = await readJson(req);
    updateQuantity(cart, productId, body.qty);
    return send(res, 200, cartView(cart));
  }
  if (req.method === 'DELETE' && sub === 'items' && productId) {
    removeItem(cart, productId);
    return send(res, 200, cartView(cart));
  }
  if (req.method === 'POST' && sub === 'checkout') {
    const body = await readJson(req);
    const result = checkout(cart, { country: body.country, couponCode: body.couponCode });
    carts.delete(cart.id);
    return send(res, 201, result);
  }
  return send(res, 404, { error: 'not found' });
}

export function createApp() {
  return createServer((req, res) => {
    route(req, res).catch((err) => {
      if (err instanceof CheckoutError) return send(res, 422, { error: err.code, message: err.message });
      return send(res, 400, { error: 'BAD_REQUEST', message: err.message });
    });
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT) || 3000;
  createApp().listen(port, () => process.stdout.write(`shop listening on http://localhost:${port}\n`));
}
