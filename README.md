# Claude Code course · sandbox repo

A practice repo for the labs of the Claude Code course. Use it if you can't use a work repo: you have no access to one, your laptop is locked down, or you're not a developer.

It's a small online shop in plain JavaScript: a catalog, carts, a checkout with coupons, VAT and shipping, and orders saved to a JSON file, all behind an HTTP API. It has no dependencies: install nothing but Node.

## One branch per lab

Each branch is where that lab **starts**. The earlier labs are already done, with a reference solution.

| Branch | Day | You do | Already done for you |
|---|---|---|---|
| `lab-02` (= `main`) | 1 | Lab 0 · Setup, then Lab 2 · The agent loop | |
| `lab-03` | 1 | Lab 3 · Driving a session | Lab 2 (nothing to commit) |
| `lab-04` | 1 | Lab 4 · Explore → Plan → Implement → Verify → Commit | Lab 3 (nothing to commit). The bug to fix is in `ISSUES.md` |
| `lab-05` | 2 | Lab 5 · CLAUDE.md | Lab 4: the fix for issue #1, with its test |
| `lab-06` | 2 | Lab 6 · Write one skill | Lab 5: a trimmed `CLAUDE.md` |
| `lab-07` | 2 | Lab 7 · Long-running work (`/goal`) | Lab 6: a skill in `.claude/skills/`, plus a half-finished refactor that broke the tests |
| `lab-08` | 2 | Lab 8 · Capstone | Lab 7: tests and lint green again |

`LAB.md` on each branch says what's done, how to start, and what changes from the lab steps. The lab steps are in the course kit: https://github.com/giorgiogalassi/claude-code-course-kit/tree/2026-11-25/labs

## Get it

**With git:**

```bash
git clone https://github.com/giorgiogalassi/claude-code-course-sandbox.git
cd claude-code-course-sandbox
git switch lab-05        # the lab you want to start from
```

**Without git access to GitHub:** download the ZIP of the branch, unzip it, and make it a git repo. Several labs need git, for the diff and the commits.

| Day 1 | Day 2 |
|---|---|
| [lab-02.zip](https://github.com/giorgiogalassi/claude-code-course-sandbox/archive/refs/heads/lab-02.zip) | [lab-05.zip](https://github.com/giorgiogalassi/claude-code-course-sandbox/archive/refs/heads/lab-05.zip) |
| [lab-03.zip](https://github.com/giorgiogalassi/claude-code-course-sandbox/archive/refs/heads/lab-03.zip) | [lab-06.zip](https://github.com/giorgiogalassi/claude-code-course-sandbox/archive/refs/heads/lab-06.zip) |
| [lab-04.zip](https://github.com/giorgiogalassi/claude-code-course-sandbox/archive/refs/heads/lab-04.zip) | [lab-07.zip](https://github.com/giorgiogalassi/claude-code-course-sandbox/archive/refs/heads/lab-07.zip) |
| | [lab-08.zip](https://github.com/giorgiogalassi/claude-code-course-sandbox/archive/refs/heads/lab-08.zip) |

```bash
cd claude-code-course-sandbox-lab-05
git init && git add -A && git commit -m "start of lab 5"
```

## Check it works

You need Node 18 or newer and Claude Code.

```bash
npm test        # Node's built-in test runner
npm run lint    # a tiny linter in scripts/lint.mjs
npm start       # the shop API on http://localhost:3000 (optional)
claude
```

On `lab-07`, `npm test` and `npm run lint` fail on purpose. That's where the lab starts.

## License

MIT
