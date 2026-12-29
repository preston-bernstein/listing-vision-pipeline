// Fails when the lockfile still holds a version with a known HIGH CVE.
import { readFileSync } from 'node:fs';

const floors = { domutils: '4.1.0', parse5: '8.1.1' };
// parse5 may be absent. domutils must be present, or the check proves nothing.
const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url)));
const num = (v) => v.split('.').map((n) => String(n).padStart(5, '0')).join('.');
const bad = Object.entries(lock.packages).flatMap(([path, pkg]) => {
  const floor = floors[path.split('node_modules/').pop()];
  return floor && num(pkg.version) < num(floor) ? [`${path} ${pkg.version} < ${floor}`] : [];
});
if (!lock.packages['node_modules/domutils']) bad.push('domutils is missing from the lockfile');
if (bad.length) {
  console.error(bad.join('\n'));
  process.exit(1);
}
