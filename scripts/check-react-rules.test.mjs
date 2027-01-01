// The dashboard client must be held to the react-frontend pack rules: server data through
// the api file, and no store library but Zustand. These lint real text through the
// repo's ESLint config, so a rule that is configured but never fires fails here too.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { ESLint } from 'eslint';

const root = fileURLToPath(new URL('..', import.meta.url));
const src = 'packages/dashboard/client/src';

async function ruleIds(file, code) {
  const [result] = await new ESLint({ cwd: root }).lintText(code, { filePath: `${root}${file}` });
  return result.messages.map((message) => message.ruleId);
}

test('fetch is blocked in components', async () => {
  const ids = await ruleIds(`${src}/App.tsx`, "export const load = () => fetch('/api/x');\n");
  assert.ok(ids.includes('no-restricted-globals'), ids.join());
});

test('fetch is allowed in the api file', async () => {
  const ids = await ruleIds(
    `${src}/listingsApi.ts`,
    "export const load = () => fetch('/api/x');\n",
  );
  assert.ok(!ids.includes('no-restricted-globals'), ids.join());
});

test('store libraries other than Zustand are blocked', async () => {
  const ids = await ruleIds(`${src}/App.tsx`, "import 'redux';\n");
  assert.ok(ids.includes('no-restricted-imports'), ids.join());
});
