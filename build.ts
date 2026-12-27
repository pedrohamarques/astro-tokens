import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import StyleDictionary from 'style-dictionary';

import config from './src/config';
import formats from './src/formats';
import { textStylesModule, themesModule } from './src/semantic';
import transforms from './src/transforms';

formats.forEach((format) => StyleDictionary.registerFormat(format));
transforms.forEach((transform) => StyleDictionary.registerTransform(transform));

const THEMES = ['light', 'dark'];

const createDictionary = (source: string[]) =>
  new StyleDictionary({
    source,
    platforms: {
      astro: {
        transforms: transforms.map((transform) => transform.name),
        buildPath: 'dist/',
        files: Object.values(config).flat(),
      },
    },
  });

function writeModule(name: string, { js, dts }: { js: string; dts: string }) {
  mkdirSync(`dist/${name}`, { recursive: true });
  writeFileSync(`dist/${name}/index.js`, js);
  writeFileSync(`dist/${name}/index.d.ts`, dts);
}

rmSync('dist', { recursive: true, force: true });

const base = createDictionary(['tokens/primitive/*.json', 'tokens/semantic/*.json']);
await base.buildAllPlatforms();
writeModule('text-styles', textStylesModule((await base.getPlatformTokens('astro')).allTokens));

// Every theme defines the same token paths, so each one is resolved on its own.
const themes = await Promise.all(
  THEMES.map(async (theme) => {
    const dictionary = createDictionary(['tokens/primitive/*.json', `tokens/themes/${theme}.json`]);
    return [theme, (await dictionary.getPlatformTokens('astro')).allTokens] as const;
  })
);
writeModule('themes', themesModule(themes));
