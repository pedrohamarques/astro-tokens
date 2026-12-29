# Astro Tokens Rebirth

A continuation of [Magnetis Astro Tokens](https://github.com/magnetis/astro-tokens): design tokens based on the original **Magnetis Astro** design system, for React Native and web projects.

This repository is maintained by **Pedro Almeida**. It is not an official Magnetis project and is not affiliated with or endorsed by Magnetis.

## Source of truth

This repository is the source of truth for these tokens. There is no design file or other source to sync with: change values in `tokens/primitive/`, as described in the [contributing guide](.github/CONTRIBUTING.md).

## Project origin and attribution

The original Astro Tokens package was created for the Astro design system at Magnetis and provided default tokens for Astro Native and projects based on that system. The original project and its foundational work are credited to **Magnetis and its original contributors**. This package is maintained independently and may evolve; compatibility with the original is not guaranteed.

## Installation

```bash
npm install @pedrohalmeida/astro-tokens
```

| Import | For | Contents |
|---|---|---|
| `@pedrohalmeida/astro-tokens/native` | React Native | Unitless numbers, shadow props, text styles, gradients, themes |
| `@pedrohalmeida/astro-tokens/web` | Web JavaScript and CSS-in-JS | Values with units, text styles, gradients, themes |
| `@pedrohalmeida/astro-tokens/css` | Web | CSS custom properties and text classes, light theme |
| `@pedrohalmeida/astro-tokens/css/dark.css` | Web | Dark theme overrides |
| `@pedrohalmeida/astro-tokens/tokens.json` | Tools | Resolved token values |

The JavaScript entries are ES modules with types. With Jest, add the package to the packages Babel transforms (`transformIgnorePatterns`). Import paths rely on package `exports`, which Metro supports by default from React Native 0.79.

## Usage

Use the semantic themes and text styles in apps. The raw `colors` scales are the palette the themes are built from.

### React Native

```js
import { themes, textStyles, sizes, radius, shadows } from '@pedrohalmeida/astro-tokens/native';

const theme = themes.light; // or themes.dark, for example from useColorScheme()

const card = {
  backgroundColor: theme.background.elevated,
  borderColor: theme.border.subtle,
  borderRadius: radius[8],
  padding: sizes[16],
  ...shadows[1],
};

const title = { ...textStyles.headingMedium, color: theme.text.primary };
```

`shadows` contains both the `shadow*` props with `elevation` and a `boxShadow` string. On React Native versions that support `boxShadow`, use one or the other, not both.

Gradients, motion, the pressed opacity and the stacking order are the same in both themes:

```js
import { gradients, durations, easing, opacity, zIndex } from '@pedrohalmeida/astro-tokens/native';

gradients.milkyWay; // { colors: ['#498bfa', '#d18ad3'], locations: [0, 1] }
durations[200]; // 200, in milliseconds
easing.enter; // [0, 0, 0.2, 1], for Easing.bezier(x1, y1, x2, y2)
opacity.pressed; // 0.7
zIndex.modal; // 300
```

Gradients run from the bottom left to the top right. Disabled states use the `disabled` theme colors, not opacity.

### Web

```js
import '@pedrohalmeida/astro-tokens/css';
import '@pedrohalmeida/astro-tokens/css/dark.css'; // after the line above
```

```css
.card {
  background: var(--astro-background-elevated);
  border: var(--astro-border-width-1) solid var(--astro-border-subtle);
  border-radius: var(--astro-radius-8);
  padding: var(--astro-size-16);
}
```

Gradients, durations, easing curves, opacity and the stacking order are also variables:

```css
.badge {
  background: var(--astro-gradient-milky-way);
  transition: opacity var(--astro-duration-200) var(--astro-easing-standard);
  z-index: var(--astro-z-index-sticky);
}

.badge:active {
  opacity: var(--astro-opacity-pressed);
}
```

```html
<h2 class="astro-text-heading-medium">Title</h2>
```

The dark theme follows the system setting. Set `data-theme="light"` or `data-theme="dark"` on the root element to override it.

### Fonts

The package does not ship font files. The text styles use [Poppins](https://fonts.google.com/specimen/Poppins).

- **Web:** load Poppins in weights 400, 600 and 700.
- **React Native:** add the font files to the app under these names: `Poppins-Regular`, `Poppins-SemiBold` and `Poppins-Bold`. Do not set `fontWeight` together with these families.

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

## Preview

`npm run preview` builds `site/index.html`, a page showing colors, gradients, typography, spacing, radius and shadows.

## Releases

Versions and the changelog are managed with [Changesets](https://github.com/changesets/changesets). Run `npm run changeset` in any pull request that changes what gets published. See the [contributing guide](.github/CONTRIBUTING.md#releases).

## Issues and maintenance

This fork is maintained by **Pedro Almeida**. Report bugs or propose improvements in the [Astro Tokens Rebirth issue tracker](https://github.com/pedrohamarques/astro-tokens/issues). The original Magnetis issue tracker and contact addresses are not support channels for this fork.

## License

Apache License 2.0, consistent with the original project's package metadata. Preserve the upstream LICENSE, copyright notices, and any applicable NOTICE file when redistributing this fork. Original authors retain attribution for their contributions; modifications to this fork are independently maintained.
