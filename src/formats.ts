import { fileHeader } from 'style-dictionary/utils';
import type { Format, Options, Token } from './types';

import { getStaticType, isTypographyToken } from './helpers';

const SHADOW_TOKEN_FILTER = ['type', 'spread'];
const SHADOW_TOKEN_ELEVATION_MAP: Record<string, number> = {
  tight: 3,
  medium: 6,
  distant: 12,
  loose: 20,
};

type Shadows = Record<string, Record<string, unknown>>;

// Groups shadow properties by shadow name, such as { tight: { radius, color, offsetX, offsetY } }.
function groupShadows(tokens: Token[], toValue: (token: Token) => unknown): Shadows {
  const shadows: Shadows = {};

  tokens
    .filter((token) => !SHADOW_TOKEN_FILTER.includes(token.attributes!.subitem as string))
    .forEach((token) => {
      const { item, subitem, state } = token.attributes as Record<string, string | undefined>;
      shadows[item!] = { ...shadows[item!], [`${subitem}${(state || '').toUpperCase()}`]: toValue(token) };
    });

  return shadows;
}

const namedExports = (tokens: Token[]) =>
  tokens.map((token) => `export const ${token.name} = ${JSON.stringify(token.value)};`).join('\n');

const namedDeclarations = (tokens: Token[], options: Options) =>
  tokens.map((token) => `export const ${token.name}: ${getStaticType(token.type!, options)};`).join('\n');

const moduleDeclaration = (moduleName: string, shape: object) =>
  `export default ${moduleName};\ndeclare const ${moduleName}: ${JSON.stringify(shape, null, 2).replace(/"/g, '')};`;

const formats: Format[] = [
  {
    name: 'tokens/named-esm',
    format: async ({ dictionary, file }) => (await fileHeader({ file })) + namedExports(dictionary.allTokens),
  },
  {
    name: 'tokens/named-declarations',
    format: async ({ dictionary, file, options }) =>
      (await fileHeader({ file })) + namedDeclarations(dictionary.allTokens, options),
  },
  {
    name: 'font/css',
    format: async ({ dictionary, file }) =>
      (await fileHeader({ file })) + namedExports(dictionary.allTokens.filter(isTypographyToken)),
  },
  {
    name: 'font/ts-declarations',
    format: async ({ dictionary, file, options }) =>
      (await fileHeader({ file })) + namedDeclarations(dictionary.allTokens.filter(isTypographyToken), options),
  },
  {
    name: 'tokens/default-esm',
    format: async ({ dictionary, file }) => {
      const tokens = Object.fromEntries(dictionary.allTokens.map((token) => [token.name, token.value]));
      return (await fileHeader({ file })) + `export default ${JSON.stringify(tokens, null, 2)};\n`;
    },
  },
  {
    name: 'tokens/default-declarations',
    format: async ({ dictionary, file, options }) => {
      const types = Object.fromEntries(dictionary.allTokens.map((token) => [token.name, token.type]));
      return (await fileHeader({ file })) + moduleDeclaration(options.moduleName as string, types);
    },
  },
  {
    name: 'shadow/styled',
    format: async ({ dictionary, file }) => {
      const shadows = groupShadows(dictionary.allTokens, (token) => token.value);

      Object.entries(shadows).forEach(([key, shadow]) => {
        shadow.value = `${shadow.offsetX}px ${shadow.offsetY}px ${shadow.radius}px 0 ${shadow.color}`;
        shadow.elevation = SHADOW_TOKEN_ELEVATION_MAP[key];
      });

      return (await fileHeader({ file })) + `export default ${JSON.stringify(shadows, null, 2)};`;
    },
  },
  {
    name: 'shadow/types',
    format: async ({ dictionary, file, options }) => {
      const shadows = groupShadows(dictionary.allTokens, (token) => getStaticType(token.type!, options));

      Object.values(shadows).forEach((shadow) => {
        shadow.value = 'string';
        shadow.elevation = 'number';
      });

      return (await fileHeader({ file })) + moduleDeclaration(options.moduleName as string, shadows);
    },
  },
];

export default formats;
