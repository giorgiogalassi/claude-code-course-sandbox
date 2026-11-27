# You are on `lab-06` · Write one skill

**Already done:** lab 5. `CLAUDE.md` is trimmed to four lines, one per mistake in `notes/what-happened-in-labs-2-4.md`. Everything else was deleted because Claude does it anyway, or can read it from `package.json` and the folder layout. See the change with `git diff lab-05 lab-06 -- CLAUDE.md`.

**Start:**

```bash
npm test && npm run lint   # both green
claude
```

Then follow [Lab 6](https://github.com/giorgiogalassi/claude-code-course-kit/blob/2026-11-25/labs/06-skill.md) with these changes:

- Step 1: if nothing comes to mind, write a skill for "add a new billing function": which file it goes in, the comment on top, a test in `test/` with literal expected values, run test and lint. Try it on a task from `TASKS.md`.
- Step 4: the subagent needs a diff to review. Create one first:
  ```bash
  git apply patches/review-me.patch
  ```
  It's a colleague's fix for task 2 in `TASKS.md`. The tests pass. Ask for the review and see whether the subagent finds what's wrong. Undo it afterwards with `git checkout -- src test`.

A reference skill is on branch `lab-07` (`.claude/skills/add-billing-function/SKILL.md`). Look at it after you've done the lab.
