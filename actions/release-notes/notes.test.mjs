import assert from 'node:assert/strict';
import { test } from 'node:test';
import { missing, notes } from './notes.mjs';

const css = `# @brishstack/css

## 0.1.10

### Patch Changes

- 1e8c75e: A shorter README.

## 0.1.1

### Minor Changes

- dee8ea6: First line.

  Second line.
- Another one, without a commit.
`;

test('takes the changes of one version, without the marks of commits', () => {
  assert.equal(notes([css], '0.1.1'), '- First line.\n\n  Second line.\n- Another one, without a commit.');
  assert.equal(notes([css], '0.1.10'), '- A shorter README.');
});

test('a version that no changelog has gives nothing', () => assert.equal(notes([css], '0.1.2'), undefined));

test('several packages: a change of all once, a change of some with their names, and no list of versions', () => {
  const signals = '# @brishstack/signals\n\n## 0.2.0\n\n### Minor Changes\n\n- aaaaaaa: For all.\n';
  const web = `# @brishstack/web

## 0.2.0

### Minor Changes

- aaaaaaa: For all.

### Patch Changes

- Only here.
- Updated dependencies [aaaaaaa]
  - @brishstack/signals@0.2.0
- @brishstack/compiler@0.2.0
  - @brishstack/js@0.2.0
`;
  assert.equal(notes([signals, web], '0.2.0'), '- For all.\n- **`@brishstack/web`:** Only here.');
});

test('a version without changes says so', () => {
  assert.equal(notes(['# a\n\n## 1.0.0\n\nNo changes in this release.\n'], '1.0.0'), 'No changes in this release.');
});

test('names the version tags without a release, the oldest first', () => {
  assert.deepEqual(missing(['v0.1.10', 'v0.1.2', 'v0.1.1', 'v1', 'next', 'v0.2.0-beta.1'], ['v0.1.1']), ['v0.1.2', 'v0.1.10']);
});
