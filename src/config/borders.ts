import type { Token } from '../types';

export default [
  {
    destination: 'borders/index.js',
    format: 'tokens/default-esm',
    filter: (token: Token) => token.path[0] === 'border',
  },
  {
    destination: 'borders/index.d.ts',
    format: 'tokens/default-declarations',
    filter: (token: Token) => token.path[0] === 'border',
    options: { moduleName: 'borders' },
  },
];
