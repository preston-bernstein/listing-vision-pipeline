import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

// A snapshot such as 1.0.0-rc.5-ab785fc sorts above the later rc.6, so an update bot never moves off it.
const root = new URL('../', import.meta.url);
const manifests = ['package.json', ...readdirSync(new URL('packages/', root)).map((name) => `packages/${name}/package.json`)];

test('no dependency is a snapshot build', () => {
  const found = manifests.flatMap((path) => {
    const manifest = JSON.parse(readFileSync(new URL(path, root), 'utf8'));
    return Object.entries({ ...manifest.dependencies, ...manifest.devDependencies })
      .filter(([, version]) => /-[0-9a-f]{7,40}$/.test(version))
      .map(([name, version]) => `${path}: ${name}@${version}`);
  });
  assert.deepEqual(found, []);
});
