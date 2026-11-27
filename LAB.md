# You are on `lab-05` · CLAUDE.md

**Already done:** labs 2–4. The last commit is the lab 4 fix for issue #1, with its test.

**Welcome back:** in a new session, ask Claude "What did we do in this repo yesterday, and why?" It only has the git log to go on.

**Start:**

```bash
npm test && npm run lint   # both green
claude
```

Then follow [Lab 5](https://github.com/giorgiogalassi/claude-code-course-kit/blob/2026-11-25/labs/05-claude-md.md) with these changes:

- Step 1: this repo's `CLAUDE.md` is deliberately bloated. Expect to delete more than you keep.
- Step 3: use a mistake from your own labs 2–4. If you don't have one, pick one from `notes/what-happened-in-labs-2-4.md`.
- Step 5: give Claude a task where the mistake could happen again, e.g. "add a test for `formatCents(0)`", and watch whether it does.

A reference solution is on branch `lab-06` (`git diff lab-05 lab-06 -- CLAUDE.md`). Look at it after you've done the lab, not before.
