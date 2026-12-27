import type { Token } from '../types';

export default [
  {
    destination: 'radius/index.js',
    format: 'tokens/default-esm',
    filter: (token: Token) => token.path[0] === 'radii',
  },
  {
    destination: 'radius/index.d.ts',
    format: 'tokens/default-declarations',
    filter: (token: Token) => token.path[0] === 'radii',
    options: { moduleName: 'radius' },
  },
];
