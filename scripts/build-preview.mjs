// Writes site/index.html, a static page showing the built tokens. Run with `npm run preview`.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import * as tokens from '../dist/web/index.js';

const styles = ['tokens.css', 'dark.css'].map((file) => readFileSync(`dist/css/${file}`, 'utf8')).join('\n');

const section = (title, content) => `<section><h2>${title}</h2>${content}</section>`;
const item = (label, sample) => `<figure>${sample}<figcaption>${label}</figcaption></figure>`;
const grid = (items) => `<div class="grid">${items.join('')}</div>`;
const box = (style) => `<div class="box" style="${style}"></div>`;

// Groups color names such as blue600 by hue.
const hues = Object.entries(tokens.colors).reduce((groups, [name, value]) => {
  const hue = name.replace(/\d+$/, '');
  (groups[hue] ??= []).push(item(`${name}<br>${value}`, box(`background:${value}`)));
  return groups;
}, {});

const themeItems = (node, path = []) =>
  Object.entries(node).flatMap(([name, value]) => {
    if (typeof value === 'object') return themeItems(value, [...path, name]);
    const variable = [...path, name]
      .join('-')
      .replace(/([A-Z])/g, '-$1')
      .toLowerCase();
    return [item([...path, name].join('.'), box(`background:var(--astro-${variable})`))];
  });

const body = [
  section('Theme colors', grid(themeItems(tokens.themes.light))),
  section('Palette', Object.values(hues).map(grid).join('')),
  section(
    'Gradients',
    grid(Object.entries(tokens.gradients).map(([name, value]) => item(name, box(`background:${value}`))))
  ),
  section(
    'Text styles',
    Object.keys(tokens.textStyles)
      .map((name) => {
        const className = name.replace(/([A-Z])/g, '-$1').toLowerCase();
        return `<p class="astro-text-${className}">${name}: the quick brown fox jumps over the lazy dog</p>`;
      })
      .join('')
  ),
  section(
    'Spacing and sizes',
    Object.entries(tokens.sizes)
      .map(([name, value]) => `<div class="row"><span>${name} (${value})</span><i style="width:${value}"></i></div>`)
      .join('')
  ),
  section(
    'Radius',
    grid(Object.entries(tokens.radius).map(([name, value]) => item(`${name}`, box(`border-radius:${value}`))))
  ),
  section(
    'Shadows',
    grid(Object.entries(tokens.shadows).map(([name, value]) => item(`${name}`, box(`box-shadow:${value}`))))
  ),
].join('');

const html = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Astro Tokens preview</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap">
<style>
${styles}
body { margin: 0; padding: 24px; font-family: var(--astro-font-family-base);
  background: var(--astro-background-default); color: var(--astro-text-primary); }
.grid { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 12px; }
figure { margin: 0; width: 120px; font-size: 12px; overflow-wrap: anywhere; }
.box { height: 64px; background: var(--astro-background-subtle); border: 1px solid var(--astro-border-subtle); }
.row { display: flex; gap: 12px; align-items: center; margin-bottom: 4px; }
.row span { width: 130px; font-size: 12px; }
.row i { height: 12px; background: var(--astro-action-background); }
button { font: inherit; padding: 8px 16px; cursor: pointer; }
</style>
<h1>Astro Tokens</h1>
<button type="button">Switch theme</button>
${body}
<script>
const root = document.documentElement;
document.querySelector('button').addEventListener('click', () => {
  const dark = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
});
</script>
</html>
`;

mkdirSync('site', { recursive: true });
writeFileSync('site/index.html', html);
console.log('Wrote site/index.html');
