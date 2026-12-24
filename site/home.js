(() => {
const games = JSON.parse(document.getElementById('games').textContent);
const $ = id => document.getElementById(id);
const words = {
  'pt-BR': {
    site: 'Oficina de jogos', other: 'English', about: 'Sobre', close: 'Fechar', games: 'Jogos', empty: 'Nenhum jogo foi publicado ainda.',
    play: 'Jogar', resume: 'Continuar', more: 'Ver imagens e detalhes', moreText: 'Ver detalhes', gallery: 'Imagens do jogo',
    shot: (n, all) => `Imagem ${n} de ${all}`, video: (n, all) => `Vídeo, item ${n} de ${all}`, enlarge: 'Ampliar imagem', back: 'Anterior', next: 'Próxima',
    genre: 'Gênero', players: 'Jogadores', time: 'Duração', controls: 'Controles', languages: 'Idiomas', daily: 'Desafio diário', saved: 'Partida salva', last: 'Última partida',
    one: 'Um jogador', many: (a, b) => (a === b ? `${a} jogadores` : b - a === 1 ? `${a} ou ${b} jogadores` : `${a} a ${b} jogadores`), online: 'online',
    minutes: (a, b) => (a === b ? `${a} min` : `${a} a ${b} min`),
    mouse: 'mouse', keyboard: 'teclado', touch: 'toque', gamepad: 'controle',
    text: ['Jogos de estratégia, gestão, ação e faz de conta que rodam no navegador, sem instalar nada.', 'Seu progresso fica salvo neste navegador. Os desafios diários seguem a data UTC.', 'Em Expedition e Fábrica de Tônicos, F2 abre opções e partidas.'],
  },
  en: {
    site: 'Game Workshop', other: 'Português', about: 'About', close: 'Close', games: 'Games', empty: 'No games have been published yet.',
    play: 'Play', resume: 'Resume', more: 'See screenshots and details', moreText: 'See details', gallery: 'Game screenshots',
    shot: (n, all) => `Screenshot ${n} of ${all}`, video: (n, all) => `Video, item ${n} of ${all}`, enlarge: 'Enlarge image', back: 'Previous', next: 'Next',
    genre: 'Genre', players: 'Players', time: 'Length', controls: 'Controls', languages: 'Languages', daily: 'Daily challenge', saved: 'Saved game', last: 'Last game',
    one: 'Single player', many: (a, b) => (a === b ? `${a} players` : b - a === 1 ? `${a} or ${b} players` : `${a} to ${b} players`), online: 'online',
    minutes: (a, b) => (a === b ? `${a} min` : `${a} to ${b} min`),
    mouse: 'mouse', keyboard: 'keyboard', touch: 'touch', gamepad: 'gamepad',
    text: ['Strategy, management, action and make-believe games that run in the browser, with nothing to install.', 'Your progress is saved in this browser. Daily challenges follow the UTC date.', 'In Expedition and Tonic Factory, F2 opens settings and saves.'],
  },
};

// The games read the same saved language. ?lang= wins, because shared links use it.
let query = new URLSearchParams(location.search).get('lang');
if (!words[query]) query = null;
let lang = query;
if (!lang) try { lang = localStorage.getItem('oficina-language') === 'en' ? 'en' : 'pt-BR'; } catch { lang = 'pt-BR'; }
const calm = matchMedia('(prefers-reduced-motion: reduce)');
// "chosen" changes at once. "current" follows when the page has drawn that game.
let chosen = null, current = null, slide = 0, transition = null;

const make = (tag, props = {}, ...children) => { const e = Object.assign(document.createElement(tag), props); e.append(...children); return e; };
const capital = text => text.charAt(0).toLocaleUpperCase(lang) + text.slice(1);
const listOf = items => new Intl.ListFormat(lang, { type: 'conjunction' }).format(items);
const address = game => `${encodeURIComponent(game.id)}/index.html${query ? `?lang=${query}` : ''}`;
const fromHash = () => { try { return games.find(g => g.id === decodeURIComponent(location.hash.slice(1))); } catch { return undefined; } };

function facts(game) {
  const t = words[lang], list = {};
  if (game.genre) list.genre = game.genre[lang];
  if (game.players) {
    const { min, max, online } = game.players;
    list.players = (max === 1 ? t.one : t.many(min, max)) + (online ? `, ${t.online}` : '');
  }
  if (game.minutes) list.time = t.minutes(...game.minutes);
  if (game.controls?.length) list.controls = capital(listOf(game.controls.map(c => t[c])));
  if (game.languages) { const names = new Intl.DisplayNames(lang, { type: 'language', languageDisplay: 'standard' }); list.languages = capital(listOf(game.languages.map(l => names.of(l.split('-')[0])))); }
  if (game.daily) list.daily = new Date().toLocaleDateString(lang === 'en' ? 'en-US' : lang, { day: 'numeric', month: 'long', timeZone: 'UTC' });
  return list;
}

// Games with a progressKey save a short label for the current run. The label is always in Portuguese.
function progress(game) {
  if (!game.progressKey) return null;
  const english = { Turno: 'Shift', 'Diária': 'Daily', 'Diário': 'Daily', Escritura: 'Deed', Despejo: 'Eviction' };
  const label = text => (lang === 'en' ? text.replace(/Turno|Diária|Diário|Escritura|Despejo/g, w => english[w]).replace(/(\d+)º/g, '#$1') : text);
  try {
    const read = key => JSON.parse(localStorage.getItem(game.progressKey + key));
    const run = read('-save') || read('-daily');
    if (run?.label) return { saved: true, label: label(run.label) };
    const last = read('')?.history?.[0]?.title;
    return last ? { saved: false, label: label(last) } : null;
  } catch { return null; }
}

/** Stretches or condenses the title to fill its measure. The size changes only when the font's width range isn't enough. */
function fitTitle() {
  const box = $('title'), span = box.firstElementChild, room = box.clientWidth;
  if (!room || !span.textContent) return;
  const width = (size, stretch) => { span.style.fontSize = `${size}px`; span.style.fontStretch = `${stretch}%`; return span.getBoundingClientRect().width; };
  const narrow = width(100, 62) / 100, wide = width(100, 125) / 100;
  const tallest = Math.min(innerHeight * .175, innerWidth * .16, 150);
  const size = Math.min(tallest, Math.max(room / wide, Math.min(room / narrow, tallest * .72)));
  let low = 62, high = 125;
  for (let i = 0; i < 9; i++) { const mid = (low + high) / 2; if (width(size, mid) > room) high = mid; else low = mid; }
  width(size, low);
}

function show(item, zoom) {
  const label = item.caption?.[lang] || (item.type === 'video' ? words[lang].video : words[lang].shot)(slide + 1, current.gallery.length);
  if (item.type === 'video') return make('video', { src: item.src, poster: item.poster || '', controls: true, preload: item.poster ? 'none' : 'metadata', playsInline: true, ariaLabel: label });
  const image = make('img', { src: item.src, alt: label });
  return zoom ? make('button', { type: 'button', title: words[lang].enlarge, onclick: openViewer }, image) : image;
}

function setSlide(index) {
  const items = current.gallery;
  slide = (index + items.length) % items.length;
  $('frame').replaceChildren(show(items[slide], true));
  $('caption').textContent = items[slide].caption?.[lang] || '';
  [...$('shots').children].forEach((b, i) => (i === slide ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  if ($('viewer').open) fillViewer();
}
function fillViewer() {
  $('viewer-frame').replaceChildren(show(current.gallery[slide], false));
  $('viewer-caption').textContent = $('caption').textContent;
}
function openViewer() { fillViewer(); $('viewer').showModal(); }
/** Moves to the next image. In the full-screen view, videos are skipped. */
function step(by) {
  const items = current.gallery;
  let next = slide;
  do next = (next + by + items.length) % items.length; while ($('viewer').open && items[next].type === 'video' && next !== slide);
  setSlide(next);
}

function render(game) {
  const t = words[lang], fact = facts(game), saved = progress(game);
  current = game;
  const root = document.documentElement;
  for (const name of ['ground', 'accent']) game.colors ? root.style.setProperty(`--${name}`, game.colors[name]) : root.style.removeProperty(`--${name}`);
  document.querySelector('meta[name=theme-color]').content = game.colors?.ground || '#1c2b33';

  if (game.cover) $('art').src = game.cover; else $('art').removeAttribute('src');
  $('title').firstElementChild.textContent = game.title[lang];
  $('tagline').textContent = game.tagline[lang];
  $('summary').replaceChildren(...['genre', 'players', 'time', 'controls'].filter(k => fact[k]).map(k => make('li', { textContent: fact[k] })));
  for (const id of ['play', 'play-again']) { $(id).href = address(game); $(id).textContent = saved?.saved ? t.resume : t.play; }

  $('description').replaceChildren(...(game.description?.[lang] || [game.tagline[lang]]).map(p => make('p', { textContent: p })));
  $('notes').textContent = game.notes?.[lang] || '';
  $('notes').hidden = !game.notes;
  if (saved) fact[saved.saved ? 'saved' : 'last'] = saved.label;
  $('facts').replaceChildren(...Object.entries(fact).flatMap(([k, v]) => [make('dt', { textContent: t[k] }), make('dd', { textContent: v })]));

  const any = game.gallery.length > 0;
  $('more').textContent = any ? t.more : t.moreText;
  $('gallery').hidden = !any;
  $('details').classList.toggle('no-gallery', !any);
  $('shots').hidden = game.gallery.length < 2;
  $('shots').replaceChildren(...game.gallery.map((item, i) => {
    const thumb = item.type === 'image' ? item.src : item.poster;
    const label = item.caption?.[lang] || (item.type === 'video' ? t.video : t.shot)(i + 1, game.gallery.length);
    return make('button', { type: 'button', className: item.type, ariaLabel: label, onclick: () => setSlide(i) }, ...(thumb ? [make('img', { src: thumb, alt: '', loading: 'lazy' })] : []));
  }));
  if (any) setSlide(0);

  for (const link of $('strip').children) {
    if (link.dataset.id !== game.id) { link.removeAttribute('aria-current'); continue; }
    link.setAttribute('aria-current', 'true');
    const strip = $('strip'), a = link.getBoundingClientRect(), b = strip.getBoundingClientRect();
    if (a.left < b.left + 20 || a.right > b.right - 20) strip.scrollBy({ left: a.left - b.left - (b.width - a.width) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  }
  fitTitle();
}

/** Selects a game. "push" adds a step for the Back button. Arrow keys and swipes use "replace". */
function select(game, history_) {
  if (!game || game === chosen) return;
  chosen = game;
  if (history_) history[`${history_}State`](null, '', `#${encodeURIComponent(game.id)}`);
  transition?.skipTransition();
  const cover = [...$('strip').children].find(a => a.dataset.id === game.id)?.querySelector('img');
  if (!document.startViewTransition || calm.matches || !cover || scrollY > innerHeight / 2) return render(game);
  cover.style.viewTransitionName = 'art';
  $('art').style.viewTransitionName = 'none';
  transition = document.startViewTransition(async () => {
    cover.style.viewTransitionName = $('art').style.viewTransitionName = '';
    render(game);
    await $('art').decode().catch(() => {});
  });
  transition.ready.catch(() => {});
}
const move = by => select(games[(games.indexOf(chosen) + by + games.length) % games.length], 'replace');

function labels() {
  const t = words[lang];
  document.documentElement.lang = lang;
  document.title = $('site').textContent = $('about-title').textContent = t.site;
  $('language').textContent = t.other;
  $('language').lang = lang === 'en' ? 'pt-BR' : 'en';
  $('about-open').textContent = t.about;
  $('about-text').replaceChildren(...t.text.map(p => make('p', { textContent: p })));
  $('about-close').textContent = $('viewer-close').textContent = t.close;
  $('viewer-back').textContent = t.back;
  $('viewer-next').textContent = t.next;
  $('viewer').ariaLabel = $('gallery').ariaLabel = t.gallery;
  $('strip').ariaLabel = t.games;
  $('empty').textContent = t.empty;
  $('strip').replaceChildren(...games.map(g => {
    const link = make('a', { href: `#${encodeURIComponent(g.id)}`, title: g.title[lang] }, make('img', { src: g.cover || '', alt: g.title[lang], draggable: false }));
    link.dataset.id = g.id;
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      // Enter on the cover that is already selected starts the game.
      if (g === chosen && event.detail === 0) location.href = address(g); else select(g, 'push');
    };
    return link;
  }));
}

$('language').onclick = () => {
  lang = query = lang === 'en' ? 'pt-BR' : 'en';
  try { localStorage.setItem('oficina-language', lang); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
  labels();
  if (current) { const at = slide; render(current); if (current.gallery.length) setSlide(at); }
};
$('about-open').onclick = () => $('about').showModal();
$('viewer-back').onclick = () => step(-1);
$('viewer-next').onclick = () => step(1);
$('more').onclick = event => { event.preventDefault(); $('details').scrollIntoView(); $('details').focus({ preventScroll: true }); };

addEventListener('keydown', event => {
  if (!current || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey || $('about').open || event.target.matches('video')) return;
  const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (by) {
    event.preventDefault();
    // Arrows change the image while the gallery is in use, and the game everywhere else.
    if ($('viewer').open || $('gallery').contains(document.activeElement)) { if (current.gallery.length > 1) step(by); }
    else {
      const inStrip = $('strip').contains(document.activeElement);
      move(by);
      if (inStrip) [...$('strip').children].find(a => a.dataset.id === chosen.id)?.focus({ preventScroll: true });
    }
  } else if (event.key === 'Enter' && document.activeElement === document.body) location.href = address(current);
});

let start = null;
$('stage').addEventListener('touchstart', e => { start = e.touches.length === 1 && !e.target.closest('#strip') ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
$('stage').addEventListener('touchend', e => {
  if (!start) return;
  const x = e.changedTouches[0].clientX - start[0], y = e.changedTouches[0].clientY - start[1];
  start = null;
  if (Math.abs(x) > 60 && Math.abs(x) > 2 * Math.abs(y)) move(x < 0 ? 1 : -1);
}, { passive: true });

addEventListener('popstate', () => select(fromHash() || games[0]));
addEventListener('resize', fitTitle);
// A saved game can change while the player is away in a game.
addEventListener('pageshow', event => { if (event.persisted && current) render(current); });

labels();
$('app').hidden = !games.length;
$('empty').hidden = games.length > 0;
if (games.length) render(chosen = fromHash() || games[0]);
document.fonts.ready.then(fitTitle);
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('./offline.js').catch(() => {});
})();
