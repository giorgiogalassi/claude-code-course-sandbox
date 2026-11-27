---
name: add-billing-function
description: Adds a new function to the billing module (src/billing/) with its test. Use when the user asks for a new billing calculation, a new money/tax/discount/invoice helper, or a change to what one of them returns.
---

1. Pick the file by topic: `money.js` (conversion, formatting), `tax.js`, `discount.js`, `invoice.js`. Create a new file only for a new topic.
2. Start the function with a one-line comment stating units and range, like the existing ones: `// rate is a percentage, e.g. 22 for 22% VAT. Returns cents, rounded.`
3. Inputs and outputs are integer cents, except where a price in euros enters the system (then call `toCents()` once, at the boundary).
4. Write the test first, in `test/<file>.test.js`, using `node:test` and `node:assert/strict`. Expected values are literals. Include one edge case: zero, a negative amount, or a rounding boundary.
5. Run `npm test` and confirm the new test fails for the right reason. Then implement.
6. Run `npm test` and `npm run lint`. Show both outputs.
