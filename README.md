# Astro Tokens Rebirth

A continuation of [Magnetis Astro Tokens](https://github.com/magnetis/astro-tokens): design tokens based on the original **Magnetis Astro** design system, for React Native and web projects.

This repository is maintained by **Pedro Almeida**. It is not an official Magnetis project and is not affiliated with or endorsed by Magnetis.

## Source of truth

This repository is the source of truth for these tokens. There is no design file or other source to sync with: change values in `tokens/primitive/`, as described in the [contributing guide](.github/CONTRIBUTING.md).

## Project origin and attribution

The original Astro Tokens package was created for the Astro design system at Magnetis and provided default tokens for Astro Native and projects based on that system. The original project and its foundational work are credited to **Magnetis and its original contributors**. This package is maintained independently and may evolve; compatibility with the original is not guaranteed.

## Installation

Once published on npm:

```bash
npm install @pedrohalmeida/astro-tokens
```

The package is configured to expose `index.js` and `index.d.ts`, and to include the `dist/` directory. `dist/` is generated and not committed; `npm pack` and `npm publish` build it first, and `npm run test:package` checks the packed result. Refer to the exported files for the available tokens and import paths.

## Usage

Use the semantic themes and text styles in apps. The raw `colors` scales are the palette the themes are built from.

```js
import { themes, textStyles, sizes, radius } from '@pedrohalmeida/astro-tokens';

const theme = themes.light; // or themes.dark

const card = {
  backgroundColor: theme.background.elevated,
  borderColor: theme.border.subtle,
  borderRadius: radius[8],
  padding: sizes[16],
};

const title = { ...textStyles.headingMedium, color: theme.text.primary };
```

Text styles use absolute numbers, as React Native expects. Web-specific outputs are not available yet.

## Development

```bash
npm ci
npm run lint
npm run typecheck
npm run test:ci
npm run build
npm run test:package
```

For interactive conventional commit messages, use `npx git-cz` if available in your local setup. Commitlint is configured as a development dependency.

## Publishing

Before a release, check the build, package contents, and security audit:

```bash
npm run build
npm audit
npm pack --dry-run
```

After verifying the package contents and your npm publishing permissions, publish the public scoped package with `npm publish --access public`.

## Issues and maintenance

This fork is maintained by **Pedro Almeida**. Report bugs or propose improvements in the [Astro Tokens Rebirth issue tracker](https://github.com/pedrohamarques/astro-tokens/issues). The original Magnetis issue tracker and contact addresses are not support channels for this fork.

## License

Apache License 2.0, consistent with the original project's package metadata. Preserve the upstream LICENSE, copyright notices, and any applicable NOTICE file when redistributing this fork. Original authors retain attribution for their contributions; modifications to this fork are independently maintained.
