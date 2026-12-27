import type { Token } from '../types';

export default [
  {
    destination: 'typography/index.js',
    format: 'tokens/named-esm',
    filter: (token: Token) => token.path[0] === 'typography',
  },
  {
    destination: 'typography/index.d.ts',
    format: 'tokens/named-declarations',
    filter: (token: Token) => token.path[0] === 'typography',
  },
];
