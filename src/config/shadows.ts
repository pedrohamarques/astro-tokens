import type { Token } from '../types';

export default [
  {
    destination: 'shadows/index.js',
    format: 'shadow/styled',
    filter: (token: Token) => token.path[0] === 'shadow',
  },
  {
    destination: 'shadows/index.d.ts',
    format: 'shadow/types',
    filter: (token: Token) => token.path[0] === 'shadow',
    options: { moduleName: 'shadows' },
  },
];
