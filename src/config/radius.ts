export default [
  {
    destination: 'radius/index.js',
    format: 'tokens/default-esm',
    filter: {
      attributes: {
        category: 'radii',
        item: 'radius',
      },
    },
  },
  {
    destination: 'radius/index.d.ts',
    format: 'tokens/default-declarations',
    filter: {
      attributes: {
        category: 'radii',
        item: 'radius',
      },
    },
    options: {
      moduleName: 'radius',
    },
  },
];
