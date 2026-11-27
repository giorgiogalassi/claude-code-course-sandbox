# You are on `lab-07` · Long-running work

**Already done:** lab 6. A reference skill is in `.claude/skills/add-billing-function/SKILL.md`.

**On purpose:** the last commit is a teammate's half-finished refactor that broke the billing helpers in `src/billing`: 4 bugs, one in each file. `npm test` fails 9 tests, because checkout and the API use those helpers too. `npm run lint` reports 2 errors. That's step 1 of the lab, already done for you.

**Start:**

```bash
npm test; npm run lint     # red: 9 failing tests, 2 lint errors
claude
```

Then follow [Lab 7](https://github.com/giorgiogalassi/claude-code-course-kit/blob/2026-11-25/labs/07-long-running.md). A goal that works on this repo:

```text
/goal `npm test` and `npm run lint` both exit 0, or 10 turns have passed. Work on one file in src/billing per turn: fix it, run both commands, show the output, then end your turn.
```

"One file per turn" is only there so you can watch the goal keep going between turns. Without it, Claude may fix everything in one turn.

The fixed code is on branch `lab-08` (`git diff lab-07 lab-08 -- src`).
