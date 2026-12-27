import type { Token } from './types';

type Tree = { [key: string]: string | Tree };

// Rebuilds the nesting of a theme from token paths, such as theme.text.primary.
function toTree(tokens: Token[]): Tree {
  const tree: Tree = {};

  tokens
    .filter((token) => token.path[0] === 'theme')
    .forEach((token) => {
      const groups = token.path.slice(1, -1);
      const leaf = groups.reduce((node, group) => (node[group] ??= {}) as Tree, tree);
      leaf[token.path.at(-1)!] = token.$value;
    });

  return tree;
}

const stringify = (value: unknown) => JSON.stringify(value, null, 2);

function themesModule(themes: (readonly [string, Token[]])[]) {
  const trees = themes.map(([name, tokens]) => [name, toTree(tokens)] as const);
  const shape = stringify(trees[0][1]).replace(/: "[^"]*"/g, ': string');

  return {
    js: trees.map(([name, tree]) => `export const ${name} = ${stringify(tree)};\n`).join('\n'),
    dts: `export type Theme = ${shape};\n\n${trees.map(([name]) => `export const ${name}: Theme;\n`).join('')}`,
  };
}

// Text styles use absolute numbers, as React Native expects.
function textStylesModule(tokens: Token[]) {
  const styles = Object.fromEntries(
    tokens
      .filter((token) => token.path[0] === 'textStyle')
      .map((token) => {
        const { fontFamily, fontSize, fontWeight, lineHeight, letterSpacing } = token.$value;
        return [
          token.path[1],
          {
            fontFamily: fontFamily as string,
            fontSize: fontSize as number,
            fontWeight: fontWeight as number,
            lineHeight: (fontSize * lineHeight) / 100,
            letterSpacing: (fontSize * letterSpacing) / 100,
          },
        ];
      })
  );
  const shape = 'fontFamily: string; fontSize: number; fontWeight: number; lineHeight: number; letterSpacing: number';
  const names = Object.keys(styles)
    .map((name) => `  ${name}: TextStyle;\n`)
    .join('');

  return {
    js: `export default ${stringify(styles)};\n`,
    dts: `export type TextStyle = { ${shape} };\n\ndeclare const textStyles: {\n${names}};\nexport default textStyles;\n`,
  };
}

export { textStylesModule, themesModule };
