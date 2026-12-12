import { SoundBank } from '../../engine/audio';
import { atlasView, MAP } from './scene';
import { mount } from '../../engine/stage';
import { advanceExpedition } from '../../engine/clock';
import { bindWidget, Tooltip } from '../../engine/interface';
import { glyphs } from '../../engine/svg';
import { Effects } from '../../engine/effects';
import type { Unit, Claim, Configuration, Mission, Tile } from './simulation';
import {
  jobProgress,
  beginPrologue,
  selectMission,
  selectNode,
  toggleUnit,
  ATTR,
  ATTR_ICON,
  BAL,
  CAT,
  CAT_ICON,
  FC,
  FCLASS,
  FIELD_LORE,
  G,
  ICONS,
  IMMUNE,
  O,
  PACK_ICON,
  PASS,
  R,
  SIGIL,
  TERRAIN,
  TREAS,
  TREAS_ICON,
  available,
  canAct,
  canMoveTo,
  clamp,
  continueOp,
  draft,
  esc,
  evaluate,
  fmt,
  fuse,
  inReach,
  init,
  mission,
  modalType,
  moveCost,
  node,
  num,
  opLimit,
  paused,
  pct,
  rankOf,
  recall,
  resolveClaim,
  richTier,
  sec,
  send,
  sigCounts,
  speed,
  stacks,
  step,
  total,
  tut,
  ui,
  unitById,
  val,
  visibleM,
  setModal,
  setTutorial,
  setPaused,
  setSpeed,
  bindPresentation,
} from './simulation.ts';
const fx = new Effects();
const $ = (id: string) => document.getElementById(id)!;
/* ---------- 4. Interface ---------- */
function icon(name: string, cls = '') {
  return `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.star}</svg>`;
}
const svgIcon = (name: string, x: number, y: number, size: number, color: string) =>
  `<g transform="translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})" fill="none" stroke="${color}" style="color:${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" pointer-events="none">${ICONS[name] || ICONS.star}</g>`;

// Atualização incremental do DOM: preserva foco, hover, rolagem e animações enquanto o relógio corre.
const keyOf = (n: Node) => (n instanceof Element ? n.getAttribute('data-k') || (n.id ? '#' + n.id : '') : '');
const sameNode = (a: Node, b: Node) =>
  !!a && a.nodeType === b.nodeType && a.nodeName === b.nodeName && keyOf(a) === keyOf(b);
function sync(dst: Node, src: Node) {
  let i = 0;
  for (const s of [...src.childNodes]) {
    let d = dst.childNodes[i];
    if (!sameNode(d, s) && keyOf(s)) {
      const f = [...dst.childNodes].slice(i + 1).find((n) => sameNode(n, s));
      if (f) {
        dst.insertBefore(f, d || null);
        d = f;
      }
    }
    if (!sameNode(d, s)) {
      const c = s.cloneNode(true);
      if (d && !keyOf(d) && !keyOf(s)) dst.replaceChild(c, d);
      else dst.insertBefore(c, d || null);
    } else if (s.nodeType === 3) {
      if (d.nodeValue !== s.nodeValue) d.nodeValue = s.nodeValue;
    } else if (s instanceof Element && d instanceof Element) {
      for (const a of [...d.attributes]) if (!s.hasAttribute(a.name)) d.removeAttribute(a.name);
      for (const a of [...s.attributes])
        if (d.getAttribute(a.name) !== a.value) d.setAttribute(a.name, a.value);
      sync(d, s);
    }
    i++;
  }
  while (dst.childNodes.length > i) dst.lastChild!.remove();
}
function patch(el: Element, html: string, svg = false) {
  const t = document.createElement('template');
  t.innerHTML = svg ? `<svg>${html}</svg>` : html;
  sync(el, svg ? t.content.firstChild! : t.content);
}

/* Som: bipes curtos sintetizados, desligáveis no cabeçalho. */
const SFX = new SoundBank('expedition-sound', {
  send: [[440, 0]],
  win: [
    [660, 0],
    [880, 0.09],
  ],
  great: [
    [660, 0],
    [880, 0.08],
    [1175, 0.16],
  ],
  lose: [
    [330, 0],
    [247, 0.12],
  ],
  hurt: [[196, 0]],
  warn: [
    [520, 0],
    [520, 0.2],
  ],
  boss: [
    [392, 0],
    [523, 0.12],
    [659, 0.24],
  ],
});
function beep(kind: string) {
  SFX.play(kind);
  if (['win', 'great', 'boss', 'send', 'hurt'].includes(kind)) {
    const point =
      document.querySelector('#dyn .sel') ??
      document.querySelector('#dyn [data-node="' + G?.factions[0].camp + '"]');
    fx.at(point, kind === 'hurt' ? '#fa8282' : kind === 'send' ? '#8be3bd' : '#f7d189');
  }
}
/* ----- Atlas ----- */
const tilePath = (x: number, y: number) =>
  `M${x - 58} ${y - 50}Q${x - 26} ${y - 46} ${x} ${y - 50}T${x + 58} ${y - 50}V${y + 50}Q${x + 27} ${y + 46} ${x} ${y + 50}T${x - 58} ${y + 50}Z`;
let terrainVer = -1;

// Camada estática: só é refeita quando o atlas muda (revelação, esgotamento).
function terrainSvg() {
  let h = '';
  for (const n of G.nodes) {
    const x = MAP.x(n),
      y = MAP.y(n),
      p = tilePath(x, y);
    if (!n.known) {
      h += `<path d="${p}" fill="#14252b" stroke="#1b2e34" stroke-opacity=".5"/><path d="${p}" fill="url(#fog)"/><text class="fogmark" x="${x}" y="${y + 5}">◇</text>`;
      continue;
    }
    h += `<path d="${p}" fill="${TERRAIN[n.terrain].f}" stroke="#2b403b" stroke-opacity=".45"/>`;
    if (n.terrain === 'forest')
      for (let k = 0; k < 7; k++) {
        const dx = ((n.id * 13 + k * 23) % 90) - 45,
          dy = ((n.id * 7 + k * 17) % 66) - 34,
          t = 15 + (k % 3) * 6;
        h += `<path d="M${x + dx} ${y + dy - t}l${t * 0.44} ${t * 0.73}h-${t * 0.24}l${t * 0.34} ${t * 0.46}h-${t * 1.08}l${t * 0.34} -${t * 0.46}h-${t * 0.24}Z" fill="#244539" stroke="#afc28c" stroke-opacity=".3" stroke-width=".7"/>`;
      }
    else if (n.terrain === 'mountain')
      for (let k = 0; k < 3; k++) {
        const xx = x - 33 + k * 32,
          yy = y + 18 - (k === 1 ? 9 : 0);
        h += `<path d="M${xx - 24} ${yy + 14}l24-48 24 48z" fill="#565f58" stroke="#c2c8b7" stroke-width="1"/><path d="M${xx} ${yy - 34}l-9 18 9-3 9 4z" fill="#dde0d0"/>`;
      }
    else if (n.terrain === 'water')
      for (let k = 0; k < 5; k++)
        h += `<path d="M${x - 43 + (k % 2) * 7} ${y - 28 + k * 14}q10-5 20 0t20 0t20 0" fill="none" stroke="#aed7d7" stroke-opacity=".43"/>`;
    else if (n.terrain === 'ruin')
      h += `<g fill="#c1b188" stroke="#554b3e" stroke-width="1" opacity=".85"><path d="M${x - 33} ${y + 17}v-29h13v29m36 0v-36h12v36M${x - 36} ${y - 13}l24-14 24 14zM${x - 37} ${y + 18}h73v6h-73z"/><path d="M${x - 12} ${y + 17}v-24h10v24"/></g>`;
    else
      for (let k = 0; k < 8; k++) {
        const dx = ((n.id * 7 + k * 23) % 90) - 45,
          dy = ((n.id * 11 + k * 17) % 74) - 37;
        h += `<path d="M${x + dx - 3} ${y + dy + 3}l3-6 3 6m-3-6v-3" fill="none" stroke="#415d40" stroke-opacity=".7"/>`;
      }
    // Brilhos dourados nos cantos indicam regiões ricas em sinais.
    const stars = richTier(n) * 2,
      at = [
        [-42, -36],
        [40, 30],
        [40, -36],
        [-42, 30],
      ];
    for (let k = 0; k < stars; k++)
      h += `<path class="rich" d="M${x + at[k][0]} ${y + at[k][1] - 5}l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/>`;
  }
  for (const n of G.nodes)
    for (const off of [1, 9]) {
      const b = node(n.id + off);
      if (
        b &&
        (off === 9 || b.y === n.y) &&
        n.known &&
        b.known &&
        n.terrain !== 'water' &&
        b.terrain !== 'water'
      )
        h += `<path d="M${MAP.x(n)} ${MAP.y(n)}Q${(MAP.x(n) + MAP.x(b)) / 2 + 8} ${(MAP.y(n) + MAP.y(b)) / 2 - 5} ${MAP.x(b)} ${MAP.y(b)}" stroke="#d5c69c" stroke-opacity=".2" stroke-width="2" stroke-dasharray="5 7" fill="none"/>`;
    }
  return h;
}

function pinSvg(m: Mission, x: number, y: number) {
  const reach = inReach(m, 0, true),
    r = m.boss ? 27 : 23,
    C = 2 * Math.PI * r;
  const life = clamp((m.expires - G.t) / (m.expires - m.created), 0, 1),
    left = m.expires - G.t,
    urgent = !m.jobs.length && left <= 10;
  let h = `<g class="pin${reach ? '' : ' far'}${m.boss ? ' boss' : ''}${urgent ? ' urgent' : ''}" transform="translate(${x} ${y - 6})"><g class="upright"><circle class="core" r="${r}"/><circle class="life" r="${r}" transform="rotate(-90)" stroke-dasharray="${C.toFixed(1)}" style="stroke-dashoffset:${(C * (1 - life)).toFixed(1)}"/>`;
  h += svgIcon(m.boss ? 'star' : CAT_ICON[m.c], 0, 0, m.boss ? 28 : 24, m.boss ? '#f1d58d' : '#eadfc0');
  m.jobs.forEach((j, k) => {
    // arcos de progresso: um por equipe no local, na cor da facção
    const rr = r + 6 + k * 5.5,
      c = 2 * Math.PI * rr,
      p = jobProgress(j, G.t);
    h += `<circle class="arc" data-k="a${j.id}" r="${rr}" transform="rotate(-90)" stroke="${FC[j.f]}" stroke-dasharray="${c.toFixed(1)}" style="stroke-dashoffset:${(c * (1 - p)).toFixed(1)}"/>`;
  });
  return h + '</g></g>';
}

function mapDyn() {
  const F = G.factions,
    camp = node(F[0].camp),
    now = performance.now(),
    R0 = BAL.reach[0];
  const vis = visibleM(),
    byNode = new Map(vis.map((m) => [m.node, m])),
    claimBy = new Map(G.claims.map((c) => [c.node, c]));
  let h = `<ellipse class="reach${G.campMove ? ' off' : ''}" cx="${MAP.x(camp)}" cy="${MAP.y(camp)}" rx="${R0 * MAP.cw}" ry="${R0 * MAP.ch}"/>`;
  if (G.oldCamp && G.oldCamp.until > G.t) {
    const n = node(G.oldCamp.id);
    h += `<ellipse class="reach ghost" cx="${MAP.x(n)}" cy="${MAP.y(n)}" rx="${R0 * MAP.cw}" ry="${R0 * MAP.ch}"/>`;
  }
  const bossM = vis.find((m) => m.boss),
    bossSite = G.herald ? node(G.herald.node) : bossM ? node(bossM.node) : null;
  if (ui.moving && bossSite)
    h += `<ellipse class="bossreach" cx="${MAP.x(bossSite)}" cy="${MAP.y(bossSite)}" rx="${BAL.bossReach * MAP.cw}" ry="${BAL.bossReach * MAP.ch}"/>`;
  for (const j of G.jobs) {
    // trilhas: só de acampamentos já conhecidos
    const m = mission(j.m)!,
      b = m && node(m.node),
      a = node(j.from);
    if (!b || !b.known || (j.f && !a.known)) continue;
    const ax = MAP.x(a),
      ay = MAP.y(a) - 6,
      bx = MAP.x(b),
      by = MAP.y(b) - 6;
    h += `<line class="trail" data-k="t${j.id}" x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${FC[j.f]}"/>`;
  }
  for (const n of G.nodes) {
    const x = MAP.x(n),
      y = MAP.y(n),
      m = byNode.get(n.id),
      claim = claimBy.get(n.id),
      cand = ui.moving && canMoveTo(n);
    const can = cand || (!ui.moving && ((m && n.known) || claim));
    const label =
      m && n.known
        ? `${m.n}, ${CAT[m.c]}, ${m.points} de prestígio`
        : cand
          ? `Acampar em ${TERRAIN[n.terrain].n}`
          : claim
            ? claim.title
            : '';
    h += `<g class="mapnode${can ? ' can' : ''}${cand ? ' cand' : ''}${m && m.id === ui.mission ? ' sel' : ''}" data-k="n${n.id}" data-node="${n.id}"${can ? ` tabindex="0" role="button" aria-label="${esc(label)}"` : ''}><rect class="hit" x="${x - 56}" y="${y - 49}" width="112" height="98" rx="10"/>`;
    if (cand) h += `<text class="movecost" x="${x}" y="${y + 40}">${sec(moveCost(n))}</text>`;
    if (m && n.known) h += pinSvg(m, x, y);
    else if (m)
      h += `<circle class="ping" cx="${x}" cy="${y}" r="9"/><circle class="pingdot" cx="${x}" cy="${y}" r="2.5"/>`;
    else if (G.herald && G.herald.node === n.id)
      h += `<g class="herald" transform="translate(${x} ${y - 6})"><circle r="26"/>${svgIcon('star', 0, 0, 26, '#f1d58d')}</g>`;
    else if (n.known && !claim && (n.visits || n.depletedUntil > G.t))
      h += `<g class="visited" transform="translate(${x} ${y})"><circle r="10"/>${svgIcon(n.depletedUntil > G.t ? 'hourglass' : 'check', 0, 0, 12, '#d9d2b4')}</g>`;
    if (claim) {
      const big = !(m && n.known),
        cx = big ? x : x + 34,
        cy = big ? y - 6 : y - 34;
      h += `<g class="claim" data-k="c${claim.id}" data-claim="${claim.id}" tabindex="0" role="button" aria-label="${esc(claim.title)}"><circle cx="${cx}" cy="${cy}" r="${big ? 22 : 13}"/>${svgIcon('gift', cx, cy, big ? 24 : 15, '#f1d58d')}</g>`;
    }
    h += '</g>';
  }
  F.forEach((f, i) => {
    const n = node(f.camp);
    if (i && !n.known) return;
    const x = MAP.x(n),
      y = MAP.y(n);
    h += `<g class="camp" data-k="camp${i}" pointer-events="none" transform="translate(${x} ${y - 6})"><g class="upright"><circle r="26" stroke="${FC[i]}"/>${svgIcon('camp', 0, 0, 32, FC[i])}<rect x="-27" y="29" width="54" height="15" rx="7"/><text y="40" fill="${FC[i]}">${f.n.toUpperCase()}</text></g></g>`;
  });
  if (G.campMove) {
    const n = node(G.campMove.id);
    h += `<line class="movepath" x1="${MAP.x(camp)}" y1="${MAP.y(camp) - 6}" x2="${MAP.x(n)}" y2="${MAP.y(n) - 6}"/>${svgIcon('camp', MAP.x(n), MAP.y(n) - 6, 34, '#f1d58d')}`;
  }
  G.floats = G.floats.filter((f) => now - f.real < 2600);
  const stack: Record<number, number> = {};
  for (const f of G.floats) {
    const n = node(f.node),
      k = (stack[f.node] = (stack[f.node] || 0) + 1);
    h += `<text class="float ${f.type}" data-k="f${f.id}" x="${MAP.x(n)}" y="${MAP.y(n) - 26 - k * 20}">${esc(f.text)}</text>`;
  }
  return h;
}

function renderMap() {
  if (terrainVer !== G.mapVer) {
    $('terrain').innerHTML = terrainSvg();
    terrainVer = G.mapVer;
  }
  patch($('dyn'), mapDyn(), true);
  const nt = $('notice'),
    limit = opLimit();
  const msg = ui.moving
    ? 'Escolha um destino · o número é o tempo sem novos envios' +
      (G.herald || visibleM().some((m) => m.boss) ? ' · contorno dourado: alcance do grande objetivo' : '')
    : G.campMove
      ? `Acampamento em mudança · ${sec(G.campMove.end - G.t)} · equipes em campo continuam`
      : paused
        ? 'Pausado · inspecione e monte equipes; retome para despachar'
        : G.bossEnd !== null && G.phase === 'play'
          ? `Fase final · a operação encerra em ${sec(limit - G.ot)}`
          : '';
  nt.hidden = !msg;
  nt.textContent = msg;
  nt.className = ui.moving || G.bossEnd !== null ? 'gold' : '';
}
function centerMap() {
  const el = $('map');
  if (!G || el.scrollWidth <= el.clientWidth + 4) return;
  const target = document.querySelector('#dyn [data-node="' + G.factions[0].camp + '"]');
  if (!target) return;
  const bounds = target.getBoundingClientRect();
  el.scrollLeft += bounds.left + bounds.width / 2 - el.getBoundingClientRect().left - el.clientWidth / 2;
}

/* ----- Cabeçalho ----- */
function renderHeader() {
  const limit = opLimit(),
    remain = limit - G.ot,
    final = G.bossEnd !== null;
  $('op').textContent = tut ? 'Prólogo' : `${G.op}/${G.cfg.ops}`;
  bindWidget($('op').parentElement!, {
    kind: 'counter',
    label: 'OPERAÇÃO',
    value: $('op').textContent!,
    theme: atlasTheme,
  });
  $('clockLabel').textContent = final ? 'FASE FINAL' : 'TEMPO DA OPERAÇÃO';
  $('clock').textContent = tut ? '—' : fmt(remain);
  $('clockbox').className =
    'stat clock' + (!tut && remain <= BAL.endWarning ? ' low' : '') + (final ? ' final' : '');
  $('clockfill').style.width = clamp((remain / limit) * 100, 0, 100) + '%';
  patch(
    $('scores'),
    G.factions
      .map(
        (f, i) =>
          `<div class="score ${FCLASS[i]}${rankOf(i) === 1 && total(f) > 0 ? ' lead' : ''}" data-tip="${esc(f.full + ' · ' + f.points.map((p, k) => CAT[k] + ' ' + p).join(' · '))}"><i></i><span>${f.n}</span><b class="mono">${total(f)}</b></div>`,
      )
      .join(''),
  );
  const ctl: [string, string | null, string, string?, boolean?, string?][] = [
    [
      'move',
      'camp',
      ui.moving ? 'Cancelar mudança (M)' : 'Mudar acampamento (M)',
      ui.moving ? 'on wide' : 'wide',
      !!G.campMove || G.phase !== 'play' || paused,
      ui.moving ? 'Cancelar' : 'Acampamento',
    ],
    ['pause', paused ? 'play' : 'pause', paused ? 'Retomar (P)' : 'Pausar (P)', paused ? 'on' : ''],
    ['speed', null, 'Velocidade de teste'],
    ['sound', SFX.enabled ? 'sound' : 'mute', SFX.enabled ? 'Desligar som' : 'Ligar som'],
    ['panel', 'panel', 'Painel da expedição', 'only-small' + (ui.panel ? ' on' : '')],
    ['help', 'help', 'Manual de campo'],
    ['report', 'data', 'Dados do teste'],
    ['restart', 'restart', 'Reiniciar campanha'],
  ];
  patch(
    $('controls'),
    ctl
      .map(
        ([a, ic, title, cls, dis, text]) =>
          `<button class="ctl ${cls || ''}" data-k="ctl-${a}" data-act="${a}" title="${title}" aria-label="${title}"${dis ? ' disabled' : ''}>${ic ? icon(ic) : speed + '×'}${text ? `<span>${text}</span>` : ''}</button>`,
      )
      .join(''),
  );
}

/* ----- Cartões de recurso ----- */
const STATE: Record<string, string[]> = {
  free: ['Livre', 'mint'],
  busy: ['Em missão', 'sky'],
  rest: ['Descansa', 'sand'],
  hurt: ['Ferido', 'rose'],
};
function unitProgress(r: Unit) {
  if (r.status === 'busy') {
    const j = G.jobs.find((x) => x.id === r.job);
    return j ? jobProgress(j, G.t) : 0;
  }
  if (r.status === 'rest' || r.status === 'hurt')
    return r.phaseTotal ? clamp(1 - (r.until - G.t) / r.phaseTotal, 0, 1) : 0;
  return 1;
}
const attrRow = (vals: number[], cls = 'attrs') =>
  `<span class="${cls}">${vals.map((v, i) => `<span class="at${v ? '' : ' zero'}">${icon(ATTR_ICON[i])}<b>${num(v)}</b></span>`).join('')}</span>`;
const glyph = glyphs(ICONS, () => {
  if (G) {
    paintCards();
    stage?.invalidate();
  }
});
function paintCards() {
  const buttons = $('cards').querySelectorAll<HTMLButtonElement>('[data-unit]');
  G.pool.forEach((r, i) => {
    const el = buttons[i];
    if (!el) return;
    const selected = ui.chosen.includes(r.uid);
    bindWidget(el, {
      kind: 'actionCard',
      theme: atlasTheme,
      selected,
      dim: r.status !== 'free',
      title: r.n + (r.rank > 1 ? ' ★' : ''),
      subtitle: (i < 9 ? i + 1 + ' · ' : '') + SIGIL[r.s].g + ' ' + r.tag,
      icon: glyph(r.id),
      attributes: r.a.map((_, k) => ({ icon: glyph(ATTR_ICON[k]), value: num(val(r, k)) })),
      note: r.k,
      status: selected
        ? 'Na equipe'
        : STATE[r.status][0] + (r.status === 'free' ? '' : ' ' + sec(r.until - G.t)),
      color: (
        { free: '#8fe3b9', hurt: '#fa9099', rest: '#efc28a', busy: '#8fc9ec' } as Record<string, string>
      )[r.status],
      progress: unitProgress(r),
    });
  });
}
function renderCards() {
  const dense = G.pool.length > 9;
  patch(
    $('cards'),
    G.pool
      .map((r) => {
        const sel = ui.chosen.includes(r.uid);
        return `<div class="rc ${r.status}${sel ? ' sel' : ''}${ui.profile === r.uid ? ' insp' : ''}${dense ? ' dense' : ''}" data-k="u${r.uid}">
<button class="rc-main" data-widget="actionCard" data-unit="${r.uid}" aria-pressed="${sel}" aria-label="${esc(r.n + ', ' + STATE[r.status][0] + '. ' + r.d)}"></button>
<button class="rc-info" data-info="${r.uid}" aria-label="Ficha de ${esc(r.n)}" title="Ficha">${icon('info')}</button></div>`;
      })
      .join(''),
  );
  paintCards();
}
function unitTip(r: Unit) {
  const st = STATE[r.status];
  return `<h4>${esc(r.n)}${r.rank > 1 ? ' ★' + r.rank : ''}</h4><p class="${st[1]}">${st[0]}${r.status === 'free' ? '' : ' · ' + sec(r.until - G.t)}</p><p>${esc(r.d)}</p><p class="muted">${esc(r.tag)} · sigilo ${SIGIL[r.s].n}${IMMUNE.includes(r.tag) ? ' · não sofre ferimentos' : ''}</p>`;
}

function renderProfile() {
  const el = $('profile'),
    r = ui.profile === null ? undefined : unitById(ui.profile);
  if (!r) {
    ui.profile = null;
    el.hidden = true;
    return;
  }
  const st = STATE[r.status],
    j = G.jobs.find((x) => x.id === r.job),
    m = j && mission(j.m),
    count = sigCounts()[r.s] || 0,
    max = Math.max(5, ...r.a.map((_, k) => val(r, k)));
  el.hidden = false;
  patch(
    el,
    `<div class="pf-head"><div class="pf-emblem">${icon(r.id)}<span>${SIGIL[r.s].g}</span></div><div><small>${esc(r.tag)} · ${SIGIL[r.s].n}${r.rank > 1 ? ' · ★ ' + r.rank : ''}</small><h3>${esc(r.n)}</h3><div class="${st[1]}">${st[0]}${r.status === 'free' ? '' : ' · ' + sec(r.until - G.t)}${m ? ' · ' + esc(m.n) : ''}</div></div><button class="x" data-act="closeProfile" aria-label="Fechar ficha">×</button></div>
<div class="pf-attrs">${ATTR.map((a, i) => `<div>${icon(ATTR_ICON[i])}<span>${a}</span><i><b style="width:${(val(r, i) / max) * 100}%"></b></i><strong>${num(val(r, i))}</strong></div>`).join('')}</div>
<div class="pf-skill"><small>HABILIDADE</small><p>${esc(r.d)}</p></div>
<p class="pf-note">${SIGIL[r.s].g} Sigilo ${SIGIL[r.s].n} · ${count} na expedição${IMMUNE.includes(r.tag) ? ' · equipamento: não sofre ferimentos' : ''}</p>
<p class="pf-lore">${esc(FIELD_LORE[r.id] || '')}</p>`,
  );
}

/* ----- Painel lateral: visão geral, missão ou recompensa ----- */
const qLabel = (q: number) =>
  q >= 1.2 ? 'Excepcional' : q >= 0.85 ? 'Boa' : q >= 0.48 ? 'Regular' : 'Insuficiente';
const hurtLabel = (h: number) => (h < 0.03 ? 'Mínimo' : h < 0.15 ? 'Baixo' : h < 0.35 ? 'Moderado' : 'Alto');

function missionView(m: Mission) {
  const n = node(m.node),
    mine = m.jobs.find((j) => j.f === 0),
    reach = inReach(m, 0, true),
    rival = m.jobs.filter((j) => j.f !== 0).sort((a, b) => a.end - b.end)[0];
  const team = mine ? mine.rs.map(unitById).filter((r) => r !== undefined) : [],
    picks = ui.chosen.map(unitById).filter((r): r is Unit => !!r && r.status === 'free');
  const all = [...team, ...picks],
    ev = all.length ? evaluate(m, all) : null,
    room = m.slots - team.length;
  const eta = !ev
    ? 0
    : mine
      ? picks.length
        ? (1 - jobProgress(mine, G.t)) * ev.duration
        : mine.end - G.t
      : ev.duration;
  const kind = m.boss
    ? 'Grande objetivo'
    : m.follow
      ? 'Desdobramento'
      : m.first
        ? 'Local inédito'
        : 'Revisita';
  let h = `<div class="mv-head"><div><span class="eyebrow">${icon(m.boss ? 'star' : CAT_ICON[m.c])} ${CAT[m.c]} · ${TERRAIN[n.terrain].n}</span><h2>${esc(m.n)}</h2></div><button class="x" data-act="closeSide" aria-label="Fechar">×</button></div><p class="desc">${esc(m.desc)}</p>`;
  h += `<div class="chips"><span class="chip gold" data-tip="Prestígio base do local. O valor final depende da qualidade e das habilidades da equipe.">${m.points} de prestígio</span><span class="chip">${kind}</span>${m.jobs.length ? `<span class="chip" data-tip="A validade fica congelada enquanto houver equipe no local.">validade congelada</span>` : `<span data-ui="deadline" class="chip${m.expires - G.t <= 10 ? ' rose' : ''}">expira em ${sec(m.expires - G.t)}</span>`}${m.exclusive === 0 ? '<span class="chip mint">exclusivo seu</span>' : ''}</div>`;
  h += `<h3>Obstáculos</h3><div class="obs">${m.o
    .map((o, i) => {
      const b = O[o.k],
        r = ev && ev.results[i],
        st = !r ? '' : r.skip ? 'skip' : r.ratio >= 0.78 ? 'ok' : r.ratio >= 0.45 ? 'mid' : 'bad';
      const mark = { '': '', skip: 'ignorado', ok: '✓', mid: 'parcial', bad: 'fraco' }[st] || '';
      return `<span class="ob ${st}" data-tip="${esc(`Pede ${ATTR[b.a]} ${o.req}. ${ATTR[b.alt]} ajuda em parte.${b.skip ? ' Algumas habilidades ignoram este obstáculo.' : ''}`)}">${BAL.showObstacleAttr ? icon(ATTR_ICON[b.a]) : ''}${esc(b.text)} <em>${o.req}</em>${mark ? `<b>${mark}</b>` : ''}</span>`;
    })
    .join('')}</div>`;
  h += `<h3>Equipe <small>${all.length}/${m.slots} vagas</small></h3><div class="slots">${Array.from(
    { length: m.slots },
    (_, i) => {
      const r = all[i];
      if (!r) return '<span class="slot">+</span>';
      return i < team.length
        ? `<span class="slot locked">${icon(r.id)}${esc(r.n)}</span>`
        : `<button class="slot filled" data-k="s${r.uid}" data-unpick="${r.uid}" title="Remover ${esc(r.n)}">${icon(r.id)}${esc(r.n)} ×</button>`;
    },
  ).join('')}</div>`;
  if (ev) {
    h += `<div class="forecast"><div><small>${mine && !picks.length ? 'Conclui em' : 'Duração'}</small><b>${sec(eta)}</b></div><div><small>Qualidade</small><b class="${ev.ok ? (ev.q >= 0.85 ? 'mint' : '') : 'rose'}">${pct(ev.q)}</b><em>${qLabel(ev.q)}</em></div><div data-tip="Chance de ao menos um membro se ferir. Mecânicos, ferramentas e artefatos não se ferem."><small>Ferimento</small><b class="${ev.hurt >= 0.35 ? 'rose' : ev.hurt >= 0.15 ? 'gold' : 'mint'}">${pct(ev.hurt)}</b><em>${hurtLabel(ev.hurt)}</em></div><div><small>Prestígio</small><b class="gold">~${ev.points}</b><em>${ev.ok ? '' : 'parcial'}</em></div></div>`;
    if (!ev.ok)
      h +=
        '<p class="line rose">Equipe insuficiente: o resultado será parcial e o local continuará aberto.</p>';
    if (ev.sy.length) h += `<p class="line gold">✦ ${ev.sy.map(esc).join(' · ')}</p>`;
  } else
    h +=
      '<p class="line muted">Selecione recursos na barra inferior. O número ao lado de cada obstáculo é o quanto ele pede do atributo.</p>';
  if (rival) {
    const rt = rival.end - G.t,
      ahead = ev && ev.ok && eta < rt;
    h += `<p class="line ${ev ? (ahead ? 'mint' : 'rose') : FCLASS[rival.f]}">${G.factions[rival.f].n} conclui em ~${sec(rt)}${ev ? (ahead ? ' · você chega antes' : ev.ok ? ' · rival à frente' : ' · resultado parcial não vence a corrida') : ''}</p>`;
  } else if (ev && !mine) h += '<p class="line muted">Nenhum rival no local por enquanto.</p>';
  h += '<div class="actions">';
  if (!reach)
    h += `<p class="line">Fora do alcance do acampamento${m.boss ? ` (grande objetivo alcança ${num(BAL.bossReach)} casas)` : ''}.</p><button data-act="move"${G.campMove ? ' disabled' : ''}>${icon('camp')} Mudar acampamento</button>`;
  else if (mine)
    h += `<button data-act="recall" data-tip="A equipe volta com um descanso curto. O local continua aberto.">Recolher equipe</button><button class="primary" data-act="send"${picks.length && room > 0 && canAct() ? '' : ' disabled'}>${room > 0 ? `Reforçar${picks.length ? ' +' + picks.length : ''}` : 'Equipe completa'}</button>`;
  else
    h += `<button data-act="clear"${picks.length ? '' : ' disabled'}>Limpar</button><button class="primary" data-act="send"${picks.length && canAct() ? '' : ' disabled'}>${G.campMove ? 'Acampamento em mudança' : paused ? 'Pausado' : 'Despachar'} <kbd>Espaço</kbd></button>`;
  return h + '</div>';
}

function claimView(c: Claim) {
  return `<div class="mv-head"><div><span class="eyebrow gold">${icon('gift')} ${esc(c.title)}</span><h2>${esc(c.from)}</h2></div><button class="x" data-act="closeSide" aria-label="Fechar">×</button></div><p class="desc">A equipe trouxe algo além do esperado. Escolha uma recompensa; o relógio continua correndo.</p><div class="options">${c.options.map((o, i) => `<button data-opt="${i}" data-claimid="${c.id}"><b>${esc(o.n)}</b><small>${esc(o.d)}</small></button>`).join('')}</div>`;
}

function overview() {
  const sig = sigCounts(),
    jobs = G.jobs.filter((j) => j.f === 0).sort((a, b) => a.end - b.end),
    order = G.factions.map((_, i) => i).sort((a, b) => total(G.factions[b]) - total(G.factions[a]));
  let h = `<section class="sec"><h3>Placar</h3>${order
    .map((i) => {
      const f = G.factions[i];
      return `<div class="rank ${FCLASS[i]}"><span class="pos">${rankOf(i)}º</span><div><b>${f.n}</b><span class="cats">${f.points.map((p, k) => `<span data-tip="${CAT[k]}">${icon(CAT_ICON[k])}${p}</span>`).join('')}</span></div><strong class="mono">${total(f)}</strong></div>`;
    })
    .join('')}</section>`;
  h += `<section class="sec"><h3>Em campo <small>${jobs.length}</small></h3>${
    jobs.length
      ? jobs
          .map((j) => {
            const m = mission(j.m)!,
              rv = m.jobs.filter((x) => x.f !== 0).sort((a, b) => a.end - b.end)[0];
            return `<button class="job" data-k="job${j.id}" data-mission="${m.id}"><span><b>${esc(m.n)}</b><em class="mono">${sec(j.end - G.t)}</em></span><small>${j.rs.map((id) => unitById(id)?.n || '—').join(' + ')}${rv ? ` · <span class="${rv.end < j.end ? 'rose' : 'mint'}">${G.factions[rv.f].n} ~${sec(rv.end - G.t)}</span>` : ''}</small><i><b style="width:${(jobProgress(j, G.t) * 100).toFixed(0)}%"></b></i></button>`;
          })
          .join('')
      : '<p class="empty">Nenhuma equipe em campo. Clique em um sinal do atlas.</p>'
  }</section>`;
  if (G.claims.length)
    h += `<section class="sec"><h3>Achados pendentes</h3>${G.claims.map((c) => `<button class="job gold" data-k="cl${c.id}" data-claim="${c.id}"><span><b>${icon('gift')} ${esc(c.title)}</b></span><small>${esc(c.from)}</small></button>`).join('')}</section>`;
  h += `<section class="sec"><h3>Coleção</h3><div class="sigils">${Object.entries(SIGIL)
    .map(([k, s]) => {
      const c = sig[k] || 0;
      return `<div class="sigil${s.fx.some(([t]) => c >= t) ? ' on' : ''}"><b>${s.g} ${c}</b><span>${s.n}</span>${s.fx.map(([t, d]) => `<small class="${c >= t ? 'mint' : ''}">${c >= t ? '✓' : t + ':'} ${d}</small>`).join('')}</div>`;
    })
    .join('')}</div>`;
  h += G.treas.length
    ? G.treas
        .map((id) => {
          const t = TREAS.find((x) => x.id === id)!;
          return `<p class="perk">${icon(TREAS_ICON[id])}<span><b>${esc(t.n)}</b> ${esc(t.d)}</span></p>`;
        })
        .join('')
    : '';
  h += [...new Set(G.pass)]
    .map(
      (p) =>
        `<p class="perk">${icon(PACK_ICON[p])}<span>${esc(PASS[p])}${stacks(p) > 1 ? ' ×' + stacks(p) : ''}</span></p>`,
    )
    .join('');
  if (!G.treas.length && !G.pass.length)
    h += '<p class="empty">Tesouros e passivos escolhidos nos intervalos aparecem aqui.</p>';
  h += `</section><section class="sec"><h3>Diário</h3><div class="log">${G.logs
    .slice(0, 40)
    .map((l) => `<p class="${l.type}" data-k="l${l.id}"><time>${fmt(l.t)}</time>${esc(l.msg)}</p>`)
    .join('')}</div></section>`;
  return h;
}

function renderSide() {
  const c = G.claims.find((x) => x.id === ui.claim),
    m = mission(ui.mission),
    el = $('side');
  if (ui.claim && !c) ui.claim = null;
  if (ui.mission && (!m || m.closed)) {
    ui.mission = null;
    ui.chosen = [];
  }
  ui.chosen = ui.chosen.filter((id) => {
    const r = unitById(id);
    return r && r.status === 'free';
  });
  const view = c ? 'claim' : ui.mission ? 'mission' : 'overview';
  if (el.dataset.view !== view) {
    el.dataset.view = view;
    el.scrollTop = 0;
  }
  el.classList.toggle('open', view !== 'overview' || ui.panel);
  document.body.classList.toggle('side-open', view !== 'overview' || ui.panel);
  patch(el, c ? claimView(c) : ui.mission && m ? missionView(m) : overview());
}

let nextExpiry = Infinity;
function renderToasts() {
  const now = performance.now();
  nextExpiry = Math.min(
    Infinity,
    ...G.logs
      .slice(0, 3)
      .map((l) => l.real + 6500)
      .filter((t) => t > now),
    ...G.floats.map((f) => f.real + 2600).filter((t) => t > now),
  );
  patch(
    $('toasts'),
    G.logs
      .filter((l) => now - l.real < 6500)
      .slice(0, 3)
      .reverse()
      .map((l) => `<div class="toast ${l.type}" data-k="to${l.id}">${esc(l.msg)}</div>`)
      .join(''),
  );
}

function render() {
  if (!G) return;

  renderHeader();
  renderSide();
  renderMap();
  renderCards();
  renderProfile();
  renderToasts();
  document.body.classList.toggle('moving', ui.moving);
  $('legend').hidden = !ui.legend;
  if (tut) {
    renderCoach();
    lastStage = tut.i;
  }
}

/* ----- Dicas flutuantes ----- */
function nodeTip(n: Tile) {
  if (ui.moving)
    return canMoveTo(n)
      ? `<h4>Acampar em ${TERRAIN[n.terrain].n}</h4><p>${sec(moveCost(n))} sem novos envios. Equipes em campo continuam.</p>`
      : '';
  const m = visibleM().find((x) => x.node === n.id);
  if (m && !n.known)
    return '<h4>Sinal distante</h4><p>Há algo além da área cartografada. Explore por perto ou mude o acampamento para revelar.</p>';
  if (m) {
    const mine = m.jobs.find((j) => j.f === 0),
      rv = m.jobs.filter((j) => j.f !== 0).sort((a, b) => a.end - b.end)[0],
      reach = inReach(m, 0, true);
    return `<h4>${esc(m.n)}</h4><p>${CAT[m.c]} · ${m.points} de prestígio · ${m.jobs.length ? 'validade congelada' : 'expira em ' + sec(m.expires - G.t)}</p><p class="muted">${m.o.map((o) => esc(O[o.k].text)).join(' · ')}</p>${rv ? `<p class="${FCLASS[rv.f]}">${G.factions[rv.f].n} conclui em ~${sec(rv.end - G.t)}</p>` : ''}<p class="mini">${mine ? 'Sua equipe conclui em ' + sec(mine.end - G.t) + ' · clique para reforçar ou recolher' : reach ? 'Clique para montar a equipe' : 'Fora de alcance · mude o acampamento'}</p>`;
  }
  if (G.herald && G.herald.node === n.id)
    return `<h4>Grande objetivo a caminho</h4><p>Surge em ${sec(G.herald.at - G.ot)}. Só pode ser disputado a até ${num(BAL.bossReach)} casas do acampamento.</p>`;
  if (!n.known) return '';
  return `<h4>${TERRAIN[n.terrain].n}</h4><p>${n.depletedUntil > G.t ? `Região esgotada por ${sec(n.depletedUntil - G.t)}.` : richTier(n) ? 'Região rica: mais sinais e mais valiosos.' : n.visits ? 'Já explorada: rende um pouco menos a cada visita.' : 'Sem sinais ativos.'}</p>`;
}
function showTip(markup: string, x: number, y: number) {
  const message = document.createElement('template');
  message.innerHTML = markup;
  const title = message.content.querySelector('h4')?.textContent ?? 'Atlas Vivo';
  const body = Array.from(message.content.querySelectorAll('p'), (p) => p.textContent ?? '').join('\n');
  tooltip.show(title, body, x, y);
}
function hideTip() {
  tooltip?.hide();
}
/* ---------- 5. Telas (modais) ---------- */
let last = performance.now(),
  lastRender = 0,
  pointerDown = false;

function showModal(type: string, html: string, cls = '') {
  const el = $('modal'),
    same = modalType === type,
    keep = same ? el.scrollTop : 0;
  setModal(type);
  $('overlay').dataset.screen = type;
  el.hidden = !html;
  el.className = 'modal ' + cls;
  el.innerHTML = html;
  $('overlay').hidden = false;
  el.scrollTop = keep;
  hideTip();
  if (!same) {
    const f =
      el.querySelector<HTMLButtonElement>('button.primary:not(:disabled)') || el.querySelector('button');
    if (f) f.focus();
  }
}
function hideModal() {
  setModal(null);
  $('overlay').hidden = true;
  last = performance.now();
}
const tutorialSeen = () => {
  try {
    return localStorage.getItem('expedition-tutorial-v2') === 'done';
  } catch {
    return false;
  }
};
function readCfg(): Configuration {
  const option = (id: string) => ($(id) as HTMLInputElement).value;
  const v = { quick: [4, 120], standard: [5, 300], long: [6, 600], stress: [4, 900] }[
    option('cfg') as 'quick' | 'standard' | 'long' | 'stress'
  ];
  return {
    ops: v[0],
    duration: v[1],
    pace: option('pace') as Configuration['pace'],
    ai: option('ai') as Configuration['ai'],
    seed: Math.abs(Number(option('seed'))) >>> 0 || 1,
  };
}

function showIntro() {
  setTutorial(null);
  document.body.classList.remove('tutorial');
  $('coach').hidden = true;
  const seen = tutorialSeen();
  showModal(
    'intro',
    `${$('introArt').innerHTML}<small class="eyebrow gold">Protótipo jogável · v0.8 · Atlas Vivo</small><h1>EXPEDITION</h1>
<p>O Vale de Nacre voltou a despertar. Lidere a Liga do Horizonte, desvende os vestígios dos antigos cartógrafos e conquiste mais prestígio que a Companhia Âmbar e o Círculo Índigo.</p>
<div class="settings"><label>Campanha<select id="cfg"><option value="quick" selected>Rápida · 4 operações de 2 min</option><option value="standard">Base · 5 operações de 5 min</option><option value="long">Longa · 6 operações de 10 min</option><option value="stress">Intensa · 4 operações de 15 min</option></select></label>
<label>Ritmo dos sinais<select id="pace"><option value="normal">Normal</option><option value="slow">Mais espaçado</option><option value="fast">Frenético</option></select></label>
<label>Rivais<select id="ai"><option value="normal">Normais</option><option value="relaxed">Mais lentos</option><option value="hard">Mais rápidos</option></select></label></div>
<details class="adv"><summary>Avançado</summary><label>Semente<input type="number" id="seed" min="1" max="4294967295" value="${Date.now() % 1000000}"></label><small>A semente reproduz o mapa e a geração inicial; decisões diferentes alteram o que vem depois.</small></details>
<div class="row"><button class="${seen ? '' : 'primary'}" data-act="startTut">${seen ? 'Rejogar prólogo' : 'Jogar prólogo →'}</button><button class="${seen ? 'primary' : ''}" data-act="start">${seen ? 'Iniciar campanha →' : 'Ir direto à campanha'}</button></div>
<small>Campanha condensada para teste: nenhuma duração é definitiva. Nenhum dado sai deste arquivo.</small>`,
    'wide',
  );
}

function showReady() {
  showModal('ready', '');
}

function showHelp() {
  showModal('help', '');
}

function showConfirm() {
  showModal('confirm', '');
}

function showDraft() {
  const d = draft!,
    sig = sigCounts(),
    s = G.metrics.opStats.at(-1)!;
  const unitCard = (k: string) => {
    const r = R[k],
      c = sig[r.s] || 0;
    return `<span class="du"><span class="portrait">${icon(k)}</span><span><b>${r.n}</b> <small>${r.tag} · ${SIGIL[r.s].g} ${c} → ${c + 1}</small>${attrRow(r.a, 'attrs mini')}<small>${esc(r.d)}</small>${G.pool.some((x) => x.id === k && x.rank === 1) ? '<small class="gold">Duplicata: permite fusão.</small>' : ''}</span></span>`;
  };
  const packs = d.packs
    .map(
      (b, i) =>
        `<button class="choice${d.pack === i ? ' chosen' : ''}" data-pack="${i}" aria-pressed="${d.pack === i}"><span class="ch-head">${icon(PACK_ICON[b.p])}<b>${b.n}</b></span><small>${b.d}</small>${b.units.map(unitCard).join('')}<span class="passive">${icon('star')} ${PASS[b.p]}</span></button>`,
    )
    .join('');
  const treas = d.treasures
    .map(
      (t, i) =>
        `<button class="choice${d.treasure === i ? ' chosen' : ''}" data-treas="${i}" aria-pressed="${d.treasure === i}"><span class="ch-head gold">${icon(TREAS_ICON[t.id])}<b>${t.n}</b></span><small>${t.d}</small></button>`,
    )
    .join('');
  const dup = [...new Set(G.pool.filter((r) => r.rank === 1 && r.status === 'free').map((r) => r.id))].filter(
    (id) => G.pool.filter((r) => r.id === id && r.rank === 1 && r.status === 'free').length >= 2,
  );
  const missing =
    d.pack === null
      ? 'Escolha um pacote'
      : d.treasures.length && d.treasure === null
        ? 'Escolha um tesouro'
        : '';
  showModal(
    'draft',
    `<small class="eyebrow gold">Intervalo · operação ${G.op} de ${G.cfg.ops} encerrada</small><h1>Reorganizar a expedição</h1>
<p>O mundo está congelado para todas as facções. Mapa, pontuação e missões em curso continuam na próxima operação.</p>
<div class="statgrid"><div><small>Prestígio na etapa</small><b>+${s.points}</b></div><div><small>Equipes enviadas</small><b>${s.sent}</b></div><div><small>Placar</small><b>${G.factions.map((f, i) => `<span class="${FCLASS[i]}">${total(f)}</span>`).join(' · ')}</b></div><div><small>Sigilos</small><b>${Object.entries(
      SIGIL,
    )
      .map(([k, v]) => `${v.g} ${sig[k] || 0}`)
      .join('  ')}</b></div></div>
<h2>Escolha um pacote</h2><div class="choices">${packs}</div>
${treas ? `<h2>Escolha um tesouro</h2><div class="choices">${treas}</div>` : ''}
${dup.length && !d.fused ? `<h2>Fusão opcional</h2><p>Funde dois recursos iguais e livres em um só, com atributos ×1,8. Você ganha força por vaga, mas perde uma unidade e um sigilo.</p><div class="row">${dup.map((id) => `<button data-fuse="${id}">${icon(id)} Fundir ${R[id].n}</button>`).join('')}</div>` : ''}
<div class="row end"><span class="muted">${missing}</span><button class="primary" data-act="continue"${missing ? ' disabled' : ''}>Iniciar operação ${G.op + 1} →</button></div>`,
    'wide',
  );
}

function showEnd() {
  const order = G.factions.map((_, i) => i).sort((a, b) => total(G.factions[b]) - total(G.factions[a])),
    rank = rankOf(0),
    M = G.metrics,
    S = G.stats,
    max = Math.max(1, ...G.factions.map(total));
  const top = Object.entries(S.uses).sort((a, b) => b[1] - a[1])[0];
  const hi = [
    ['Melhor descoberta', S.best ? `${S.best.n} · +${S.best.points}` : '—'],
    ['Corridas', `${S.racesWon} vencidas · ${S.racesLost} perdidas`],
    ['Recurso mais enviado', top ? `${R[top[0]].n} · ${top[1]} envio${top[1] > 1 ? 's' : ''}` : '—'],
    ['Missões concluídas', `${M.won} de ${M.sent} envios`],
    ['Atlas cartografado', `${G.nodes.filter((n) => n.known).length} de ${G.nodes.length} regiões`],
    ['Mudanças de acampamento', M.relocations],
  ];
  showModal(
    'end',
    `<small class="eyebrow gold">Campanha encerrada · ${fmt(G.t)} de expedição</small><h1>${rank === 1 ? 'A Liga do Horizonte venceu!' : `Expedição concluída em ${rank}º lugar`}</h1>
<p>${rank === 1 ? 'O atlas de Nacre leva o seu nome.' : `${G.factions[order[0]].full} somou mais prestígio desta vez.`}</p>
<div class="podium">${order
      .map((i) => {
        const f = G.factions[i];
        return `<div class="pod ${FCLASS[i]}"><span class="pos">${rankOf(i)}º</span><div><b>${f.full}</b><i><b style="width:${(total(f) / max) * 100}%"></b></i><span class="cats">${f.points.map((p, k) => `<span>${icon(CAT_ICON[k])}${CAT[k]} ${p}</span>`).join('')}</span></div><strong class="mono">${total(f)}</strong></div>`;
      })
      .join('')}</div>
<h2>Destaques da sua expedição</h2><div class="statgrid three">${hi.map(([n, v]) => `<div><small>${n}</small><b>${esc(v)}</b></div>`).join('')}</div>
<div class="row end"><button data-act="report">Ver dados do teste</button><button class="primary" data-act="newgame">Nova campanha</button></div>`,
    'wide',
  );
}

function showReport() {
  const M = G.metrics,
    avg = (a: number, b: number) => (b ? (a / b).toFixed(1) : '—'),
    share = (v: number) => (M.active ? Math.round((v / M.active) * 100) + '%' : '—');
  const cells = [
    ['Equipes enviadas', M.sent],
    ['Concluídas', M.won],
    ['Corridas perdidas', M.loss],
    ['Resultados parciais', M.partial],
    ['Vagas por equipe', avg(M.slots, M.sent)],
    ['Equipes com sinergia', M.sent ? Math.round((M.synergies / M.sent) * 100) + '%' : '—'],
    ['Tempo sem recurso livre', share(M.idle)],
    ['Tempo com decisão possível', share(M.attention)],
    [
      'Latência média até o envio',
      avg(
        M.decisionTimes.reduce((a, b) => a + b, 0),
        M.sent,
      ) + 's',
    ],
    ['Sinais expirados no alcance', M.expired],
    ['Desdobramentos gerados', M.followups],
    ['Mudanças de acampamento', M.relocations],
    ['Envios em local disputado', M.competition],
    ['Reforços · recolhas', `${M.reinforced} · ${M.recalled}`],
    ['Ferimentos', M.injured],
    ['Recursos na expedição', G.pool.length],
  ];
  const survey = [
    ['pressure', 'Pressão sem virar corrida de cliques'],
    ['idle', 'Pouca espera passiva'],
    ['matching', 'Montar equipes é intuitivo'],
    ['build', 'Sinergias mudam decisões'],
    ['map', 'A geografia importa'],
    ['rival', 'Os rivais geram urgência'],
  ];
  showModal(
    'report',
    `<small class="eyebrow gold">Telemetria do teste</small><h1>Dados da sessão</h1><p>${G.factions.map((f) => `${f.n}: ${total(f)}`).join(' · ')} · ${fmt(G.t)} de atividade · semente ${G.initialSeed}</p>
<div class="statgrid">${cells.map(([n, v]) => `<div><small>${n}</small><b>${v}</b></div>`).join('')}</div>
<h2>Por operação</h2>${M.opStats.length ? M.opStats.map((s) => `<div class="oprow"><b>Operação ${s.op}</b><span>${fmt(s.seconds)} · ${s.sent} envios · +${s.points} · ${s.pool} recursos</span></div>`).join('') : '<p class="muted">Nenhuma operação concluída ainda.</p>'}
<h2>Avaliação depois de jogar</h2><div class="settings two">${survey.map(([k, v]) => `<label>${v}<select data-survey="${k}"><option value="">Não avaliado</option>${[1, 2, 3, 4, 5].map((i) => `<option value="${i}"${G.survey && G.survey[k] === String(i) ? ' selected' : ''}>${i}${i === 1 ? ' · discordo' : i === 5 ? ' · concordo' : ''}</option>`).join('')}</select></label>`).join('')}</div>
<label class="muted">Observações<textarea id="feedback" placeholder="Onde ficou divertido? Onde virou trabalho?">${esc(G.feedback || '')}</textarea></label>
<div class="row end"><button data-act="closeModal">${G.phase === 'end' ? 'Voltar ao resumo' : 'Voltar ao jogo'}</button><button class="primary" data-act="export">Exportar JSON</button></div>
<small>“Tempo sem recurso livre” aproxima a espera forçada; não mede tédio. Nada é enviado a servidor algum.</small>`,
    'wide',
  );
}

function exportData() {
  const data = {
    version: '0.8',
    cfg: G.cfg,
    seed: G.initialSeed,
    elapsed: G.t,
    balance: BAL,
    score: G.factions.map((f) => ({ name: f.n, points: f.points })),
    pool: G.pool.map((r) => ({ name: r.n, rank: r.rank, sigil: r.s })),
    treasures: G.treas,
    passives: G.pass,
    stats: G.stats,
    metrics: G.metrics,
    survey: G.survey || {},
    feedback: G.feedback || '',
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })),
    a = document.createElement('a');
  a.href = url;
  a.download = `expedition-teste-${G.initialSeed}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- 6. Prólogo ---------- */
// Usa o motor real em modo roteirizado: sem geração aleatória, rivais autônomos ou relógio de operação.
const nodeSel = (id: number) => `#dyn [data-node="${id}"]`;
const cardSel = (id: string) => {
  const r = G.pool.find((x) => x.id === id);
  return r ? `#cards [data-unit="${r.uid}"]` : '';
};
const TUT = [
  {
    title: 'O Vale de Nacre',
    text: 'Você lidera a Liga do Horizonte. O vale abandonado pelos Cartógrafos de Nacre voltou a emitir sinais. Este é o seu acampamento: o círculo tracejado mostra até onde as equipes alcançam.',
    hint: 'Clique no seu acampamento.',
    target: () => nodeSel(G.factions[0].camp),
  },
  {
    title: 'Um sinal nas ruínas',
    text: 'Cada sinal mostra o prestígio que vale e os segundos até expirar; o anel se esvazia junto com o prazo.',
    hint: 'Abra a Torre dos Ventos.',
    target: () => nodeSel(tut!.m1!.node),
  },
  {
    title: 'Leia os obstáculos',
    text: 'O painel lista o que a missão pede: cada obstáculo indica um atributo e um número. “Acesso vertical” pede Mobilidade, mas a Alpinista simplesmente o ignora. A linha dourada de cada cartão é a habilidade do recurso.',
    hint: 'Selecione a Alpinista.',
    target: () => cardSel('climber'),
  },
  {
    title: 'Complete a equipe',
    text: 'Faltam as inscrições antigas, que pedem Conhecimento. O Erudito tem 5 e ainda aumenta o prestígio de missões dessa categoria. Repare na previsão mudando a cada escolha.',
    hint: 'Selecione o Erudito.',
    target: () => cardSel('scholar'),
  },
  {
    title: 'Partir!',
    text: 'Dois recursos bastam: cada vaga ocupada é um recurso a menos para o próximo sinal. A previsão mostra duração, qualidade, chance de ferimento e prestígio esperado.',
    hint: 'Clique em Despachar.',
    target: () => '[data-act="send"]',
  },
  {
    title: 'Não estamos sozinhos',
    text: 'A Companhia Âmbar começou a explorar o Farol de Nacre. Quem concluir primeiro leva a descoberta. Agora é com você: abra o farol e monte a equipe que preferir. O painel avisa se você chega antes.',
    hint: () =>
      ui.mission !== tut!.m2!.id
        ? 'Abra o Farol de Nacre.'
        : ui.chosen.length
          ? 'Despache quando estiver satisfeito.'
          : 'Escolha de 1 a 3 recursos livres.',
    target: () =>
      ui.mission !== tut!.m2!.id
        ? nodeSel(tut!.m2!.node)
        : ui.chosen.length
          ? '[data-act="send"]'
          : '#cards .rc.free [data-unit]',
    allow: () => [
      nodeSel(tut!.m2!.node),
      '#cards [data-unit]',
      '[data-act="send"]',
      '[data-act="clear"]',
      '[data-unpick]',
    ],
  },
  {
    title: 'Duas missões, uma expedição',
    text: 'Os arcos em volta de cada sinal mostram o avanço de cada equipe, na cor da facção. Os resultados aparecem sobre o mapa e no diário. Ao voltar, os recursos descansam alguns segundos sozinhos.',
    hint: 'Acompanhe os resultados.',
    allow: () => ['[data-claim]', '[data-opt]', '#dyn [data-node]', '#cards [data-unit]', '[data-mission]'],
  },
  {
    title: 'Um fragmento do atlas',
    text: () =>
      (tut!.m2!.winner === 0
        ? 'Você venceu a corrida pelo farol. '
        : 'Âmbar levou o farol desta vez: corridas perdidas rendem só um reconhecimento. ') +
      'Algumas descobertas trazem um achado: o marcador dourado guarda uma recompensa à sua escolha.',
    hint: () => (ui.claim ? 'Escolha uma recompensa.' : 'Clique no marcador dourado.'),
    target: () => (ui.claim ? '[data-opt]' : '#dyn [data-claim]'),
    allow: () => ['[data-claim]', '[data-opt]'],
  },
  {
    title: 'O vale é seu',
    button: true,
    text: 'Na campanha o tempo não espera. Regiões se esgotam; mude o acampamento para alcançar sinais distantes e o grande objetivo de cada operação. Nos intervalos você escolhe novos recursos e tesouros. Vence quem somar mais prestígio.',
  },
];
function startCampaign(cfg: Configuration) {
  init(cfg);
  terrainVer = -1;
  render();
  centerMap();
  showReady();
}
function startTutorial(cfg: Configuration) {
  beginPrologue(cfg);
  terrainVer = -1;
  document.body.classList.add('tutorial');
  hideModal();
  render();
  centerMap();
}
function tutorialEnd() {
  const cfg = tut!.cfg;
  try {
    localStorage.setItem('expedition-tutorial-v2', 'done');
  } catch {
    /* armazenamento indisponível */
  }
  setTutorial(null);
  document.body.classList.remove('tutorial');
  $('coach').hidden = true;
  startCampaign(cfg);
}
function tutAllows(el: Element) {
  const s = TUT[tut!.i],
    list = [
      '[data-act="tutSkip"]',
      '[data-act="tutEnd"]',
      '[data-info]',
      '[data-act="closeProfile"]',
      '[data-act="legend"]',
      '[data-act="sound"]',
      ...(s.allow ? s.allow() : s.target ? [s.target()] : []),
    ];
  return list.some((q) => q && el.closest(q));
}
function renderCoach() {
  const s = TUT[tut!.i],
    el = $('coach'),
    get = (v: string | (() => string)) => (typeof v === 'function' ? v() : v);
  el.hidden = false;
  patch(
    el,
    `<div class="co-top"><span>Prólogo · ${tut!.i + 1}/${TUT.length}</span><button data-act="tutSkip">Pular prólogo</button></div><div class="co-bar"><i style="width:${((tut!.i + 1) / TUT.length) * 100}%"></i></div><h2>${s.title}</h2><p>${get(s.text)}</p>${s.hint ? `<div class="co-hint">${get(s.hint)}</div>` : ''}${s.button ? '<button class="primary" data-act="tutEnd">Iniciar campanha →</button>' : ''}`,
  );
  document.querySelectorAll('.tut-target').forEach((x) => x.classList.remove('tut-target'));
  const sel = s.target && s.target();
  if (sel) document.querySelectorAll(sel).forEach((x) => x.classList.add('tut-target'));
}

/* ---------- 7. Entrada e laço principal ---------- */
function act(a: string) {
  switch (a) {
    case 'start':
      startCampaign(readCfg());
      break;
    case 'startTut':
      startTutorial(readCfg());
      break;
    case 'begin':
      if (G && G.phase === 'ready') {
        G.phase = 'play';
        hideModal();
        render();
      }
      break;
    case 'continue':
      continueOp();
      break;
    case 'closeModal':
      if (G && G.phase === 'end') showEnd();
      else if (G && G.phase === 'checkpoint') showDraft();
      else if (G && G.phase === 'ready') showReady();
      else hideModal();
      break;
    case 'export':
      exportData();
      break;
    case 'newgame':
    case 'restartYes':
      showIntro();
      break;
    case 'restart':
      showConfirm();
      break;
    case 'help':
      showHelp();
      break;
    case 'report':
      showReport();
      break;
    case 'pause':
      if (G && G.phase === 'play' && !modalType) {
        setPaused(!paused);
        if (paused) ui.moving = false;
        last = performance.now();
        render();
      }
      break;
    case 'speed':
      setSpeed(speed === 1 ? 2 : speed === 2 ? 4 : 1);
      render();
      break;
    case 'sound':
      SFX.enabled = !SFX.enabled;
      beep('send');
      render();
      break;
    case 'panel':
      ui.panel = !ui.panel;
      render();
      break;
    case 'legend':
      ui.legend = !ui.legend;
      render();
      break;
    case 'move':
      if (G && G.phase === 'play' && !paused && !G.campMove) {
        ui.moving = !ui.moving;
        if (ui.moving)
          Object.assign(ui, { mission: null, claim: null, chosen: [], profile: null, panel: false });
        render();
      }
      break;
    case 'send':
      send();
      break;
    case 'clear':
      ui.chosen = [];
      render();
      break;
    case 'recall':
      recall();
      break;
    case 'closeSide':
      Object.assign(ui, { mission: null, claim: null, chosen: [], panel: false });
      render();
      break;
    case 'closeProfile':
      ui.profile = null;
      render();
      break;
    case 'tutSkip':
    case 'tutEnd':
      if (tut) tutorialEnd();
      break;
  }
}

// Um único ouvinte delegado: nenhum controle se perde quando a tela é atualizada.
document.addEventListener('click', (e) => {
  const t = (e.target as HTMLInputElement).closest<HTMLElement>(
    '[data-act],[data-opt],[data-unpick],[data-info],[data-unit],[data-claim],[data-mission],[data-pack],[data-treas],[data-fuse],[data-node]',
  );
  if (!t || t.matches(':disabled')) return;
  if (tut) {
    if (!tutAllows(t)) {
      e.preventDefault();
      return;
    }
  }
  const d = t.dataset;
  if (d.act !== undefined) return act(d.act);
  if (!G) return;
  if (d.pack !== undefined) {
    draft!.pack = +d.pack;
    return showDraft();
  }
  if (d.treas !== undefined) {
    draft!.treasure = +d.treas;
    return showDraft();
  }
  if (d.fuse) return fuse(d.fuse);
  if (modalType || G.phase !== 'play') return;
  if (d.opt !== undefined) return resolveClaim(Number(d.claimid), +d.opt);
  if (d.unpick !== undefined) {
    ui.chosen = ui.chosen.filter((x) => x !== Number(d.unpick));
    return render();
  }
  if (d.info !== undefined) {
    ui.profile = ui.profile === +d.info ? null : +d.info;
    return render();
  }
  if (d.unit !== undefined) {
    toggleUnit(+d.unit);
    if (ui.chosen.includes(+d.unit)) fx.at(t, '#96e7bd');
    return;
  }
  if (d.claim !== undefined) {
    Object.assign(ui, { claim: +d.claim, mission: null, chosen: [], moving: false });
    return render();
  }
  if (d.mission !== undefined) return selectMission(+d.mission);
  if (d.node !== undefined) {
    selectNode(+d.node);
    if (tut) render();
  }
});
document.addEventListener('change', (e) => {
  if ((e.target as HTMLInputElement).dataset.survey && G) {
    G.survey = G.survey || {};
    G.survey[(e.target as HTMLInputElement).dataset.survey!] = (e.target as HTMLInputElement).value;
  }
});
document.addEventListener('input', (e) => {
  if ((e.target as HTMLInputElement).id === 'feedback' && G)
    G.feedback = (e.target as HTMLInputElement).value;
});

document.addEventListener('keydown', (e) => {
  if (['INPUT', 'SELECT', 'TEXTAREA'].includes((e.target as HTMLInputElement).tagName)) return;
  if (modalType) {
    if (e.key === 'Escape' && ['help', 'report', 'confirm'].includes(modalType)) act('closeModal');
    return;
  }
  if (!G) return;
  const svgBtn =
    (e.target as HTMLInputElement).closest && (e.target as HTMLInputElement).closest('#dyn [role="button"]');
  if (svgBtn && (e.key === 'Enter' || e.code === 'Space')) {
    e.preventDefault();
    svgBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    return;
  }
  if (tut || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === 'p') return act('pause');
  if (G.phase !== 'play') return;
  if (e.code === 'Space') {
    if (ui.mission && ui.chosen.length) {
      e.preventDefault();
      send();
    }
  } else if (k === 'q' || k === 'e') {
    const l = available().sort((a, b) => a.id - b.id);
    if (!l.length) return;
    const i = l.findIndex((m) => m.id === ui.mission);
    selectMission(l[i < 0 ? 0 : (i + (k === 'q' ? -1 : 1) + l.length) % l.length].id);
  } else if (/^[1-9]$/.test(e.key)) {
    const r = G.pool[+e.key - 1];
    if (r) toggleUnit(r.uid);
  } else if (k === 'm') act('move');
  else if (e.key === 'Escape') {
    if (ui.profile !== null) ui.profile = null;
    else if (ui.moving) ui.moving = false;
    else if (ui.chosen.length) ui.chosen = [];
    else Object.assign(ui, { mission: null, claim: null, panel: false, legend: false });
    render();
  }
});

document.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse' || modalType || !G) return hideTip();
  const t =
    (e.target as HTMLInputElement).closest &&
    (e.target as HTMLInputElement).closest<HTMLElement>(
      '[data-tip],#dyn [data-claim],#dyn [data-node],#cards [data-unit]',
    );
  let html = '';
  if (t) {
    const d = t.dataset;
    if (d.tip) html = `<p>${esc(d.tip)}</p>`;
    else if (d.claim) {
      const c = G.claims.find((x) => x.id === Number(d.claim));
      if (c)
        html = `<h4>${esc(c.title)}</h4><p>${esc(c.from)}</p><p class="mini">Clique para escolher a recompensa</p>`;
    } else if (d.node !== undefined) html = nodeTip(node(+d.node));
    else if (d.unit) {
      const r = unitById(+d.unit);
      if (r) html = unitTip(r);
    }
  }
  if (html) showTip(html, e.clientX, e.clientY);
  else hideTip();
});
// A tela só é redesenhada entre cliques, para o alvo não mudar sob o ponteiro.
document.addEventListener('pointerdown', () => {
  pointerDown = true;
  hideTip();
});
for (const ev of ['pointerup', 'pointercancel'])
  document.addEventListener(ev, () => {
    pointerDown = false;
  });
window.addEventListener('blur', () => {
  pointerDown = false;
});
window.addEventListener('resize', centerMap);

let lastStage: number | undefined;
function frame(now: number) {
  const elapsed = now - last;
  last = now;
  if (G && !modalType && !paused && G.phase === 'play') advanceExpedition(elapsed, speed, step);
  const playing = !paused && (!tut || tut.i === 6 || lastStage !== tut.i);
  if (G && !modalType && !pointerDown && (now >= nextExpiry || (playing && now - lastRender > 250))) {
    lastRender = now;
    render();
  }
}
bindPresentation({
  beep,
  render,
  centerMap,
  showEnd,
  showDraft,
  hideModal,
});
const atlas = atlasView(
  () =>
    G && {
      nodes: G.nodes,
      camp: G.factions[0].camp,
      version: G.mapVer,
      colors: TERRAIN,
      time: G.t,
      running: !paused && !modalType && G.phase === 'play' && (!tut || tut.i === 6),
      operationTime: G.ot,
      herald: G.herald,
      missions: visibleM(),
      jobs: G.jobs,
      factionColors: FC,
    },
);
const atlasTheme = {
  panel: '#1d3238',
  card: '#14282d',
  line: '#426561',
  title: '#fff1cf',
  text: '#cfdfdb',
  accent: '#f0ce86',
  primary: '#326651',
  hover: '#477f6b',
  scrim: '#080f15dc',
};
atlas.dialogs = {
  theme: atlasTheme,
  read(id) {
    if (id === 'help')
      return {
        width: 840,
        eyebrow: 'Liga do Horizonte',
        title: 'Manual de campo',
        description: 'A partida fica pausada enquanto você consulta o manual.',
        cards: [
          {
            title: 'Despacho',
            description: `Clique em um sinal do atlas, escolha de 1 a 3 recursos na barra inferior (4 em grandes objetivos) e despache. Cada obstáculo pede um atributo e mostra quanto: a soma da equipe nesse atributo, mais uma parte do atributo alternativo, é comparada ao número. O painel mostra, para a equipe montada, duração, qualidade, chance real de ferimento e prestígio esperado.`,
          },
          {
            title: 'Recursos',
            description: `Os cinco números do cartão são Mobilidade, Conhecimento, Técnica, Percepção e Resistência. A linha dourada é a habilidade; passe o mouse ou toque no “i” para a ficha completa. Depois de uma missão o recurso descansa sozinho; feridos demoram mais. Mecânicos, ferramentas e artefatos não se ferem.`,
          },
          {
            title: 'Em campo',
            description: `Clique em um sinal onde você já tem equipe para reforçá-la com recursos livres ou recolhê-la. A validade de um sinal fica congelada enquanto houver alguém trabalhando nele. Resultados aparecem sobre o mapa e no diário; só achados com recompensa pedem um clique.`,
          },
          {
            title: 'Rivais',
            description: `Âmbar e Índigo disputam os mesmos sinais. Quem concluir primeiro leva a descoberta; o outro recebe só um reconhecimento. Os arcos coloridos em volta do sinal mostram o avanço de cada equipe.`,
          },
          {
            title: 'Geografia',
            description: `Os sinais nascem onde a região é rica (brilhos dourados), não ao redor do acampamento, e cada exploração empobrece um pouco o local. Mudar o acampamento revela a nova vizinhança, mas suspende envios pelo tempo indicado em cada casa. O grande objetivo de cada operação é anunciado antes de surgir e só pode ser disputado a até ${num(BAL.bossReach)} casas; resolvê-lo inicia a fase final de ${BAL.finalPhase}s.`,
          },
          {
            title: 'Intervalos',
            description: `Entre operações o mundo congela: escolha um pacote (recursos e um passivo) e, em algumas etapas, um tesouro. Duplicatas livres podem ser fundidas. Sigilos contam pela coleção inteira; os efeitos ativos ficam em “Coleção”, no painel.`,
          },
          {
            title: 'Atalhos',
            description: `1–9 recursos · Q/E sinal anterior/próximo · Espaço despachar · M acampamento · P pausa · Esc fecha/limpa`,
          },
        ],
        actions: [{ id: 'closeModal', label: 'Voltar', action: () => act('closeModal') }],
      };
    if (id === 'ready')
      return {
        eyebrow: 'Operação 1 de ' + G.cfg.ops + '   /   ' + fmt(G.cfg.duration) + ' cada',
        title: 'Pronto, comandante?',
        description:
          'Some mais prestígio que Âmbar e Índigo até o fim da última operação. O relógio só começa quando você confirmar.',
        cards: [
          {
            title: '01    Monte sua equipe',
            description:
              'Clique em um sinal e despache de 1 a 3 recursos. Reserve alguns para o próximo sinal.',
          },
          {
            title: '02    Explore o vale',
            description:
              'Brilhos dourados marcam regiões ricas. Pontos pulsando na névoa indicam sinais fora do mapa conhecido.',
          },
        ],
        footer: 'Um grande objetivo é anunciado no meio de cada operação. Mudar o acampamento custa tempo.',
        actions: [{ id: 'begin', label: 'Começar a operação', action: () => act('begin') }],
      };
    if (id === 'confirm')
      return {
        eyebrow: 'Liga do Horizonte',
        title: 'Reiniciar a campanha?',
        description:
          'A campanha atual será descartada. Para guardar os dados, exporte o relatório em “Dados do teste”.',
        actions: [
          { id: 'closeModal', label: 'Continuar jogando', action: () => act('closeModal') },
          { id: 'restartYes', label: 'Reiniciar', action: () => act('restartYes') },
        ],
      };
  },
};
atlas.effects = fx;
atlas.paused = () => paused || !!modalType;
atlas.dispose = () => SFX.dispose();
const tooltip = new Tooltip(atlasTheme, () => stage?.invalidateUI());
atlas.widgets = () => tooltip.items();
window.addEventListener('scroll', hideTip, true);
window.addEventListener('resize', hideTip);
document.addEventListener('focusin', (e) => {
  if (modalType || !G || !(e.target instanceof HTMLElement) || !e.target.matches(':focus-visible')) return;
  const { unit, tip } = e.target.dataset;
  const r = unit ? unitById(Number(unit)) : undefined;
  const box = e.target.getBoundingClientRect();
  if (r) showTip(unitTip(r), box.left, box.top);
  else if (tip) tooltip.show('Atlas Vivo', tip, box.left, box.bottom);
});
document.addEventListener('focusout', hideTip);
showIntro();
const stage = mount(atlas, { onFrame: frame });
