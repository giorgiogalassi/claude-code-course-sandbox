# You are on `lab-03` · Driving a session

**Already done:** lab 2. It doesn't change any code, so there's nothing to commit.

**Start:**

```bash
npm test
claude --permission-mode default
```

Then follow [Lab 3](https://github.com/giorgiogalassi/claude-code-course-kit/blob/2026-11-25/labs/03-driving.md) with these inputs:

- Step 1, context: `explain @src/checkout/checkout.js`. It's the biggest file in the repo: one long function.
- Step 2, interrupt: "refactor `checkout.js` into small functions". Press `Esc` after a few steps, then: "stop, only rename `row` to `receiptRow`, nothing else."
- Step 3, rewind: let it make the rename, then rewind it.
- Step 4, permissions: allow `Bash(npm test *)` and `Bash(npm run lint *)`. Save them in **Project settings (local)**. `.gitignore` already keeps that file out of git.
