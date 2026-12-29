import type { Model } from './model';
import { web } from './platforms';

const PREFIX = '--astro';

const kebab = (value: string) =>
  value
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/([a-zA-Z])(\d)/g, '$1-$2')
    .toLowerCase();

// Flattens nested values into ["action-background", "#000000"] pairs.
const flatten = (value: object, path: string[] = []): [string, string | number][] =>
  Object.entries(value).flatMap(([name, child]) =>
    typeof child === 'object' ? flatten(child, [...path, name]) : [[kebab([...path, name].join('-')), child]]
  );

const declarations = (entries: [string, string | number][], indent = '  ') =>
  entries.map(([name, value]) => `${indent}${PREFIX}-${name}: ${value};`).join('\n');

function css(model: Model) {
  const {
    colors,
    sizes,
    radius,
    borders,
    typography,
    shadows,
    textStyles,
    gradients,
    durations,
    easing,
    opacity,
    zIndex,
    themes,
  } = web(model);
  const primitives = flatten({
    color: colors,
    size: sizes,
    radius,
    border: { width: borders },
    shadow: shadows,
    gradient: gradients,
    duration: durations,
    easing,
    opacity,
    zIndex,
  });
  // Names such as fontSize16 and lineHeight125 already carry their group.
  const fonts = flatten(typography).map(([name, value]): [string, string | number] => [
    name.startsWith('font-') ? name : `font-${name}`,
    value,
  ]);
  const classes = Object.entries(textStyles).map(([name, style]) => {
    const properties = Object.entries(style).map(([property, value]) => `  ${kebab(property)}: ${value};`);
    return `.astro-text-${kebab(name)} {\n${properties.join('\n')}\n}`;
  });
  const root = [...primitives, ...fonts, ...flatten(themes.light)];

  return {
    tokens: `:root {\n  color-scheme: light;\n${declarations(root)}\n}\n\n${classes.join('\n\n')}\n`,
    // Follows the system setting unless data-theme="light" is set; data-theme="dark" always applies it.
    dark:
      `@media (prefers-color-scheme: dark) {\n  :root:not([data-theme='light']) {\n    color-scheme: dark;\n` +
      `${declarations(flatten(themes.dark), '    ')}\n  }\n}\n\n` +
      `:root[data-theme='dark'] {\n  color-scheme: dark;\n${declarations(flatten(themes.dark))}\n}\n`,
  };
}

// TypeScript type of a generated value.
function typeOf(value: unknown): string {
  if (typeof value !== 'object' || value === null) return typeof value;
  if (Array.isArray(value)) return `${typeOf(value[0])}[]`;
  const members = Object.entries(value).map(([name, child]) => `${JSON.stringify(name)}: ${typeOf(child)};`);
  return `{ ${members.join(' ')} }`;
}

function esModule(exports: Record<string, unknown>) {
  const entries = Object.entries(exports);

  return {
    js: entries.map(([name, value]) => `export const ${name} = ${JSON.stringify(value)};\n`).join('\n'),
    dts: entries.map(([name, value]) => `export declare const ${name}: ${typeOf(value)};\n`).join('\n'),
  };
}

export { css, esModule };
