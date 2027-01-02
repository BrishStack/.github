# Compatibility

What the packages are made for, and what is tested. [`js`](https://github.com/BrishStack/js/blob/main/COMPATIBILITY.md) and [`css`](https://github.com/BrishStack/css/blob/main/COMPATIBILITY.md) have a longer version of their own, public from their first release.

## Everywhere

| | Supported | Tested in |
| --- | --- | --- |
| Chrome, Edge | the last two versions | Chromium. Edge itself is not run |
| Firefox | the last two versions | Firefox |
| Safari on a Mac | the last two versions | WebKit, the engine of Safari |
| Safari on iPhone and iPad | iOS 16 and later. `css`, and so `ui`, needs 16.4 | WebKit on a computer, not on a phone |
| Node.js | 22 and later. `press` needs 22.12 | 22, 24 and 26 |
| TypeScript | 5 and 7 | the newest of each |

Everything is written as ES modules. There is no CommonJS build.

**Not tried yet:** iPhones, tablets and screen readers. On an Android phone, only three components of `primitives` have been tried by hand: combobox, dialog and slider. The accessibility rules that a program can check are tested; how it sounds is not.

## Other frameworks

`primitives`, `router` and `editor` work with BrishStack and with six other frameworks. All of them have the same components and functions.

| Framework | `primitives` | `router` | `editor` |
| --- | --- | --- | --- |
| React | 19 | 19 | 19 |
| Preact | 11 | 11 | 11 |
| Vue | 3.5 | 3.5 | 3.5 |
| Solid | 2 | 2 | 2 |
| Svelte | 5.29 and later | 5.3 and later | 5.3 and later |
| Angular | 22 | 22 | 22 |

The tests run with the newest version of each, not with the oldest one in the table. Anything else can use the `/core` entry, which knows no framework.

`icons` works anywhere as SVG text, SVG files and a custom element. `ui` works with BrishStack only.

## Tools

- `ui` and the components for BrishStack are published compiled. Your own JSX needs `@brishstack/compiler`, which has plugins for Vite, Rollup, esbuild and Bun.
- `press` needs Vite 8.

## Something does not work?

If the tables say it should, it is a bug: please open an issue with the browser, its version and a small example. See [SUPPORT.md](./SUPPORT.md).
