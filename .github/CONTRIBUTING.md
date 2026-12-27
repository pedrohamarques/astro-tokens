# Contributing

This repository is the source of truth for the Astro tokens. Values are changed here, in `tokens/primitive/`.

## Token layers

| Folder | Contains |
|---|---|
| `tokens/primitive/` | Raw values: color scales, sizes, fonts |
| `tokens/themes/` | Semantic colors for light and dark. Both files define the same tokens |
| `tokens/semantic/` | Composite tokens, such as text styles |

Semantic tokens reference primitives, for example `{color.blue.600}`. `npm test` checks text contrast (WCAG AA) in both themes.

## Setup

Use the Node.js version in `.nvmrc`, then install the locked dependencies:

```bash
npm ci
```

## Changing tokens

1. Edit the files in `tokens/`. Do not edit `dist/`; it is generated.
2. Run `npm run test:package`. It fails if any published value changed.
3. If the change is intended, accept it with `UPDATE_SNAPSHOT=1 npm run test:package` (in PowerShell: `$env:UPDATE_SNAPSHOT=1; npm run test:package`, then `Remove-Item Env:UPDATE_SNAPSHOT`).
4. Commit the updated `test/package.snapshot.json` with your change, so the new values are visible in review.

Tokens use the DTCG structure (`$value`, `$type`, `$description`) with string values such as `"4px"`. `npm test` validates it.

Removing or renaming a token is a breaking change.

## Checks

```bash
npm run lint
npm run typecheck
npm run test:ci
npm run test:package
```

## Branches and commits

Name branches `feature/*`, `bugfix/*`, `hotfix/*`, `chore/*` or `release/x.y.z`.

Commits follow [Conventional Commits](https://www.conventionalcommits.org/) and are checked by commitlint. Start the description in lowercase and do not end it with a period:

```
feat(colors): add neutral scale
```

Allowed types: `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `release`, `revert`, `style`, `test`.

## Pull requests

Open pull requests against `main` and fill in the template. The checks above run on every pull request.

## Releases

Versions follow [Semantic Versioning](https://semver.org/). Releases are manual for now: from an up-to-date `main`, run `npm version <major|minor|patch>`, `npm publish`, then `git push --follow-tags`. Publishing builds the package first.
