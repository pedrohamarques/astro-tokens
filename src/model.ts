import { camelCase } from './helpers';
import type { Token } from './types';

export type ShadowValue = { color: string; offsetX: string; offsetY: string; blur: string; spread: string };
export type TextStyleValue = {
  fontFamily: string;
  fontSize: string;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
};

export type GradientStop = { color: string; position: number };

const byPath = (tokens: Token[], category: string) => tokens.filter((token) => token.path[0] === category);

const motion = (tokens: Token[], kind: string) => byPath(tokens, 'motion').filter((token) => token.path[1] === kind);

// Turns tokens into { name: value }, naming each one from its path after the category.
function group(tokens: Token[], category: string, skip = 1) {
  return Object.fromEntries(
    byPath(tokens, category).map((token) => [camelCase(token.path.slice(skip).join(' ')), token.$value])
  );
}

// Keeps the nesting of a theme, such as theme.text.primary.
type Tree = { [key: string]: string | Tree };

function themeTree(tokens: Token[]): Tree {
  const tree: Tree = {};

  byPath(tokens, 'theme').forEach((token) => {
    const groups = token.path.slice(1, -1);
    const leaf = groups.reduce((node, name) => (node[name] ??= {}) as Tree, tree);
    leaf[token.path.at(-1)!] = token.$value;
  });

  return tree;
}

// Platform-neutral view of the resolved tokens. Values keep the units of the source.
function createModel(tokens: Token[], themes: Record<string, Token[]>) {
  return {
    colors: group(tokens, 'color') as Record<string, string>,
    sizes: group(tokens, 'size') as Record<string, string>,
    radius: group(tokens, 'radius') as Record<string, string>,
    borders: group(tokens, 'border', 2) as Record<string, string>,
    shadows: group(tokens, 'shadow') as unknown as Record<string, ShadowValue>,
    elevations: Object.fromEntries(
      byPath(tokens, 'shadow').map((token) => [token.path[1], token.$extensions!['astro.elevation'] as number])
    ),
    gradients: group(tokens, 'gradient') as unknown as Record<string, GradientStop[]>,
    durations: group(motion(tokens, 'duration'), 'motion', 2) as Record<string, string>,
    easing: group(motion(tokens, 'easing'), 'motion', 2) as unknown as Record<string, number[]>,
    zIndex: group(tokens, 'zIndex') as unknown as Record<string, number>,
    opacity: group(tokens, 'opacity') as unknown as Record<string, number>,
    font: {
      tokens: byPath(tokens, 'font'),
    },
    textStyles: group(tokens, 'textStyle') as unknown as Record<string, TextStyleValue>,
    themes: Object.fromEntries(Object.entries(themes).map(([name, list]) => [name, themeTree(list)])),
  };
}

export type Model = ReturnType<typeof createModel>;

export { createModel };
