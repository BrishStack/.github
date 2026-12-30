# BrishStack frontend stack: decisions

The `@brishstack/*` packages are a general-purpose frontend stack: reactivity, styling, icons, components, routing, a block editor and a docs-site generator. They are built for anyone, and BrishCore (BrishStack's CMS) is their first user. This document records what was decided, and why, so contributors don't have to rediscover it.

Changing a decision is fine. Do it with a pull request that edits this file and explains what changed.

## Scope and audience

**1. Audience: a general frontend stack for anyone.** BrishCore uses the published packages exactly as any other project would. Consequences: stable public APIs, TypeScript types, browser support guarantees, and documentation written for people who have never seen BrishCore.

**2. Repositories: one per product area.** Packages that change together share a repository under the `BrishStack` GitHub organisation (written `brishstack/<name>` below), with one CI setup, and each is published to npm on its own. A change across packages in one repository lands in one pull request. Across repositories, it lands and releases in the lower package first.

**3. Dependencies between packages: one shared copy of the engine.**
- The packages in `brishstack/js` share one version number. Other packages have their own semantic version. Each package has its own changelog.
- `@brishstack/signals` (the reactive engine) is a **normal dependency** of the packages that always need it (changed 2026-12-30, before a peer dependency), so one name is enough to install, such as `npm install @brishstack/ui`. Where it is needed only for one entry, as in `router` and `icons`, it is an optional peer dependency.
- An app must have one copy of the engine: a signal from one copy is not tracked by effects from another. The five `js` packages ask for exactly their own version, and all others accept a wide range, so a package manager can settle on one. `@brishstack/signals` warns at load time if a second copy is present.
- `@brishstack/css` is a normal dependency of the packages that use it, `ui` and `press`, for the same reason (changed 2026-12-30). `primitives` does not need it.
- Our other packages are normal dependencies too.

## Packages and build order

| # | Repository | npm package | Contents |
| --- | --- | --- | --- |
| 1 | `brishstack/tsconfig` | `@brishstack/tsconfig` | Shared TypeScript configuration |
| 2 | `brishstack/js` | `@brishstack/signals` | Reactive engine, usable without any UI |
| 2 | `brishstack/js` | `@brishstack/js` | Components and control flow for any renderer |
| 2 | `brishstack/js` | `@brishstack/store` | State management |
| 2 | `brishstack/js` | `@brishstack/web` | DOM renderer, JSX element types, `html` templates, server rendering, hydration |
| 2 | `brishstack/js` | `@brishstack/compiler` | Build plugin (Vite, Rollup, esbuild, Bun) and command-line tool compiling JSX to direct DOM code (`<template>` cloning, server output, hydration); required for JSX |
| 3 | `brishstack/css` | `@brishstack/css` | Utility CSS engine (Tailwind-compatible), component classes, build CLI, safe browser runtime, design tokens, editor tooling |
| 3 | `brishstack/primitives` | `@brishstack/primitives` | Unstyled, accessible component behaviour: focus, keyboard, ARIA, positioning, dismissal |
| 4 | `brishstack/icons` | `@brishstack/icons` | Original icon set, stroke and fill, and brand logos |
| 5 | `brishstack/ui` | `@brishstack/ui` | Styled, accessible components built on `primitives` and `css` |
| 6 | `brishstack/router` | `@brishstack/router` | Router: a plain core for any framework or server, and adapters for BrishStack, React, Preact, Vue, Solid, Svelte and Angular |
| 6 | `brishstack/editor` | `@brishstack/editor` | Block editor, including input-method (IME) helpers for Bangla and other scripts |
| 7 | `brishstack/press` | `@brishstack/press` | Markdown-to-static-site generator (VitePress-style) |
| 8 | `brishstack/cli` | `@brishstack/cli` | The commands `brishstack` and `create-brishstack`: new projects, adding packages, one `dev` command, checks and upgrades |
| 9 | `brishstack/docs` | none | The eight documentation sites, built with `press`, and the playground |
| – | `brishstack/themes` | none | Colour themes for code editors, one folder for each editor; on the VS Code Marketplace |
| – | `brishstack/extensions` | none | One extension for code editors that covers all our libraries, one folder for each editor |

The order is the build order: each package only depends on packages above it. The two without a number are for code editors, and no package depends on them.

**17. Package boundaries: one package per purpose.** People install only what they use: `store` needs only `signals`, so it works without components or a renderer. `js` holds no DOM code, so other renderers can be added beside `web`. The router, the editor and the compiler are separate packages because they change at different speeds and many apps don't need them. The compiler is a build tool, not runtime code, but it is versioned and released together with `web` because its output targets `web`'s DOM helpers.

**21. Headless primitives: `@brishstack/primitives`, the behaviour layer under `ui`.** In the spirit of Radix UI, Base UI and Ark UI: components with all the behaviour and no styles. Dialog, popover, menu, select, combobox, tabs, tooltip, accordion and the rest handle focus management, keyboard interaction, ARIA roles and states, positioning, dismissal (outside click, Escape) and scroll locking, following the WAI-ARIA Authoring Practices.
- **Two layers in one package.** A behaviour function per component (`createDialog()` returning state and prop getters) for full control, and compound components built on it (`<Dialog.Root>`, `<Dialog.Trigger>`, `<Dialog.Content>`) for everyday use.
- **For any library** (changed 2026-12-30). `@brishstack/primitives/core` has the behaviour functions, needs `@brishstack/signals` only, and knows no framework. Each component has one description of its parts, and one adapter for each library makes the real parts from it: the main entry for BrishStack, and `/react`, `/preact`, `/vue`, `/solid`, `/svelte` and `/angular`. So behaviour is written once, and the same tests run for every library. `@brishstack/ui` is for BrishStack today and gets the same six later, as `@brishstack/ui/react/button`: the classes of each component are already apart from what draws it.
- **No styles, no `@brishstack/css` dependency.** Parts expose `data-state`, `data-disabled` and similar attributes for styling. `@brishstack/ui` adds the BrishStack look on top; anyone can use `primitives` with their own design.
- Every primitive is tested in real browsers with keyboard and screen-reader semantics checked by axe-core (decision 8), and is translatable and right-to-left aware.

**23. The router has a plain core and thin adapters.** `@brishstack/router/core` has no dependencies and knows no framework: it matches addresses, loads data, handles Back, focus, the title and scroll, and runs in browsers and on servers. `@brishstack/router` is that core plus the views, links and signals of BrishStack.
- `primitives` is built the same way (decision 21).
- Adapters (changed 2026-12-30): `/react`, `/preact`, `/vue`, `/solid`, `/svelte` and `/angular`, the same six as in `primitives`. Each includes the functions of the core, and its framework is an optional peer dependency.
- `/core` never imports anything outside its own folder. A test checks it.

## Language, format and tooling

**4. Language: TypeScript.** All packages are written in TypeScript. Types are generated by `tsc`, never hand-written.

**5. JSX: the compiler is required; write reactive code by calling signals.** Users write:

```json
{ "extends": "@brishstack/tsconfig" }
```

The preset sets `"jsx": "react-jsx"` with `jsxImportSource` set to `@brishstack/js`: it is TypeScript's name for the automatic JSX runtime, and nothing from React is used. The `@brishstack/compiler` build plugin (Vite, Rollup, esbuild, Bun) or its command-line tool compiles JSX from source to direct code, with `<template>` cloning for SolidJS-level speed. Element types come from the renderer the project imports (`@brishstack/web` adds the HTML, SVG and MathML elements). Reactive code is written one way: call signals like any function (`count()`, `user().name`) and the compiler keeps those places live. JSX run without the compiler fails with an error, never a silent "renders once". Pages with no build step use `html` tagged templates, where anything live is written as a function (`${() => count()}`).

**6. Output: ES modules only.** ES2022 output with `.js` and `.d.ts` files and an `exports` map. No CommonJS build: it would double the output and allow two copies of the runtime (one ES module, one CommonJS).

Supported environments:
- Browsers: the last two versions of Chrome, Edge, Firefox and Safari; Safari on iOS 16 and later.
- Server rendering: Node.js 22+ (Node.js 20 reached end-of-life in April 2026), Bun, Deno. CI renders a page in each.

**7. Build tool: `tsc`, and the BrishStack compiler wherever there is JSX.** `tsc` checks types and emits the declaration files. A package with no JSX (`signals`, `js`, `store`, `web`, `compiler`) has its JavaScript emitted by `tsc` too: the compiler would only strip the types, giving the same output with one more tool. A package with JSX (`primitives`, `ui` and the rest) gets its JavaScript from `@brishstack/compiler`'s command-line tool, and apps use its plugin. Either way there is one output file per source file, so bundlers can drop unused modules and CDN users load only what they import. A single-file bundle can be added per package with esbuild if needed.

**8. Testing: Vitest, Vitest browser mode with Playwright, and axe-core.**
- Logic tests run against a simulated DOM (happy-dom).
- Anything involving focus, keyboard, layout or events runs in real Chromium, Firefox and WebKit.
- axe-core checks the rendered output of every component for accessibility problems.

## Naming and styling

**9. Public prefix: `bs`.** CSS custom properties are `--bs-*`, data attributes `data-bs-*`, cascade layers `bs.*`. Utility classes (`flex`, `p-4`) and `@brishstack/css`'s component classes (`.btn`, `.card`) are unprefixed: familiar names win over clash-proofing. Component classes live in the `bs.components` layer, below utilities, so any utility overrides them; unlayered page CSS (an app's own `.btn`, Bootstrap's) overrides both, and the docs say so. Product-specific class names (such as BrishCore's `bc-*`) never appear in the packages; applications add their own classes through `className`.

Bootstrap 5 also uses `--bs-*` variables and `data-bs-*` attributes. To avoid clashes on pages that load both, no BrishStack token or attribute may reuse a name Bootstrap 5 defines. A test enforces this against Bootstrap's published list.

**18. Utility class names: Tailwind-compatible, plus our own.** `@brishstack/css` is a standalone product that competes for Tailwind users on safety and integration, not on speed.
- Class names, variants and their computed styles follow Tailwind's, for its whole vocabulary, proven by a parity suite in real browsers. A Tailwind user's classes work unchanged.
- On top: our own utilities, variants and component classes, and safety by default: validated arbitrary values, a fuzzed parser, and a runtime made for markup we don't control.
- Not a drop-in for Tailwind's JavaScript configuration: `tailwind.config.js` and the plugin API do not carry over; configuration is written in CSS.
- A generated list of every supported utility is published, and unknown classes get a warning with a suggestion.
- Our own editor tooling (a VS Code extension and a Prettier plugin) is driven by the same registry.
- An optional prefix setting (`@prefix "bs"` gives `bs:flex`) is available for pages that also load Tailwind.

## Icons

**10–11. An original icon set, drawn from scratch, in stroke and fill styles.**
- Every icon is newly drawn, so the set is entirely MIT-licensed with no third-party notices (brand logos aside, see below). Icons are not traced or adapted from other sets.
- Every icon exists in two variants: `<Icon name="trash" variant="fill" />`, with `stroke` as the default.
- Icons are drafted in batches and reviewed by a person before release.
- The starting set keeps the 109 icon names already used by BrishCore.
- Brand logos ship in the same package, named `brand-*` (`brand-github`). They are the exception to the rules above: each is in one colour, with its owner's shape as fill and our line drawing of it as stroke, and `BRANDS.md` records its source and its owner's rules. As in other icon sets, they are included without the owners' permission, and one is removed if its owner asks. The MIT license does not cover them.

## Legal and community

**12. License: MIT** for all `@brishstack/*` packages. It matches the ecosystem (React, Vue, Svelte, Solid, Tailwind) and is compatible with GPL projects such as WordPress plugins. BrishCore itself remains Apache-2.0.

**13. Contributions: Developer Certificate of Origin (DCO).** Every commit is signed off (`git commit -s`); a check blocks pull requests without it. There is no CLA.

**14. Copyright holder: BrishStack.** `LICENSE` files read `Copyright (c) <year> BrishStack`.

**Security reports:** security@brishstack.com or GitHub's private vulnerability reporting. See [SECURITY.md](./SECURITY.md).

## Releases

**15. Releases: Changesets, GitHub Actions and npm Trusted Publishing.**
- Each pull request that changes a package includes a changeset describing the change. Before a package's first release, one changeset describes that release, and pull requests keep it up to date.
- To release, a maintainer runs `npm run version-packages` (Changesets) locally. It bumps the version and writes the changelog; the maintainer commits it with their sign-off and pushes it to `main`.
- On `main`, the release workflow publishes any version that is not on npm yet, then tags it. Bots never author commits.
- Publishing uses npm Trusted Publishing (OIDC), so no npm token exists. Every release has a provenance attestation linking it to its source commit; provenance requires the repository to be public.
- Workflows use only GitHub's official actions (`actions/*`); no third-party actions.
- Releases only happen from `main` after all checks pass.

**16. Versions start at `0.1.0`.** While on `0.x`, minor versions may contain breaking changes, each listed in the changelog. A package reaches `1.0.0` when:
- it is fully written in TypeScript with types checked in CI;
- it passes browser tests in Chromium, Firefox and WebKit, and (for UI) axe accessibility checks;
- translation support is shipped (UI packages);
- the icon set is complete in both styles (icons);
- it is documented on its docs site;
- BrishCore has run on the published version for at least a month.

A repository stays private until the first `0.1.0` release of one of its packages, and becomes public at that release.

## Documentation

**19–20. Docs are built with BrishStack's own tool, `@brishstack/press`.**
- `press` is developed as a real package, but promised only for BrishStack's own docs until it is proven; then its configuration and theme become a stable public API.
- Markdown parsing and code highlighting use established libraries (such as `markdown-it` and `shiki`) at build time only. Nothing from them ships to readers' browsers. The no-runtime-dependency rule applies to code that runs on users' sites, not to build tools.
- Each package keeps its documentation in its own `docs/` folder; the `brishstack/docs` repository assembles them at build time.
- There are eight sites, not one. `docs.brishstack.com` is the main one: it helps people choose a package, teaches them together, has the playground and searches all eight. `js`, `css`, `primitives`, `icons`, `ui`, `router` and `press` each have a site at `<name>.brishstack.com`. `cli` is documented on the main one.
- All eight are made in `brishstack/docs`, from one shared design.
- brishstack.com itself belongs to BrishStack's main product.

## How BrishCore uses the stack

**22. Pinned versions, bundled into releases.** BrishCore lists exact `@brishstack/*` versions in its `package.json` and copies their built files into `public/assets/` when a release is built. Sites never load BrishStack from a CDN at runtime (privacy, intranets, offline installs). Until `0.1.0` is published, BrishCore keeps its current built-in copies.

## Open items

- Translation design for UI text (planned before `1.0.0`).
- Trademark registration for "BrishStack".
