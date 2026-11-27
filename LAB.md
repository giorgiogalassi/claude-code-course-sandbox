# You are on `lab-02` · Setup and the agent loop

## Lab 0 · Setup

Follow [Lab 0](https://github.com/giorgiogalassi/claude-code-course-kit/blob/2026-11-25/labs/00-setup.md) with these changes:

- Step 2: you're already on a branch you can throw away. To use your own name, run `git switch -c course/<your-name>`.
- Step 3: the test command is `npm test`. The lint command is `npm run lint`. Both are green.
- Step 6: skip it. This repo's `.gitignore` already ignores those files.

## Lab 2 · The agent loop

**Start:**

```bash
npm test
claude --permission-mode default
```

Then follow [Lab 2](https://github.com/giorgiogalassi/claude-code-course-kit/blob/2026-11-25/labs/02-agent-loop.md). For the "real user action" in step 2, use:

> Trace what happens when a customer checks out a cart (`POST /carts/:id/checkout`), from the HTTP request to the order saved in the JSON file.

Look for the claims to check in step 4: how VAT is computed, when shipping is free, what happens with an expired coupon.
