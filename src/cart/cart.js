import { findProduct } from '../catalog/products.js';

// A cart is { id, items: [{ productId, qty }] }. Carts live in memory only.
let nextId = 1;

export function createCart() {
  return { id: String(nextId++), items: [] };
}

export function addItem(cart, productId, qty = 1) {
  if (!findProduct(productId)) throw new Error(`unknown product: ${productId}`);
  const existing = cart.items.find((item) => item.productId === productId);
  if (existing) existing.qty += qty;
  else cart.items.push({ productId, qty });
  return cart;
}

// Sets the quantity of a line. A quantity of 0 removes the line.
export function updateQuantity(cart, productId, qty) {
  const line = cart.items.find((item) => item.productId === productId);
  if (!line) throw new Error(`not in cart: ${productId}`);
  if (!Number.isInteger(qty) || qty < 0) throw new RangeError(`invalid quantity for ${productId}: ${qty}`);
  if (qty === 0) return removeItem(cart, productId);
  line.qty = qty;
  return cart;
}

export function removeItem(cart, productId) {
  cart.items = cart.items.filter((item) => item.productId !== productId);
  return cart;
}

// The cart's lines with name and price, in the shape billing/invoice.js expects.
export function cartLines(cart) {
  return cart.items.map((item) => {
    const product = findProduct(item.productId);
    return { productId: item.productId, name: product.name, price: product.price, qty: item.qty };
  });
}
