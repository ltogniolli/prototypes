(() => {
const games = JSON.parse(document.getElementById('games').textContent);
const $ = id => document.getElementById(id);
const words = {
  'pt-BR': {
    site: 'Oficina de jogos', other: 'English', about: 'Sobre', close: 'Fechar', count: n => (n === 1 ? '1 jogo' : `${n} jogos`), empty: 'Nenhum jogo foi publicado ainda.',
    play: 'Jogar', resume: 'Continuar', more: 'Sobre este jogo', feedback: 'Dar opinião', ask: name => `Gostou de ${name}?`, later: 'Agora não', gallery: 'Imagens do jogo',
    shot: (n, all) => `Imagem ${n} de ${all}`, video: (n, all) => `Vídeo, item ${n} de ${all}`, back: 'Anterior', next: 'Próxima',
    genre: 'Gênero', players: 'Jogadores', time: 'Duração', controls: 'Controles', languages: 'Idiomas', daily: 'Desafio diário', saved: 'Partida salva', last: 'Última partida',
    one: 'Um jogador', many: (a, b) => (a === b ? `${a} jogadores` : b - a === 1 ? `${a} ou ${b} jogadores` : `${a} a ${b} jogadores`), online: 'online',
    minutes: (a, b) => (a === b ? `${a} min` : `${a} a ${b} min`),
    mouse: 'mouse', keyboard: 'teclado', touch: 'toque', gamepad: 'controle',
    text: ['Jogos de estratégia, gestão, ação e faz de conta que rodam no navegador, sem instalar nada.', 'Seu progresso fica salvo neste navegador. Os desafios diários seguem a data UTC.', 'Dar opinião abre um formulário do Tally. Ele envia sua resposta, o nome do jogo e o idioma, sem pedir nome nem e-mail.', 'Esta página usa o Google Analytics, com cookies, para contar visitas, trailers assistidos e jogos abertos. Os jogos não enviam nada ao Google Analytics.', 'Em Expedition e Fábrica de Tônicos, F2 abre opções e partidas.'],
  },
  en: {
    site: 'Game Workshop', other: 'Português', about: 'About', close: 'Close', count: n => (n === 1 ? '1 game' : `${n} games`), empty: 'No games have been published yet.',
    play: 'Play', resume: 'Resume', more: 'About this game', feedback: 'Give feedback', ask: name => `Did you like ${name}?`, later: 'Not now', gallery: 'Game screenshots',
    shot: (n, all) => `Screenshot ${n} of ${all}`, video: (n, all) => `Video, item ${n} of ${all}`, back: 'Previous', next: 'Next',
    genre: 'Genre', players: 'Players', time: 'Length', controls: 'Controls', languages: 'Languages', daily: 'Daily challenge', saved: 'Saved game', last: 'Last game',
    one: 'Single player', many: (a, b) => (a === b ? `${a} players` : b - a === 1 ? `${a} or ${b} players` : `${a} to ${b} players`), online: 'online',
    minutes: (a, b) => (a === b ? `${a} min` : `${a} to ${b} min`),
    mouse: 'mouse', keyboard: 'keyboard', touch: 'touch', gamepad: 'gamepad',
    text: ['Strategy, management, action and make-believe games that run in the browser, with nothing to install.', 'Your progress is saved in this browser. Daily challenges follow the UTC date.', 'Give feedback opens a Tally form. It sends your answer, the name of the game and the language, and never asks for your name or email.', 'This page uses Google Analytics, with cookies, to count visits, trailers watched and games opened. The games send nothing to Google Analytics.', 'In Expedition and Tonic Factory, F2 opens settings and saves.'],
  },
};

// The games read the same saved language. ?lang= wins, because shared links use it.
const asked = new URLSearchParams(location.search).get('lang');
let lang = words[asked] ? asked : null;
if (!lang) try { lang = localStorage.getItem('oficina-language') === 'en' ? 'en' : 'pt-BR'; } catch { lang = 'pt-BR'; }
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 901px)');
let current = null, slide = 0;

// Answers go to this Tally form, which has the hidden fields "game" and "lang".
const form = 'dbPpvD';

// Google Analytics, for this page only. An empty ID turns it off, and so does http, so local work is never counted.
const measurement = 'G-3FLRGCGLYW';
const track = (...event) => { if (window.gtag) gtag('event', ...event); };

const make = (tag, props = {}, ...children) => { const e = Object.assign(document.createElement(tag), props); e.append(...children); return e; };
const capital = text => text.charAt(0).toLocaleUpperCase(lang) + text.slice(1);
const listOf = items => new Intl.ListFormat(lang, { type: 'conjunction' }).format(items);
// Always with the language: a game cannot know what this page shows when nobody has chosen yet.
const address = game => `${encodeURIComponent(game.id)}/index.html?lang=${lang}`;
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
  span.getAnimations().forEach(a => a.cancel());
  box.classList.remove('wrap');
  const width = (size, stretch) => { span.style.fontSize = `${size}px`; span.style.fontStretch = `${stretch}%`; return span.getBoundingClientRect().width; };
  const narrow = width(100, 62) / 100, broad = width(100, 125) / 100;
  const tallest = Math.min(innerHeight * .15, innerWidth * .16, 140);
  const size = Math.min(tallest, Math.max(room / broad, Math.min(room / narrow, tallest * .72)));
  // A very long name wraps, because one line would be too small to read as a title.
  if (size < 32) { box.classList.add('wrap'); width(32, 80); return; }
  let low = 62, high = 125;
  for (let i = 0; i < 9; i++) { const mid = (low + high) / 2; if (width(size, mid) > room) high = mid; else low = mid; }
  width(size, low);
}

/** Shows the cover behind the text. "by" is the direction the player moved in the list, or 0 for no motion. */
function setArt(game, by) {
  const art = $('art');
  if (!game.cover) return art.replaceChildren();
  const image = make('img', { src: game.cover, alt: '' });
  art.append(image);
  const clear = () => { while (art.firstChild !== image && image.parentNode) art.firstChild.remove(); };
  if (!by || calm.matches) return clear();
  // The list is a column on wide screens and a row on small ones. The art moves the same way.
  const from = `translate${wide.matches ? 'Y' : 'X'}(${by > 0 ? 100 : -100}%)`, timing = { duration: 380, easing: 'cubic-bezier(.2,.75,.15,1)' };
  image.animate([{ transform: from }, { transform: 'none' }], timing).onfinish = clear;
  const title = $('title').firstElementChild;
  title.animate([{ fontStretch: '62%' }, { fontStretch: title.style.fontStretch }], timing);
}

// Remembers, in this browser only, when each game was started and which games were already asked about.
const visits = () => { try { return { played: {}, asked: {}, ...JSON.parse(localStorage.getItem('oficina-feedback')) }; } catch { return { played: {}, asked: {} }; } };
function remember(kind, id) {
  const all = visits();
  all[kind][id] = Date.now();
  try { localStorage.setItem('oficina-feedback', JSON.stringify(all)); } catch {}
}
function launched(game) {
  remember('played', game.id);
  track('game_launch', { content_type: 'game', content_id: game.id });
}
const start = game => { launched(game); location.href = address(game); };

const formAddress = game => `https://tally.so/r/${form}?${new URLSearchParams({ game: game.id, lang })}`;
let tally = null;
/** Opens the form over the page. Tally's code loads only now, so a visit without feedback never contacts Tally. */
async function openForm(game) {
  remember('asked', game.id);
  $('ask').hidden = true;
  tally ||= new Promise((done, failed) => document.head.append(make('script', { src: 'https://tally.so/widgets/embed.js', onload: done, onerror: failed })));
  try {
    await tally;
    window.Tally.openPopup(form, { layout: 'modal', width: 460, hideTitle: true, autoClose: 2500, hiddenFields: { game: game.id, lang } });
  } catch { tally = null; location.href = formAddress(game); }
}

/** Asks once per game, when the player is back after at least a minute away. */
let asking = null;
function askAfterPlaying() {
  if (document.visibilityState !== 'visible' || !$('ask').hidden || $('viewer').open || $('about').open) return;
  const { played, asked } = visits();
  const last = games.filter(g => played[g.id] && !asked[g.id] && Date.now() - played[g.id] > 60000).sort((a, b) => played[b.id] - played[a.id])[0];
  if (!last) return;
  remember('asked', last.id);
  asking = last;
  $('ask-text').textContent = words[lang].ask(last.title[lang]);
  $('ask').hidden = false;
}

/** Reports a video once when it starts, at each quarter actually watched (skipped parts don't count) and at the end. */
function trackVideo(video, game) {
  const about = { video_title: game.id, video_provider: 'site', video_url: video.src }, quarters = [25, 50, 75];
  video.addEventListener('play', () => track('video_start', about), { once: true });
  video.addEventListener('ended', () => track('video_complete', about), { once: true });
  video.addEventListener('timeupdate', () => {
    let watched = 0;
    for (let i = 0; i < video.played.length; i++) watched += video.played.end(i) - video.played.start(i);
    while (quarters.length && watched / video.duration * 100 >= quarters[0]) track('video_progress', { ...about, video_percent: quarters.shift() });
  });
  return video;
}

function fillViewer() {
  const item = current.gallery[slide], label = shotLabel(current, item, slide);
  $('viewer-frame').replaceChildren(item.type === 'video'
    ? trackVideo(make('video', { src: item.src[lang], poster: item.poster?.[lang] || '', controls: true, preload: item.poster ? 'none' : 'metadata', playsInline: true, ariaLabel: label }), current)
    : make('img', { src: item.src[lang], alt: label }));
  [...$('viewer-shots').children].forEach((shot, i) => {
    if (i !== slide) return shot.removeAttribute('aria-current');
    shot.setAttribute('aria-current', 'true');
    shot.scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm.matches ? 'instant' : 'smooth' });
  });
}
/** Makes one small button per screenshot or video. */
const thumbs = (game, onclick) => game.gallery.map((item, i) => {
  const thumb = (item.type === 'image' ? item.src : item.poster)?.[lang];
  return make('button', { type: 'button', className: `shot ${item.type}`, ariaLabel: shotLabel(game, item, i), onclick: () => onclick(i) }, ...(thumb ? [make('img', { src: thumb, alt: '' })] : []));
});
const shotLabel = (game, item, i) => `${game.title[lang]}. ${(item.type === 'video' ? words[lang].video : words[lang].shot)(i + 1, game.gallery.length)}`;
function openViewer(index) {
  slide = index;
  $('viewer-back').hidden = $('viewer-next').hidden = $('viewer-shots').hidden = current.gallery.length < 2;
  $('viewer-shots').replaceChildren(...thumbs(current, i => { slide = i; fillViewer(); }));
  $('viewer').showModal();
  fillViewer();
}
function step(by) { slide = (slide + by + current.gallery.length) % current.gallery.length; fillViewer(); }

function render(game, by = 0) {
  const t = words[lang], fact = facts(game), saved = progress(game);
  current = game;
  const root = document.documentElement;
  for (const name of ['ground', 'accent']) game.colors ? root.style.setProperty(`--${name}`, game.colors[name]) : root.style.removeProperty(`--${name}`);
  document.querySelector('meta[name=theme-color]').content = game.colors?.ground || '#1c2b33';

  $('title').firstElementChild.textContent = game.title[lang];
  $('tagline').textContent = game.tagline[lang];
  $('summary').replaceChildren(...['genre', 'players', 'time', 'controls'].filter(k => fact[k]).map(k => make('li', { textContent: fact[k] })));
  for (const id of ['play', 'play-again']) { $(id).href = address(game); $(id).textContent = saved?.saved ? t.resume : t.play; }

  $('description').replaceChildren(...(game.description?.[lang] || [game.tagline[lang]]).map(p => make('p', { textContent: p })));
  $('notes').textContent = game.notes?.[lang] || '';
  $('notes').hidden = !game.notes;
  if (saved) fact[saved.saved ? 'saved' : 'last'] = saved.label;
  $('facts').replaceChildren(...Object.entries(fact).flatMap(([k, v]) => [make('dt', { textContent: t[k] }), make('dd', { textContent: v })]));

  $('more').textContent = t.more;
  $('feedback').href = formAddress(game);
  if ($('shots').contains(document.activeElement)) $('play').focus({ preventScroll: true });
  $('shots').hidden = !game.gallery.length;
  $('shots').scrollLeft = 0;
  $('shots').replaceChildren(...thumbs(game, openViewer));

  for (const row of $('list').children) {
    if (row.dataset.id !== game.id) { row.removeAttribute('aria-current'); continue; }
    row.setAttribute('aria-current', 'true');
    // Only the list scrolls here, never the page.
    const list = $('list'), a = row.getBoundingClientRect(), b = list.getBoundingClientRect();
    if (a.left < b.left || a.right > b.right - 20 || a.top < b.top || a.bottom > b.bottom) {
      const left = a.left - b.left - (b.width - a.width) / 2, top = a.top - b.top - (b.height - a.height) / 2;
      const near = Math.abs(left) < 2 * b.width && Math.abs(top) < 2 * b.height;
      list.scrollBy({ left, top, behavior: by && near && !calm.matches ? 'smooth' : 'instant' });
    }
  }
  fitTitle();
  setArt(game, by);
}

/** Selects a game. "push" adds a step for the Back button. Arrow keys and swipes use "replace". */
function select(game, how, by) {
  if (!game || game === current) return;
  if (how) {
    history[`${how}State`](null, '', `#${encodeURIComponent(game.id)}`);
    // The change happens at the top of the page, so make sure the player sees it.
    scrollTo({ top: 0, behavior: 'instant' });
  }
  render(game, by || games.indexOf(game) - games.indexOf(current));
}
const move = by => select(games[(games.indexOf(current) + by + games.length) % games.length], 'replace', by);

/** Fades the ends of the list where more games are out of view. */
function listEnds() {
  const l = $('list'), before = l.scrollTop + l.scrollLeft, after = l.scrollHeight - l.clientHeight + l.scrollWidth - l.clientWidth - before;
  l.style.setProperty('--before', before > 4 ? '44px' : '0px');
  l.style.setProperty('--after', after > 4 ? '44px' : '0px');
}

function labels() {
  const t = words[lang];
  document.documentElement.lang = lang;
  document.title = $('site').textContent = $('about-title').textContent = t.site;
  $('language').textContent = t.other;
  $('language').lang = lang === 'en' ? 'pt-BR' : 'en';
  $('about-open').textContent = t.about;
  $('feedback').textContent = $('ask-yes').textContent = t.feedback;
  $('ask-no').textContent = t.later;
  if (asking) $('ask-text').textContent = t.ask(asking.title[lang]);
  $('about-text').replaceChildren(...t.text.map(p => make('p', { textContent: p })));
  $('about-close').textContent = $('viewer-close').ariaLabel = $('viewer-close').title = t.close;
  $('viewer-back').ariaLabel = $('viewer-back').title = t.back;
  $('viewer-next').ariaLabel = $('viewer-next').title = t.next;
  $('viewer').ariaLabel = $('shots').ariaLabel = $('viewer-shots').ariaLabel = t.gallery;
  $('count').textContent = t.count(games.length);
  $('empty').textContent = t.empty;
  $('list').replaceChildren(...games.map(g => {
    const name = make('span', {}, make('b', { textContent: g.title[lang] }), ...(g.genre ? [make('small', { textContent: g.genre[lang] })] : []));
    const row = make('a', { href: `#${encodeURIComponent(g.id)}`, draggable: false }, ...(g.cover ? [make('img', { loading: 'lazy', src: g.cover, alt: '', draggable: false })] : []), name);
    row.dataset.id = g.id;
    // Screenshots start loading when the player points at a game, so they are ready on the click.
    row.onpointerenter = () => { for (const item of g.gallery) if (item.type === 'image') new Image().src = item.src[lang]; };
    row.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      // Enter on the game that is already selected starts it.
      if (g === current && event.detail === 0) start(g); else select(g, 'push');
    };
    return row;
  }));
}

$('language').onclick = () => {
  lang = lang === 'en' ? 'pt-BR' : 'en';
  try { localStorage.setItem('oficina-language', lang); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
  labels();
  if (current) render(current);
};
for (const id of ['play', 'play-again']) {
  $(id).addEventListener('click', () => launched(current));
  // A middle click opens the game in a new tab.
  $(id).addEventListener('auxclick', event => { if (event.button === 1) launched(current); });
}
$('feedback').onclick = event => { if (event.metaKey || event.ctrlKey || event.shiftKey) return; event.preventDefault(); openForm(current); };
$('ask-yes').onclick = () => openForm(asking);
$('ask-no').onclick = () => { $('ask').hidden = true; };
$('about-open').onclick = () => $('about').showModal();
$('viewer-back').onclick = () => step(-1);
$('viewer-next').onclick = () => step(1);
$('viewer').onclose = () => $('viewer-frame').replaceChildren();
$('more').onclick = event => { event.preventDefault(); $('details').scrollIntoView(); $('details').focus({ preventScroll: true }); };

addEventListener('keydown', event => {
  if (!current || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey || $('about').open || event.target.matches('video')) return;
  const inList = $('list').contains(document.activeElement);
  const by = { ArrowLeft: -1, ArrowRight: 1, ...(inList && { ArrowUp: -1, ArrowDown: 1 }) }[event.key];
  if (by) {
    event.preventDefault();
    if ($('viewer').open) return step(by);
    move(by);
    if (inList) $('list').querySelector('[aria-current]').focus({ preventScroll: true });
  } else if (event.key === 'Enter' && document.activeElement === document.body) start(current);
});

/** Calls "go" with 1 or -1 after a sideways swipe. Parts that scroll sideways themselves are left alone. */
function onSwipe(area, go) {
  let start = null;
  area.addEventListener('touchstart', e => { start = e.touches.length === 1 && !e.target.closest('#shots, #viewer-shots, video') ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  area.addEventListener('touchend', e => {
    if (!start) return;
    const x = e.changedTouches[0].clientX - start[0], y = e.changedTouches[0].clientY - start[1];
    start = null;
    if (Math.abs(x) > 60 && Math.abs(x) > 2 * Math.abs(y)) go(x < 0 ? 1 : -1);
  }, { passive: true });
}
onSwipe($('stage'), move);
onSwipe($('viewer'), by => { if (current.gallery.length > 1) step(by); });

addEventListener('popstate', () => select(fromHash() || games[0]));
addEventListener('resize', () => { fitTitle(); listEnds(); });
$('list').onscroll = listEnds;
// A saved game can change while the player is away in a game.
addEventListener('pageshow', event => { if (event.persisted && current) render(current); askAfterPlaying(); });
document.addEventListener('visibilitychange', askAfterPlaying);

labels();
$('app').hidden = !games.length;
$('empty').hidden = games.length > 0;
if (games.length) render(fromHash() || games[0]);
document.fonts.ready.then(() => { fitTitle(); listEnds(); });
if (measurement && location.protocol === 'https:') {
  window.dataLayer = [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', measurement, { allow_google_signals: false, allow_ad_personalization_signals: false });
  document.head.append(make('script', { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${measurement}` }));
}
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('./offline.js').catch(() => {});
})();
