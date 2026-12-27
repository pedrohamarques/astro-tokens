export default [
  {
    destination: 'colors/index.js',
    format: 'tokens/named-esm',
    filter: {
      attributes: {
        category: 'color',
      },
    },
  },
  {
    destination: 'colors/index.d.ts',
    format: 'tokens/named-declarations',
    filter: {
      attributes: {
        category: 'color',
      },
    },
    options: {
      isStaticType: true,
    },
  },
];
