import { FACTIONS, NODES, HUB, GOODS, COMPONENTS, EQUIPMENT, RECIPES, R, findPath } from './shared/rules.js';
import { Engine } from './gl.js';
import { World, GOOD_CSS, homeYaw } from './world.js';
import { wake, mute, play } from './audio.js';
import { LocalMatch } from './local.js';

const STATIC = 'static' in document.documentElement.dataset; // no server: solo matches run in this page
const $ = id => document.getElementById(id);
const el = (tag, cls = '', html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
// Only touch the DOM when a value really changed; the HUD refreshes ten times a second.
const set = (e, prop, v) => { const k = '_' + prop; if (e[k] !== v) { e[k] = v; if (prop === 'text') e.textContent = v; else if (prop === 'html') e.innerHTML = v; else if (prop === 'cls') e.className = v; else if (prop === 'width') e.style.width = v; else e[prop] = v; } };

const ICONS = [
  '<path d="M3 17l3-7h12l3 7z"/><path d="M8 9l1.6-4h4.8L16 9z" opacity=".65"/>',
  '<path d="M6 5h12l1.5 7L18 19H6l-1.5-7z"/><path d="M4.6 9h14.8M4.6 15h14.8" stroke="#1b1310" stroke-width="1.6"/><path d="M12 5c0-2 1-3 3-3" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  '<ellipse cx="7" cy="12" rx="3.4" ry="7"/><path d="M7 5h11v14H7a3.4 7 0 0 0 0-14z" opacity=".7"/><circle cx="7" cy="12" r="1.4" fill="#1b1310"/>',
  '<path d="M9 3h6v5l4.6 9.6A2.4 2.4 0 0 1 17.500 21h-11a2.400 2.400 0 0 1-2.100-3.400L9 8z" opacity=".55"/><path d="M7 14h10l2.300 4.500A1.700 1.700 0 0 1 17.700 21H6.300a1.700 1.700 0 0 1-1.600-2.500z"/>',
  '<path d="M2 14l13-7h7v3h-5l-6 3.500-1 4H7l.5-3L4 17z"/>',
  '<path d="M12 2l8 3v6c0 5.500-3.400 9.300-8 11-4.600-1.700-8-5.500-8-11V5z"/><path d="M12 5v14" stroke="#1b1310" stroke-width="1.500" opacity=".5"/>',
  '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
];
const icon = k => `<svg class="i" viewBox="0 0 24 24" fill="currentColor" style="color:${GOOD_CSS[k]}" aria-hidden="true">${ICONS[k]}</svg>`;

let engine, world, ws, lobby = null, snap = null, me = 0, session = null, phase = 'title', closing = false;
let selected = -1, hover = -1, targets = new Set(), kit = [true, true, true], lastPrices = [0, 0, 0, 0], trend = [0, 0, 0, 0], rivals = [1, 2, 3];
const track = new Map();
const store = { get: k => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* private mode */ } } };

// ---------------------------------------------------------------- network
const send = m => { if (ws?.readyState === 1) ws.send(JSON.stringify(m)); };
const cmd = c => { if (phase === 'play') send({ t: 'cmd', c }); };
function connect(join, retry = 0) {
  closing = false; $('err').textContent = '';
  ws = STATIC ? new LocalMatch(() => document.hidden || !$('helpBox').hidden) : new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`);
  const sock = ws;
  ws.onopen = () => { retry = 0; send({ t: 'join', name: $('name').value.trim() || 'Baron', ...join }); };
  ws.onmessage = e => { if (sock === ws) receive(JSON.parse(e.data)); };
  ws.onclose = () => {
    if (sock !== ws || closing) return;
    if (session && retry < 8) { toast('Connection lost. Reconnecting…'); setTimeout(() => connect({ room: session.room, token: session.token }, retry + 1), 500 + retry * 700); }
    else { show('title'); $('err').textContent ||= 'Could not reach the server.'; }
  };
}
function receive(m) {
  if (m.t === 'joined') { session = { room: m.room, token: m.token }; store.set('wp', JSON.stringify(session)); history.replaceState(null, '', '/?room=' + m.room); }
  else if (m.t === 'lobby') { lobby = m; me = m.you; rivals = [0, 1, 2, 3].filter(i => i !== me); if (m.phase !== phase) enter(m.phase); renderLobby(); }
  else if (m.t === 'snap') onSnap(m.s, m.ev || []);
  else if (m.t === 'no') { toast(m.m); play('no'); }
  else if (m.t === 'chat') feed(`${m.name}: ${m.m}`, false, FACTIONS[m.p]?.css);
  else if (m.t === 'err') { closing = true; session = null; store.set('wp', ''); show('title'); $('err').textContent = m.m; if (!STATIC) history.replaceState(null, '', '/'); }
}
function enter(p) {
  phase = p;
  if (p === 'play') { snap = null; track.clear(); Object.assign(playout, { t: 0, off: null, lag: 0 }); selected = -1; buildHud(); goHome(true); show('hud'); $('feed').replaceChildren(); play('bell'); if (!store.get('seen')) { store.set('seen', '1'); $('helpBox').hidden = false; } }
  else if (p === 'over') { renderEnd(); show('end'); play('bell'); }
  else show('lobby');
}
function show(what) {
  if (what === 'title') phase = 'title';
  if (what === 'title' || what === 'lobby') { snap = null; selected = hover = -1; }
  for (const k of ['title', 'lobby', 'end']) $(k).hidden = k !== what;
  $('hud').hidden = what !== 'hud';
  $('labels').hidden = what !== 'hud';
}

// ---------------------------------------------------------------- snapshots
function onSnap(s, ev) {
  const now = performance.now(), t = s.t * 1000, sample = t - now;
  // Track the least-delayed snapshots as the true clock, and how far late ones lag behind it.
  // A gap over a second is a pause or a stall, not jitter: start the estimate again.
  if (playout.off === null || sample > playout.off || playout.off - sample > 1000) { playout.off = sample; playout.lag = 0; } else playout.off += (sample - playout.off) * 0.02;
  playout.lag = Math.max(playout.lag * 0.99, playout.off - sample);
  for (const v of [...s.trucks, ...s.regs]) {
    let h = track.get(v.id); if (!h) track.set(v.id, h = []);
    h.push([t, v.x, v.z]); while (h.length > 2 && h[1][0] < playout.t) h.shift();
  }
  if (track.size > 300) { const live = new Set([...s.trucks, ...s.regs].map(v => v.id)); for (const k of track.keys()) if (!live.has(k)) track.delete(k); }
  s.players.forEach((p, i) => { if (lastPrices[i] && p.price !== lastPrices[i]) trend[i] = p.price > lastPrices[i] ? 1 : -1; lastPrices[i] = p.price; });
  snap = s;
  targets = new Set(); for (let n = 4; n <= HUB; n++) if (s.nodes[n][0] !== me && reach(n)) targets.add(n);
  for (const e of ev) onEvent(e);
  if (phase === 'play') renderHud(); else if (phase === 'over') renderEnd(); // joined after the armistice
}
// Playout clock: runs slightly behind the server so late snapshots arrive before they are needed.
const BUFFER_MS = 110, playout = { t: 0, off: null, lag: 0 };
function stepClock(ms) {
  if (playout.off === null) return;
  const err = performance.now() + playout.off - BUFFER_MS - Math.min(300, playout.lag) - playout.t;
  playout.t += Math.abs(err) > 1500 ? err : ms * (1 + Math.max(-0.5, Math.min(4, err / 400)));
}
function where(v) {
  const h = track.get(v.id); if (!h) return [v.x, v.z];
  let n = h.length - 1; while (n > 0 && h[n - 1][0] > playout.t) n--;
  const b = h[n], a = h[n - 1]; if (!a) return [b[1], b[2]];
  const k = Math.min(1 + 80 / (b[0] - a[0]), Math.max(0, (playout.t - a[0]) / (b[0] - a[0])));
  return [a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}
const reach = n => findPath(me, n, k => snap.nodes[k][0] === me);
const who = i => i < 0 ? 'the militia' : i === me ? 'you' : FACTIONS[i].name;
const Who = i => i === me ? 'You' : FACTIONS[i].name;

function onEvent(e) {
  world.event(e, me);
  const mine = e.p === me;
  switch (e.e) {
    case 'ship': if (mine) { float(NODES[me].x, 4, NODES[me].z, '+$' + e.v); play('coin', 120); } break;
    case 'sale': if (mine) { float(0, 8, 0, '+$' + e.v); play('cash'); } break;
    case 'toll': if (mine) float(NODES[e.n].x, 3, NODES[e.n].z, '+$' + R.toll); else if (e.q === me) float(NODES[e.n].x, 3, NODES[e.n].z, '-$' + R.toll, true); break;
    case 'in': if (mine) play('arrive', 100); break;
    case 'made': if (mine) play('made'); break;
    case 'dump': if (mine) { feed(`Warehouse full. A crate of ${GOODS[e.k].toLowerCase()} was dumped.`, true); play('boom', 200); } break;
    case 'held': if (mine) { feed(`Your truck is stuck behind the fighting at ${NODES[e.n].name}.`, true); play('no', 1500); } break;
    case 'price': if (!mine && Math.abs(e.to - e.from) >= 4) feed(`${Who(e.p)} ${e.to > e.from ? 'raised' : 'cut'} ${COMPONENTS[e.p].toLowerCase()} to $${e.to}.`); break;
    case 'embargo': feed(`${Who(e.p)} ${e.on ? 'embargoed' : 'lifted the embargo on'} ${who(e.q)}.`, e.q === me && e.on); if (e.q === me && e.on) play('alarm'); break;
    case 'pay': feed(`${Who(e.p)} paid ${who(e.q)} $${e.v}.`); if (e.q === me) play('cash'); break;
    case 'clash': if (mine || snap.nodes[e.n][0] === me) { play('gun', 200); if (!mine) { feed(`${Who(e.p)} is attacking ${NODES[e.n].name}!`, true); play('alarm', 1500); } } break;
    case 'rout': if (mine) feed(`You lost a regiment at ${NODES[e.n].name}.`, true); play('boom', 250); break;
    case 'take': {
      let t = `${Who(e.p)} took ${NODES[e.n].name}${e.q >= 0 ? ' from ' + who(e.q) : ''}`;
      if (e.maker >= 0) t += e.maker === e.q ? `, using guns ${who(e.q)} made` : `, using ${e.maker === me ? 'your' : FACTIONS[e.maker].name} guns`;
      feed(t + '.', e.q === me); play(mine ? 'take' : e.q === me ? 'lose' : 'boom', 300); break;
    }
    case 'shock': feed(`${EQUIPMENT[e.k]} ${e.up ? 'shortage at the front: prices double' : 'glut: prices are collapsing'}.`, true); play('alarm'); break;
  }
}

// ---------------------------------------------------------------- HUD
const ui = {};
function buildHud() {
  ui.ranks = FACTIONS.map((f, i) => { const d = el('div', i === me ? 'me' : ''); d.style.setProperty('--c', f.css); d.append(el('span', '', f.name), el('b', 'num')); return d; });
  $('ranks').replaceChildren(...ui.ranks);
  ui.riv = rivals.map((i, n) => {
    const d = el('div', 'rival'); d.style.setProperty('--c', FACTIONS[i].css);
    d.innerHTML = `<div class="hd">${icon(i)}<span>${COMPONENTS[i]}</span><span class="num"></span></div><div class="sub"><span>${FACTIONS[i].name}</span><span class="pips"></span><button class="in" title="Cancel a queued order"></button></div>
      <div class="bt"><button class="buy">Order <kbd>${n + 1}</kbd></button><button class="smug" title="Smuggler: any part, by air, at a premium (Shift+${n + 1})"></button></div><div class="bt"><button class="pay" title="Seal a deal with cash">Pay $25</button><button class="emb" title="Refuse to sell to this rival"></button></div>`;
    const q = c => d.querySelector(c);
    q('.buy').onclick = () => buy(n); q('.smug').onclick = () => smuggle(n);
    q('.in').onclick = () => { if (snap?.you.orders[i]) act({ t: 'cancel', k: i }); };
    q('.pay').onclick = () => act({ t: 'pay', p: i, v: 25 });
    q('.emb').onclick = () => act({ t: 'embargo', p: i, on: !snap?.players[me].embargo[i] });
    return { i, d, num: q('.num'), pips: q('.pips'), inn: q('.in'), buy: q('.buy'), smug: q('.smug'), emb: q('.emb') };
  });
  $('rivals').replaceChildren(...ui.riv.map(r => r.d));
  ui.ex = EQUIPMENT.map((name, e) => {
    const d = el('div', 'ex', `${icon(4 + e)}<span>${name}</span><small></small><div class="bt"><button class="sell"></button><button class="get"></button></div>`), q = c => d.querySelector(c);
    q('.sell').onclick = () => act({ t: 'sell', e }); q('.get').onclick = () => get(e);
    return { d, info: q('small'), sell: q('.sell'), get: q('.get') };
  });
  $('exchange').replaceChildren(...ui.ex.map(x => x.d));
  ui.kit = EQUIPMENT.map((name, e) => { const b = el('button', '', icon(4 + e) + `<span>${name}</span>`); b.title = ['Hits harder for one battle', 'Soaks up damage', 'Heals the wounded'][e]; b.onclick = () => { kit[e] = !kit[e]; play('click'); renderHud(); }; return b; });
  $('kit').replaceChildren(...ui.kit);
  $('mine').innerHTML = `<h2>${icon(me)} Your ${COMPONENTS[me].toLowerCase()}</h2><div class="price"><button id="dn" aria-label="Lower price">−</button><span class="num" id="myPrice"></span><button id="upp" aria-label="Raise price">+</button></div><small id="myDock"></small><div class="bar"><i id="mill"></i></div>`;
  $('dn').onclick = () => reprice(-1); $('upp').onclick = () => reprice(1);
  $('line').innerHTML = `<h2>Assembly line</h2><div id="prods"></div><div class="bar"><i id="prog"></i></div><div id="needs"></div>`;
  ui.prods = EQUIPMENT.map((name, e) => { const b = el('button', '', `${icon(4 + e)}${name} <kbd>${'ZXC'[e]}</kbd>`); b.onclick = () => act({ t: 'line', e }); return b; });
  $('prods').replaceChildren(...ui.prods);
  $('store').innerHTML = '<h2 id="storeHd">Warehouse</h2><div id="slots"></div>';
  ui.slots = Array.from({ length: R.slots }, (_, i) => { const b = el('button', 'slot'); b.onclick = () => { if (snap?.you?.store[i] !== undefined) act({ t: 'scrap', slot: i }); }; return b; });
  $('slots').replaceChildren(...ui.slots);
  ui.labels = NODES.map((n, i) => { const d = el('div', i < 4 ? 'home' : '', '<span></span><small></small>'); if (i < 4) d.style.setProperty('--c', FACTIONS[i].css); return { d, a: d.firstChild, b: d.lastChild }; });
  $('labels').replaceChildren(...ui.labels.map(l => l.d));
}
const act = c => { wake(); play('click'); cmd(c); };
const buy = n => { const k = rivals[n]; act({ t: 'buy', k, max: snap?.players[k].price }); };
const smuggle = n => act({ t: 'smug', k: rivals[n] });
const get = e => act({ t: 'get', e, max: snap?.ex[e].ask });
const reprice = d => { if (!snap) return; const v = Math.min(R.priceMax, Math.max(R.priceMin, snap.players[me].price + d)); snap.players[me].price = v; act({ t: 'price', v }); renderHud(); };
function march(n = selected) {
  if (n < 4 || !snap?.you) return toast('Click a province first');
  act({ t: 'march', node: n, eq: kit.map((on, e) => (on && snap.you.store.includes(4 + e) ? 1 : 0)) }); play('march', 300);
}
const needOf = (k, y) => RECIPES[y.line][k];

// One line saying what most needs attention. Doubles as the tutorial.
function advise(s, y) {
  const p = s.players[me], full = y.store.length >= R.slots, equip = y.store.filter(k => k > 3).length;
  if (s.trucks.some(v => v.o === me && v.st === 2)) return ['A truck is waiting at your gate. Free a slot or its load is dumped.', 1];
  if (y.jam) return ['Line jammed: the warehouse is full. Sell a crate with 4, 5 or 6, or arm a regiment.', 1];
  if (full && !equip) return ['Warehouse full of parts the line is not using. Click a crate to scrap it, or switch product.', 1];
  if (s.shock?.up && y.store.includes(4 + s.shock.e)) return [`${EQUIPMENT[s.shock.e]} are paying $${s.ex[s.shock.e].bid} in the shortage. Sell with ${4 + s.shock.e} before it ends.`, 1];
  if (p.queue >= 3) return [`${p.queue} orders are waiting for your ${COMPONENTS[me].toLowerCase()}. Raise your price with =.`, 0];
  if (p.making < 0 && p.dock < needOf(me, y) && p.queue) return [`Buyers are taking your ${COMPONENTS[me].toLowerCase()} before your own line can. Raise your price with =.`, 1];
  const short = COMPONENTS.map((_, k) => k === me ? 0 : needOf(k, y) - y.store.filter(c => c === k).length - y.coming[k] - y.orders[k]);
  const k = short.findIndex(v => v > 0);
  if (k >= 0) return [`${EQUIPMENT[y.line]} need ${short[k]} more ${COMPONENTS[k].toLowerCase()}. Order with ${rivals.indexOf(k) + 1}.`, y.prog === 0 ? 1 : 0];
  if (equip) return [`Finished goods ready. Sell with ${[...new Set(y.store.filter(c => c > 3))].join(' or ')}, or choose a province and march with F.`, 0];
  if (!s.nodes.some((n, i) => i > 3 && n[0] === me) && !y.regs) return ['Provinces pay you every second. Click one next to your factory, then press F.', 0];
  if (p.dock >= R.dockCap) return [`Your dock is full and the mill has stopped. Lower your price with -.`, 0];
  if (p.making < 0) return ['Parts are on the road. The line starts when they arrive.', 0];
  return ['', 0];
}
function renderHud() {
  const s = snap, y = s?.you; if (!y || !ui.ranks) return;
  const top = Math.max(...s.players.map(p => p.cash)), p = s.players[me];
  s.players.forEach((q, i) => { set(ui.ranks[i].lastChild, 'text', '$' + q.cash); set(ui.ranks[i], 'cls', (i === me ? 'me ' : '') + (q.cash === top ? 'first' : '')); });
  const left = Math.ceil(s.left); set($('clock'), 'text', `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`); set($('clock'), 'cls', left <= 60 ? 'late' : '');
  $('shock').hidden = !s.shock;
  if (s.shock) { set($('shock'), 'cls', s.shock.up ? '' : 'down'); set($('shock'), 'text', `${EQUIPMENT[s.shock.e]} ${s.shock.up ? 'shortage: sell now' : 'glut: buy cheap'}, ${s.shock.left}s`); }
  for (const r of ui.riv) {
    const q = s.players[r.i], banned = q.embargo[me], t = trend[r.i];
    set(r.num, 'text', `$${q.price}${t > 0 ? ' ▲' : t < 0 ? ' ▼' : ''}`); set(r.num, 'cls', 'num ' + (t > 0 ? 'up' : t < 0 ? 'down' : ''));
    set(r.pips, 'text', banned ? 'Embargo' : '■'.repeat(q.dock) + '□'.repeat(R.dockCap - q.dock) + (q.queue ? ` ${q.queue} waiting` : ''));
    set(r.inn, 'text', [y.coming[r.i] ? `${y.coming[r.i]} coming` : '', y.orders[r.i] ? `${y.orders[r.i]} queued ✕` : ''].filter(Boolean).join(', ')); set(r.inn, 'disabled', !y.orders[r.i]);
    set(r.buy, 'disabled', banned || p.cash < q.price); set(r.smug, 'text', `Air $${s.smug[r.i]}`); set(r.smug, 'disabled', p.cash < s.smug[r.i]);
    set(r.d, 'cls', 'rival' + (banned ? ' cut' : '')); set(r.emb, 'cls', 'emb' + (p.embargo[r.i] ? ' on' : '')); set(r.emb, 'text', p.embargo[r.i] ? 'Lift embargo' : 'Embargo');
  }
  ui.ex.forEach((x, e) => {
    const have = y.store.filter(k => k === 4 + e).length, q = s.ex[e];
    set(x.info, 'text', `${q.stock} in stock`); set(x.sell, 'html', `Sell $${q.bid} <kbd>${4 + e}</kbd>`); set(x.sell, 'disabled', !have);
    set(x.get, 'text', `Buy $${q.ask}`); set(x.get, 'disabled', !q.stock || p.cash < q.ask || !!s.nodes[HUB][1]);
    set(ui.kit[e], 'cls', (kit[e] ? 'on' : '') + (have ? '' : ' none'));
  });
  set($('army'), 'text', `${y.regs}/${R.regMax}`);
  const path = selected >= 4 ? reach(selected) : null;
  if (selected >= 4) {
    const [o, hot] = s.nodes[selected], here = s.regs.filter(g => g.n === selected), n = here.length, inc = selected === HUB ? R.exchangeIncome : R.provinceIncome;
    set($('target'), 'html', `<b>${NODES[selected].name}</b><br>${o === me ? 'Yours' : o < 0 ? 'Held by militia' : 'Held by ' + FACTIONS[o].name}, ${n} unit${n === 1 ? '' : 's'}${here.some(g => g.w) ? ', armed' : ''}${hot ? '. <span class="up">Battle!</span>' : ''}<br>$${inc}/s and tolls. ${path ? '' : 'Out of reach.'}`);
  } else set($('target'), 'html', 'Click a province on the map.');
  $('disband').hidden = !(selected >= 4 && !s.nodes[selected][1] && s.regs.some(g => g.o === me && g.n === selected));
  set($('marchCost'), 'text', '$' + R.musterCost); set($('march'), 'disabled', !path || p.cash < R.musterCost || y.regs >= R.regMax);
  set($('myPrice'), 'text', '$' + p.price); set($('myDock'), 'text', `Dock ${p.dock}/${R.dockCap}${p.queue ? `, ${p.queue} waiting` : ''}`); set($('mill'), 'width', y.mill * 100 + '%');
  set($('prog'), 'width', Math.max(0, y.prog) * 100 + '%'); set($('line'), 'cls', y.jam ? 'jam' : '');
  ui.prods.forEach((b, e) => set(b, 'cls', y.line === e ? 'on' : ''));
  set($('needs'), 'html', (p.making >= 0 ? `Making ${EQUIPMENT[p.making].toLowerCase()}. Next: ` : 'Waiting for: ') + RECIPES[y.line].map((n, k) => { if (!n) return ''; const h = k === me ? p.dock : y.store.filter(c => c === k).length; return `<span class="${h >= n ? 'ok' : 'no'}">${icon(k)} ${Math.min(h, n)}/${n}</span>`; }).join(''));
  ui.slots.forEach((b, i) => { const k = y.store[i]; set(b, 'cls', 'slot' + (k === undefined ? '' : ' full')); set(b, 'html', k === undefined ? '' : icon(k)); set(b, 'title', k === undefined ? '' : `${GOODS[k]}: click to scrap`); });
  set($('storeHd'), 'text', `Warehouse ${y.store.length}/${R.slots}`); set($('storeHd'), 'cls', y.store.length >= R.slots ? 'warn' : '');
  const [text, warn] = advise(s, y); set($('advice'), 'text', text); set($('advice'), 'cls', warn ? 'warn' : '');
  ui.labels.forEach((l, i) => {
    const [o, hot] = s.nodes[i];
    set(l.a, 'text', i < 4 && lobby?.seats[i] && !lobby.seats[i].bot ? `${NODES[i].name} (${lobby.seats[i].name})` : NODES[i].name);
    set(l.b, 'text', hot ? 'Battle: road closed' : i < 4 ? `${COMPONENTS[i]} $${s.players[i].price}` : o >= 0 && i !== HUB ? FACTIONS[o].name : ''); set(l.d, 'cls', (i < 4 ? 'home' : '') + (hot ? ' fight' : ''));
  });
}
let toastT; function toast(m) { $('toast').textContent = m; $('toast').classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('show'), 1800); }
function feed(m, hot, color) { const d = el('div', hot ? 'hot' : ''); d.textContent = m; if (color) d.style.color = color; $('feed').append(d); while ($('feed').children.length > 7) $('feed').firstChild.remove(); setTimeout(() => d.remove(), 9000); }
function float(x, y, z, text, bad) { if (phase !== 'play' || !engine.vp || $('floats').children.length > 14) return; const [sx, sy, w] = engine.project(x, y, z); if (w <= 0) return; const d = el('span', bad ? 'bad' : ''); d.textContent = text; d.style.left = sx - 20 + 'px'; d.style.top = sy + 'px'; $('floats').append(d); setTimeout(() => d.remove(), 1500); }

function renderLobby() {
  if (!lobby || lobby.phase !== 'lobby') { const h = lobby?.host === me; $('again').disabled = !h; $('again').textContent = h ? 'Play again' : 'Waiting for the host'; return; }
  $('roomCode').textContent = lobby.room;
  $('invite').textContent = 'Share this code or the link. Empty seats are filled with bots.';
  $('seats').replaceChildren(...FACTIONS.map((f, i) => {
    const s = lobby.seats[i], b = el('button', i === me ? 'me' : ''); b.style.setProperty('--c', f.css);
    const small = el('small'); small.textContent = `${COMPONENTS[i]}, ${f.works}`; b.append(document.createTextNode(s ? s.name + (i === lobby.host ? ' (host)' : '') + (s.on || s.bot ? '' : ' (away)') : `${f.name}: open`), small);
    b.disabled = !!s && i !== me; b.onclick = () => send({ t: 'seat', i }); return b;
  }));
  $('start').hidden = lobby.host !== me; $('wait').textContent = lobby.host === me ? '' : 'Waiting for the host to start.';
}
function renderEnd() {
  const s = snap; if (!s) return;
  const order = [0, 1, 2, 3].sort((a, b) => s.players[b].cash - s.players[a].cash), win = order[0], st = s.players[me].stats || {};
  $('endTitle').textContent = win === me ? 'Peace, and you own it' : `${FACTIONS[win].name} bought the peace`;
  $('endLine').textContent = st.own > 1 ? `You finished ${['first', 'second', 'third', 'last'][order.indexOf(me)]}. Weapons you made did ${Math.round(st.own)} damage to your own troops.` : `You finished ${['first', 'second', 'third', 'last'][order.indexOf(me)]}. None of your own weapons were used against you.`;
  const t = $('ledger'); t.innerHTML = '<tr><th>Faction</th><th>Fortune</th><th>Parts</th><th>Equipment</th><th>Land</th><th>Tolls</th><th>Dumped</th><th>Regiments lost</th></tr>';
  for (const i of order) { const q = s.players[i], x = q.stats || {}, r = el('tr', i === me ? 'me' : ''); for (const v of [FACTIONS[i].name, '$' + q.cash, ...['parts', 'arms', 'land', 'tolls'].map(k => '$' + Math.round(x[k] || 0)), x.spoiled ?? 0, x.lost ?? 0]) { const d = el('td'); d.textContent = v; r.append(d); } r.firstChild.style.color = FACTIONS[i].css; t.append(r); }
  renderLobby();
}

// ---------------------------------------------------------------- camera and input
const cam = { x: 0, z: 0, d: 96, yaw: 0.6 }, goal = { ...cam }, keys = new Set();
const pitchAt = d => 0.62 + Math.min(1, Math.max(0, (d - 20) / 85)) * 0.42; // closer means lower, for drama; farther means map view
function goHome(fly) {
  const n = NODES[me], y = homeYaw(me) + Math.PI; if (fly) Object.assign(cam, { x: 0, z: 0, d: 170, yaw: y + 1.1 });
  Object.assign(goal, { x: n.x * 0.66, z: n.z * 0.66, d: 80, yaw: y });
  goal.yaw = cam.yaw + ((y - cam.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
}
function stepCamera(dt, t) {
  if (phase === 'title' || phase === 'lobby') Object.assign(goal, { x: 0, z: 0, d: 84, yaw: t * 0.05 + 0.7 });
  else {
    const f = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0), r = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0), v = goal.d * 0.8 * dt;
    goal.x += (-Math.sin(goal.yaw) * f + Math.cos(goal.yaw) * r) * v; goal.z += (-Math.cos(goal.yaw) * f - Math.sin(goal.yaw) * r) * v;
    goal.yaw += ((keys.has('KeyE') ? 1 : 0) - (keys.has('KeyQ') ? 1 : 0)) * dt * 1.7;
  }
  goal.x = Math.max(-46, Math.min(46, goal.x)); goal.z = Math.max(-46, Math.min(46, goal.z)); goal.d = Math.max(20, Math.min(118, goal.d));
  const k = 1 - Math.exp(-dt * (phase === 'title' ? 2 : 7)); for (const a in cam) cam[a] += (goal[a] - cam[a]) * k;
  const p = pitchAt(cam.d), sh = world.shake * world.shake, j = () => (Math.random() - 0.5) * sh * 2.2, c = Math.cos(p) * cam.d;
  const at = [cam.x + j(), 1 + j(), cam.z + j()]; engine.camera([at[0] + Math.sin(cam.yaw) * c, Math.sin(p) * cam.d, at[2] + Math.cos(cam.yaw) * c], at); engine.camYaw = cam.yaw;
}
const nodeAt = (x, y) => { const g = engine.pick(x, y); if (!g) return -1; let b = -1, m = 7; for (let i = 4; i <= HUB; i++) { const d = Math.hypot(g[0] - NODES[i].x, g[1] - NODES[i].z); if (d < m) { m = d; b = i; } } return b; };
function bindInput() {
  const c = $('gl'); let drag = null;
  c.onpointerdown = e => { wake(); document.activeElement?.blur(); c.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, b: e.button, moved: 0, g: engine.pick(e.clientX, e.clientY) }; };
  c.onpointermove = e => {
    if (phase !== 'play') return;
    if (!drag) { hover = nodeAt(e.clientX, e.clientY); c.style.cursor = hover >= 0 ? 'pointer' : ''; return; }
    drag.moved += Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y);
    if (drag.b === 1) goal.yaw = cam.yaw = cam.yaw - (e.clientX - drag.x) * 0.006;
    else if (drag.moved > 6) { const a = engine.pick(drag.x, drag.y), b = engine.pick(e.clientX, e.clientY); if (a && b) { const dx = Math.max(-9, Math.min(9, a[0] - b[0])), dz = Math.max(-9, Math.min(9, a[1] - b[1])); cam.x += dx; cam.z += dz; goal.x = cam.x; goal.z = cam.z; } }
    drag.x = e.clientX; drag.y = e.clientY;
  };
  c.onpointerup = e => {
    if (drag && drag.moved <= 6 && phase === 'play') { const n = nodeAt(e.clientX, e.clientY); if (drag.b !== 1) { selected = n; if (n >= 0) { play('click'); if (drag.b === 2) march(n); } renderHud(); } }
    drag = null;
  };
  c.onpointercancel = () => { drag = null; };
  c.oncontextmenu = e => e.preventDefault();
  c.addEventListener('wheel', e => { // zoom toward the cursor
    e.preventDefault(); if (phase !== 'play') return;
    const old = goal.d; goal.d = Math.max(20, Math.min(118, goal.d * Math.exp(Math.sign(e.deltaY) * Math.min(0.2, Math.abs(e.deltaY) * 0.0016))));
    const g = engine.pick(e.clientX, e.clientY); if (g) { const k = 1 - goal.d / old; goal.x += (g[0] - goal.x) * k; goal.z += (g[1] - goal.z) * k; }
  }, { passive: false });
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') { if (e.key === 'Escape') e.target.blur(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'KeyM') return void $('mute').click();
    if (e.code === 'KeyH' || (e.key === 'Escape' && !$('helpBox').hidden)) return void ($('helpBox').hidden = !$('helpBox').hidden);
    if (phase !== 'play' || !snap) return;
    keys.add(e.code);
    if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
    if (e.repeat && !['Minus', 'Equal'].includes(e.code)) return;
    const d = /^(Digit|Numpad)([1-6])$/.exec(e.code), n = d ? +d[2] : 0;
    if (n >= 1 && n <= 3) e.shiftKey ? smuggle(n - 1) : buy(n - 1);
    else if (n) e.shiftKey ? get(n - 4) : act({ t: 'sell', e: n - 4 });
    else if ('KeyZ KeyX KeyC'.split(' ').includes(e.code)) act({ t: 'line', e: 'ZXC'.indexOf(e.code[3]) });
    else if (e.code === 'Minus' || e.code === 'NumpadSubtract') reprice(-1); else if (e.code === 'Equal' || e.code === 'NumpadAdd') reprice(1);
    else if (e.code === 'KeyF') march(); else if (e.code === 'Space') goHome(); else if (e.code === 'Enter') { e.preventDefault(); $('chatIn').focus(); }
  });
  addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
  $('chat').onsubmit = e => { e.preventDefault(); const m = $('chatIn').value.trim(); if (m) send({ t: 'chat', m }); $('chatIn').value = ''; $('chatIn').blur(); };
  $('march').onclick = () => march(); $('disband').onclick = () => act({ t: 'disband', node: selected });
  const name = $('name'); name.value = store.get('name') || ''; name.onchange = () => store.set('name', name.value);
  $('solo').onclick = () => { wake(); session = null; connect({ solo: true }); };
  $('create').onclick = () => { wake(); session = null; connect({}); };
  $('join').onclick = () => { wake(); const r = $('code').value.trim().toUpperCase(); if (r.length !== 4) { $('err').textContent = 'Room codes have four letters.'; return; } session = null; connect({ room: r }); };
  $('code').onkeydown = e => { if (e.key === 'Enter') $('join').click(); };
  $('start').onclick = () => send({ t: 'start' }); $('again').onclick = () => send({ t: 'again' });
  $('leave').onclick = () => { closing = true; session = null; store.set('wp', ''); ws?.close(); if (!STATIC) history.replaceState(null, '', '/'); show('title'); };
  $('copy').onclick = async () => { const url = `${location.origin}/?room=${lobby.room}`; try { await navigator.clipboard.writeText(url); $('copy').textContent = 'Copied'; } catch { $('invite').textContent = url; } setTimeout(() => { $('copy').textContent = 'Copy invite link'; }, 1500); };
  $('help').onclick = () => { $('helpBox').hidden = false; }; $('helpClose').onclick = () => { $('helpBox').hidden = true; };
  let off = false; $('mute').onclick = () => { off = !off; mute(off); $('mute').classList.toggle('off', off); };
}

// ---------------------------------------------------------------- frame loop
let last = 0, clock = 0;
const perf = window.WP = { frames: [], get snap() { return snap; }, get me() { return me; }, get phase() { return phase; }, get selected() { return selected; }, get engine() { return engine; }, where, nodeScreen: i => engine.project(NODES[i].x, 0, NODES[i].z), cam, goal };
function frame(now) {
  requestAnimationFrame(frame);
  const ms = now - last; if (ms < 15.2) return; // cap near 60 fps on fast monitors: the GPU is shared
  last = now; const dt = Math.min(0.1, ms / 1000); clock += dt;
  if (perf.frames.length === 4) $('gl').classList.add('ready'); // the first draws can stall while the driver warms up
  perf.frames.push(ms); if (perf.frames.length > 1200) perf.frames.shift();
  engine.watch(ms); stepClock(ms); stepCamera(dt, clock);
  world.update(dt, clock, snap, where, me, hover, phase === 'play' ? targets : null, selected);
  engine.tilt = Math.min(1, 0.55 + 14 / cam.d);
  if (snap && phase !== 'title' && ui.labels) ui.labels.forEach((l, i) => { const [x, y, w] = engine.project(NODES[i].x, i < 4 ? 12.5 : i === HUB ? 12 : 7.6, NODES[i].z); l.d.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; l.d.style.visibility = w > 0 ? '' : 'hidden'; });
  engine.render(clock, world.p, world.nParts, world.own, world.fx);
}
try {
  const canvas = $('gl'); engine = new Engine(canvas); world = new World(engine);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); toast('Graphics were reset. Restoring…'); });
  canvas.addEventListener('webglcontextrestored', () => { engine.setup(); world.load(); });
  if (STATIC) $('rooms').hidden = $('chat').hidden = true;
  bindInput(); show('title'); requestAnimationFrame(frame);
  const code = STATIC ? null : new URLSearchParams(location.search).get('room'); let old = null; try { old = JSON.parse(store.get('wp') || 'null'); } catch { /* ignore */ }
  if (code && old?.room === code.toUpperCase()) { session = old; connect({ room: old.room, token: old.token }); } else if (code) $('code').value = code.toUpperCase();
} catch (e) { document.body.innerHTML = ''; const p = el('p'); p.style.cssText = 'padding:40px;font-size:18px;white-space:pre-wrap'; p.textContent = e.message; document.body.append(p); console.error(e); }
