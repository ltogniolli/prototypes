import { bindFrame } from '../../engine/hud';
import { Notices } from '../../engine/notices';
import { scenarioSeed } from '../../engine/random';
import { landscape } from './landscape';
import { Board, teach } from '../../engine/board';
import type { Sheet } from '../../engine/dialog';
import { SoundBank } from '../../engine/audio';
import { atlasView } from './scene';
import { mount } from '../../engine/stage';
import { advanceExpedition } from '../../engine/clock';
import { cells, Toolbar } from '../../engine/toolbar';
import { Tooltip } from '../../engine/interface';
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
      document.querySelector('#world .sel') ??
      document.querySelector('#world [data-node="' + G?.factions[0].camp + '"]');
    fx.at(point, kind === 'hurt' ? '#fa8282' : kind === 'send' ? '#8be3bd' : '#f7d189');
  }
}
/* ----- Atlas ----- */
function renderMap() {
  atlas.sync();
  const limit = opLimit();
  const msg = ui.moving
    ? 'Escolha um destino · o número é o tempo sem novos envios' +
      (G.herald || visibleM().some((m) => m.boss) ? ' · contorno dourado: alcance do grande objetivo' : '')
    : G.campMove
      ? `Acampamento em mudança · ${sec(G.campMove.end - G.t)} · equipes em campo continuam`
      : paused
        ? 'Pausado · Monte a equipe e retome para despachar'
        : G.bossEnd !== null && G.phase === 'play'
          ? `Fase final · a operação encerra em ${sec(limit - G.ot)}`
          : '';
  statusLine.status(msg, ui.moving || G.bossEnd !== null ? tones.gold : tones.sky);
}
function centerMap() {
  atlas.center();
}

const shortScreen = () => innerHeight <= 560 && innerWidth >= 560;
function renderHeader() {
  const limit = opLimit(),
    remain = limit - G.ot,
    final = G.bossEnd !== null;
  const b = toolbar;
  b.begin();
  const w = b.width,
    low = shortScreen(),
    compact = w < 870 && !low,
    showPanel = innerWidth < 1100;
  const pad = compact || low ? 4 : 10;
  const height = compact ? 96 : 60;
  const actionWidth =
    low && showPanel
      ? Math.min(418, Math.max(302, w * 0.49))
      : compact
        ? Math.min(w - pad * 2, 580)
        : showPanel
          ? 418
          : 536;
  const start = compact ? (w - actionWidth) / 2 : w - actionWidth - pad;
  const statsWidth = compact ? Math.min(w - pad * 2, 510) : Math.min(513, start - pad - 12);
  const brandWidth = (compact ? w - pad : start - 10) - statsWidth - pad;
  const brand = brandWidth > 165;
  b.background(height);
  if (brand)
    b.brand(new DOMRect(pad, compact ? 4 : 8, brandWidth, 44), 'compass', 'EXPEDITION', 'ATLAS VIVO');
  const x = brand ? pad + brandWidth : compact ? (w - statsWidth) / 2 : pad;
  const [op, clock, ...scores] = cells(
    new DOMRect(x, compact ? 4 : 8, statsWidth, 44),
    [1, 1.55, 1, 1, 1],
    compact ? 3 : 5,
  );
  b.metric('operation', op, 'OPERAÇÃO', tut ? 'Prólogo' : G.op + '/' + G.cfg.ops, {
    color: atlasTheme.accent,
  });
  const urgent = !tut && remain <= BAL.endWarning;
  b.metric(
    'clock',
    clock,
    final ? 'FASE FINAL' : clock.width < 112 ? 'TEMPO' : 'TEMPO DA OPERAÇÃO',
    tut ? '—' : fmt(remain),
    {
      timer: final ? 'Tempo da fase final' : 'Tempo da operação',
      progress: clamp(remain / limit, 0, 1),
      color: urgent ? tones.rose : tones.mint,
      accent: final ? tones.gold : undefined,
    },
  );
  G.factions.forEach((f, i) => {
    const lead = rankOf(i) === 1 && total(f) > 0;
    const tip = f.full + ' · ' + f.points.map((p, k) => CAT[k] + ' ' + p).join(' · ');
    const node = b.metric('score' + i, scores[i], f.n, String(total(f)), {
      color: lead ? tones.gold : tones[FCLASS[i]],
      accent: tones[FCLASS[i]],
      tip,
    });
    if (node.dataset.tip !== tip) node.dataset.tip = tip;
  });
  const long = actionWidth > 520;
  const weights = [long ? 3 : 1, long ? 3 : 1, 1, 1, 1, ...(showPanel ? [1] : []), 1, 1, 1];
  const slots = cells(new DOMRect(start, compact ? 50 : 8, actionWidth, 44), weights, compact ? 1 : 2);
  const iso = atlas.isometric();
  const next = iso ? 'Vista frontal' : 'Vista isométrica';
  b.action(
    'camera',
    slots[0],
    'Alternar câmera: ' + next,
    () => {
      atlas.switchView(
        () => stage?.invalidateScene(),
        () => stage?.invalidate(),
      );
      renderHeader();
      stage?.invalidate();
    },
    { id: 'camera-toggle', icon: iso ? 'frontal' : 'iso', text: long ? next : '' },
  );
  let index = 1;
  function command(
    key: string,
    icon: string | undefined,
    label: string,
    text?: string,
    pressed?: boolean,
    disabled = false,
  ) {
    b.action(key, slots[index++], label, () => {}, {
      icon,
      text,
      pressed,
      disabled: disabled || (!!tut && key !== 'sound'),
      data: { act: key },
    });
  }
  command(
    'move',
    'camp',
    ui.moving ? 'Cancelar mudança (M)' : 'Mudar acampamento (M)',
    long ? (ui.moving ? 'Cancelar' : 'Acampamento') : '',
    ui.moving,
    !!G.campMove || G.phase !== 'play' || paused,
  );
  command('pause', paused ? 'play' : 'pause', paused ? 'Retomar (P)' : 'Pausar (P)', undefined, paused);
  command('speed', undefined, 'Velocidade de teste', speed + '×');
  command(
    'sound',
    SFX.enabled ? 'sound' : 'mute',
    SFX.enabled ? 'Desligar som' : 'Ligar som',
    undefined,
    SFX.enabled,
  );
  if (showPanel) command('panel', 'panel', 'Painel da expedição', undefined, ui.panel);
  command('help', 'help', 'Manual de campo');
  command('report', 'data', 'Dados do teste');
  command('restart', 'restart', 'Reiniciar campanha');
  b.finish(height);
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
const glyph = glyphs(
  {
    ...ICONS,
    frontal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 14h18M9 4v10"/>',
    iso: '<path d="M12 2 22 7.5V17L12 22 2 17V7.5zM2 7.5l10 5.5 10-5.5M12 13v9"/>',
  },
  () => {
    if (G) {
      paintCards();
      stage?.invalidate();
    }
  },
);
const infoPath = new Path2D('M12 11v6 M10 11h2 M10 17h4 M12 7v.4 M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0');
const closePath = new Path2D('M6 6l12 12M18 6 6 18');
function paintCards() {
  const small = shortScreen();
  const w = small ? 164 : 150;
  const height = small ? 88 : 116;
  const board = teamBoard;
  board.host.style.width = G.pool.length * w + 'px';
  board.begin();
  G.pool.forEach((r, i) => {
    const selected = ui.chosen.includes(r.uid),
      x = i * w;
    const frame = new DOMRect(x + 1, 1, w - 7, height);
    board.widget(frame, {
      kind: 'actionCard',
      trailingWidth: 40,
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
    board.control('unit' + r.uid, frame, r.n + ', ' + STATE[r.status][0] + '. ' + r.d, () => {}, {
      pressed: selected,
      data: { unit: String(r.uid), widget: 'actionCard', status: r.status },
    });
    board.iconButton(
      'info' + r.uid,
      new DOMRect(frame.right - 40, frame.y, 40, 40),
      'Ficha de ' + r.n,
      infoPath,
      () => {},
      {
        data: { info: String(r.uid) },
        inset: 5,
        iconColor: atlasTheme.text,
      },
    );
  });
  board.finish(height + 2);
}
function renderCards() {
  paintCards();
}
function unitTip(r: Unit) {
  const st = STATE[r.status];
  return {
    title: r.n + (r.rank > 1 ? ' ★' + r.rank : ''),
    body: [
      st[0] + (r.status === 'free' ? '' : ' · ' + sec(r.until - G.t)),
      r.d,
      r.tag + ' · sigilo ' + SIGIL[r.s].n + (IMMUNE.includes(r.tag) ? ' · não sofre ferimentos' : ''),
    ].join('\n'),
  };
}

const tones: Record<string, string> = {
  mint: '#8fe3b9',
  amber: '#f6bb7c',
  indigo: '#b6adff',
  rose: '#fa9099',
  sky: '#8fc9ec',
  sand: '#efc28a',
  gold: '#f0ce86',
};
function emblem(board: Board, id: string, x: number, y: number, size: number) {
  board.draw((ctx) => {
    const image = glyph(id);
    if (image) ctx.drawImage(image, x, y, size, size);
  });
}
function renderProfile() {
  const el = $('profile'),
    r = ui.profile === null ? undefined : unitById(ui.profile);
  el.toggleAttribute('hidden', !r);
  if (!r) {
    ui.profile = null;
    return;
  }
  const st = STATE[r.status],
    j = G.jobs.find((x) => x.id === r.job),
    m = j && mission(j.m),
    count = sigCounts()[r.s] || 0,
    max = Math.max(5, ...r.a.map((_, k) => val(r, k)));
  const board = profileBoard;
  board.begin();
  const w = board.width;
  emblem(board, r.id, 12, 13, 38);
  const sigil = SIGIL[r.s];
  board.text(
    r.tag + ' · ' + sigil.g + ' ' + sigil.n + (r.rank > 1 ? ' · ★ ' + r.rank : ''),
    60,
    21,
    w - 116,
    atlasTheme.accent,
  );
  board.text(r.n, 60, 46, w - 116, atlasTheme.title, 'bold 20px Georgia');
  board.iconButton('close', new DOMRect(w - 51, 5, 44, 44), 'Fechar ficha', closePath, () => {}, {
    data: { act: 'closeProfile' },
  });
  const status = st[0] + (r.status === 'free' ? '' : ' · ' + sec(r.until - G.t)) + (m ? ' · ' + m.n : '');
  let y = board.paragraph(status, 12, 58, w - 24, tones[st[1]]) + 10;
  ATTR.forEach((a, i) => {
    const v = val(r, i);
    emblem(board, ATTR_ICON[i], 12, y, 15);
    board.text(a, 34, y + 12, 96);
    board.widget(new DOMRect(134, y + 6, w - 190, 5), {
      kind: 'progress',
      fraction: v / max,
      color: atlasTheme.accent,
    });
    board.text(num(v), w - 14, y + 12, 36, atlasTheme.title, 'bold 12px monospace', 'right');
    y += 22;
  });
  board.text('HABILIDADE', 12, y + 15, w - 24, atlasTheme.accent, 'bold 11px system-ui');
  y = board.paragraph(r.d, 12, y + 21, w - 24, atlasTheme.title);
  y = board.paragraph(
    sigil.g +
      ' Sigilo ' +
      sigil.n +
      ' · ' +
      count +
      ' na expedição' +
      (IMMUNE.includes(r.tag) ? ' · equipamento imune a ferimentos' : ''),
    12,
    y + 9,
    w - 24,
  );
  y = board.paragraph(FIELD_LORE[r.id] || '', 12, y + 12, w - 24, '#d6d7bf', 'italic 13px Georgia', 18);
  board.finish(y + 13);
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
  const board = missionBoard;
  const w = board.width;
  const color = atlasTheme.accent,
    muted = atlasTheme.text;
  const heading = (s: string, y: number, width = w - 6) =>
    board.text(s.toUpperCase(), 2, y, width, color, 'bold 11px system-ui');
  heading(CAT[m.c] + ' · ' + TERRAIN[n.terrain].n, 13, w - 50);
  board.text(m.n, 1, 41, w - 50, atlasTheme.title, 'bold 21px Georgia');
  closePanel('Fechar missão');
  let y = board.paragraph(m.desc, 2, 51, w - 6) + 5;
  board.text(
    m.points +
      ' de prestígio  ·  ' +
      kind +
      '  ·  ' +
      (m.jobs.length ? 'validade congelada' : 'expira em ' + sec(m.expires - G.t)) +
      (m.exclusive === 0 ? ' · exclusivo seu' : ''),
    2,
    y + 13,
    w - 6,
    color,
    'bold 12px system-ui',
  );
  heading('Obstáculos', (y += 37));
  y += 7;
  m.o.forEach((o, i) => {
    const type = O[o.k],
      res = ev?.results[i],
      status = !res
        ? ''
        : res.skip
          ? 'ignorado'
          : res.ratio >= 0.78
            ? '✓'
            : res.ratio >= 0.45
              ? 'parcial'
              : 'fraco';
    const mark = !res
      ? muted
      : res.skip || res.ratio >= 0.78
        ? '#94edc3'
        : res.ratio >= 0.45
          ? color
          : '#ffa79d';
    const r = new DOMRect(2, y, w - 4, 26);
    board.frame(r, '#112228');
    board.text(type.text + '   ' + o.req, 10, y + 17, w * 0.48, mark, 'bold 12px system-ui');
    board.text(
      (BAL.showObstacleAttr ? ATTR[type.a] : '') + (status ? '  ·  ' + status : ''),
      w - 10,
      y + 17,
      w * 0.43,
      mark,
      '12px system-ui',
      'right',
    );
    const tip =
      'Pede ' +
      ATTR[type.a] +
      ' ' +
      o.req +
      '. ' +
      ATTR[type.alt] +
      ' ajuda em parte.' +
      (type.skip ? ' Algumas habilidades ignoram este obstáculo.' : '');
    board.control('obstacle' + i, r, type.text + ' · ' + tip, null, { data: { tip } });
    y += 31;
  });
  heading('Equipe   ' + all.length + '/' + m.slots + ' vagas', (y += 15));
  y += 8;
  const width = (w - 4) / m.slots;
  for (let i = 0; i < m.slots; i++) {
    const unit = all[i],
      remove = unit && i >= team.length;
    const r = new DOMRect(2 + i * width, y, width - 4, 34);
    board.frame(r, remove ? atlasTheme.primary : atlasTheme.card);
    board.text(
      unit ? unit.n + (remove ? ' ×' : '') : '+',
      r.x + r.width / 2,
      y + 21,
      r.width - 9,
      atlasTheme.title,
      'bold 12px system-ui',
      'center',
    );
    if (remove)
      board.control('unpick' + unit.uid, r, 'Remover ' + unit.n, () => {}, {
        data: { unpick: String(unit.uid) },
      });
  }
  y += 42;
  const paragraph = (text: string, tone = muted) => {
    y = board.paragraph(text, 2, y, w - 5, tone) + 5;
  };
  if (ev) {
    const metrics = [
      [mine && !picks.length ? 'Conclui em' : 'Duração', sec(eta), ''],
      ['Qualidade', pct(ev.q), qLabel(ev.q)],
      ['Ferimento', pct(ev.hurt), hurtLabel(ev.hurt)],
      ['Prestígio', '~' + ev.points, ev.ok ? '' : 'parcial'],
    ];
    metrics.forEach(([label, value, desc], i) => {
      const x = ((i + 0.5) * w) / 4;
      board.text(label, x, y + 12, w / 4 - 6, muted, '11px system-ui', 'center');
      board.text(
        value,
        x,
        y + 31,
        w / 4 - 6,
        i === 2 && ev.hurt >= 0.35 ? '#ff9595' : color,
        'bold 15px monospace',
        'center',
      );
      board.text(desc, x, y + 45, w / 4 - 6, muted, '10px system-ui', 'center');
    });
    y += 51;
    if (!ev.ok) paragraph('Resultado parcial. O local continuará aberto.', '#ff9995');
    if (ev.sy.length) paragraph('✦ ' + ev.sy.join(' · '), color);
  } else paragraph('Selecione recursos na barra inferior. Os números indicam quanto cada obstáculo exige.');
  if (rival) {
    const left = rival.end - G.t,
      ahead = ev?.ok && eta < left;
    paragraph(
      G.factions[rival.f].n +
        ' conclui em ~' +
        sec(left) +
        (ev
          ? ahead
            ? ' · você chega antes'
            : ev.ok
              ? ' · rival à frente'
              : ' · resultado parcial não vence a corrida'
          : ''),
      ahead ? '#90e7ba' : '#ffaaa5',
    );
  } else if (ev && !mine) paragraph('Nenhum rival no local por enquanto.');
  missionActions.begin();
  const buttonY = 4;
  if (!reach) {
    paragraph(
      'Fora do alcance do acampamento' +
        (m.boss ? ' · alcance do objetivo ' + num(BAL.bossReach) + ' casas.' : '.'),
    );
    sideAction('move', new DOMRect(2, buttonY, w - 4, 40), 'Mudar acampamento', !!G.campMove);
  } else {
    const a = mine ? w * 0.46 : w * 0.3;
    sideAction(
      mine ? 'recall' : 'clear',
      new DOMRect(2, buttonY, a - 5, 40),
      mine ? 'Recolher equipe' : 'Limpar',
      !mine && !picks.length,
    );
    const label = mine
      ? room > 0
        ? 'Reforçar' + (picks.length ? ' +' + picks.length : '')
        : 'Equipe completa'
      : G.campMove
        ? 'Em mudança'
        : paused
          ? 'Pausado'
          : 'Despachar  [Espaço]';
    sideAction(
      'send',
      new DOMRect(a + 3, buttonY, w - a - 6, 40),
      label,
      !picks.length || !canAct() || room <= 0,
    );
  }
  board.finish(y);
  missionActions.finish(48);
}
function closePanel(label: string) {
  missionBoard.iconButton(
    'closeSide',
    new DOMRect(missionBoard.width - 45, 1, 44, 44),
    label,
    closePath,
    () => {},
    { data: { act: 'closeSide' } },
  );
}
function sideAction(act: string, r: DOMRect, label: string, disabled = false) {
  const b = missionActions.button(act, r, label, () => {}, disabled, act === 'send');
  if (b.dataset.act !== act) b.dataset.act = act;
}
function claimView(c: Claim) {
  const board = missionBoard,
    w = board.width;
  board.text(c.title, 2, 16, w - 50, atlasTheme.accent);
  board.text(c.from, 2, 40, w - 50, atlasTheme.title, 'bold 20px Georgia');
  closePanel('Fechar recompensa');
  let y = board.paragraph('Escolha uma recompensa. O relógio continua correndo.', 2, 51, w - 6) + 10;
  c.options.forEach((o, i) => {
    const r = new DOMRect(2, y, w - 4, 84);
    board.widget(r, { kind: 'card', title: o.n, description: o.d, theme: atlasTheme });
    board.control('option' + i, r, o.n + '. ' + o.d, () => {}, {
      data: { opt: String(i), claimid: String(c.id) },
    });
    y += 92;
  });
  board.finish(y);
}

function overview() {
  const sig = sigCounts(),
    jobs = G.jobs.filter((j) => j.f === 0).sort((a, b) => a.end - b.end),
    order = G.factions.map((_, i) => i).sort((a, b) => total(G.factions[b]) - total(G.factions[a]));
  const b = summaryBoard;
  b.begin();
  const w = b.width;
  if (!w) return;
  let y = 0;
  const heading = (title: string) => {
    b.text(title, 2, y + 13, w - 4, atlasTheme.accent, 'bold 11px system-ui');
    y += 22;
  };
  heading('PLACAR');
  for (const i of order) {
    const f = G.factions[i],
      color = tones[FCLASS[i]];
    b.frame(new DOMRect(1, y + 1, w - 2, 47), '#0f1b20', color + '70');
    b.text(rankOf(i) + 'º', 10, y + 28, 22, color, 'bold 14px Georgia');
    b.text(f.n, 35, y + 18, w - 82, atlasTheme.title, 'bold 13px system-ui');
    b.text(String(total(f)), w - 10, y + 30, 40, color, 'bold 18px monospace', 'right');
    const unit = (w - 82) / f.points.length;
    f.points.forEach((p, k) => {
      const x = 35 + k * unit;
      emblem(b, CAT_ICON[k], x, y + 25, 14);
      b.text(String(p), x + 17, y + 37, unit - 18);
      b.control('points' + i + '-' + k, new DOMRect(x, y + 22, unit, 21), CAT[k] + ' ' + p, null, {
        data: { tip: CAT[k] },
      });
    });
    y += 53;
  }
  y += 7;
  heading('EM CAMPO · ' + jobs.length);
  if (!jobs.length) y = b.paragraph('Nenhuma equipe em campo. Clique em um sinal do atlas.', 2, y, w - 4);
  for (const j of jobs) {
    const m = mission(j.m)!,
      rival = m.jobs.filter((x) => x.f !== 0).sort((a, b) => a.end - b.end)[0];
    const team = j.rs.map((id) => unitById(id)?.n || '—').join(' + '),
      left = sec(j.end - G.t);
    const arrival = rival ? G.factions[rival.f].n + ' ~' + sec(rival.end - G.t) : '';
    const box = new DOMRect(1, y + 1, w - 2, 0);
    b.frame(box);
    b.text(m.n, 10, y + 18, w - 75, atlasTheme.title, 'bold 13px system-ui');
    b.text(left, w - 10, y + 18, 52, tones.mint, 'bold 12px monospace', 'right');
    y = b.paragraph(team, 10, y + 23, w - 20);
    if (rival) y = b.paragraph(arrival, 10, y, w - 20, rival.end < j.end ? tones.rose : tones.mint);
    b.progress(
      'travel' + j.id,
      new DOMRect(10, y + 6, w - 20, 4),
      m.n + ' · ' + team,
      jobProgress(j, G.t),
      left + ' restantes',
      tones.mint,
    );
    box.height = y + 18 - box.y;
    b.control('job' + j.id, box, [m.n, left, team, arrival].join(' '), () => {}, {
      data: { mission: String(m.id) },
    });
    y += 24;
  }
  if (G.claims.length) {
    y += 8;
    heading('ACHADOS PENDENTES');
    for (const c of G.claims) {
      const box = new DOMRect(1, y + 1, w - 2, 50);
      b.frame(box, atlasTheme.card, tones.gold);
      emblem(b, 'gift', 10, y + 14, 21);
      b.text(c.title, 40, y + 21, w - 51, tones.gold, 'bold 13px system-ui');
      b.text(c.from, 40, y + 39, w - 51);
      b.control('claim' + c.id, box, c.title + ' · ' + c.from, () => {}, { data: { claim: String(c.id) } });
      y += 56;
    }
  }
  y += 12;
  heading('COLEÇÃO');
  for (const [key, symbol] of Object.entries(SIGIL)) {
    const count = sig[key] || 0;
    const box = new DOMRect(1, y + 1, w - 2, 0);
    b.frame(box, '#0f1b20', symbol.fx.some(([t]) => count >= t) ? tones.gold : atlasTheme.line);
    b.text(symbol.g + '  ' + symbol.n + '  ×' + count, 10, y + 20, w - 20, tones.gold, 'bold 13px system-ui');
    y += 25;
    for (const [t, desc] of symbol.fx) {
      b.text(count >= t ? '✓' : String(t), 11, y + 13, 16, count >= t ? tones.mint : atlasTheme.text);
      y = b.paragraph(desc, 31, y, w - 41, count >= t ? tones.mint : atlasTheme.text);
    }
    box.height = y + 9 - box.y;
    y += 15;
  }
  const perk = (id: string, text: string) => {
    emblem(b, id, 4, y + 1, 16);
    y = b.paragraph(text, 28, y, w - 32) + 6;
  };
  for (const id of G.treas) {
    const t = TREAS.find((x) => x.id === id)!;
    perk(TREAS_ICON[id], t.n + ' · ' + t.d);
  }
  for (const p of new Set(G.pass)) perk(PACK_ICON[p], PASS[p] + (stacks(p) > 1 ? ' ×' + stacks(p) : ''));
  if (!G.treas.length && !G.pass.length)
    y = b.paragraph('Tesouros e passivos escolhidos nos intervalos aparecem aqui.', 2, y, w - 4);
  y += 14;
  heading('DIÁRIO');
  for (const entry of G.logs.slice(0, 40)) {
    b.text(fmt(entry.t), 2, y + 13, 44, tones[entry.type] ?? atlasTheme.text, 'bold 11px monospace');
    y = b.paragraph(entry.msg, 50, y, w - 53) + 6;
  }
  b.finish(y);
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
  $('overview').hidden = view !== 'overview';
  missionBoard.host.hidden = view === 'overview';
  missionActions.host.hidden = view !== 'mission';
  if (view === 'overview') overview();
  else {
    missionBoard.begin();
    if (c) claimView(c);
    else if (m) missionView(m);
  }
}

let nextExpiry = Infinity;
let rewards: { node: number; text: string; type: string; until: number }[] = [];
function expireRewards() {
  const now = performance.now();
  rewards = rewards.filter((r) => r.until > now);
  nextExpiry = Math.min(Infinity, ...rewards.map((r) => r.until));
}

function renderLegend() {
  const el = $('legend');
  el.toggleAttribute('hidden', !ui.legend);
  const action = legendAction;
  action.begin();
  const button = action.button(
    'legend',
    new DOMRect(1, 1, action.width - 2, 38),
    'Legenda',
    () => {},
    false,
    ui.legend,
  );
  button.dataset.act = 'legend';
  button.ariaExpanded = String(ui.legend);
  button.setAttribute('aria-controls', 'legend');
  action.finish(40);
  if (!ui.legend) return;
  const b = legend;
  b.begin();
  let y = 2;
  const row = (key: string, text: string) => {
    emblem(b, key, 1, y + 1, 18);
    y = b.paragraph(text, 27, y, b.width - 28) + 9;
  };
  row(
    CAT_ICON[0],
    'O número dourado indica prestígio. Ao lado fica o prazo. O anel fica rosa nos últimos 10 segundos.',
  );
  b.text('Dirigíveis e arcos de progresso', 1, y + 13, b.width - 2, atlasTheme.accent, 'bold 12px system-ui');
  G.factions.forEach((f, i) => {
    const x = (i * b.width) / 3;
    b.text('●  ' + f.n, x + 1, y + 32, b.width / 3 - 3, tones[FCLASS[i]], 'bold 12px system-ui');
  });
  y += 43;
  row(
    'compass',
    'Brilhos dourados indicam uma região rica em sinais valiosos. Cada exploração reduz a riqueza.',
  );
  row('camp', 'Um ponto na névoa indica um sinal distante. Aproxime o acampamento ou explore a vizinhança.');
  row('star', 'Estrela · grande objetivo.');
  row('gift', 'Presente · escolha uma recompensa.');
  row('check', 'Marca de verificação · região explorada.');
  row('hourglass', 'Ampulheta · região temporariamente esgotada.');
  b.finish(y);
}

function render() {
  if (!G) return;

  stage?.invalidate();
  renderHeader();
  renderSide();
  renderMap();
  renderCards();
  renderProfile();
  expireRewards();
  document.body.classList.toggle('moving', ui.moving);
  renderLegend();
  if (tut) {
    renderCoach();
    lastStage = tut.i;
  }
}

/* ----- Dicas flutuantes ----- */
type Tip = { title: string; body: string };
function nodeTip(n: Tile): Tip | undefined {
  if (ui.moving)
    return canMoveTo(n)
      ? {
          title: 'Acampar em ' + TERRAIN[n.terrain].n,
          body: sec(moveCost(n)) + ' sem novos envios. Equipes em campo continuam.',
        }
      : undefined;
  const m = visibleM().find((x) => x.node === n.id);
  if (m && !n.known)
    return {
      title: 'Sinal distante',
      body: 'Há algo além da área cartografada. Explore por perto ou mude o acampamento para revelar.',
    };
  if (m) {
    const mine = m.jobs.find((j) => j.f === 0),
      rv = m.jobs.filter((j) => j.f !== 0).sort((a, b) => a.end - b.end)[0];
    const details = [
      CAT[m.c] +
        ' · ' +
        m.points +
        ' de prestígio · ' +
        (m.jobs.length ? 'validade congelada' : 'expira em ' + sec(m.expires - G.t)),
      m.o.map((o) => O[o.k].text).join(' · '),
    ];
    if (rv) details.push(G.factions[rv.f].n + ' conclui em ~' + sec(rv.end - G.t));
    details.push(
      mine
        ? 'Sua equipe conclui em ' + sec(mine.end - G.t) + ' · clique para reforçar ou recolher'
        : inReach(m, 0, true)
          ? 'Clique para montar a equipe'
          : 'Fora de alcance · mude o acampamento',
    );
    return { title: m.n, body: details.join('\n') };
  }
  if (G.herald?.node === n.id)
    return {
      title: 'Grande objetivo a caminho',
      body:
        'Surge em ' +
        sec(G.herald.at - G.ot) +
        '. Só pode ser disputado a até ' +
        num(BAL.bossReach) +
        ' casas do acampamento.',
    };
  if (!n.known) return;
  return {
    title: TERRAIN[n.terrain].n,
    body:
      n.depletedUntil > G.t
        ? 'Região esgotada por ' + sec(n.depletedUntil - G.t) + '.'
        : richTier(n)
          ? 'Região rica, com sinais mais frequentes e valiosos.'
          : n.visits
            ? 'Já explorada. Rende um pouco menos a cada visita.'
            : 'Sem sinais ativos.',
  };
}
function showTip(tip: Tip, x: number, y: number) {
  tooltip.show(tip.title, tip.body, x, y);
}
function hideTip() {
  tooltip?.hide();
}
/* ---------- 5. Telas (modais) ---------- */
let last = performance.now(),
  lastRender = 0,
  pointerDown = false;

let currentSheet: Sheet | undefined,
  revision = 0;
function showModal(type: string, spec?: Sheet) {
  setModal(type);
  currentSheet = spec;
  $('overlay').dataset.screen = type;
  $('overlay').dataset.revision = String(++revision);
  $('overlay').hidden = false;
  hideTip();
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
  const tutorial = {
    id: 'startTut',
    label: seen ? 'Rejogar prólogo' : 'Jogar prólogo →',
    action: () => act('startTut'),
  };
  const start = {
    id: 'start',
    label: seen ? 'Iniciar campanha →' : 'Ir direto à campanha',
    action: () => act('start'),
  };
  showModal('intro', {
    width: 760,
    preview: landscape,
    eyebrow: 'Liga do Horizonte   /   Atlas Vivo',
    title: 'EXPEDITION',
    description:
      'O Vale de Nacre voltou a despertar. Desvende os vestígios dos antigos Cartógrafos e conquiste mais prestígio que a Companhia Âmbar e o Círculo Índigo.',
    fields: [
      {
        id: 'cfg',
        label: 'Campanha',
        value: 'quick',
        options: [
          ['quick', 'Rápida · 4 operações de 2 min'],
          ['standard', 'Base · 5 operações de 5 min'],
          ['long', 'Longa · 6 operações de 10 min'],
          ['stress', 'Intensa · 4 operações de 15 min'],
        ],
      },
      {
        id: 'pace',
        label: 'Ritmo dos sinais',
        value: 'normal',
        options: [
          ['normal', 'Normal'],
          ['slow', 'Mais espaçado'],
          ['fast', 'Frenético'],
        ],
      },
      {
        id: 'ai',
        label: 'Rivais',
        value: 'normal',
        options: [
          ['normal', 'Normais'],
          ['relaxed', 'Mais lentos'],
          ['hard', 'Mais rápidos'],
        ],
      },
      { id: 'seed', label: 'Semente', value: String(scenarioSeed(location.search) ?? Date.now() % 1000000) },
    ],
    footer: 'A semente reproduz o mapa e os primeiros sinais. Suas decisões mudam o que vem depois.',
    actions: seen ? [start, tutorial] : [tutorial, start],
  });
}
function showReady() {
  showModal('ready');
}

function showHelp() {
  showModal('help');
}

function showConfirm() {
  showModal('confirm');
}

function showDraft() {
  const d = draft!,
    sig = sigCounts(),
    s = G.metrics.opStats.at(-1)!;
  const dup = [...new Set(G.pool.filter((r) => r.rank === 1 && r.status === 'free').map((r) => r.id))].filter(
    (id) => G.pool.filter((r) => r.id === id && r.rank === 1 && r.status === 'free').length >= 2,
  );
  const missing =
    d.pack === null
      ? 'Escolha um pacote'
      : d.treasures.length && d.treasure === null
        ? 'Escolha um tesouro'
        : '';
  showModal('draft', {
    width: 920,
    eyebrow: 'Intervalo · operação ' + G.op + ' de ' + G.cfg.ops + ' encerrada',
    title: 'Reorganizar a expedição',
    description:
      'Mapa, pontos e missões em curso continuam na próxima operação. O tempo está parado.\nPrestígio +' +
      s.points +
      ' · Equipes enviadas ' +
      s.sent +
      ' · Placar ' +
      G.factions.map(total).join(' / ') +
      '\nSigilos   ' +
      Object.entries(SIGIL)
        .map(([k, v]) => v.g + ' ' + (sig[k] || 0))
        .join('   '),
    choices: [
      ...d.packs.map((b, i) => ({
        group: 'Escolha um pacote',
        id: 'pack-' + i,
        title: b.n,
        description: [
          b.d,
          ...b.units.map((k) => {
            const r = R[k],
              c = sig[r.s] || 0;
            return (
              r.n +
              ' · ' +
              r.tag +
              ' · ' +
              SIGIL[r.s].g +
              ' ' +
              c +
              ' → ' +
              (c + 1) +
              '\n' +
              r.a.map((a, j) => ATTR[j] + ' ' + a).join(' · ') +
              '\n' +
              r.d +
              (G.pool.some((x) => x.id === k && x.rank === 1) ? ' Duplicata para fusão.' : '')
            );
          }),
          PASS[b.p],
        ].join('\n'),
        selected: d.pack === i,
        action: () => {
          d.pack = i;
          showDraft();
        },
      })),
      ...d.treasures.map((t, i) => ({
        group: 'Escolha um tesouro',
        id: 'treasure-' + i,
        title: t.n,
        description: t.d,
        selected: d.treasure === i,
        action: () => {
          d.treasure = i;
          showDraft();
        },
      })),
      ...(d.fused
        ? []
        : dup.map((id) => ({
            id: 'fuse-' + id,
            group: 'Fusão opcional',
            title: 'Fundir ' + R[id].n,
            description:
              'Dois recursos livres viram um com atributos ×1,8. Você perde uma vaga na reserva e um sigilo.',
            action: () => fuse(id),
          }))),
    ],
    footer: missing,
    actions: [
      {
        id: 'continue',
        label: 'Iniciar operação ' + (G.op + 1) + ' →',
        disabled: !!missing,
        action: () => act('continue'),
      },
    ],
  });
}
function showEnd() {
  const order = G.factions.map((_, i) => i).sort((a, b) => total(G.factions[b]) - total(G.factions[a])),
    rank = rankOf(0),
    M = G.metrics,
    S = G.stats;
  const top = Object.entries(S.uses).sort((a, b) => b[1] - a[1])[0];
  const hi = [
    ['Melhor descoberta', S.best ? `${S.best.n} · +${S.best.points}` : '—'],
    ['Corridas', `${S.racesWon} vencidas · ${S.racesLost} perdidas`],
    ['Recurso mais enviado', top ? `${R[top[0]].n} · ${top[1]} envio${top[1] > 1 ? 's' : ''}` : '—'],
    ['Missões concluídas', `${M.won} de ${M.sent} envios`],
    ['Atlas cartografado', `${G.nodes.filter((n) => n.known).length} de ${G.nodes.length} regiões`],
    ['Mudanças de acampamento', M.relocations],
  ];
  showModal('end', {
    width: 870,
    eyebrow: 'Campanha encerrada · ' + fmt(G.t) + ' de expedição',
    title: rank === 1 ? 'A Liga do Horizonte venceu!' : 'Expedição concluída em ' + rank + 'º lugar',
    description:
      rank === 1 ? 'O atlas de Nacre leva o seu nome.' : G.factions[order[0]].full + ' somou mais prestígio.',
    cards: [
      ...order.map((i) => {
        const f = G.factions[i];
        return {
          title: rankOf(i) + 'º ' + f.full + ' · ' + total(f),
          description: f.points.map((p, k) => CAT[k] + ' ' + p).join(' · '),
        };
      }),
      ...hi.map(([k, v]) => ({ title: String(k), description: String(v) })),
    ],
    actions: [
      { id: 'newgame', label: 'Nova campanha', action: showIntro },
      { id: 'report', label: 'Ver dados do teste', action: showReport },
    ],
  });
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
  showModal('report', {
    width: 880,
    eyebrow: 'Telemetria do teste',
    title: 'Dados da sessão',
    description:
      G.factions.map((f) => f.n + ' ' + total(f)).join(' · ') +
      '\n' +
      fmt(G.t) +
      ' de atividade · semente ' +
      G.initialSeed,
    cards: [
      ...cells.map(([n, v]) => ({ title: String(n), description: String(v) })),
      ...M.opStats.map((s) => ({
        title: 'Operação ' + s.op,
        description:
          fmt(s.seconds) + ' · ' + s.sent + ' envios · +' + s.points + ' · ' + s.pool + ' recursos',
      })),
    ],
    fields: [
      ...survey.map(([k, v]) => ({
        id: 'survey-' + k,
        label: v,
        value: G.survey[k] ?? '',
        options: [
          ['', 'Não avaliado'],
          ['1', '1 · discordo'],
          ['2', '2'],
          ['3', '3'],
          ['4', '4'],
          ['5', '5 · concordo'],
        ],
        change: (value: string) => {
          G.survey[k] = value;
        },
      })),
      {
        id: 'feedback',
        multiline: true,
        label: 'Observações',
        value: G.feedback ?? '',
        change: (value) => {
          G.feedback = value;
        },
      },
    ],
    footer: 'Tempo sem recurso livre aproxima a espera forçada. Nenhum dado é enviado ao servidor.',
    actions: [
      {
        id: 'closeModal',
        label: G.phase === 'end' ? 'Voltar ao resumo' : 'Voltar ao jogo',
        action: () => act('closeModal'),
      },
      { id: 'export', label: 'Exportar JSON', action: exportData },
    ],
  });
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
const nodeSel = (id: number) => `#world [data-node="${id}"]`;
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
          : '#cards [data-unit][data-status="free"]',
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
    allow: () => ['[data-claim]', '[data-opt]', '#world [data-node]', '#cards [data-unit]', '[data-mission]'],
  },
  {
    title: 'Um fragmento do atlas',
    text: () =>
      (tut!.m2!.winner === 0
        ? 'Você venceu a corrida pelo farol. '
        : 'Âmbar levou o farol desta vez: corridas perdidas rendem só um reconhecimento. ') +
      'Algumas descobertas trazem um achado: o marcador dourado guarda uma recompensa à sua escolha.',
    hint: () => (ui.claim ? 'Escolha uma recompensa.' : 'Clique no marcador dourado.'),
    target: () => (ui.claim ? '[data-opt]' : '#world [data-claim]'),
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
  render();
  centerMap();
  showReady();
}
function startTutorial(cfg: Configuration) {
  beginPrologue(cfg);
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
let guidedTarget: Element | undefined;
function renderCoach() {
  const s = TUT[tut!.i],
    el = $('coach'),
    get = (v: string | (() => string)) => (typeof v === 'function' ? v() : v);
  el.hidden = false;
  if (lastStage !== tut!.i) el.scrollTop = 0;
  teach(
    coach,
    {
      title: s.title,
      step: 'PRÓLOGO · ' + (tut!.i + 1) + '/' + TUT.length,
      body: get(s.text),
      progress: (tut!.i + 1) / TUT.length,
      hint: s.hint ? get(s.hint) : undefined,
      skip: 'Pular prólogo',
      onSkip: () => act('tutSkip'),
      next: s.button ? 'Iniciar campanha →' : undefined,
      onNext: () => act('tutEnd'),
    },
    shortScreen() || innerWidth <= 720,
  );
  document.querySelectorAll('.tut-target').forEach((x) => x.classList.remove('tut-target'));
  const sel = s.target && s.target();
  const targets = sel ? [...document.querySelectorAll<HTMLElement>(sel)] : [];
  targets.forEach((x) => x.classList.add('tut-target'));
  const target = targets[0];
  if (target && target !== guidedTarget) {
    if (target.closest('#mission-actions')) $('side').scrollTop = $('side').scrollHeight;
    else target.scrollIntoView({ block: target.closest('#world') ? 'center' : 'nearest', inline: 'center' });
  }
  guidedTarget = target;
  el.classList.remove('coach-top');
  if (!shortScreen() && target?.closest('#world')) {
    const b = target.getBoundingClientRect(),
      r = el.getBoundingClientRect();
    if (b.bottom > r.top - 6 && b.right > r.left - 6 && b.left < r.right + 6) el.classList.add('coach-top');
  }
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
    case 'closeProfile': {
      const source = ui.profile;
      ui.profile = null;
      render();
      document.querySelector<HTMLElement>('[data-info="' + source + '"]')?.focus({ preventScroll: true });
      break;
    }
    case 'tutSkip':
    case 'tutEnd':
      if (tut) tutorialEnd();
      break;
  }
}

// Um único ouvinte delegado: nenhum controle se perde quando a tela é atualizada.
document.addEventListener('click', (e) => {
  const t = (e.target as HTMLInputElement).closest<HTMLElement>(
    '[data-act],[data-opt],[data-unpick],[data-info],[data-unit],[data-claim],[data-mission],[data-node]',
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
  if (modalType || G.phase !== 'play') return;
  if (d.opt !== undefined) return resolveClaim(Number(d.claimid), +d.opt);
  if (d.unpick !== undefined) {
    ui.chosen = ui.chosen.filter((x) => x !== Number(d.unpick));
    return render();
  }
  if (d.info !== undefined) {
    if (ui.profile === +d.info) return act('closeProfile');
    ui.profile = +d.info;
    render();
    $('profile').scrollTop = 0;
    $('profile').querySelector<HTMLElement>('[data-act=closeProfile]')?.focus({ preventScroll: true });
    return;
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
  if (d.node !== undefined) atlas.select(+d.node);
});
document.addEventListener('keydown', (e) => {
  if (['INPUT', 'SELECT', 'TEXTAREA'].includes((e.target as HTMLInputElement).tagName)) return;
  if (modalType) {
    if (e.key === 'Escape' && ['help', 'report', 'confirm'].includes(modalType)) act('closeModal');
    return;
  }
  if (!G) return;
  if ((e.target as HTMLElement).matches('button:focus-visible') && ['Enter', ' '].includes(e.key)) return;
  if (e.key === 'Escape' && ui.profile !== null) return act('closeProfile');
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
    if (ui.moving) ui.moving = false;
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
      '[data-tip],#world [data-claim],#world [data-node],#cards [data-unit]',
    );
  const tip = t && targetTip(t);
  if (tip) showTip(tip, e.clientX, e.clientY);
  else hideTip();
});
function targetTip(t: HTMLElement): Tip | undefined {
  const d = t.dataset;
  if (d.tip) return { title: 'Atlas Vivo', body: d.tip };
  if (d.claim) {
    const c = G.claims.find((x) => x.id === Number(d.claim));
    if (c) return { title: c.title, body: c.from + '\nClique para escolher a recompensa' };
  }
  if (d.node !== undefined) return nodeTip(node(+d.node));
  if (d.unit) {
    const r = unitById(+d.unit);
    if (r) return unitTip(r);
  }
}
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
  notice(entry) {
    notices.push(entry.msg, tones[entry.type] ?? atlasTheme.text, 6500);
  },
  reward(entry) {
    rewards.push({ ...entry, until: performance.now() + 2600 });
  },
  clearFeedback() {
    notices.clear();
    statusLine.clear();
    rewards = [];
    nextExpiry = Infinity;
  },
  beep,
  render,
  centerMap,
  showEnd,
  showDraft,
  hideModal,
});
const atlas = atlasView(
  glyph,
  () => rewards,
  () => !paused && !modalType && G.phase === 'play' && (!tut || tut.i === 6),
  (id) => {
    const target = document.querySelector(nodeSel(id));
    if (!modalType && G.phase === 'play' && (!tut || (target && tutAllows(target)))) {
      selectNode(id);
      if (tut) render();
    }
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
const coach = new Board($('lesson'), atlasTheme);
const legend = new Board($('legend-content'), atlasTheme);
const legendAction = new Board($('legend-action'), atlasTheme);
bindFrame(document.body, { fill: '#0b1418' });
bindFrame($('mapwrap'), { fill: '#112026', border: '#f1d58d29', radius: 16, clip: true });
bindFrame($('map'), {
  scroll: [
    { label: 'Atlas de exploração · horizontal', color: atlasTheme.accent, horizontal: true },
    { label: 'Atlas de exploração · vertical', color: atlasTheme.accent },
  ],
});
bindFrame($('legendBtn'), { layer: 2 });
bindFrame($('messages'), { layer: 3 });
bindFrame($('legend'), {
  fill: '#0d181dfa',
  border: '#40585f',
  radius: 12,
  scroll: { label: 'Legenda do atlas', color: atlasTheme.accent },
  layer: 4,
});
bindFrame($('profile'), {
  fill: ['#213a3e', '#122227'],
  border: '#8c998080',
  radius: 14,
  scroll: { label: 'Ficha individual', color: atlasTheme.accent },
  layer: 8,
});
bindFrame($('coach'), {
  fill: ['#253b3af7', '#101e23fa'],
  border: '#b69d64',
  radius: 14,
  scroll: { label: 'Instruções do prólogo', color: atlasTheme.accent },
  layer: 6,
});
bindFrame($('side'), {
  fill: ['#18292f', '#111e24'],
  border: '#2f444c',
  radius: 16,
  scroll: { label: 'Painel da expedição', color: atlasTheme.accent },
  layer: 7,
});
bindFrame($('cards'), {
  scroll: { label: 'Recursos da expedição', color: atlasTheme.accent, horizontal: true },
});
const toolbar = new Toolbar($('top'), atlasTheme, glyph);
const teamBoard = new Board($('team'), atlasTheme),
  profileBoard = new Board($('unit-sheet'), atlasTheme),
  summaryBoard = new Board($('overview'), atlasTheme),
  missionBoard = new Board($('mission-panel'), atlasTheme),
  missionActions = new Board($('mission-actions'), atlasTheme);
bindFrame(missionActions.host, { pin: 'bottom', fill: '#122329', layer: 1 });
atlas.resize = () => {
  notices.reflow();
  statusLine.reflow();
  hideTip();
  guidedTarget = undefined;
  if (G) {
    render();
    centerMap();
  }
};
atlas.dialogs = {
  theme: atlasTheme,
  read(id) {
    if (currentSheet) return currentSheet;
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
const notices = new Notices(
  $('toasts'),
  fx.timeline,
  () => stage?.invalidate(),
  3,
  (r) => {
    if (tut || ui.legend || ui.profile !== null || $('side').classList.contains('open')) return false;
    const map = $('mapwrap').getBoundingClientRect();
    return r.top >= map.top + 8 && r.bottom <= map.bottom - 16;
  },
);
const statusLine = new Notices($('notice'), fx.timeline, () => stage?.invalidate(), 1);
const disposeAtlas = atlas.dispose;
atlas.dispose = () => {
  disposeAtlas?.();
  notices.dispose();
  statusLine.dispose();
  SFX.dispose();
};
const tooltip = new Tooltip(atlasTheme, () => stage?.invalidateUI());
atlas.widgets = () => tooltip.items();
window.addEventListener('scroll', hideTip, true);

document.addEventListener('focusin', (e) => {
  if (modalType || !G || !(e.target instanceof HTMLElement) || !e.target.matches(':focus-visible')) return;
  const tip = targetTip(e.target);
  if (tip) {
    const box = e.target.getBoundingClientRect();
    showTip(tip, box.left, box.bottom);
  }
});
document.addEventListener('focusout', hideTip);
showIntro();
const stage = mount(atlas, {
  onFrame: frame,
  resetClock: () => {
    last = performance.now();
  },
});
