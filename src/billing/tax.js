// rate is a percentage, e.g. 22 for 22% VAT. Returns cents, rounded.
export function addTax(cents, rate) {
  const taxed = cents + (cents * rate) / 100;
  return Math.round(taxed);
}
