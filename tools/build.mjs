// Builds the site into _site: every public file at its current address, plus the home page.
// A root folder with index.html and game.json is a game. tools/README.md describes game.json.
//   node tools/build.mjs           build once
//   node tools/build.mjs --serve   build, serve on http://localhost:8000 and rebuild on change
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(process.env.SITE_ROOT || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const out = path.join(root, '_site');
const privateNames = new Set(['_site', 'site', 'tools', 'node_modules', 'README.md', 'index.html']);
const languages = ['pt-BR', 'en'];
const controls = ['mouse', 'keyboard', 'touch', 'gamepad'];
const media = {
  '.webp': 'image', '.avif': 'image', '.png': 'image', '.jpg': 'image', '.jpeg': 'image', '.gif': 'image', '.svg': 'image',
  '.mp4': 'video', '.webm': 'video',
};
const mimeTypes = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.mp4': 'video/mp4', '.webm': 'video/webm', '.woff2': 'font/woff2',
};

const kind = file => media[path.extname(file).toLowerCase()];
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const escapeHtml = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Turns "text" or { "pt-BR": "text", "en": "text" } into both languages. One missing language uses the other. */
function bothLanguages(value, name, check, wanted = 'text') {
  const pair = isObject(value) ? value : { 'pt-BR': value, en: value };
  const pt = pair['pt-BR'] ?? pair.en, en = pair.en ?? pair['pt-BR'];
  if (!check(pt) || !check(en)) throw new Error(`"${name}" needs ${wanted}, or an object with "pt-BR" and "en"`);
  return { 'pt-BR': pt, en };
}
const isText = value => typeof value === 'string' && value.trim() !== '';
const text = (value, name) => bothLanguages(value, name, isText);
const paragraphs = (value, name) => {
  const pair = bothLanguages(value, name, v => isText(v) || (Array.isArray(v) && v.length > 0 && v.every(isText)));
  return Object.fromEntries(languages.map(l => [l, [pair[l]].flat()]));
};

/** Checks that a media path stays in the game's folder and exists. Returns its address from the home page. */
function mediaFile(id, file, name, wanted) {
  if (!isText(file)) throw new Error(`"${name}" needs a file path`);
  const folder = path.join(root, id), full = path.resolve(folder, file);
  if (!full.startsWith(folder + path.sep)) throw new Error(`"${name}" points outside the game folder: ${file}`);
  if (!fs.existsSync(full) || !fs.realpathSync(full).startsWith(fs.realpathSync(folder) + path.sep)) throw new Error(`"${name}" file not found: ${file}`);
  if (!kind(full) || (wanted && kind(full) !== wanted)) throw new Error(`"${name}" has the wrong file type: ${file}`);
  return [id, ...path.relative(folder, full).split(path.sep)].map(encodeURIComponent).join('/');
}

/**
 * Puts the language versions of a file together: "a.pt.mp4" and "a.en.mp4" are one video.
 * "a.mp4" is for any language without its own file. Without it, the missing language uses the other.
 */
function sameName(files) {
  const groups = [];
  for (const file of files) {
    const [, name, suffix] = /^(.+?)(?:\.(pt-BR|pt|en))?\.[^.]+$/i.exec(file);
    const language = !suffix ? 'any' : suffix.toLowerCase() === 'en' ? 'en' : 'pt-BR';
    let group = groups.find(g => g.name === name && !g[language]);
    if (!group) groups.push(group = { name, first: file });
    group[language] = `media/${file}`;
  }
  return groups.map(g => ({ name: g.name, first: g.first, files: { 'pt-BR': g['pt-BR'] ?? g.any ?? g.en, en: g.en ?? g.any ?? g['pt-BR'] } }));
}

function readGallery(id, list) {
  if (list !== undefined && !Array.isArray(list)) throw new Error('"gallery" needs a list');
  const folder = path.join(root, id, 'media');
  if (!list) {
    const files = fs.existsSync(folder) ? fs.readdirSync(folder).filter(f => kind(f) && !/^cover\./i.test(f)).sort() : [];
    const videos = sameName(files.filter(f => kind(f) === 'video')), images = sameName(files.filter(f => kind(f) === 'image'));
    // An image with the same name as a video is its poster, so it isn't listed on its own.
    list = [...videos, ...images.filter(i => !videos.some(v => v.name === i.name))].sort((a, b) => (a.first < b.first ? -1 : 1))
      .map(item => ({ src: item.files, poster: videos.includes(item) ? images.find(i => i.name === item.name)?.files : undefined }));
  }
  return list.map((entry, i) => {
    const item = typeof entry === 'string' ? { src: entry } : entry, name = `gallery[${i}]`;
    if (!isObject(item)) throw new Error(`"${name}" needs a file path or an object`);
    const files = (value, field, wanted) => {
      const pair = bothLanguages(value, `${name}.${field}`, isText, 'a file path');
      return Object.fromEntries(languages.map(l => [l, mediaFile(id, pair[l], `${name}.${field}`, wanted)]));
    };
    const src = files(item.src, 'src'), type = kind(src.en);
    if (kind(src['pt-BR']) !== type) throw new Error(`"${name}.src" needs two images or two videos`);
    return { src, type, poster: item.poster === undefined ? undefined : files(item.poster, 'poster', 'image') };
  });
}

const luminance = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => (c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4));
  return .2126 * r + .7152 * g + .0722 * b;
};
const contrast = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x + .05) / (y + .05); };

function readGame(id, warnings) {
  const data = JSON.parse(fs.readFileSync(path.join(root, id, 'game.json'), 'utf8'));
  if (!isObject(data)) throw new Error('game.json needs an object');
  const optional = (name, read) => (data[name] === undefined ? undefined : read(data[name], name));
  const wholeNumber = n => Number.isInteger(n) && n > 0;
  const covers = ['svg', 'webp', 'avif', 'png', 'jpg'].map(e => `media/cover.${e}`);
  const cover = data.cover ?? covers.find(f => fs.existsSync(path.join(root, id, f)));

  const game = {
    id,
    title: text(data.title, 'title'),
    tagline: text(data.tagline, 'tagline'),
    description: optional('description', paragraphs),
    genre: optional('genre', text),
    notes: optional('notes', text),
    minutes: optional('minutes', v => {
      const range = [v].flat();
      if (range.length > 2 || !range.length || !range.every(wholeNumber) || range[0] > range.at(-1)) throw new Error('"minutes" needs a number, or [shortest, longest]');
      return [range[0], range.at(-1)];
    }),
    players: optional('players', v => {
      const p = isObject(v) ? { min: v.min ?? 1, max: v.max ?? v.min ?? 1, online: v.online === true } : { min: v, max: v, online: false };
      if (!wholeNumber(p.min) || !wholeNumber(p.max) || p.min > p.max) throw new Error('"players" needs { "min": 1, "max": 2 }');
      return p;
    }),
    controls: optional('controls', v => {
      if (!Array.isArray(v) || !v.every(c => controls.includes(c))) throw new Error(`"controls" can list: ${controls.join(', ')}`);
      return v;
    }),
    languages: optional('languages', v => {
      if (!Array.isArray(v) || !v.length || !v.every(l => { try { return Intl.getCanonicalLocales(l).length === 1; } catch { return false; } })) throw new Error('"languages" needs codes such as "pt-BR" and "en"');
      return v;
    }),
    colors: optional('colors', v => {
      for (const c of ['ground', 'accent']) if (!/^#[0-9a-f]{6}$/i.test(v?.[c] ?? '')) throw new Error(`"colors.${c}" needs a color such as #3b2b30`);
      if (contrast(v.ground, '#ffffff') < 7) warnings.push(`${id}: "colors.ground" is too light for the page's white text`);
      if (contrast(v.ground, v.accent) < 4.5) warnings.push(`${id}: "colors.accent" is hard to read on "colors.ground"`);
      return { ground: v.ground, accent: v.accent };
    }),
    cover: cover === undefined ? undefined : mediaFile(id, cover, 'cover', 'image'),
    gallery: readGallery(id, data.gallery),
    order: optional('order', v => { if (typeof v !== 'number') throw new Error('"order" needs a number'); return v; }),
    daily: data.daily === true || undefined,
    progressKey: optional('progressKey', v => { if (!isText(v)) throw new Error('"progressKey" needs text'); return v; }),
  };
  // Every game here is meant to be playable in both languages of the page.
  for (const l of languages) if (game.languages && !game.languages.includes(l)) warnings.push(`${id}: not playable in ${l} yet`);
  if (!game.cover) warnings.push(`${id}: no media/cover.svg, so the first screenshot is used`);
  game.cover ??= game.gallery.map(g => (g.type === 'image' ? g.src : g.poster)?.['pt-BR']).find(Boolean);
  return game;
}

function readLibrary() {
  const games = [], skipped = [], warnings = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.') || privateNames.has(entry.name)) continue;
    const has = file => fs.existsSync(path.join(root, entry.name, file));
    if (!has('index.html')) continue;
    if (!has('game.json')) { warnings.push(`${entry.name}: no game.json, so it is not in the library`); continue; }
    // One bad game.json must not stop the other games from being published.
    try { games.push(readGame(entry.name, warnings)); } catch (error) { skipped.push(`${entry.name}/game.json: ${error.message}`); }
  }
  games.sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.title['pt-BR'].localeCompare(b.title['pt-BR'], 'pt-BR') || 0);
  return { games, skipped, warnings };
}

function homePage(games) {
  const read = file => fs.readFileSync(path.join(root, 'site', file), 'utf8');
  const parts = {
    '/*CSS*/': read('home.css').replace(/url\("?fonts\/([\w.-]+)"?\)/g, (_, font) =>
      `url(data:font/woff2;base64,${fs.readFileSync(path.join(root, 'site/fonts', font)).toString('base64')})`),
    '/*JS*/': read('home.js'),
    // "<" could close the script element early, so it is escaped.
    '/*GAMES*/': JSON.stringify(games).replace(/</g, '\\u003c'),
    // Plain links, for browsers without JavaScript and for search engines.
    '<!--LINKS-->': games.map(g => `<li><a href="${escapeHtml(g.id)}/index.html">${g.cover ? `<img src="${escapeHtml(g.cover)}" alt="" loading="lazy">` : ''}<b>${escapeHtml(g.title['pt-BR'])}</b> ${escapeHtml(g.tagline['pt-BR'])}</a></li>`).join('\n'),
  };
  return read('index.html').replace(/\/\*(?:CSS|JS|GAMES)\*\/|<!--LINKS-->/g, mark => parts[mark]);
}

function build() {
  const library = readLibrary();
  const page = homePage(library.games);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out);
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (privateNames.has(entry.name) || (entry.name.startsWith('.') && entry.name !== '.nojekyll')) continue;
    fs.cpSync(path.join(root, entry.name), path.join(out, entry.name), { recursive: true });
  }
  fs.writeFileSync(path.join(out, 'index.html'), page);

  const onGitHub = process.env.GITHUB_ACTIONS === 'true';
  for (const w of library.warnings) console.warn(onGitHub ? `::warning::${w}` : `Warning: ${w}`);
  for (const s of library.skipped) console.error(onGitHub ? `::error::Left out ${s}` : `Left out ${s}`);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `skipped=${library.skipped.length}\n`);
  console.log(`Built ${library.games.length} games into _site`);
  return library;
}

function serve() {
  const port = Number(process.env.PORT) || 8000;
  http.createServer((request, response) => {
    let file = path.join(out, path.normalize(decodeURIComponent(new URL(request.url, 'http://localhost').pathname)));
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!file.startsWith(out + path.sep) || !fs.existsSync(file)) return response.writeHead(404).end('Not found');
    const size = fs.statSync(file).size, headers = { 'Content-Type': mimeTypes[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'Accept-Ranges': 'bytes' };
    // Safari plays videos only from servers that support ranges.
    const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range || '');
    if (range && +range[1] < size) {
      const start = +range[1], end = Math.min(range[2] ? +range[2] : size - 1, size - 1);
      response.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 });
      return fs.createReadStream(file, { start, end }).pipe(response);
    }
    response.writeHead(200, { ...headers, 'Content-Length': size });
    fs.createReadStream(file).pipe(response);
  }).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));

  let timer;
  fs.watch(root, { recursive: true }, (_, file) => {
    if (!file || /^(_site|\.git)([/\\]|$)/.test(file)) return;
    clearTimeout(timer);
    timer = setTimeout(() => { try { build(); } catch (error) { console.error(error.message); } }, 200);
  });
}

build();
if (process.argv.includes('--serve')) serve();
