// Converts a price in euros (number) to integer cents.
export function toCents(euros) {
  return Math.floor(euros * 100);
}

export function formatCents(cents) {
  return `€${(cents / 100).toFixed(2)}`;
}
