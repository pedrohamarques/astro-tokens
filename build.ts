import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import StyleDictionary from 'style-dictionary';

import { css, esModule } from './src/emit';
import { createModel } from './src/model';
import { native, web } from './src/platforms';

const THEMES = ['light', 'dark'];

// Style Dictionary loads, merges and resolves the references; the platforms are generated from the result.
async function resolveTokens(source: string[]) {
  const dictionary = new StyleDictionary({ source, platforms: { astro: {} } });
  return (await dictionary.getPlatformTokens('astro')).allTokens;
}

function write(path: string, content: string) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

const tokens = await resolveTokens(['tokens/primitive/*.json', 'tokens/semantic/*.json']);

// Every theme defines the same token paths, so each one is resolved on its own.
const themes = Object.fromEntries(
  await Promise.all(
    THEMES.map(
      async (theme) => [theme, await resolveTokens(['tokens/primitive/*.json', `tokens/themes/${theme}.json`])] as const
    )
  )
);

const model = createModel(tokens, themes);

rmSync('dist', { recursive: true, force: true });

for (const [name, platform] of Object.entries({ native, web })) {
  const { js, dts } = esModule(platform(model));
  write(`dist/${name}/index.js`, js);
  write(`dist/${name}/index.d.ts`, dts);
}

const styles = css(model);
write('dist/css/tokens.css', styles.tokens);
write('dist/css/dark.css', styles.dark);

// Resolved source values, for tools.
const flat = (list: typeof tokens) =>
  Object.fromEntries(list.map((token) => [token.path.join('.'), { $type: token.$type, $value: token.$value }]));

write(
  'dist/tokens.json',
  JSON.stringify(
    {
      tokens: flat(tokens),
      themes: Object.fromEntries(
        Object.entries(themes).map(([name, list]) => [name, flat(list.filter((token) => token.path[0] === 'theme'))])
      ),
    },
    null,
    2
  )
);
