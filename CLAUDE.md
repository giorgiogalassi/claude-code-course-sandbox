# CLAUDE.md

This is an online shop written in JavaScript.

## Guidelines

- Write clean, readable code.
- Always think step by step before making changes.
- Be careful when editing files.
- Use ES modules (`import`/`export`), the project has `"type": "module"`.
- The source code is in `src/` and the tests are in `test/`.
- Follow best practices.
- Make sure the code works.
- Money amounts are integer cents. Convert euros with `toCents()` only where a price enters the system; never do arithmetic on euro floats.
- Don't add npm dependencies: the project has none on purpose, it must install on locked-down laptops.
- Prefer small functions.
- Comments should explain why, not what.
