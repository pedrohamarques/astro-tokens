import type { Token } from '../types';

export default [
  {
    destination: 'radius/index.js',
    format: 'tokens/default-esm',
    filter: (token: Token) => token.path[0] === 'radius',
  },
  {
    destination: 'radius/index.d.ts',
    format: 'tokens/default-declarations',
    filter: (token: Token) => token.path[0] === 'radius',
    options: { moduleName: 'radius' },
  },
];
