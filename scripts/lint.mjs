// Tiny no-dependency linter: no `var`, no console.log in src/.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const rules = [
  [/\bvar\s/, 'use let/const, not var'],
  [/console\.log\(/, 'no console.log in src/'],
];
const files = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? files(p) : [p];
});

let errors = 0;
for (const file of files('src')) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const [re, msg] of rules) {
      if (re.test(line)) { console.error(`${file}:${i + 1}  ${msg}`); errors++; }
    }
  });
}
if (errors) { console.error(`\n${errors} lint error(s)`); process.exit(1); }
console.log('lint: clean');
