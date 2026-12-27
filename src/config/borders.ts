export default [
  {
    destination: 'borders/index.js',
    format: 'tokens/default-esm',
    filter: {
      attributes: {
        category: 'borders',
        item: 'strokeWeight',
      },
    },
  },
  {
    destination: 'borders/index.d.ts',
    format: 'tokens/default-declarations',
    filter: {
      attributes: {
        category: 'borders',
        item: 'strokeWeight',
      },
    },
    options: {
      moduleName: 'borders',
    },
  },
];
