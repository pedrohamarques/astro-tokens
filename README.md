# Astro Tokens Rebirth

Independently maintained design tokens based on the original **Magnetis Astro** design system.

This repository is maintained by **Pedro Almeida** as a personal fork for continued development and reuse. It is not an official Magnetis project and is not affiliated with or endorsed by Magnetis.

## Project origin and attribution

Astro Tokens Rebirth is a fork of [Magnetis Astro Tokens](https://github.com/magnetis/astro-tokens), originally created for the Astro design system at Magnetis. The original project and its foundational work are credited to **Magnetis and its original contributors**. This fork preserves that history while being independently maintained.

The original Astro Tokens package provided default tokens for Astro Native and projects based on the Astro design system, supporting consistent design and development. This fork may evolve independently; compatibility with the original package is not guaranteed.

## Installation

Once published on npm:

```bash
npm install @pedrohalmeida/astro-tokens
```

The package is configured to expose `index.js` and `index.d.ts`, and to include the `dist/` directory. `dist/` is generated and not committed; `npm pack` and `npm publish` build it first, and `npm run test:package` checks the packed result. Refer to the exported files for the available tokens and import paths.

## Development

```bash
npm ci
npm run lint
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
