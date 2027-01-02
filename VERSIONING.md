# Versions

What a version number promises. This applies to every `@brishstack/*` package. [`js`](https://github.com/BrishStack/js/blob/main/VERSIONING.md) and [`css`](https://github.com/BrishStack/css/blob/main/VERSIONING.md) have a longer version of their own, public from their first release.

The packages follow [Semantic Versioning 2.0](https://semver.org/). Each repository has its own number. Only the five packages of `js` always share one.

## Before 1.0

| From | Can it break your code? |
| --- | --- |
| `0.1.0` to `0.1.1` | No, only fixes |
| `0.1.0` to `0.2.0` | Yes. Each change that can is in the changelog |

Use an exact version, or a range with `~`, such as `~0.1.0`. Update the `@brishstack/*` packages of a project together.

A package becomes `1.0.0` under the conditions of decision 16 in [DECISIONS.md](./DECISIONS.md).

## From 1.0

| Change | Release |
| --- | --- |
| Bug fix, accessibility fix, faster, nothing new to use | patch |
| New export, prop, option, component or icon | minor |
| An export, prop or icon removed or renamed; a default or a documented behaviour changed | major |

## What the promise covers

| Package | Covered |
| --- | --- |
| all | What the guides describe, the documented entries, and their types |
| `primitives` | The parts and their props, the keyboard behaviour, and the `data-*` attributes for styling |
| `ui` | The same, the names of the theme values, and the `bsui` command. Files that `bsui add` copied are yours, and we never change them |
| `icons` | The names of the icons. A drawing may get better in any release. A company logo may change or go at any time, when its owner changes it or asks for it |
| `router` | How addresses are written and matched |
| `editor` | The shape of a document and how it is checked, the commands, the keys, and the `--editor-*` variables for styling |
| `press` | The settings, the `bspress` command, and the addresses it gives to pages |

Not covered, and free to change in any release:

- anything the guides do not describe, and files reached by a path inside `dist` or `src`;
- elements and class names inside a component that no guide names;
- the wording of errors and warnings;
- sizes and speeds.

`press` is promised only for our own documentation for now: decision 19–20 in [DECISIONS.md](./DECISIONS.md).

## When something goes away

After `1.0`, it is first marked as deprecated in a minor release that names the replacement. It keeps working for at least one more minor release, and is removed in the next major one. On `0.x` it can go in any minor release, and the changelog says so.

A published version is never replaced. A bad release is followed by a new one.

Which versions get security fixes: [SECURITY.md](./SECURITY.md).
