import type { Token } from '../types';

export default [
  {
    destination: 'sizes/index.js',
    format: 'tokens/default-esm',
    filter: (token: Token) => token.path[0] === 'sizes',
  },
  {
    destination: 'sizes/index.d.ts',
    format: 'tokens/default-declarations',
    filter: (token: Token) => token.path[0] === 'sizes',
    options: { moduleName: 'sizes' },
  },
];
