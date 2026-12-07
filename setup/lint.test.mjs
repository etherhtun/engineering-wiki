// Tests for setup/lint.mjs:  node --test setup/lint.test.mjs
// (needs no install — ESLint is loaded only when the lint runs)
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, copyFileSync, symlinkSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { kindOf, sizeOf, tally, compare, startedDirectly } from './lint.mjs';

const msg = (ruleId, message) => ({ ruleId, message });

test('size is the figure of the problem, not a digit in the function name', () => {
  assert.equal(sizeOf(msg('complexity', "Function 'parseV2' has a complexity of 16. Maximum allowed is 15.")), 16);
  assert.equal(sizeOf(msg('max-params', "Function 'step3' has too many parameters (5). Maximum allowed is 4.")), 5);
  assert.equal(sizeOf(msg('max-depth', 'Blocks are nested too deeply (5). Maximum allowed is 4.')), 5);
  assert.equal(sizeOf(msg('sonarjs/cognitive-complexity',
    'Refactor this function to reduce its Cognitive Complexity from 25 to the 20 allowed.')), 25);
  assert.equal(sizeOf(msg('no-var', 'Unexpected var, use let or const instead.')), 0);
});

test('a known function that grows more complex is a new problem, digit in its name or not', () => {
  const at = (n) => {
    const m = msg('complexity', `Function 'parseV2' has a complexity of ${n}. Maximum allowed is 15.`);
    return tally([{ kind: kindOf('src/a.js', m), size: sizeOf(m) }]);
  };
  assert.deepEqual(compare(at(16), at(16)).added, []);
  assert.equal(compare(at(26), at(16)).added.length, 1);
});

test('one more of a kind is new; one fewer is counted as fixed', () => {
  const one = { k: { count: 1, max: 0 } };
  const two = { k: { count: 2, max: 0 } };
  assert.deepEqual(compare(two, one).added, ['k']);
  assert.deepEqual(compare(one, two), { added: [], fixed: 1 });
  assert.deepEqual(compare({}, one), { added: [], fixed: 1 });
});

test('the script knows it was started directly — also in a folder with a space, and through a symlink', () => {
  const here = fileURLToPath(new URL('./lint.mjs', import.meta.url));
  const dir = join(realpathSync(mkdtempSync(join(tmpdir(), 'lint-'))), 'my project', 'scripts');
  mkdirSync(dir, { recursive: true });
  const copy = join(dir, 'lint.mjs');
  copyFileSync(here, copy);
  assert.equal(startedDirectly(pathToFileURL(copy).href, copy), true);          // "my%20project" vs "my project"

  const link = join(dir, '..', '..', 'link');
  symlinkSync(join(dir, '..'), link);
  assert.equal(startedDirectly(pathToFileURL(copy).href, join(link, 'scripts', 'lint.mjs')), true);

  assert.equal(startedDirectly(pathToFileURL(copy).href, here), false);          // imported by another script
  assert.equal(startedDirectly(pathToFileURL(copy).href, undefined), false);
});
