# Small tasks

Real-sized tasks for this repo, for when a lab says "pick a task" (lab 6 step 1, lab 8 step 3).

1. **Invoice total.** Add `total(lines, { discountPercent, taxRate })` to `src/billing/invoice.js`: subtotal, then discount, then tax. Returns cents.
2. **Negative amounts.** `formatCents(-150)` returns `€-1.50`. It should return `-€1.50`.
3. **Bad quantities.** `subtotal` silently accepts `qty: -2` and `qty: 1.5`. Throw a `RangeError` for anything that isn't a positive integer.
4. **Reduced VAT.** Products have a `category` (`src/catalog/products.js`). In Italy, charge 22% on `'standard'`, 10% on `'reduced'` and 4% on `'food'`, instead of 22% on everything.
