import { camelCase } from './helpers';

import type { Token, Transform } from './types';

// The first path segment is the category, which is not part of the public token name.
const name: Transform = {
  name: 'tokens/name',
  type: 'name',
  transform: (token, config) => camelCase([config.prefix, ...token.path.slice(1)].join(' ')),
};

// Dimensions are published as unitless numbers: "4px" becomes 4.
const unitlessDimension: Transform = {
  name: 'tokens/dimension/unitless',
  type: 'value',
  filter: (token) => token.$type === 'dimension',
  transform: (token) => parseFloat(token.$value),
};

// The source stores ratios (1.25); the published value is a percentage (125).
const percentage: Transform = {
  name: 'tokens/typography/percentage',
  type: 'value',
  filter: (token: Token) => ['lineHeight', 'letterSpacing'].includes(token.path[1]),
  transform: (token) => Math.round(token.$value * 10000) / 100,
};

export default [name, unitlessDimension, percentage];
