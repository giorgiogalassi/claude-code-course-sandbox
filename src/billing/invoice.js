import { toCents } from './money.js';

// lines: [{ price: euros, qty: integer }]. Returns the subtotal in cents.
export function subtotal(lines) {
  return lines.reduce((sum, line) => sum + toCents(line.price) * line.qty, 0);
}
