import { rmSync } from 'node:fs';
import StyleDictionary from 'style-dictionary';

import config from './src/config';
import formats from './src/formats';
import transforms from './src/transforms';

formats.forEach((format) => StyleDictionary.registerFormat(format));
transforms.forEach((transform) => StyleDictionary.registerTransform(transform));

const styleDictionary = new StyleDictionary({
  source: ['tokens/**/*.json'],
  platforms: {
    astro: {
      transforms: transforms.map((transform) => transform.name),
      buildPath: 'dist/',
      files: Object.values(config).flat(),
    },
  },
});

rmSync('dist', { recursive: true, force: true });
await styleDictionary.buildAllPlatforms();
