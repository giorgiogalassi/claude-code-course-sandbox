import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

// Orders are kept in a JSON file: the "database" of this shop.
// ORDERS_FILE overrides the path; the tests point it to a temp file.
const file = () => process.env.ORDERS_FILE || 'data/orders.json';

export function listOrders() {
  if (!existsSync(file())) return [];
  return JSON.parse(readFileSync(file(), 'utf8'));
}

export function saveOrder(order) {
  const orders = listOrders();
  const saved = { id: `ord-${orders.length + 1}`, ...order };
  orders.push(saved);
  mkdirSync(dirname(file()), { recursive: true });
  writeFileSync(file(), JSON.stringify(orders, null, 2));
  return saved;
}
