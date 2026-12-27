import { camelCase as toCamelCase } from 'change-case';

function camelCase(input: string) {
  return toCamelCase(input, { mergeAmbiguousCharacters: true });
}

export { camelCase };
