// Makes a GitHub Release for each version tag that has none yet. Its text is what the changelogs say about the version.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const numbers = (tag) => tag.slice(1).split('.').map(Number);

/** The version tags without a release, the oldest first. */
export const missing = (tags, released) =>
  tags
    .filter((tag) => /^v\d+\.\d+\.\d+$/.test(tag) && !released.includes(tag))
    .sort((a, b) => numbers(a).reduce((order, part, at) => order || part - numbers(b)[at], 0));

/** The changes of a version, out of the text of one or more changelogs. Nothing when none of them has the version. */
export function notes(changelogs, version) {
  const having = new Map(); // a change, and the packages that have it
  const packages = [];
  for (const text of changelogs) {
    const section = text.split(/^## /m).find((part) => part.split('\n', 1)[0].trim() === version);
    if (section === undefined) continue;
    const name = text.match(/^# (.+)$/m)?.[1];
    packages.push(name);
    for (const part of section.split(/^(?=- |### )/m)) {
      // Not for readers: the versions of our own packages, which go together anyway.
      if (!part.startsWith('- ') || /^- (Updated dependencies|@brishstack\/[\w-]+@\d)/.test(part)) continue;
      const change = part.replace(/^- (?:[0-9a-f]{7,40}: )?/, '').trimEnd();
      having.set(change, [...(having.get(change) ?? []), name]);
    }
  }
  if (packages.length === 0) return undefined;
  if (having.size === 0) return 'No changes in this release.';
  // Names stand in code marks: GitHub reads a bare @name as a person.
  return [...having]
    .map(([change, names]) => (names.length === packages.length ? `- ${change}` : `- **${names.map((name) => `\`${name}\``).join(', ')}:** ${change}`))
    .join('\n');
}

function run() {
  const repo = process.env.GITHUB_REPOSITORY;
  const gh = (args, input) => execFileSync('gh', args, { encoding: 'utf8', input, stdio: ['pipe', 'pipe', 'inherit'] });
  const lines = (path, field) => gh(['api', '--paginate', `repos/${repo}/${path}`, '--jq', `.[].${field}`]).split('\n');
  const files = ['CHANGELOG.md'];
  if (existsSync('packages')) for (const name of readdirSync('packages')) files.push(`packages/${name}/CHANGELOG.md`);
  const changelogs = files.filter((file) => existsSync(file)).map((file) => readFileSync(file, 'utf8'));

  for (const tag of missing(lines('tags', 'name'), lines('releases', 'tag_name'))) {
    const text = notes(changelogs, tag.slice(1));
    if (text === undefined) {
      console.log(`::warning::No changelog says anything about ${tag}, so it gets no release.`);
      continue;
    }
    gh(['release', 'create', tag, '--repo', repo, '--verify-tag', '--title', tag, '--notes-file', '-'], text);
    console.log(`Made the release of ${tag}.`);
  }
}

if (import.meta.main) run();
