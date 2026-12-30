# Contributing to BrishStack

Thanks for helping. This guide applies to every repository in the BrishStack organisation unless a repository has its own `CONTRIBUTING.md`. The reasoning behind the rules is in [DECISIONS.md](./DECISIONS.md).

## Before you start

- **Bugs:** open an issue with a minimal reproduction. For security problems, do **not** open an issue; follow [SECURITY.md](./SECURITY.md).
- **Only tried it?** Tell us how it went: [SUPPORT.md](./SUPPORT.md).
- **New features or API changes:** open an issue first to agree on the design. Public APIs are hard to change once released.
- **Small fixes** (typos, docs, obvious bugs) can go straight to a pull request.

## Setting up

Each package is its own repository. You need Node.js 22 or later.

```sh
git clone git@github.com:BrishStack/<package>.git
cd <package>
npm install
npm test
```

To try a change in another package or app before it is released, link it locally:

```sh
cd <package> && npm run build && npm link
cd ../your-app && npm link @brishstack/<package>
```

## Making a change

1. **Write a failing test first**, then make it pass.
   - Logic: Vitest unit tests.
   - Anything involving focus, keyboard, layout or events: browser tests (Chromium, Firefox and WebKit via Playwright).
   - Components: the automated accessibility check (axe) must pass.
2. **Type-check and lint:** `npm run typecheck` and `npm run check`.
3. **Add a changeset** if the change affects users of the package: `npx changeset`. Pick the version bump using the rules below and describe the change for the changelog. Docs-only and test-only changes don't need one.
4. **Sign off every commit** (see below).
5. Open a pull request. All checks must pass before it can be merged.

### Version bumps

| Change | Bump |
| --- | --- |
| Bug fix, accessibility fix, performance improvement, no API change | patch |
| New export, new optional prop or option, new variant | minor |
| Removing or renaming an export or prop, changing a default, changing documented behaviour (including keyboard behaviour) | major |

While a package is on `0.x`, breaking changes use a **minor** bump and must be called out in the changeset.

### Code rules

- TypeScript, strict mode. No `any` in public types.
- No runtime dependencies on third-party packages. Build and test tools are fine.
- Public CSS names use the `bs` prefix (`--bs-*`, `.bs-*`, `data-bs-*`) and must not reuse a Bootstrap 5 name.
- Interactive components must work with keyboard alone and with screen readers. Document the keyboard behaviour; it is part of the public API.
- User-visible text must be overridable (no hard-coded English in components).

## Releasing (maintainers)

1. Run `npm run version-packages`. It turns the pending changesets into a version bump and changelog entries.
2. Review the diff, then commit it with `git commit -s -m "chore: release vX.Y.Z"` and push to `main`.
3. The release workflow publishes the new version to npm with provenance and tags it. Nothing needs an npm token.

## Developer Certificate of Origin (DCO)

Every commit must include a `Signed-off-by` line certifying that you wrote the change or otherwise have the right to submit it under the project's license, as described in the [Developer Certificate of Origin](https://developercertificate.org/):

```
Signed-off-by: Your Name <you@example.com>
```

`git commit -s` adds it automatically. To fix commits in an open pull request:

```sh
git rebase --signoff main
git push --force-with-lease
```

A check blocks pull requests with unsigned commits.

## License

By contributing, you agree that your contributions are licensed under the license of the repository you contribute to (MIT for `@brishstack/*` packages).

## Code of conduct

Everyone taking part is expected to follow the [Code of Conduct](./CODE_OF_CONDUCT.md).
