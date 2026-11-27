// rate is a percentage, e.g. 22 for 22% VAT. Returns cents, rounded.
export function addTax(cents, rate) {
  var taxed = cents + cents * rate;
  return Math.round(taxed);
}
