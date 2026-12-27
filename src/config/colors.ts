import type { Token } from '../types';

export default [
  {
    destination: 'colors/index.js',
    format: 'tokens/named-esm',
    filter: (token: Token) => token.path[0] === 'color',
  },
  {
    destination: 'colors/index.d.ts',
    format: 'tokens/named-declarations',
    filter: (token: Token) => token.path[0] === 'color',
  },
];
