# What happened in labs 2–4

Lab 5 step 3 asks you to remember one mistake Claude made in labs 2–4. If you did the labs, use your own mistake. If you didn't, or if you don't remember one, use this log. These are typical mistakes on this repo, written up for the exercise.

## Lab 2 · The agent loop

Task: "trace what happens when a customer checks out a cart".

- Claude read `package.json`, then ran `npx jest` to "see the tests". Jest isn't installed. Claude asked to install it, you said no, and then it found `npm test` on its own. That cost two turns and one permission prompt.

## Lab 3 · Driving a session

Task: "refactor `checkout.js` into small functions", stopped after a few steps.

- Claude added a test for the new receipt function in a new file, `src/checkout/checkout.test.js`, next to the source. `npm test` still found it, but every other test is in `test/`, and now the linter scans a test file.
- At the end it wrote "all tests and lint pass". It had only run `npm test`. `npm run lint` was failing.

## Lab 4 · The full loop

Task: issue #1, "setting a quantity to 0 doesn't remove the item".

- The fix was right. Claude also added a checkout test that computed its expected total with the same helpers as the code: `addTax(toCents(25) + 490, 22)` instead of the literal `3648`. If a helper has a bug, that test still passes. You noticed it in review.

## For lab 5

Pick **one** of these mistakes and ask: which single line in `CLAUDE.md` would have prevented it? Then check: is that information already in the file, or in the code where Claude would find it anyway?
