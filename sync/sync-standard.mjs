#!/usr/bin/env node
// Copies STANDARD.md from this wiki into each project as a pull request (never a push to main).
// Needs the GitHub CLI signed in (`gh auth status`). Run from the wiki's root:
//   node sync/sync-standard.mjs            → every project in PROJECTS
//   node sync/sync-standard.mjs daybook    → one project
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const OWNER = 'etherhtun';
const PROJECTS = ['daybook', 'kairos-optix', 'kairos-journal', 'kairos-feeder'];

const text = readFileSync(new URL('../STANDARD.md', import.meta.url), 'utf8');
const version = (text.match(/^Version (\d+)/m) || [])[1];
if (!version) throw new Error('STANDARD.md has no "Version N" line');

const gh = (args, input) => execFileSync('gh', ['api', ...args], { input, encoding: 'utf8' });
const json = (args, input) => JSON.parse(gh(args, input) || 'null');
const tryJson = (args) => { try { return json(args); } catch { return null; } };

function sync(repo) {
  const base = json([`repos/${OWNER}/${repo}`]).default_branch;
  const current = tryJson([`repos/${OWNER}/${repo}/contents/STANDARD.md?ref=${base}`]);
  if (current && Buffer.from(current.content, 'base64').toString('utf8') === text) return `${repo}: already current`;

  const branch = `standard-v${version}`;
  const head = json([`repos/${OWNER}/${repo}/git/ref/heads/${base}`]).object.sha;
  if (!tryJson([`repos/${OWNER}/${repo}/git/ref/heads/${branch}`])) {
    json(['-X', 'POST', `repos/${OWNER}/${repo}/git/refs`, '--input', '-'], JSON.stringify({ ref: `refs/heads/${branch}`, sha: head }));
  }
  const onBranch = tryJson([`repos/${OWNER}/${repo}/contents/STANDARD.md?ref=${branch}`]);
  json(['-X', 'PUT', `repos/${OWNER}/${repo}/contents/STANDARD.md`, '--input', '-'], JSON.stringify({
    message: `docs: STANDARD.md version ${version} from engineering-wiki`,
    content: Buffer.from(text).toString('base64'),
    branch,
    ...(onBranch ? { sha: onBranch.sha } : {}),
  }));
  const open = json([`repos/${OWNER}/${repo}/pulls?head=${OWNER}:${branch}&state=open`]);
  if (open.length) return `${repo}: updated ${open[0].html_url}`;
  const pr = json(['-X', 'POST', `repos/${OWNER}/${repo}/pulls`, '--input', '-'], JSON.stringify({
    title: `STANDARD.md version ${version}`,
    head: branch,
    base,
    body: `Brings STANDARD.md to version ${version} from engineering-wiki. Review the changes there before merging.`,
  }));
  return `${repo}: opened ${pr.html_url}`;
}

const only = process.argv.slice(2);
for (const repo of only.length ? only : PROJECTS) {
  try { console.log(sync(repo)); } catch (e) { console.error(`${repo}: failed — ${e.message.split('\n')[0]}`); }
}
