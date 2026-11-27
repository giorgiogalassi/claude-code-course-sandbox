# You are on `lab-04` · Explore → Plan → Implement → Verify → Commit

**Already done:** lab 3. It doesn't change any code, so there's nothing to commit.

**Your task:** issue #1 in `ISSUES.md`. Setting a quantity to 0 doesn't remove the item, and no test covers it.

**Start:**

```bash
npm test
claude --permission-mode default
```

Then follow [Lab 4](https://github.com/giorgiogalassi/claude-code-course-kit/blob/2026-11-25/labs/04-full-loop.md):

- Step 1, explore (plan mode): "Read issue #1 in ISSUES.md and the code involved. Explain the current behaviour."
- Step 2, plan: test first. The test goes in `test/cart.test.js`, and it must fail before the fix.
- Step 5, verify: does the fix also handle a quantity that's missing or negative? Would you approve it in a review?
- Step 6: commit on this branch. Don't push.

A reference fix is on branch `lab-05` (`git diff lab-04 lab-05 -- src test`). Look at it after you've done the lab.
