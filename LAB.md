# You are on `lab-08` · Capstone

**Already done:** lab 7. The last commit is what `/goal` produced: tests and lint are green again.

**Start:**

```bash
npm test && npm run lint   # both green
```

Then follow [Lab 8](https://github.com/giorgiogalassi/claude-code-course-kit/blob/2026-11-25/labs/08-capstone.md) with these changes:

- Step 1: the starter kit is in the course kit, `starter-kit/.claude/`. Get it from your copy of the kit, or download the [kit ZIP](https://github.com/giorgiogalassi/claude-code-course-kit/archive/refs/tags/2026-11-25.zip). This repo already has `.claude/skills/add-billing-function/` from lab 6: copy the kit's `settings.json`, `agents/` and `skills/plan-task/` next to it, nothing gets overwritten.
- Step 2: add these two lines to `permissions.allow`:
  ```json
  "Bash(npm test)",
  "Bash(npm run lint)"
  ```
  Then start `claude` and accept the trust dialog.
- Step 3: pick a task from `TASKS.md`. Task 1 (invoice total) or task 3 (bad quantities) fits the time.
