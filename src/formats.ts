import { fileHeader } from 'style-dictionary/utils';
import type { Format, Token } from './types';

type ShadowValue = { color: string; offsetX: string; offsetY: string; blur: string };

function toShadow(token: Token) {
  const { color, offsetX, offsetY, blur } = token.$value as ShadowValue;
  const shadow = {
    radius: parseFloat(blur),
    color,
    offsetX: parseFloat(offsetX),
    offsetY: parseFloat(offsetY),
  };

  return {
    ...shadow,
    value: `${shadow.offsetX}px ${shadow.offsetY}px ${shadow.radius}px 0 ${color}`,
    elevation: token.$extensions!['astro.elevation'] as number,
  };
}

const toEntries = <T>(tokens: Token[], toValue: (token: Token) => T) =>
  Object.fromEntries(tokens.map((token) => [token.name, toValue(token)]));

const moduleDeclaration = (moduleName: string, shape: object) =>
  `export default ${moduleName};\ndeclare const ${moduleName}: ${JSON.stringify(shape, null, 2).replace(/"/g, '')};`;

const defaultExport = (value: object) => `export default ${JSON.stringify(value, null, 2)};\n`;

const formats: Format[] = [
  {
    name: 'tokens/named-esm',
    format: async ({ dictionary, file }) =>
      (await fileHeader({ file })) +
      dictionary.allTokens.map((token) => `export const ${token.name} = ${JSON.stringify(token.$value)};`).join('\n'),
  },
  {
    name: 'tokens/named-declarations',
    format: async ({ dictionary, file }) =>
      (await fileHeader({ file })) +
      dictionary.allTokens.map((token) => `export const ${token.name}: ${typeof token.$value};`).join('\n'),
  },
  {
    name: 'tokens/default-esm',
    format: async ({ dictionary, file }) =>
      (await fileHeader({ file })) + defaultExport(toEntries(dictionary.allTokens, (token) => token.$value)),
  },
  {
    name: 'tokens/default-declarations',
    format: async ({ dictionary, file, options }) =>
      (await fileHeader({ file })) +
      moduleDeclaration(
        options.moduleName as string,
        toEntries(dictionary.allTokens, (token) => typeof token.$value)
      ),
  },
  {
    name: 'shadow/styled',
    format: async ({ dictionary, file }) =>
      (await fileHeader({ file })) + defaultExport(toEntries(dictionary.allTokens, toShadow)),
  },
  {
    name: 'shadow/types',
    format: async ({ dictionary, file, options }) => {
      const shape = toEntries(dictionary.allTokens, (token) =>
        Object.fromEntries(Object.entries(toShadow(token)).map(([key, value]) => [key, typeof value]))
      );

      return (await fileHeader({ file })) + moduleDeclaration(options.moduleName as string, shape);
    },
  },
];

export default formats;
