import { cartLines } from '../cart/cart.js';
import { findProduct } from '../catalog/products.js';
import { subtotal } from '../billing/invoice.js';
import { applyDiscount } from '../billing/discount.js';
import { addTax } from '../billing/tax.js';
import { toCents, formatCents } from '../billing/money.js';
import { saveOrder } from '../store/orders.js';

// Coupon codes. percent is 0-100, minTotal is in euros, expires is the last valid day.
const COUPONS = {
  WELCOME10: { percent: 10, minTotal: 0, expires: '2099-12-31' },
  ROMA20: { percent: 20, minTotal: 50, expires: '2099-12-31' },
  SUMMER15: { percent: 15, minTotal: 30, expires: '2026-09-30' },
};

// VAT (percent) and shipping (euros) per country. Shipping is free from freeShippingFrom euros.
const COUNTRIES = {
  IT: { vat: 22, shipping: 4.9, freeShippingFrom: 60 },
  FR: { vat: 20, shipping: 9.9, freeShippingFrom: 100 },
  DE: { vat: 19, shipping: 9.9, freeShippingFrom: 100 },
  ES: { vat: 21, shipping: 9.9, freeShippingFrom: 100 },
};

export class CheckoutError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

// Turns a cart into a saved order. Returns { order, receipt }.
// options: { country: 'IT' | 'FR' | 'DE' | 'ES', couponCode?: string, now?: Date }
export function checkout(cart, options = {}) {
  const now = options.now || new Date();

  // --- validate the cart ---
  if (!cart || !Array.isArray(cart.items)) {
    throw new CheckoutError('INVALID_CART', 'cart is missing or malformed');
  }
  if (cart.items.length === 0) {
    throw new CheckoutError('EMPTY_CART', 'cart is empty');
  }
  for (const item of cart.items) {
    if (!Number.isInteger(item.qty) || item.qty < 1) {
      throw new CheckoutError('INVALID_QTY', `invalid quantity for ${item.productId}: ${item.qty}`);
    }
  }

  // --- validate the country ---
  const countryCode = (options.country || '').toUpperCase();
  const country = COUNTRIES[countryCode];
  if (!country) {
    throw new CheckoutError('UNKNOWN_COUNTRY', `we don't ship to "${options.country}"`);
  }

  // --- check stock ---
  for (const item of cart.items) {
    const product = findProduct(item.productId);
    if (!product) {
      throw new CheckoutError('UNKNOWN_PRODUCT', `unknown product: ${item.productId}`);
    }
    if (product.stock < item.qty) {
      throw new CheckoutError(
        'OUT_OF_STOCK',
        `only ${product.stock} left of ${product.name}, you asked for ${item.qty}`,
      );
    }
  }

  // --- subtotal ---
  const lines = cartLines(cart);
  const subtotalCents = subtotal(lines);

  // --- coupon ---
  let discountPercent = 0;
  let couponCode = null;
  if (options.couponCode) {
    couponCode = options.couponCode.trim().toUpperCase();
    const coupon = COUPONS[couponCode];
    if (!coupon) {
      throw new CheckoutError('UNKNOWN_COUPON', `unknown coupon: ${options.couponCode}`);
    }
    const lastDay = new Date(`${coupon.expires}T23:59:59Z`);
    if (now > lastDay) {
      throw new CheckoutError('COUPON_EXPIRED', `coupon ${couponCode} expired on ${coupon.expires}`);
    }
    if (subtotalCents < toCents(coupon.minTotal)) {
      throw new CheckoutError(
        'COUPON_MIN_TOTAL',
        `coupon ${couponCode} needs a subtotal of at least ${formatCents(toCents(coupon.minTotal))}`,
      );
    }
    discountPercent = coupon.percent;
  }
  const discountedCents = applyDiscount(subtotalCents, discountPercent);
  const discountCents = subtotalCents - discountedCents;

  // --- shipping ---
  let shippingCents = toCents(country.shipping);
  if (discountedCents >= toCents(country.freeShippingFrom)) {
    shippingCents = 0;
  }

  // --- tax and total ---
  const totalCents = addTax(discountedCents + shippingCents, country.vat);
  const taxCents = totalCents - discountedCents - shippingCents;

  // --- save the order ---
  const order = saveOrder({
    createdAt: now.toISOString(),
    country: countryCode,
    couponCode,
    lines: lines.map((l) => ({ productId: l.productId, qty: l.qty, unitCents: toCents(l.price) })),
    subtotalCents,
    discountCents,
    shippingCents,
    taxCents,
    totalCents,
  });

  // --- receipt ---
  const width = 40;
  const row = (label, cents) => {
    const amount = formatCents(cents);
    return label + ' '.repeat(Math.max(1, width - label.length - amount.length)) + amount;
  };
  const receipt = [];
  receipt.push(`Order ${order.id}`);
  receipt.push('-'.repeat(width));
  for (const l of lines) {
    receipt.push(row(`${l.qty} x ${l.name}`, toCents(l.price) * l.qty));
  }
  receipt.push('-'.repeat(width));
  receipt.push(row('Subtotal', subtotalCents));
  if (discountCents > 0) {
    receipt.push(row(`Coupon ${couponCode} (-${discountPercent}%)`, -discountCents));
  }
  if (shippingCents > 0) {
    receipt.push(row(`Shipping ${countryCode}`, shippingCents));
  } else {
    receipt.push(row(`Shipping ${countryCode} (free)`, 0));
  }
  receipt.push(row(`VAT ${country.vat}%`, taxCents));
  receipt.push('='.repeat(width));
  receipt.push(row('Total', totalCents));

  return { order, receipt: receipt.join('\n') };
}
