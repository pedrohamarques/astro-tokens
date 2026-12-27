export default [
  {
    destination: 'sizes/index.js',
    format: 'tokens/default-esm',
    filter: {
      attributes: {
        category: 'sizes',
      },
    },
  },
  {
    destination: 'sizes/index.d.ts',
    format: 'tokens/default-declarations',
    filter: {
      attributes: {
        category: 'sizes',
      },
    },
    options: {
      moduleName: 'sizes',
    },
  },
];
