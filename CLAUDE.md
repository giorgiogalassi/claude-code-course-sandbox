# CLAUDE.md

- Money amounts are integer cents. Convert euros with `toCents()` only where a price enters the system; never do arithmetic on euro floats.
- No npm dependencies: the project has none on purpose, it must install on locked-down laptops. Tests use Node's built-in runner: `npm test` (not Jest), one file with `node --test test/<name>.test.js`.
- After a change, run both `npm test` and `npm run lint` and show the output before saying they pass.
- Tests go in `test/<module>.test.js`, never next to the source. Expected values are literals (`1999`), not computed (`19.99 * 100`).
