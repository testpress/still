// Writes the default covers to assets/Covers as plain SVG files, for native apps and the backend.
// The drawings come from components/src/covers-data.js. Colours are the light values in tokens.json,
// mixed the same way as .st-cover in components/bundle.css.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../design-system');
const { COVERS } = await import('data:text/javascript,' + encodeURIComponent(fs.readFileSync(`${DS}/components/src/covers-data.js`, 'utf8')));
const tokens = JSON.parse(fs.readFileSync(`${DS}/tokens.json`, 'utf8')).color;
const token = (name) => {
  const values = tokens.tokens.find((t) => t.name === name).value;
  const v = values.light ?? values[tokens.themes[0].id];
  return v.startsWith('{') ? token(v.slice(1, -1)) : v;
};

const css = fs.readFileSync(`${DS}/components/bundle.css`, 'utf8');
const hue = (type) => css.split('\n').find((l) => l.startsWith('.st-cover') && l.includes('--cover-hue: var(') && new RegExp(`--${type}\\b`).test(l.split('{')[0])).match(/--cover-hue: var\(--([\w-]+)\)/)[1];
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, share) => '#' + rgb(a).map((v, i) => Math.round(v * (1 - share) + rgb(b)[i] * share).toString(16).padStart(2, '0')).join('');

fs.mkdirSync(`${DS}/assets/Covers`, { recursive: true });
for (const [type, { label, art }] of Object.entries(COVERS)) {
  const ground = token(hue(type)), paper = token('media-ink'), yellow = token('highlight'), orange = token('chart-2');
  const light = mix(ground, paper, 0.28), line = mix(ground, paper, 0.62), deep = mix(ground, '#000000', 0.58);
  const paint = { l: ['fill', light], d: ['fill', deep], p: ['fill', paper], y: ['fill', yellow], g: ['fill', ground], o: ['fill', orange], n: null,
    ls: ['stroke', line], ds: ['stroke', deep], ps: ['stroke', paper], ys: ['stroke', yellow], gs: ['stroke', ground], os: ['stroke', orange] };
  const shapes = art.replace(/class="([^"]+)"/g, (_, names) => names.split(' ').map((n) => paint[n]).filter(Boolean).map(([k, v]) => `${k}="${v}"`).join(' '));
  fs.writeFileSync(`${DS}/assets/Covers/${type}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" fill="none" stroke-linecap="round" stroke-linejoin="round"><title>${label}</title><rect width="320" height="180" fill="${ground}"/>${shapes}</svg>\n`);
}
console.log(Object.keys(COVERS).length, 'covers');
