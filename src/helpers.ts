import { camelCase as toCamelCase } from 'change-case';
import type { Token, Options } from './types';

const TOKEN_TYPES: Record<string, string> = {
  color: 'string',
};

function camelCase(input: string) {
  return toCamelCase(input, { mergeAmbiguousCharacters: true });
}

function getStaticType(tokenType: string, options: Options): string {
  if (options.isStaticType === true) {
    return TOKEN_TYPES[tokenType] || tokenType;
  }
  return tokenType || 'string';
}

function isBorderToken(token: Token) {
  return token.attributes!.category === 'borders';
}

function isBorderRadiusToken(token: Token) {
  return token.attributes!.category === 'radii';
}

function isShadowToken(token: Token) {
  return token.attributes!.category === 'effect' && token.attributes!.type === 'shadow';
}

function isTypographyToken(token: Token) {
  return camelCase(token.attributes!.type as string) === token.attributes!.subitem;
}

export { camelCase, getStaticType, isBorderToken, isBorderRadiusToken, isShadowToken, isTypographyToken };
