import { camelCase, isBorderToken, isBorderRadiusToken, isShadowToken, isTypographyToken } from './helpers';

import type { Token, Transform } from './types';

// Removes the path segments that do not belong in the public token name.
function nameSegments(token: Token): string[] {
  if (isShadowToken(token)) return token.path.slice(2);
  if (isBorderToken(token) || isBorderRadiusToken(token) || isTypographyToken(token)) return token.path.slice(1, -1);
  return token.path.slice(1);
}

const name: Transform = {
  name: 'tokens/name',
  type: 'name',
  transform: (token, config) => camelCase([config.prefix, ...nameSegments(token)].join(' ')),
};

export default [name];
