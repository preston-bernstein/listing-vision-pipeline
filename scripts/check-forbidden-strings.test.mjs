import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const script = resolve(import.meta.dirname, 'check-forbidden-strings.mjs');

// Assembled at runtime: this file is scanned by the checker too.
const prefix = ['10', '0', '0', ''].join('.');

function scanRepoWithMessage(message, env = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'forbidden-'));
  const git = (...args) => execFileSync('git', args, { cwd: dir, env: { ...process.env, ...env } });
  git('init', '-q');
  git('-c', 'user.name=t', '-c', 'user.email=t@example.com', '-c', 'commit.gpgsign=false',
    '-c', 'core.hooksPath=/dev/null', 'commit', '-q', '--allow-empty', '-m', message);
  const result = spawnSync('node', [script], { cwd: dir });
  rmSync(dir, { recursive: true, force: true });
  return result.status;
}

test('a version range link is not a private address', () => {
  assert.equal(scanRepoWithMessage(`compare/v${prefix}..v10.0.1`), 0);
});

test('a placeholder with no host number is not an address', () => {
  assert.equal(scanRepoWithMessage(`read as ${prefix}x`), 0);
});

test('a private address is still rejected', () => {
  assert.equal(scanRepoWithMessage(`host ${prefix}5`), 1);
});

test('a commit hash that happens to hold a port number is not content', () => {
  // With this date and message the commit is 5c061fb354a5 + one of the port numbers + ...
  const date = '1767225600 +0000';
  const env = { GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date };
  assert.equal(scanRepoWithMessage('hash case 526', env), 0);
});
