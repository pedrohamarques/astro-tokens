# @pedrohalmeida/astro-tokens

## 0.4.0

### Minor Changes

- 014d2ee: Add `zIndex`, the stacking order of sticky elements, dropdowns, modals, toasts and tooltips, and `easing`, the `standard`, `enter` and `exit` curves. Both are exported by `./native` and `./web`, and as CSS variables.

## 0.3.0

### Minor Changes

- 4a3abcf: Add gradient, duration and opacity tokens, theme colors for disabled, intent, inverse and control states, strong body and caption text styles, and the `headingExtraLarge` and `bodyExtraLarge` text styles. No existing value changed.

## 0.2.1

### Patch Changes

- f5f5160: Update the installation instructions now that the package is published.

## 0.2.0

### Minor Changes

- b4f616c: First release of the modernized package.

  - Separate entry points: `/native`, `/web`, `/css`, `/css/dark.css` and `/tokens.json`. There is no root import.
  - Light and dark themes with semantic colors, and composite text styles.
  - Color scales with 11 steps per hue, and numeric token names.
