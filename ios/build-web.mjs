// Packs the game for the iOS app: index.html of the site → the app's Web folder. The libraries that the site takes from a
// CDN, the fonts, the models and the textures all go inside, so the app plays without the internet; only a room with
// friends needs it. Xcode runs it on every build and gives the folder inside the app (scripts/pack-web.sh); `npm run web`
// puts the same into ios/build/Web, to look at or to check the names without Xcode.
import { build } from 'esbuild';
import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LEFT_OUT, forbiddenIn, storeEdition } from './store-edition.mjs';

const ios = dirname(fileURLToPath(import.meta.url)), root = join(ios, '..'), out = process.argv[2] || join(ios, 'build', 'Web');
const mods = join(ios, 'node_modules');

function cut(text, re, what) {
  const m = text.match(re);
  if (!m) throw new Error(`index.html: ${what} not found`);
  return [text.slice(0, m.index) + text.slice(m.index + m[0].length), m[1] ?? m[0], m.index];
}

let html = storeEdition(await readFile(join(root, 'index.html'), 'utf8')), code, at;

// ---------- the page ----------
for (const [re, what] of [
  [/<script type="importmap">[\s\S]*?<\/script>\n/, 'the import map'],
  [/<link rel="preconnect" href="https:\/\/fonts\.googleapis[^>]*>\n/, 'the fonts preconnect'],
  [/<link rel="preconnect" href="https:\/\/fonts\.gstatic[^>]*>\n/, 'the fonts preconnect'],
  [/<link rel="manifest"[^>]*>\n/, 'the manifest'],
  [/<link rel="apple-touch-icon"[^>]*>\n/, 'the touch icon'],
  [/<link rel="icon"[^>]*>\n/, 'the icon'],
]) [html] = cut(html, re, what);
[html, , at] = cut(html, /<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>\n/, 'the fonts');
html = html.slice(0, at) + '<link rel="stylesheet" href="fonts/fonts.css">\n' + html.slice(at);
[html, code, at] = cut(html, /<script type="module">\n([\s\S]*?)<\/script>/, 'the game');
html = html.slice(0, at) + '<script type="module" src="app.js"></script>' + html.slice(at);
[code] = cut(code, /^ *const APP = false;\n/m, 'const APP'); // (set below by `define`, so the site's branches drop out of the code)

// for screenshots and tests: HOP_EXPOSE=1 on xcodebuild's command line opens the game's insides as window.hop, in debug builds only
if (process.env.HOP_EXPOSE === '1' && process.env.CONFIGURATION !== 'Release') {
  const boot = '  // ================= boot =================\n';
  if (!code.includes(boot)) throw new Error('index.html: the boot section not found');
  code = code.replace(boot, boot + '  window.hop = { G, P, SAVE, cam, net, ISL, get L() { return L; }, get quality() { return quality; }, startGame, enterHub, playLevel, LEVELS, placePlayer, showScreen, giveRide: (id) => { if (!SAVE.rides.includes(id)) SAVE.rides.push(id); SAVE.ride = id; } };\n');
}

await rm(out, { recursive: true, force: true });
await mkdir(join(out, 'fonts'), { recursive: true });

// ---------- the code ----------
const made = await build({
  stdin: { contents: code, resolveDir: ios, sourcefile: 'index.html.js', loader: 'js' },
  bundle: true, format: 'esm', splitting: true, outdir: out, entryNames: 'app', chunkNames: 'lib/[name]-[hash]',
  define: { APP: 'true' }, minify: true, charset: 'utf8', target: 'safari17', legalComments: 'none',
  outExtension: { '.js': '.js' }, metafile: true, logLevel: 'warning',
});
await writeFile(join(out, 'index.html'), html);

// ---------- fonts: the same two families, Cyrillic and Latin ----------
const CYR = 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116';
const LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const fonts = [
  ['Rubik', '500 900', '@fontsource-variable/rubik/files/rubik-cyrillic-wght-normal.woff2', CYR],
  ['Rubik', '500 900', '@fontsource-variable/rubik/files/rubik-latin-wght-normal.woff2', LAT],
  ['Lilita One', '400', '@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2', LAT],
];
let css = '';
for (const [family, weight, file, range] of fonts) {
  const name = file.split('/').pop();
  await cp(join(mods, file), join(out, 'fonts', name));
  css += `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:block;src:url(${name}) format('woff2');unicode-range:${range}}\n`;
}
// Lilita One has no Cyrillic, so the name of a place comes out in Rubik: as bold as the rest of the screen
css += 'html #toast b{font-weight:900;font-synthesis:none}\n';
await writeFile(join(out, 'fonts', 'fonts.css'), css);

// ---------- models, textures, licences ----------
const skip = new Set(LEFT_OUT);
for (const dir of ['models', 'textures']) {
  await cp(join(root, dir), join(out, dir), { recursive: true, filter: (src) => !skip.has(relative(root, src)) && !src.endsWith('.DS_Store') });
}
// (models changed for the app: the yellow car without its maker's badge)
await cp(join(ios, 'overrides'), out, { recursive: true, filter: (src) => !src.endsWith('.DS_Store') });
const used = new Set(Object.keys(made.metafile.inputs).map((f) => f.match(/node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1]).filter(Boolean));
for (const [, , file] of fonts) used.add(file.match(/^(@[^/]+\/[^/]+)/)[1]);
let licences = 'Super Hop 3D uses the following open-source software and fonts.\n';
for (const name of [...used].sort()) {
  const dir = join(mods, name), file = (await readdir(dir)).find((f) => /^licen[cs]e/i.test(f));
  const version = JSON.parse(await readFile(join(dir, 'package.json'), 'utf8')).version;
  // (Trystero's own packages carry their licence in the main one)
  const text = await readFile(file ? join(dir, file) : join(mods, 'trystero', (await readdir(join(mods, 'trystero'))).find((f) => /^licen[cs]e/i.test(f))), 'utf8');
  licences += `\n${'='.repeat(80)}\n${name} ${version}\n${'='.repeat(80)}\n\n${text.trim()}\n`;
}
await writeFile(join(out, 'LICENSES.txt'), licences);

// ---------- checks ----------
const bad = [];
async function walk(dir) {
  let size = 0;
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name), name = relative(out, p);
    if (e.isDirectory()) { size += await walk(p); continue; }
    size += (await stat(p)).size;
    if (name.endsWith('.glb')) { // (a model's own names: its textures, its parts)
      const glb = await readFile(p); bad.push(...forbiddenIn(name, glb.toString('utf8', 20, 20 + glb.readUInt32LE(12))));
    }
    if (/\.(js|html|css)$/.test(name)) {
      const text = await readFile(p, 'utf8');
      if (!name.startsWith('lib/')) bad.push(...forbiddenIn(name, text)); // (the libraries' own code is not ours to check)
      for (const m of text.matchAll(/(?:import\(|from|src=|href=|url\()\s*["'`]?(https?:\/\/[^"'`)\s]+)/g)) bad.push(`${name}: loads ${m[1]} from the internet`);
      if (text.includes('cdn.jsdelivr.net')) bad.push(`${name}: still mentions the CDN`);
    }
  }
  return size;
}
const size = await walk(out);
if (bad.length) { console.error('error: the app cannot go to the App Store like this:\n  ' + bad.join('\n  ')); process.exit(1); }
console.log(`Web: ${(size / 1e6).toFixed(1)} MB in ${out}`);
