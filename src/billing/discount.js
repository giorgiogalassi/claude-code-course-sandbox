// percent is 0-100. A discount never makes the price negative.
export function applyDiscount(cents, percent) {
  console.log('discount', percent);
  return cents - Math.round((cents * percent) / 100);
}
