# Roadmap

A plan, not a promise. It has no dates, because dates for a small project are guesses. [`js`](https://github.com/BrishStack/js/blob/main/ROADMAP.md) and [`css`](https://github.com/BrishStack/css/blob/main/ROADMAP.md) have a longer version of their own, public from their first release.

## Where we are

Only `@brishstack/tsconfig` is on npm. The other packages are built and tested, and each has its guides. The repository of a package becomes public with its first release.

| Package | Ready | Known gaps |
| --- | --- | --- |
| `js` | signals, components, store, compiler, server rendering | see its own roadmap |
| `css` | classes, component classes, command, Vite plugin, use in the browser | see its own roadmap |
| `icons` | 304 icons in two styles, and 32 company logos | |
| `primitives` | every planned component, for BrishStack and six other frameworks | not tried with screen readers or by touch on real devices |
| `ui` | 84 components, a theme builder, the `bsui` command | the same; works with BrishStack only |
| `router` | matching, loading, server rendering, for BrishStack and six other frameworks | |
| `press` | guides, search, languages, live examples | promised only for our own sites for now |
| `cli` | a first version | |

## Before the first release, 0.1.0

- try the packages on real phones and with screen readers;
- see every check pass on GitHub, from clean copies;
- publish the packages and put their sites online.

## Until 1.0

Real use, and what it teaches us. It is expected to change some names. When a package becomes `1.0.0` is in decision 16 of [DECISIONS.md](./DECISIONS.md).

Also planned: an extension for code editors, and `editor`, for text made of blocks.

## How to move something up

Tell us what you tried and where it hurt: [SUPPORT.md](./SUPPORT.md). A page that broke or a number you measured counts for more than a wish.
