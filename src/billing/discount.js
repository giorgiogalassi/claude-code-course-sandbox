// percent is 0-100. A discount never makes the price negative.
export function applyDiscount(cents, percent) {
  return Math.max(0, cents - Math.round((cents * percent) / 100));
}
