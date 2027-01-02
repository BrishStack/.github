# Roadmap

A plan, not a promise. It has no dates, because dates for a small project are guesses. [`js`](https://github.com/BrishStack/js/blob/main/ROADMAP.md) and [`css`](https://github.com/BrishStack/css/blob/main/ROADMAP.md) have a longer version of their own.

## Where we are

All packages are on npm as `0.1`: `editor` since 2 January 2027, the others since 31 December 2026. Each is tested in three browsers and has its guides at `https://<name>.brishstack.com`.

| Package | Ready | Known gaps |
| --- | --- | --- |
| `js` | signals, components, store, compiler, server rendering | see its own roadmap |
| `css` | classes, component classes, command, Vite plugin, use in the browser | see its own roadmap |
| `icons` | 304 icons in two styles, and 32 company logos | |
| `primitives` | every planned component, for BrishStack and six other frameworks | not tried with screen readers; by touch, only three components on an Android phone |
| `ui` | 84 components, a theme builder, the `bsui` command | the same; works with BrishStack only |
| `router` | matching, loading, server rendering, for BrishStack and six other frameworks | |
| `editor` | text made of blocks, with tables, pictures, videos, files and columns, for BrishStack and six other frameworks | by hand only tried in Chrome on an Android phone; not on an iPhone or with screen readers |
| `press` | guides, search, languages, live examples | promised only for our own sites for now |
| `cli` | starting, adding to, checking and upgrading a project | not tried on Windows |

## Next

- try the packages on real phones, with screen readers, and on Windows;
- fix what the first users find.

## Until 1.0

Real use, and what it teaches us. It is expected to change some names. When a package becomes `1.0.0` is in decision 16 of [DECISIONS.md](./DECISIONS.md).

## How to move something up

Tell us what you tried and where it hurt: [SUPPORT.md](./SUPPORT.md). A page that broke or a number you measured counts for more than a wish.
