// Updates the years of the project ("2026" or "2026–2027") in the README files.
// The footer of the site takes the year from the browser and does not depend on this script.
// Usage: node .github/scripts/update-year.mjs [year]  (run from the repository root, no dependencies)
import { readFileSync, writeFileSync } from 'node:fs';

const firstYear = '2026';
const year = process.argv[2] ?? String(new Date().getUTCFullYear());
if (!/^20\d\d$/.test(year) || year < firstYear) throw new Error(`Invalid year: ${year}`);
const years = year === firstYear ? firstYear : `${firstYear}–${year}`;

for (const path of ['README.md', 'docs/README.ru.md', 'docs/README.es.md']) {
  const before = readFileSync(path, 'utf8');
  const after = before.replace(/^© \d{4}(?:–\d{4})?/m, `© ${years}`);
  if (after === before) continue;
  writeFileSync(path, after);
  console.log(`${path}: ${years}`);
}
