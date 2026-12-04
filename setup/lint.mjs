// Lint with a baseline (engineering standard, section 4): every problem ESLint finds is compared with
// lint-baseline.json. Problems already there are listed as a count; only NEW ones fail — a new problem, one more of
// a kind than before, or a function that got more complex than it was. Fixed ones are reported so the baseline can
// shrink:  node scripts/lint.mjs            check (npm test runs this)
//          node scripts/lint.mjs --update   write the baseline from the code as it is now (after fixing, never to hide)
import { readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASELINE = new URL('../lint-baseline.json', import.meta.url);
// fileURLToPath, not .pathname: a folder name with a space arrives as "%20" in a URL and is then not a real path.
const root = fileURLToPath(new URL('..', import.meta.url));

// A problem's kind: its file, rule and message with the figures taken out ("complexity of #"); its size: the first
// figure in the message (a complexity, a depth, a count of parameters), so a function that grows is caught. Quoted
// names are taken out first: in "Function 'parseV2' has a complexity of 16" the size is 16, not the 2 in the name.
export function kindOf(file, m) {
  return `${file}|${m.ruleId}|${m.message.replace(/\d+/g, '#')}`;
}
export function sizeOf(m) {
  const n = m.message.replace(/'[^']*'/g, '').match(/\d+/);
  return n ? Number(n[0]) : 0;
}

// Group problems by kind → { count, max }.
export function tally(problems) {
  const out = {};
  for (const p of problems) {
    const t = (out[p.kind] ||= { count: 0, max: 0 });
    t.count += 1;
    t.max = Math.max(t.max, p.size);
  }
  return out;
}

// Compare what is found now with the baseline → { added: [kinds], fixed: number }.
export function compare(now, base) {
  const added = [];
  let fixed = 0;
  for (const [kind, t] of Object.entries(now)) {
    const b = base[kind];
    if (!b || t.count > b.count || t.max > b.max) added.push(kind);
  }
  for (const [kind, b] of Object.entries(base)) fixed += Math.max(0, b.count - (now[kind]?.count || 0));
  return { added, fixed };
}

async function main() {
  const { ESLint } = await import('eslint');
  const eslint = new ESLint({ cwd: root });
  const results = await eslint.lintFiles(['.']);
  const problems = [];
  let warnings = 0;
  for (const r of results) {
    const file = relative(root, r.filePath);
    for (const m of r.messages) {
      if (m.fatal) { console.error(`${file}:${m.line} cannot be read: ${m.message}`); process.exitCode = 1; continue; }
      if (m.severity === 1) { warnings += 1; continue; }
      problems.push({ kind: kindOf(file, m), size: sizeOf(m), where: `${file}:${m.line}`, text: `${m.message} (${m.ruleId})` });
    }
  }
  const now = tally(problems);
  if (process.argv.includes('--update')) {
    const sorted = Object.fromEntries(Object.entries(now).sort(([a], [b]) => a.localeCompare(b)));
    writeFileSync(BASELINE, JSON.stringify(sorted, null, 1) + '\n');
    console.log(`lint baseline written: ${problems.length} known problems in ${Object.keys(now).length} kinds`);
    return;
  }
  let base = {};
  try { base = JSON.parse(readFileSync(BASELINE, 'utf8')); } catch { /* no baseline: everything is new */ }
  const { added, fixed } = compare(now, base);
  const known = problems.length - problems.filter((p) => added.includes(p.kind)).length;
  console.log(`lint: ${known} known problems (lint-baseline.json), ${warnings} warnings (size and line length)`);
  if (fixed) console.log(`lint: ${fixed} known problems fixed — run "node scripts/lint.mjs --update" to lock that in`);
  if (added.length) {
    console.error('\nNEW lint problems (the standard\'s limits apply to new and changed code):');
    for (const p of problems.filter((x) => added.includes(x.kind))) console.error(`  ${p.where}  ${p.text}`);
    process.exitCode = 1;
  }
}

// Was this file started directly (node scripts/lint.mjs), not imported by a test? Both sides are compared as real
// paths: comparing the URL with the typed path as text was false for a folder with a space in its name and for a
// path through a symlink, and then nothing ran and the check passed without looking at a single file.
export function startedDirectly(metaUrl, argv1) {
  if (!argv1) return false;
  try { return realpathSync(fileURLToPath(metaUrl)) === realpathSync(argv1); } catch { return false; }
}

if (startedDirectly(import.meta.url, process.argv[1])) await main();
