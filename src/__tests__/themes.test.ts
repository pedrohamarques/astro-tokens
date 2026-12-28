import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

type Node = Record<string, unknown>;

const read = (path: string): Node => JSON.parse(readFileSync(join(__dirname, '../../tokens', path), 'utf8'));
const primitives = read('primitive/color.json');

const get = (tree: Node, path: string) => path.split('.').reduce<unknown>((node, step) => (node as Node)?.[step], tree);

// Returns every token of a theme as ["text.primary", "#rrggbb"], following references to primitives.
function resolve(node: Node, path: string[] = []): [string, string][] {
  if ('$value' in node) {
    const value = node.$value as string;
    const reference = value.match(/^\{(.+)\}$/)?.[1];
    const resolved = reference ? (get(primitives, `${reference}.$value`) as string) : value;
    if (!resolved) throw new Error(`${path.join('.')}: unknown reference ${value}`);
    return [[path.join('.'), resolved]];
  }
  return Object.entries(node)
    .filter(([name]) => !name.startsWith('$'))
    .flatMap(([name, child]) => resolve(child as Node, [...path, name]));
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const SURFACES = ['background.default', 'background.subtle', 'background.elevated'];
const FEEDBACK = ['danger', 'warning', 'success', 'info'];
const INTENTS = ['danger', 'success', 'neutral'];

// WCAG 2.x AA: 4.5 for text, 3 for interface elements. Disabled text is exempt.
const TEXT_PAIRS = [
  ...SURFACES.flatMap((surface) => ['text.primary', 'text.secondary', 'text.link'].map((text) => [text, surface])),
  ['text.inverse', 'background.inverse'],
  ['text.primary', 'action.backgroundSubtle'],
  ['action.text', 'action.background'],
  ['action.text', 'action.backgroundPressed'],
  ...FEEDBACK.map((name) => [`feedback.${name}.text`, `feedback.${name}.background`]),
  ...FEEDBACK.map((name) => [`feedback.${name}.onSolid`, `feedback.${name}.solid`]),
  ...INTENTS.flatMap((name) => [
    [`action.${name}.text`, `action.${name}.background`],
    [`action.${name}.text`, `action.${name}.backgroundPressed`],
    [`action.${name}.foreground`, `action.${name}.backgroundSubtle`],
    ...SURFACES.map((surface) => [`action.${name}.foreground`, surface]),
  ]),
  // Inverse buttons only sit on the inverse background.
  ['action.inverse.text', 'action.inverse.background'],
  ['action.inverse.text', 'action.inverse.backgroundPressed'],
  ['action.inverse.foreground', 'action.inverse.backgroundSubtle'],
  ['action.inverse.foreground', 'background.inverse'],
  ['action.foreground', 'action.backgroundSubtle'],
  ...SURFACES.flatMap((surface) =>
    ['action.foreground', 'feedback.danger.text', 'feedback.success.text'].map((text) => [text, surface])
  ),
];
const ELEMENT_PAIRS = [
  ...SURFACES.flatMap((surface) =>
    ['border.strong', 'border.focus', 'control.track', 'control.trackActive'].map((item) => [item, surface])
  ),
  ['control.thumb', 'control.track'],
  ['control.thumb', 'control.trackActive'],
];

const themes = Object.fromEntries(
  ['light', 'dark'].map((name) => [name, Object.fromEntries(resolve(read(`themes/${name}.json`).theme as Node))])
);

describe('themes', () => {
  it('define the same tokens', () => {
    expect(Object.keys(themes.dark)).toEqual(Object.keys(themes.light));
  });

  describe.each(Object.entries(themes))('%s', (_, theme) => {
    it.each(TEXT_PAIRS)('%s on %s is readable', (foreground, background) => {
      expect(contrast(theme[foreground], theme[background])).toBeGreaterThanOrEqual(4.5);
    });

    it.each(ELEMENT_PAIRS)('%s on %s is visible', (foreground, background) => {
      expect(contrast(theme[foreground], theme[background])).toBeGreaterThanOrEqual(3);
    });
  });
});
