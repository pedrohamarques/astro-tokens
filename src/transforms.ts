import { camelCase } from './helpers';

import type { Token, Transform } from './types';

// The category is dropped from public names, except for fonts: font.size.16 becomes fontSize16.
function nameSegments([category, ...rest]: string[]) {
  if (category === 'border') return rest.slice(1); // border.width.1 becomes borders[1]
  if (category !== 'font') return rest;
  const [group, ...step] = rest;
  const prefix = ['lineHeight', 'letterSpacing'].includes(group) ? [group] : [category, group];
  return [...prefix, ...step];
}

const name: Transform = {
  name: 'tokens/name',
  type: 'name',
  transform: (token, config) => camelCase([config.prefix, ...nameSegments(token.path)].join(' ')),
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
  filter: (token: Token) => token.path[0] === 'font' && ['lineHeight', 'letterSpacing'].includes(token.path[1]),
  transform: (token) => Math.round(token.$value * 10000) / 100,
};

export default [name, unitlessDimension, percentage];
