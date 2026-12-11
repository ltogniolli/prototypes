import { workshopView } from './scene';
import { mount } from '../../engine/stage';
import { elapsedSeconds } from '../../engine/clock';
import { createWorkshop } from './simulation.ts';
import { MUTATIONS, MUT_NAMES, EVENTS, RIVALS, SEASON, FERM_T, GAS_T } from './catalog.ts';
const workshop = workshopView(() => state);
/* ============================================================================
   WEB AUDIO API (Sons sintéticos sutis)
   ============================================================================ */
const SFX = {
  ctx: null,
  enabled: true,
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  play(kind) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.connect(g);
    g.connect(this.ctx.destination);

    if (kind === 'click') {
      o.type = 'triangle';
      o.frequency.setValueAtTime(340, t);
      o.frequency.exponentialRampToValueAtTime(140, t + 0.05);
      g.gain.setValueAtTime(0.08, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
      o.start(t);
      o.stop(t + 0.06);
    } else if (kind === 'tube') {
      o.type = 'sine';
      o.frequency.setValueAtTime(220, t);
      o.frequency.exponentialRampToValueAtTime(520, t + 0.14);
      g.gain.setValueAtTime(0.08, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      o.start(t);
      o.stop(t + 0.17);
    } else if (kind === 'fire') {
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(110, t);
      o.frequency.exponentialRampToValueAtTime(240, t + 0.16);
      g.gain.setValueAtTime(0.07, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      o.start(t);
      o.stop(t + 0.19);
    } else if (kind === 'done') {
      o.type = 'sine';
      o.frequency.setValueAtTime(520, t);
      o.frequency.setValueAtTime(720, t + 0.07);
      g.gain.setValueAtTime(0.09, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      o.start(t);
      o.stop(t + 0.21);
    } else if (kind === 'cash') {
      o.type = 'sine';
      o.frequency.setValueAtTime(840, t);
      o.frequency.setValueAtTime(1260, t + 0.06);
      g.gain.setValueAtTime(0.11, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      o.start(t);
      o.stop(t + 0.29);
    } else if (kind === 'rival') {
      o.type = 'square';
      o.frequency.setValueAtTime(210, t);
      o.frequency.setValueAtTime(155, t + 0.09);
      g.gain.setValueAtTime(0.06, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
      o.start(t);
      o.stop(t + 0.2);
    } else if (kind === 'burst') {
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(170, t);
      o.frequency.exponentialRampToValueAtTime(42, t + 0.3);
      g.gain.setValueAtTime(0.13, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
      o.start(t);
      o.stop(t + 0.33);
    } else if (kind === 'disc') {
      o.type = 'triangle';
      o.frequency.setValueAtTime(440, t);
      o.frequency.setValueAtTime(660, t + 0.09);
      o.frequency.setValueAtTime(990, t + 0.18);
      g.gain.setValueAtTime(0.1, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      o.start(t);
      o.stop(t + 0.39);
    }
  },
};

/* ============================================================================
   DADOS DO JOGO (v3)
   Escala única de zonas (pedidos, manômetros e etiquetas usam os mesmos nomes):
     Temperatura:   ≤-4 Congelante | -3..-2 Gelado | -1 Fresco | 0 Neutro | 1 Morno | 2..3 Quente | ≥4 Escaldante
     Pressão:       0 Liso | 1..2 Suave | 3..4 Gaseificado | 5 Espumante | ≥6 Extremo
     Concentração:  0..1 Leve | 2..3 Forte | 4..5 Extrato | ≥6 Saturado
     Instabilidade: 0..2 Seguro | 3..5 Arriscado | ≥6 Perigoso
   ============================================================================ */
const GAUGES = [
  { k: 'temp', lbl: 'Temperatura', min: -6, max: 6, sMin: -3, sMax: 3, col: '#ff944d' },
  { k: 'press', lbl: 'Pressão', min: 0, max: 8, sMin: 0, sMax: 5, col: '#5ca9ff' },
  { k: 'conc', lbl: 'Concentração', min: 0, max: 8, sMin: 0, sMax: 5, col: '#b77cff' },
  { k: 'instab', lbl: 'Instabilidade', min: 0, max: 8, sMin: 0, sMax: 5, col: '#e63956' },
];

const TUT_LABELS = {
  1: 'Etapa 1/8',
  2: 'Etapa 2/8',
  3: 'Etapa 2/8',
  4: 'Etapa 3/8',
  5: 'Etapa 4/8',
  6: 'Etapa 5/8',
  7: 'Etapa 5/8',
  8: 'Etapa 6/8',
  9: 'Etapa 7/8',
  10: 'Etapa 7/8',
  11: 'Etapa 7/8',
  12: 'Etapa 8/8',
  13: 'Concluído',
};

/* Ícones em traço (24×24, stroke = currentColor) */
const ICONS = {
  flame:
    '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.5.3 1.5 1 2.3 2 2.5C10.5 8.5 11 5.5 12 3z"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M10 4.8l2 2 2-2M10 19.2l2-2 2 2"/>',
  wind: '<path d="M3 8h9a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
  drop: '<path d="M12 3.5c3 4 6 7 6 10.5a6 6 0 0 1-12 0c0-3.5 3-6.5 6-10.5z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>',
  rotor:
    '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2"/><path d="M12 3.5v3M20.5 12h-3M12 20.5v-3M3.5 12h3"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19l8-8"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
  cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  gear: '<circle cx="12" cy="12" r="6.2"/><circle cx="12" cy="12" r="2.4"/><path d="M12 2.6v3.2M12 18.2v3.2M2.6 12h3.2M18.2 12h3.2M5.4 5.4l2.2 2.2M16.4 16.4l2.2 2.2M18.6 5.4l-2.2 2.2M7.6 16.4l-2.2 2.2"/>',
  tube: '<path d="M9 3h6M10 3v13a2 2 0 0 0 4 0V3"/><path d="M10 11h4"/>',
  cocktail: '<path d="M5 4h14l-7 8zM12 12v7M8.5 19.5h7"/>',
  glass: '<path d="M7 3h10c0 5-2 8-5 8S7 8 7 3zM12 11v8M8.5 19.5h7"/>',
  anchor: '<circle cx="12" cy="5" r="2"/><path d="M12 7v13M8 10.5h8M5 14a7 7 0 0 0 14 0"/>',
  train:
    '<rect x="6" y="3.5" width="12" height="12.5" rx="2.5"/><path d="M6 10h12M9.2 13h.1M14.8 13h.1M9 16l-2 4.5M15 16l2 4.5M7.8 18.6h8.4"/>',
  candle:
    '<path d="M12 3c1.2 1.4 1.8 2.4 1.8 3.4a1.8 1.8 0 0 1-3.6 0C10.2 5.4 10.8 4.4 12 3z"/><rect x="9.5" y="10" width="5" height="10" rx="1"/><path d="M12 8.2V10M7 20.5h10"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  cake: '<path d="M4 20h16M6 20v-6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6M6 16c2 1.5 4-1.5 6 0s4-1.5 6 0M12 12V9.5"/><path d="M12 5.5c.8.9 1.1 1.5 1.1 2a1.1 1.1 0 0 1-2.2 0c0-.5.3-1.1 1.1-2z"/>',
  crystal: '<path d="M12 3l6 6-6 12-6-12z"/><path d="M6 9h12M12 3l-2.5 6 2.5 12 2.5-12z"/>',
  candy: '<circle cx="12" cy="12" r="4.5"/><path d="M7.8 10.3L3.5 8v8l4.3-2.3M16.2 10.3L20.5 8v8l-4.3-2.3"/>',
  bubbles:
    '<circle cx="8" cy="15" r="3.5"/><circle cx="16" cy="13" r="2.5"/><circle cx="12" cy="6.5" r="2"/>',
  hazard: '<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.2v.2"/>',
  burst:
    '<path d="M12 2.5l2 5.2 5-2.4-2.4 5 5.2 2-5.2 2 2.4 5-5-2.4-2 5.2-2-5.2-5 2.4 2.4-5-5.2-2 5.2-2-2.4-5 5 2.4z"/>',
  bolt: '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',
  mask: '<path d="M3 9c3-1.5 6-1.5 9 .5 3-2 6-2 9-.5 0 4-2 7-5 7-2 0-3-1.5-4-3-1 1.5-2 3-4 3-3 0-5-3-5-7z"/><circle cx="8" cy="11.5" r="1.3"/><circle cx="16" cy="11.5" r="1.3"/>',
  cycle: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
  barrel: '<path d="M7 3.5h10c2 5.5 2 11.5 0 17H7c-2-5.5-2-11.5 0-17z"/><path d="M5.7 9h12.6M5.7 15h12.6"/>',
  trophy:
    '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20.5h7M10 17h4"/>',
  scales: '<path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 6a2.7 2.7 0 0 0 5 0zM19 8l-2.5 6a2.7 2.7 0 0 0 5 0z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5V5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8"/>',
  shield:
    '<path d="M12 3l7.5 3v5.5c0 4.5-3 8-7.5 9.5-4.5-1.5-7.5-5-7.5-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  star: '<path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.4l6-.8z"/>',
  canister: '<rect x="6" y="8" width="12" height="13" rx="3"/><path d="M9.5 8V5.5h5V8M12 3v2.5M9.5 13.5h5"/>',
  clipboard:
    '<rect x="5" y="4.5" width="14" height="16.5" rx="2"/><path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 14h7M8.5 18h4"/>',
  bottle:
    '<path d="M10 2.5h4M10.5 2.5V7L8 10.5V20a1.5 1.5 0 0 0 1.5 1.5h5A1.5 1.5 0 0 0 16 20v-9.5L13.5 7V2.5M8 14h8"/>',
  book: '<path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5zM12 6v13"/>',
  sparkle:
    '<path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  pause: '<path d="M8.5 5v14M15.5 5v14"/>',
  sound: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
  mute: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9.5l5 5M21 9.5l-5 5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  coin: '<circle cx="12" cy="12" r="8.5"/><path d="M14.5 9a3.5 3.5 0 1 0 0 6M12 6v12"/>',
};

/* Renderização incremental: elementos persistentes por chave */
const orderEls = new Map();
const modEls = new Map();
const $ = (id) => document.getElementById(id);
const DYN = (v) => '\u0001' + v + '\u0002'; // valor contínuo: não entra na assinatura do bloco

/* Recorde entre partidas (localStorage quando disponível; senão, só nesta sessão) */
const REC_KEY = 'fabrica-de-tonicos:recorde';

/* ============================================================================
   TUTORIAL UNIFICADO DE 13 PASSOS BLINDADOS ("NOTAS DO MESTRE VALDEMAR")
   ============================================================================ */
const {
  state,
  record,
  resetModules,
  hasRelic,
  simLine,
  beginRealGame,
  isModuleAllowedInTut,
  canFireLineInTut,
  canStoreLineInTut,
  canDeliverLineInTut,
  canTrashLineInTut,
  spawnOrder,
  checkReqPill,
  matchesOrder,
  calcPrice,
  selectLine,
  addModule,
  removeMod,
  clearLine,
  fireLine,
  storeLineBatch,
  trashLineBatch,
  deliverLineToOrder,
  deliverShelfToOrder,
  quickDeliverLine,
  quickDeliverShelf,
  selectShelfBottle,
  pourBottle,
  trashBottle,
  pickDraft,
  resetLines,
  isFermenting,
  tutOrder,
  tutFreshBench,
  draftPool,
  shopCosts,
  buyReroll,
  buySecond,
  buyShelf,
  quoteBatch,
  getOrderPreview,
  findDeliverSource,
  rentFor,
  newStats,
  sellToVesper,
  deadlineInfo,
  stepGame,
  continueEndless,
} = createWorkshop({
  icon: ico,
  effects: {
    sound: (kind) => SFX.play(kind),
    transfer: workshop.transfer,
    renderAll,
    renderHUD,
    renderDraft,
    renderFast,
    toast,
    floatCash,
    saveRecord,
    enterTutStep,
    tutCheckPivotDone,
    marketOpened() {
      clearSpotlights();
      ['modal-gameover', 'modal-pause', 'modal-confirm', 'modal-victory', 'modal-draft'].forEach((id) =>
        $(id).classList.add('hidden'),
      );
      $('tut-backdrop').classList.add('hidden');
      $('tut-card').classList.add('hidden');
      $('practice-banner').classList.add('hidden');
      SFX.init();
    },
    gameOver() {
      $('go-sub').textContent = `O faturamento do Turno ${state.day} não cobriu o aluguel.`;
      $('go-summary').innerHTML = turnSummaryHtml(false) + runSummaryHtml();
      $('modal-gameover').classList.remove('hidden');
    },
    victory() {
      $('vic-summary').innerHTML = turnSummaryHtml(true) + runSummaryHtml();
      $('modal-victory').classList.remove('hidden');
      renderHUD();
    },
    victoryClosed: () => $('modal-victory').classList.add('hidden'),
    draftVisible: (visible) => $('modal-draft').classList.toggle('hidden', !visible),
    practiceProgress: (count) => {
      $('practice-counter').textContent = `Prática: ${count}/3 pedidos entregues`;
    },
  },
});

function startTutorial() {
  $('modal-start').classList.add('hidden');
  SFX.init();
  resetModules();
  state.mode = 'tutorial';
  state.paused = true;
  state.tutStep = 1;
  state.tutStealDone = false;
  state.tutTaskDeliver = false;
  state.tutTaskStore = false;
  state.orders = [];
  state.shelf = [null, null, null, null];
  state.selectedShelfIdx = null;
  state.cash = 0;
  state.turnCash = 0;
  state.goalHit = false;
  state.relics = [];
  state.discovered = {};
  state.feed = [];
  state.event = EVENTS[0];
  state.stats = newStats();
  state.vesper = { next: 20, offer: null };
  state.activeLine = 0;
  resetLines();
  enterTutStep(1);
}

function enterTutStep(step) {
  state.tutStep = step;
  clearSpotlights();
  $('tut-backdrop').classList.remove('hidden');
  $('tut-checklist').classList.add('hidden');
  const lbl = TUT_LABELS[step];

  if (step === 1) {
    state.paused = true;
    state.orders = [tutOrder('clube')];
    SFX.play('tube');
    spotEl('panel-orders', 'view');
    showTutCard(
      '📜 NOTAS DO MESTRE VALDEMAR',
      'Bem-vindo à <b>Oficina Valdemar</b>, aprendiz. As caldeiras, serpentinas e tubos pneumáticos agora são seus — e três rivais já disputam nossos contratos. O primeiro pedido acabou de chegar no <b>Quadro Pneumático</b>: o <b>Clube do Cais</b> quer um tônico <b>Gelado</b> e <b>Gaseificado</b>.',
      lbl,
      'Começar',
      'pos-center',
      true,
    );
  } else if (step === 2) {
    state.paused = true;
    state.activeLine = 0;
    spotEl('panel-orders', 'view');
    spotEl('panel-bench', 'act');
    showTutCard(
      '⚙️ MONTAR A LINHA A',
      'Na <b>Linha A</b>, acople a <b>Serpentina de Gelo</b> e o <b>Injetor de Gás</b> (clique ou teclas <b>2</b> e <b>3</b>). Repare: o líquido no tubo muda de cor, os manômetros mostram os <b>alvos do pedido</b> e as etiquetas do Clube ficam <b>tracejadas em azul</b> quando o plano vai atender. Depois clique em <b>Iniciar Produção</b> (ou <b>Espaço</b>).',
      lbl,
      null,
      'pos-rcol',
      false,
    );
  } else if (step === 3) {
    state.paused = false;
    spotEl('panel-orders', 'view');
    spotEl('panel-bench', 'view');
    showTutCard(
      '🔥 PRODUZINDO',
      'A <b>Linha A</b> está trabalhando. Módulos em uso ficam travados e passam por uma breve recuperação depois de cada lote.',
      lbl,
      null,
      'pos-rcol',
      false,
    );
  } else if (step === 4) {
    state.paused = true;
    spotEl('panel-orders', 'act');
    spotEl('panel-bench', 'act');
    showTutCard(
      '🍾 ENTREGAR O PRIMEIRO LOTE',
      'Lote pronto! As etiquetas do <b>Clube do Cais</b> ficaram <b>verdes</b>: clique no pedido (ou em <b>Entregar</b>, tecla <b>E</b>) para fechar a venda.',
      lbl,
      null,
      'pos-rcol',
      false,
    );
  } else if (step === 5) {
    state.paused = true;
    tutFreshBench();
    state.activeLine = 0;
    state.orders = [
      tutOrder('bar', { rival: RIVALS[0], rivProg: 18, rivMax: 100, tutSteal: true }),
      tutOrder('confeitaria'),
    ];
    SFX.play('tube');
    spotEl('panel-orders', 'view');
    spotEl('panel-bench', 'act');
    showTutCard(
      '⚙️ DUAS LINHAS, DOIS PEDIDOS',
      'Chegaram juntos: <b>Bar do Vapor</b> (Gelado + Gaseificado — a rival <b>Ferro & Vapor</b> já está de olho) e <b>Confeitaria Central</b> (Quente + Extrato). Comece pela <b>Linha A</b>: acople <b>Caldeira</b>, <b>Redutor</b> e <b>Infusor</b> e clique em <b>Iniciar Produção</b>.',
      lbl,
      null,
      'pos-rcol',
      false,
    );
  } else if (step === 6) {
    state.paused = true;
    state.activeLine = 1;
    spotEl('panel-orders', 'view');
    spotEl('panel-bench', 'act');
    showTutCard(
      '❄️ AGORA A LINHA B',
      'A Linha A ficou engatilhada — e Caldeira, Redutor e Infusor estão presos nela: <b>cada módulo serve uma linha por vez</b>. Na <b>Linha B</b> (a tecla <b>Tab</b> troca de linha), acople <b>Serpentina</b> e <b>Injetor</b> para o Bar do Vapor e clique em <b>Iniciar Produção</b>.',
      lbl,
      null,
      'pos-rcol',
      false,
    );
  } else if (step === 7) {
    state.paused = false;
    state.tutStealDone = false;
    state.lines[0].status = 'running';
    state.lines[1].status = 'running';
    spotEl('panel-orders', 'view');
    spotEl('panel-bench', 'view');
    showTutCard(
      '⚔️ CORRIDA DE MERCADO',
      'As duas linhas trabalham ao mesmo tempo. Fique de olho no <b>prazo vermelho</b> do pedido: quando ele esvazia, a rival leva. Cada rival tem um jeito — a <b>Ferro & Vapor</b> acelera justamente quando suas duas linhas estão ocupadas.',
      lbl,
      null,
      'pos-rcol',
      false,
    );
  } else if (step === 8) {
    state.paused = true;
    state.orders = state.orders.filter((o) => !o.tutSteal);
    state.tutTaskDeliver = false;
    state.tutTaskStore = false;
    spotEl('panel-orders', 'act');
    spotEl('panel-bench', 'act');
    spotEl('panel-shelf', 'view');
    showTutCard(
      '🍾 PIVÔ COMERCIAL',
      'A <b>Ferro & Vapor</b> entregou antes e levou o pedido do Bar. Acontece — mas nenhum lote se perde:',
      lbl,
      null,
      'pos-lcol-bottom',
      false,
    );
  } else if (step === 9) {
    state.paused = true;
    tutFreshBench();
    state.activeLine = 1;
    state.orders = [tutOrder('expedicao')];
    SFX.play('tube');
    spotEl('panel-orders', 'view');
    spotEl('panel-bench', 'act');
    spotEl('panel-shelf', 'act');
    showTutCard(
      '♻️ REPROCESSAR',
      'A <b>Expedição Polar</b> só aceita tônico <b>Cristalizado</b> — veja o alvo <b>Congelante</b> no manômetro. O lote órfão já está Gelado: <b>reprocessado</b>, ele vira a base do próximo lote e os efeitos se somam.',
      lbl,
      null,
      'pos-lcol-bottom',
      false,
    );
  } else if (step === 10) {
    state.paused = false;
    spotEl('panel-orders', 'view');
    spotEl('panel-bench', 'view');
    showTutCard(
      '♻️ REPROCESSANDO',
      'Os manômetros partiram dos valores da garrafa e a Serpentina levou o lote a <b>Congelante</b>. O selo <b>Reação Inédita</b> avisa quando um plano vai gerar uma mutação.',
      lbl,
      null,
      'pos-lcol-bottom',
      false,
    );
  } else if (step === 11) {
    state.paused = true;
    spotEl('panel-orders', 'act');
    spotEl('panel-bench', 'act');
    showTutCard(
      '❄️ CRISTALIZADO!',
      'Mutações nascem quando um manômetro cruza um extremo — e valem mais. Entregue à <b>Expedição Polar</b>. As pistas das outras quatro estão no <b>Caderno de Reações</b>.',
      lbl,
      null,
      'pos-lcol-bottom',
      false,
    );
  } else if (step === 12) {
    state.paused = true;
    showTutCard(
      '📜 ÚLTIMAS NOTAS',
      '<b>Prateleira Viva:</b> garrafas guardadas continuam reagindo — o gás escapa aos poucos e <b>Extratos</b> não gelados fermentam (<b>Fermentado</b> → <b>Safra Rara</b> → azedo). A <b>Madame Vesper</b> às vezes oferece um trocado por garrafas paradas.<br><br><b>Instabilidade:</b> lote <b>Arriscado</b> sofre desconto em clientes comuns e deixa a purga da linha mais longa. O <b>Éter Acelerador</b> corta o tempo, mas agita o lote.<br><br><b>A ordem importa:</b> alguns módulos reagem ao estado do lote — o Injetor de Gás fica instável em lote Quente.<br><br><b>Atalhos:</b> 1–7 módulos • Tab troca de linha • Espaço inicia • E entrega • G guarda • P pausa.<br><br>Agora pratique: entregue 3 pedidos por conta própria.',
      lbl,
      'Começar prática',
      'pos-center',
      true,
    );
  } else if (step === 13) {
    state.mode = 'tutorial';
    state.paused = true;
    $('practice-banner').classList.add('hidden');
    showTutCard(
      '🏆 OFICINA PRONTA!',
      `Excelente trabalho, aprendiz! Agora é para valer: ao fim de cada turno o senhorio cobra o <b>aluguel</b>. Se o <b>faturamento do turno</b> não cobrir, é despejo. O que você faturar acima do aluguel vira <b>caixa</b> para o Mercado do Cais. Pague os <b>${SEASON} aluguéis</b> da temporada e a escritura da oficina é sua.`,
      lbl,
      'Abrir para o Turno 1',
      'pos-center',
      true,
    );
  }

  renderAll();
}

function onTutNextClick() {
  if (state.tutStep === 1) enterTutStep(2);
  else if (state.tutStep === 12) startPractice();
  else if (state.tutStep === 13) beginRealGame(true);
}

function showTutCard(title, html, stepTxt, btnTxt, posClass, btnEnabled) {
  const card = document.getElementById('tut-card');
  card.className = `tut-card ${posClass}`;
  document.getElementById('tut-title').textContent = title.replace(/^[^\p{L}]+/u, '');
  document.getElementById('tut-text').innerHTML = html;
  document.getElementById('tut-step-ind').textContent = stepTxt;
  const btn = document.getElementById('tut-next-btn');
  if (btnTxt) {
    btn.style.display = 'inline-block';
    btn.textContent = btnTxt;
    btn.disabled = !btnEnabled;
  } else {
    btn.style.display = 'none';
  }
}

function spotEl(id, mode) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add(mode === 'act' ? 'tut-spot-act' : 'tut-spot-view');
    el.setAttribute('data-ui-raised', '');
  }
}

function clearSpotlights() {
  document.querySelectorAll('.tut-spot-view, .tut-spot-act').forEach((el) => {
    el.classList.remove('tut-spot-view', 'tut-spot-act');
    el.removeAttribute('data-ui-raised');
  });
}

function skipTutorialToRealGame() {
  clearSpotlights();
  document.getElementById('modal-start').classList.add('hidden');
  document.getElementById('modal-gameover').classList.add('hidden');
  document.getElementById('tut-backdrop').classList.add('hidden');
  document.getElementById('tut-card').classList.add('hidden');
  document.getElementById('practice-banner').classList.add('hidden');
  beginRealGame();
}

function restartToMenu() {
  clearSpotlights();
  [
    'modal-manual',
    'modal-relics',
    'modal-gameover',
    'modal-draft',
    'modal-pause',
    'modal-confirm',
    'modal-victory',
  ].forEach((id) => $(id).classList.add('hidden'));
  $('tut-backdrop').classList.add('hidden');
  $('tut-card').classList.add('hidden');
  $('practice-banner').classList.add('hidden');
  state.mode = 'menu';
  state.paused = true;
  renderRecord();
  $('modal-start').classList.remove('hidden');
}

/* ============================================================================
   LOOP EM TEMPO REAL (10Hz)
   ============================================================================ */
let lastTs = Date.now();

/* ============================================================================
   RENDERIZAÇÃO
   ============================================================================ */
function renderAll() {
  renderHUD();
  renderOrders();
  renderLines();
  renderGauges();
  renderModules();
  renderShelf();
  renderTutChecklist();
  renderFast();
}

function renderFast() {
  const m = Math.floor(state.timeLeft / 60),
    s = Math.floor(state.timeLeft % 60);
  const tEl = $('hud-timer');
  tEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  tEl.classList.toggle('urgent', state.mode === 'real' && state.timeLeft <= 15);

  state.lines.forEach((l) => {
    const liq = $(`pl-${l.id}`),
      tm = $(`lt-${l.id}`);
    if (l.status === 'running') {
      if (liq) liq.style.width = `${Math.min(100, (l.prog / l.dur) * 100)}%`;
      if (tm) tm.textContent = `${Math.max(0, l.dur - l.prog).toFixed(1)}s`;
    } else if (l.status === 'draining') {
      if (liq) liq.style.width = `${Math.max(0, (l.drainLeft / l.drainMax) * 100)}%`;
      if (tm) tm.textContent = `Drenando ${l.drainLeft.toFixed(1)}s`;
    }
  });

  state.modules.forEach((mod) => {
    if (mod.cdLeft <= 0) return;
    const sw = $(`mcd-${mod.id}`),
      tx = $(`mcdt-${mod.id}`);
    if (sw) sw.style.width = `${(mod.cdLeft / mod.cdMax) * 100}%`;
    if (tx) tx.textContent = `Rec. ${mod.cdLeft.toFixed(1)}s`;
  });

  state.orders.forEach((o) => {
    const u = $(`ou-${o.id}`),
      rs = $(`ors-${o.id}`),
      q = $(`oq-${o.id}`);
    const dl = deadlineInfo(o);
    if (u) u.style.width = `${dl.frac * 100}%`;
    if (rs) rs.textContent = dl.txt;
    const el = orderEls.get(o.id);
    if (q && el && el.__quote) {
      const b = quoteBatch(el.__quote);
      if (b) q.textContent = (el.__quote.kind === 'plan' ? '≈ ₡ ' : '+₡ ') + calcPrice(b, o);
    }
  });

  const offer = state.vesper.offer;
  state.shelf.forEach((b, i) => {
    if (!b) return;
    const bar = $(`sf-${i}`),
      gas = $(`sg-${i}`),
      sv = $(`sv-${i}`);
    if (bar && isFermenting(b))
      bar.style.width = `${Math.min(100, (b.fermProg / FERM_T[Math.min(2, b.fermStage)]) * 100)}%`;
    if (gas) gas.style.width = `${Math.max(0, (1 - b.gasProg / GAS_T) * 100)}%`;
    if (sv && offer && offer.id === b.id) sv.style.width = `${Math.max(0, (offer.left / offer.max) * 100)}%`;
  });
}

function renderHUD() {
  const real = state.mode === 'real';
  $('hud-day').textContent = real
    ? state.endless
      ? `Turno ${state.day} · livre`
      : `Turno ${state.day}/${SEASON}`
    : state.mode === 'practice'
      ? 'Prática'
      : 'Tutorial';
  $('hud-cash').textContent = `₡ ${state.cash}`;
  $('hud-turn').textContent = real ? `₡ ${state.turnCash}` : '—';
  $('hud-goal').textContent = real ? `/ ₡ ${state.goal}` : '';
  const hit = real && state.turnCash >= state.goal;
  $('hud-goal-fill').style.width = `${real ? Math.min(100, (state.turnCash / state.goal) * 100) : 0}%`;
  $('hud-goal-chip').classList.toggle('hit', hit);
  $('hud-goal-lbl').textContent = hit ? 'Aluguel garantido ✓' : 'Faturamento / Aluguel';

  const ev = state.event,
    nx = state.nextEvent;
  const last = !state.endless && state.day >= SEASON;
  const evEl = $('hud-event');
  patch(
    evEl,
    `<span class="ev-now">${ico(ev.ic)} ${ev.name}</span>` +
      (real ? `<span class="ev-next">a seguir: ${last ? 'fim da temporada' : nx.name}</span>` : ''),
  );
  evEl.title = real && !last ? `${ev.desc}\nA seguir: ${nx.name} — ${nx.desc}` : ev.desc;

  $('hud-manual-cnt').textContent = `${Object.keys(state.discovered).length}/5`;
  $('hud-relics-cnt').textContent = `${state.relics.length}`;
}

function renderOrders() {
  const n = state.orders.length;
  $('orders-count').textContent = `${n} ${n === 1 ? 'pedido' : 'pedidos'}`;
  const body = $('orders-body');

  if (n === 0) {
    if (body.__empty !== true) {
      orderEls.clear();
      body.innerHTML = `
        <div class="empty-tube">
          <div class="tube-pulse"></div>
          <div><b>Tubos pneumáticos aquecendo...</b><br>aguardando pedidos de Porto Vapor</div>
        </div>`;
      body.__empty = true;
    }
    return;
  }
  if (body.__empty !== false) {
    orderEls.clear();
    body.innerHTML = '';
    body.__empty = false;
  }

  reconcile(
    body,
    orderEls,
    state.orders,
    (o) => o.id,
    () => {
      const el = document.createElement('div');
      el.className = 'order-card';
      return el;
    },
  );

  const pv = getOrderPreview();

  state.orders.forEach((o) => {
    const el = orderEls.get(o.id);
    const src = findDeliverSource(o);
    const planHit = !src && !!pv && pv.kind === 'plan' && matchesOrder(pv.batch, o);

    const pills = o.pills
      .map((p) => {
        let cls = '';
        if (src) cls = 'met';
        else if (pv && checkReqPill(pv.batch, o, p.id)) cls = pv.kind === 'plan' ? 'plan' : 'met';
        return `<span class="req-pill ${p.c} ${cls}">${cls === 'met' ? '✓ ' : cls === 'plan' ? '→ ' : ''}${p.t}</span>`;
      })
      .join('');

    // Prazo único: rival (vermelho) ou paciência do cliente (âmbar)
    const dl = deadlineInfo(o);
    const who = o.rival
      ? `<span title="${o.rival.trait}">${ico(o.rival.ic)} ${o.rival.name}${o.rivBoost ? ' <b class="boost">acelerando</b>' : ''}</span>`
      : `<span>${ico('clock')} Cliente aguardando</span>`;
    const deadline = `
      <div class="deadline ${o.rival ? 'riv' : ''}">
        <div class="deadline-meta">${who}<span data-ui="deadline" id="ors-${o.id}">${DYN(dl.txt)}</span></div>
        <div class="bar-track"><div class="bar-fill ${o.rival ? 'riv' : 'urg'}" id="ou-${o.id}" style="width:${DYN(dl.frac * 100)}%"></div></div>
      </div>`;

    let foot = '',
      click = '';
    el.__quote = null;
    if (src) {
      click =
        src.kind === 'line'
          ? `deliverLineToOrder(${src.idx}, ${o.id}, event)`
          : `deliverShelfToOrder(${src.idx}, ${o.id}, event)`;
      el.__quote = src;
      foot = `
        <button class="btn-deliver" data-command="${click}">
          <span>${ico('bottle')} Entregar (${src.kind === 'line' ? state.lines[src.idx].name : 'Prateleira #' + (src.idx + 1)})</span>
          <span id="oq-${o.id}">${DYN('+₡ ' + calcPrice(quoteBatch(src), o))}</span>
        </button>`;
    } else if (planHit) {
      el.__quote = { kind: 'plan', batch: pv.batch };
      foot = `
        <div class="plan-note">
          <span>→ ${pv.label} vai atender</span>
          <span id="oq-${o.id}">${DYN('≈ ₡ ' + calcPrice(pv.batch, o))}</span>
        </div>`;
    }

    setCls(
      el,
      `order-card ${src ? 'matchable' : ''} ${planHit ? 'planned' : ''} ${o.clandestine ? 'clandestine' : ''}`,
    );
    if (click) el.setAttribute('data-command', click);
    else el.removeAttribute('data-command');

    patch(
      el,
      `
      <div class="order-top">
        <div class="order-client">${ico(o.ic)} ${o.name}</div>
        <div class="order-price">₡ ${o.price}</div>
      </div>
      <div class="order-reqs">${pills}</div>
      ${deadline}
      ${foot}`,
    );
  });
}

function zoneName(kind, v) {
  if (kind === 'temp')
    return v <= -4
      ? 'Congelante'
      : v <= -2
        ? 'Gelado'
        : v < 0
          ? 'Fresco'
          : v === 0
            ? 'Neutro'
            : v === 1
              ? 'Morno'
              : v <= 3
                ? 'Quente'
                : 'Escaldante';
  if (kind === 'press')
    return v === 0 ? 'Liso' : v <= 2 ? 'Suave' : v <= 4 ? 'Gaseificado' : v === 5 ? 'Espumante' : 'Extremo';
  if (kind === 'conc') return v <= 1 ? 'Leve' : v <= 3 ? 'Forte' : v <= 5 ? 'Extrato' : 'Saturado';
  return v <= 2 ? 'Seguro' : v <= 5 ? 'Arriscado' : 'Perigoso';
}

function renderGauges() {
  const l = state.lines[state.activeLine];
  const s =
    l.status === 'ready' && l.readyBatch
      ? { ...l.readyBatch, muts: [], dur: 0 }
      : (l.status === 'running' || l.status === 'armed') && l.plan
        ? l.plan
        : simLine(l);

  $('bench-sub').innerHTML = `${l.name} selecionada <span class="kbd">Tab</span>`;
  $('gauge-line-name').textContent = l.name;

  const T = collectTargets();

  GAUGES.forEach((g) => {
    const val = s[g.k];
    const c = Math.max(g.min, Math.min(g.max, val));
    const ratio = (c - g.min) / (g.max - g.min);
    const col =
      g.k === 'temp'
        ? val < 0
          ? '#4fd1c5'
          : '#ff944d'
        : g.k === 'instab'
          ? val >= 6
            ? '#e63956'
            : val >= 3
              ? '#f5b942'
              : '#4ade80'
          : g.col;
    const extreme = val < g.sMin || val > g.sMax;

    // Preenchimento: do zero até o valor (temperatura parte do centro)
    let from = 0,
      len = ratio * 100;
    if (g.k === 'temp') {
      from = Math.min(50, ratio * 100);
      len = Math.abs(ratio * 100 - 50);
    }

    setCls($(`g-${g.k}`), `gauge-card ${extreme ? 'extreme' : ''}`);
    const fill = $(`g-${g.k}-fill`);
    fill.setAttribute('stroke', col);
    fill.setAttribute('stroke-dasharray', `${len.toFixed(1)} 200`);
    fill.setAttribute('stroke-dashoffset', (-from).toFixed(1));
    fill.style.opacity = len <= 0.05 ? '0' : '1';
    $(`g-${g.k}-needle`).style.transform = `rotate(${(-110 + ratio * 220).toFixed(1)}deg)`;

    const vEl = $(`g-${g.k}-val`),
      zEl = $(`g-${g.k}-zone`);
    vEl.textContent = g.k === 'temp' && val > 0 ? `+${val}` : `${val}`;
    vEl.style.color = col;
    zEl.textContent = zoneName(g.k, val);
    zEl.style.color = col;

    const isOk = (t) => (t.dir === 'min' ? val >= t.v : val <= t.v);
    const ticks = T[g.k]
      .map((t) => {
        const cc = isOk(t) ? '#4ade80' : '#f5b942';
        const [x1, y1] = gaugeXY(g, t.v, 41.5),
          [x2, y2] = gaugeXY(g, t.v, 48);
        const span = (g.max - g.min) * 0.09 * (t.dir === 'min' ? 1 : -1);
        const [x3, y3] = gaugeXY(g, t.v + span, 48);
        return (
          `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${cc}" stroke-width="2.6" stroke-linecap="round"/>` +
          `<path d="M ${x2} ${y2} A 48 48 0 0 ${t.dir === 'min' ? 1 : 0} ${x3} ${y3}" fill="none" stroke="${cc}" stroke-width="2" stroke-linecap="round" opacity="0.8"/>`
        );
      })
      .join('');
    patch($(`g-${g.k}-ticks`), ticks);

    const chips = T[g.k].map(
      (t) =>
        `<span class="g-target ${isOk(t) ? 'ok' : ''}">${isOk(t) ? '✓ ' : ''}${t.icons.map((i) => ico(i)).join('')} ${zoneName(g.k, t.v)}</span>`,
    );
    if (g.k === 'instab' && val >= 3) chips.push(`<span class="g-target bad">${riskNote(val)}</span>`);
    patch($(`g-${g.k}-targets`), chips.join(''));
  });

  let mutHtml;
  if (!s.muts || s.muts.length === 0) {
    mutHtml = `<span class="mut-badge safe">${l.status === 'ready' ? 'Lote Pronto' : `Lote Padrão (${s.dur}s)`}</span>`;
  } else {
    mutHtml = s.muts
      .map((k) =>
        state.discovered[k]
          ? `<span class="mut-badge known">${ico(MUTATIONS[k].ic)} ${MUTATIONS[k].name}</span>`
          : `<span class="mut-badge unknown">${ico('bolt')} Reação Inédita</span>`,
      )
      .join(' ');
  }
  patch($('preview-mut-box'), mutHtml);
}

function renderLines() {
  state.lines.forEach((l, idx) => {
    const el = $(`line-${idx}`);
    const sel = state.activeLine === idx;
    const st = l.status;

    // O que corre no tubo: lote pronto, plano em produção ou plano em montagem
    let s = null;
    if (st === 'ready' && l.readyBatch) s = l.readyBatch;
    else if ((st === 'running' || st === 'armed') && l.plan) s = l.plan;
    else if (st === 'idle' && (l.queue.length > 0 || l.base)) s = simLine(l);

    setCls(el, `line-box ${sel ? 'selected' : ''} ${st}`);

    const dotCls = st === 'running' ? 'run' : st === 'ready' ? 'ready' : st === 'draining' ? 'drain' : '';
    const timeTxt =
      st === 'running'
        ? DYN(`${Math.max(0, l.dur - l.prog).toFixed(1)}s`)
        : st === 'draining'
          ? DYN(`Drenando ${l.drainLeft.toFixed(1)}s`)
          : st === 'ready'
            ? 'Pronto'
            : st === 'armed'
              ? 'Engatilhada'
              : s
                ? `${s.dur}s`
                : 'Vazia';
    patch(
      $(`line-${idx}-top`),
      `
      <div class="line-top">
        <div class="line-title"><span class="dot ${dotCls}"></span>${l.name}</div>
        <span data-ui="deadline" class="line-time" id="lt-${idx}">${timeTxt}</span>
      </div>`,
    );

    // Líquido: cor pela temperatura e concentração, bolhas pela pressão, tremor pela instabilidade
    const liq = $(`pl-${idx}`),
      pipe = $(`pipe-${idx}`);
    if (s) l.liqColor = liquidColor(s);
    liq.style.backgroundColor = l.liqColor || 'rgba(201,138,75,0.4)';
    setCls(
      liq,
      `pipe-liquid ${st === 'running' ? 'flow' : ''} ${st === 'idle' || st === 'armed' ? 'preview' : ''} ${st === 'draining' ? 'drain' : ''}`,
    );
    if (st === 'idle' || st === 'armed')
      liq.style.width = `${s ? Math.max(l.base ? 14 : 0, (l.queue.length / 4) * 100) : 0}%`;
    else if (st === 'ready') liq.style.width = '100%';

    const hasMut =
      !!s && ((s.muts && s.muts.length > 0) || MUT_NAMES.some((t) => (s.tags || []).includes(t)));
    const risk = s && !s.isRaw ? (s.instab >= 6 ? 'violent' : s.instab >= 3 ? 'shaky' : '') : '';
    setCls(pipe, `pipe ${risk} ${hasMut ? 'mut' : ''}`);

    const nb = s && !s.isRaw ? Math.min(8, Math.round(s.press * 1.4)) : 0;
    patch(
      $(`pb-${idx}`),
      Array.from(
        { length: nb },
        (_, i) =>
          `<span style="left:${(((i + 0.5) / nb) * 100).toFixed(0)}%;animation-delay:${((i * 0.37) % 1.1).toFixed(2)}s"></span>`,
      ).join(''),
    );

    // Válvulas: os módulos acoplados, na ordem em que agem
    patch(
      $(`ps-${idx}`),
      [0, 1, 2, 3]
        .map((si) => {
          const mId = l.queue[si];
          const m = mId ? state.modules.find((x) => x.id === mId) : null;
          const canRemove = m && st === 'idle';
          return `
        <div class="valve ${m ? 'on' : ''} ${canRemove ? 'removable' : ''}" ${canRemove ? `data-command="removeMod(${idx},${si},event)" title="Remover da linha"` : ''}>
          <div class="valve-knob">${m ? ico(m.ic) : si + 1}</div>
          <div class="valve-name">${m ? m.name.split(' ')[0] : ''}</div>
        </div>`;
        })
        .join(''),
    );

    let body = '';
    if (st === 'ready' && l.readyBatch) {
      const b = l.readyBatch;
      const canDel = !b.isRaw && state.orders.some((o) => matchesOrder(b, o)) && canDeliverLineInTut(idx);
      const canStore = canStoreLineInTut(idx);
      const canTrash = canTrashLineInTut();
      body = `
        <div class="ready-summary">
          <div class="ready-name"><span>${ico('bottle')} ${b.name}</span></div>
          <div class="ready-tags">${batchTagsHtml(b)}</div>
        </div>
        <div class="line-btns">
          <button class="btn-line-act deliver" ${canDel ? '' : 'disabled'} data-command="quickDeliverLine(${idx}, event)">Entregar${sel ? ' <span class="kbd">E</span>' : ''}</button>
          <button class="btn-line-act store" ${canStore ? '' : 'disabled'} data-command="storeLineBatch(${idx}, event)">Guardar${sel ? ' <span class="kbd">G</span>' : ''}</button>
          <button class="btn-line-act trash" ${canTrash ? '' : 'disabled'} data-command="trashLineBatch(${idx}, event)" title="Descartar">✕</button>
        </div>`;
    } else {
      const baseHtml = l.base
        ? `<div class="base-chip"><span>${ico('flask')} Base: ${l.base.name}</span><span>Reprocesso</span></div>`
        : '';
      const minM = l.base ? 1 : 2;
      const canFire = st === 'idle' && l.queue.length >= minM && canFireLineInTut(idx);
      const btnLbl =
        st === 'running'
          ? 'PRODUZINDO...'
          : st === 'armed'
            ? 'AGUARDANDO...'
            : st === 'draining'
              ? 'DRENANDO DUTOS...'
              : 'INICIAR PRODUÇÃO';
      body = `
        ${baseHtml}
        <div class="line-btns">
          <button class="btn-bottle" ${canFire ? '' : 'disabled'} data-command="fireLine(${idx}, event)">${btnLbl}${sel && st === 'idle' ? ' <span class="kbd">Espaço</span>' : ''}</button>
          <button class="btn-clr" ${st === 'idle' && (l.queue.length > 0 || l.base) ? '' : 'disabled'} data-command="clearLine(${idx}, event)" title="Esvaziar a linha">✕</button>
        </div>`;
    }
    patch($(`line-${idx}-body`), body);
  });
}

function renderModules() {
  const grid = $('mods-grid');
  reconcile(
    grid,
    modEls,
    state.modules,
    (m) => m.id,
    (m) => {
      const el = document.createElement('div');
      el.id = `mod-${m.id}`;
      el.className = 'mod-card';
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', m.name);
      el.setAttribute('data-command', `addModule('${m.id}')`);
      return el;
    },
  );

  state.modules.forEach((m, i) => {
    const el = modEls.get(m.id);
    const locked = m.lockedBy !== null;
    const onCd = m.cdLeft > 0;
    const frozen = m.frozenLeft > 0;
    const hot = m.id === 'caldeira' && m.hotLeft > 0;
    const tutBlocked = state.mode === 'tutorial' && !isModuleAllowedInTut(m.id);

    let resTxt = m.resTip,
      live = false;
    if (hot) {
      resTxt = 'Aquecida: o próximo uso esquenta mais';
      live = true;
    } else if (frozen) {
      resTxt = 'Serpentina congelada';
      live = true;
    } else if (m.id === 'redutor' && m.hasResidue) {
      resTxt = 'Borra doce ativa: concentra mais';
      live = true;
    } else if (m.id === 'infusor' && m.storedTag) {
      resTxt = `Aroma guardado: ${m.storedTag} (1 uso)`;
      live = true;
    } else if (m.id === 'centrifuga' && m.consec >= 1) {
      resTxt = 'Aquecida por atrito';
      live = true;
    }

    const right = locked
      ? `<span class="mod-badge">Linha ${m.lockedBy === 0 ? 'A' : 'B'}</span>`
      : onCd
        ? `<span class="mod-badge cd" id="mcdt-${m.id}">${DYN(`Rec. ${m.cdLeft.toFixed(1)}s`)}</span>`
        : `<div class="mod-time">${m.halveTime ? '½ tempo' : m.time + 's'}</div>`;
    const key = i < 10 ? `<span class="kbd">${i === 9 ? 0 : i + 1}</span>` : '';

    setCls(
      el,
      `mod-card ${locked || onCd || frozen ? 'locked' : ''} ${tutBlocked ? 'tut-disabled' : ''} ${frozen ? 'frozen' : ''} ${m.adv ? 'adv' : ''}`,
    );
    patch(
      el,
      `
      <div class="mod-top">
        <div class="mod-name">${ico(m.ic).replace('<svg ', '<svg data-ui-overlay ')} ${m.name}</div>
        ${right}
      </div>
      <div class="mod-desc">${m.desc}</div>
      <div class="mod-res ${live ? 'live' : ''}"><span>${resTxt}</span>${key}</div>
      ${onCd ? `<div class="mod-cd-sweep" id="mcd-${m.id}" style="width:${DYN((m.cdLeft / m.cdMax) * 100)}%"></div>` : ''}`,
    );
  });
}

function bottleSVG(b) {
  let c = '#d49a5a';
  if (b.spoiled) c = '#5c4b37';
  else if (b.isRaw) c = '#b77cff';
  else if (b.tags.includes('Cristalizado')) c = '#4fd1c5';
  else if (b.tags.includes('Elixir Volátil')) c = '#e63956';
  else if (b.tags.includes('Caramelizado')) c = '#e67e22';
  else if (b.tags.includes('Safra Rara')) c = '#f5b942';
  else if (b.temp <= -2) c = '#5fd4e3';

  return `<svg width="40" height="58" viewBox="0 0 54 76">
    <rect x="20" y="4" width="14" height="7" rx="2" fill="#a67c52"/>
    <path d="M21 11 L33 11 L33 24 L44 36 C46 39 46 66 42 70 L12 70 C8 66 8 39 10 36 L21 24 Z" fill="rgba(255,255,255,0.07)" stroke="${b.spoiled ? '#78553c' : '#c98a4b'}" stroke-width="2"/>
    <path d="M12 40 L42 40 C44 46 44 64 40 68 L14 68 C10 64 10 46 12 40 Z" fill="${c}" opacity="${b.spoiled ? '0.65' : '0.88'}"/>
  </svg>`;
}

function renderShelf() {
  const cnt = state.shelf.filter(Boolean).length;
  $('shelf-sub').textContent = `${cnt} / ${state.shelf.length}`;

  const list = $('shelf-list');
  if (list.children.length !== state.shelf.length) {
    list.innerHTML = state.shelf
      .map(
        (_, i) =>
          `<div class="shelf-slot empty" id="slot-${i}" data-command="selectShelfBottle(${i})"></div>`,
      )
      .join('');
  }

  const inTut = state.mode === 'tutorial';
  const canPour = !inTut || state.tutStep === 9;
  const alive = state.mode === 'real' || state.mode === 'practice';
  const offer = state.vesper.offer;

  state.shelf.forEach((b, i) => {
    const el = $(`slot-${i}`);
    if (!b) {
      setCls(el, 'shelf-slot empty');
      patch(el, `Slot #${i + 1}`);
      return;
    }

    const sel = state.selectedShelfIdx === i;
    const crystal = b.tags.includes('Cristalizado');
    const bid = offer && offer.id === b.id ? offer : null;

    let lifeHtml = '';
    if (isFermenting(b)) {
      const pct = Math.min(100, (b.fermProg / FERM_T[Math.min(2, b.fermStage)]) * 100);
      const isDanger = b.fermStage === 2 && pct >= 66;
      const lbl =
        b.fermStage === 0
          ? 'Fermentando...'
          : b.fermStage === 1
            ? 'Maturando Safra Rara...'
            : 'Risco de azedar...';
      const fillCls = b.fermStage === 0 ? 'ferm' : b.fermStage === 1 ? 'rare' : 'spoil';
      lifeHtml += `
        <div class="ferm-lbl ${isDanger ? 'danger' : ''}"><span>${lbl}</span></div>
        <div class="bar-track" style="height:4px"><div class="bar-fill ${fillCls}" id="sf-${i}" style="width:${DYN(pct)}%"></div></div>`;
    }
    if (alive && !b.isRaw && !b.spoiled && !crystal && b.press > 0) {
      lifeHtml += `
        <div class="ferm-lbl"><span>${ico('wind')} Gás ${b.press} — escapando</span></div>
        <div class="bar-track" style="height:3px"><div class="bar-fill gas" id="sg-${i}" style="width:${DYN(Math.max(0, (1 - b.gasProg / GAS_T) * 100))}%"></div></div>`;
    }
    if (crystal) lifeHtml += `<div class="ferm-lbl"><span>${ico('snow')} Congelado no tempo</span></div>`;

    const vesperHtml = bid
      ? `
      <button class="btn-vesper" data-command="sellToVesper(${i}, event)" title="Oferta da Madame Vesper: conta no faturamento do turno">
        <span>${ico('candle')} Vesper paga ₡ ${bid.price}</span>
        <span class="vesper-bar"><i id="sv-${i}" style="width:${DYN((bid.left / bid.max) * 100)}%"></i></span>
      </button>`
      : '';

    setCls(
      el,
      `shelf-slot ${sel ? 'selected-bottle' : ''} ${b.spoiled ? 'spoiled' : ''} ${bid ? 'has-offer' : ''}`,
    );
    patch(
      el,
      `
      ${bottleSVG(b)}
      <div class="b-info">
        <div class="b-name">#${i + 1} ${b.name}</div>
        <div class="b-tags">${batchTagsHtml(b)}</div>
        ${lifeHtml}
        <div class="b-btns">
          ${!b.isRaw && !b.spoiled ? `<button class="btn-s sell" ${inTut ? 'disabled' : ''} data-command="quickDeliverShelf(${i}, event)">Entregar</button>` : ''}
          ${!b.spoiled ? `<button class="btn-s pour" ${canPour ? '' : 'disabled'} data-command="pourBottle(${i}, event)">${b.isRaw ? 'Injetar' : 'Reprocessar'}</button>` : ''}
          <button class="btn-s del" ${inTut ? 'disabled' : ''} data-command="trashBottle(${i}, event)" title="Descartar">✕</button>
        </div>
        ${vesperHtml}
      </div>`,
    );
  });

  patch(
    $('rivals-feed-list'),
    state.feed.length > 0
      ? state.feed.map((f) => `<div class="feed-item">${f}</div>`).join('')
      : `<div class="feed-item" style="border-left-color:var(--brass-lo)">Aguardando movimentação dos rivais...</div>`,
  );
}

/* ============================================================================
   MODAIS AUXILIARES & UTILITÁRIOS
   ============================================================================ */
function toggleAudio() {
  SFX.enabled = !SFX.enabled;
  const b = $('btn-audio');
  b.innerHTML = ico(SFX.enabled ? 'sound' : 'mute');
  b.classList.toggle('active', SFX.enabled);
}

function openManual() {
  if (state.mode === 'real' || state.mode === 'practice') state.paused = true;
  $('manual-grid').innerHTML = Object.entries(MUTATIONS)
    .map(([k, d]) => {
      const ok = !!state.discovered[k];
      return `<div class="manual-card ${ok ? '' : 'locked'}">
      <div style="font-weight:700;color:${ok ? 'var(--amber)' : 'var(--text-muted)'};margin-bottom:3px;">${ok ? `${ico(d.ic)} ${d.name}` : 'Reação desconhecida'}</div>
      <div style="font-size:11.5px;color:var(--brass-hi);margin-bottom:3px;">${ok ? d.cond : 'Pista: ' + d.cond}</div>
      <div style="color:var(--text-muted);">${ok ? d.desc : 'Produza um lote nessas condições para registrar o efeito.'}</div>
    </div>`;
    })
    .join('');
  $('modal-manual').classList.remove('hidden');
}

function openRelicsModal() {
  if (state.mode === 'real' || state.mode === 'practice') state.paused = true;
  const list = $('relics-modal-list');
  if (state.relics.length === 0) {
    list.innerHTML = `<div style="text-align:center;color:var(--text-muted);font-size:13px;padding:18px;">Nenhuma relíquia ativa ainda. Pague o aluguel de um turno para escolher no Intervalo de Oficina.</div>`;
  } else {
    list.innerHTML = state.relics
      .map(
        (r) => `
      <div class="manual-card">
        <div style="font-weight:700;color:var(--amber);margin-bottom:3px;">${ico(r.ic)} ${r.name}</div>
        <div style="color:var(--text-muted);">${r.desc}</div>
      </div>
    `,
      )
      .join('');
  }
  $('modal-relics').classList.remove('hidden');
}

function closeModals() {
  document.getElementById('modal-manual').classList.add('hidden');
  document.getElementById('modal-relics').classList.add('hidden');
  if (state.mode === 'real' || state.mode === 'practice') state.paused = false;
}

function toast(msg, cls = '') {
  const s = document.getElementById('toast-stack');
  const el = document.createElement('div');
  el.className = `toast ${cls}`;
  el.textContent = msg.replace(/^[^\p{L}\p{N}"\[]+/u, '');
  s.appendChild(el);
  setTimeout(() => el.remove(), 2900);
}

function floatCash(txt, ev) {
  const el = document.createElement('div');
  el.className = 'float-cash';
  el.textContent = txt;
  el.style.left = `${ev && ev.clientX ? ev.clientX : window.innerWidth / 2}px`;
  el.style.top = `${ev && ev.clientY ? ev.clientY - 12 : window.innerHeight / 2}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1000);
}

function patch(el, html) {
  const sig = html.replace(/\u0001[^\u0002]*\u0002/g, '');
  if (el.__sig === sig) return false;
  el.__sig = sig;
  el.innerHTML = html.replace(/[\u0001\u0002]/g, '');
  return true;
}

function setCls(el, cls) {
  const c = cls.replace(/\s+/g, ' ').trim();
  if (el.className !== c) el.className = c;
}

function reconcile(container, map, items, keyFn, makeEl) {
  const seen = new Set();
  items.forEach((it) => {
    const k = keyFn(it);
    seen.add(k);
    if (!map.has(k)) {
      const el = makeEl(it);
      map.set(k, el);
      container.appendChild(el);
    }
  });
  for (const [k, el] of [...map]) {
    if (!seen.has(k)) {
      el.remove();
      map.delete(k);
    }
  }
}

function riskNote(instab) {
  if (instab <= 2) return '';
  const purge = `purga ${instab >= 6 ? '3×' : '2×'}`;
  if (hasRelic('contrabando')) return purge;
  const pct = Math.round((1 - Math.max(0.4, 1 - 0.12 * (instab - 2))) * 100);
  return `−${pct}% · ${purge}`;
}

function batchProps(b) {
  const p = [];
  if (b.isRaw || b.spoiled) return p;
  if (b.temp <= -2) p.push({ t: 'Gelado', c: 'prop' });
  else if (b.temp >= 2) p.push({ t: 'Quente', c: 'prop' });
  if (b.press >= 3) p.push({ t: 'Gaseificado', c: 'prop' });
  if (b.conc >= 4) p.push({ t: 'Extrato', c: 'prop' });
  else if (b.conc >= 2) p.push({ t: 'Forte', c: 'prop' });
  if (b.instab >= 3)
    p.push({ t: `${zoneName('instab', b.instab)} ${riskNote(b.instab).split(' · ')[0]}`, c: 'risk' });
  return p;
}

function batchTagsHtml(b) {
  const props = batchProps(b).map((p) => `<span class="tag-b ${p.c}">${p.t}</span>`);
  const tags = b.tags.map(
    (t) =>
      `<span class="tag-b ${t === 'Elixir Volátil' ? 'vol' : t === 'Essência Bruta' ? 'raw' : t === 'Azedo' ? 'spoiled' : ''}">${t}</span>`,
  );
  return [...props, ...tags].join('');
}

function startPractice() {
  clearSpotlights();
  $('tut-backdrop').classList.add('hidden');
  $('tut-card').classList.add('hidden');
  $('practice-banner').classList.remove('hidden');
  tutFreshBench();
  state.mode = 'practice';
  state.paused = false;
  state.practiceDone = 0;
  state.activeLine = 0;
  $('practice-counter').textContent = 'Prática: 0/3 pedidos entregues';
  state.orders = [];
  const slot = state.shelf.findIndex((s) => s === null);
  if (slot !== -1) {
    state.shelf[slot] = {
      id: state.uid++,
      name: 'Extrato do Mestre',
      temp: 1,
      press: 0,
      conc: 4,
      instab: 0,
      tags: [],
      isRaw: false,
      spoiled: false,
      fermStage: 0,
      fermProg: 19,
      gasProg: 0,
    };
  }
  spawnOrder(true, 'clandestino');
  spawnOrder(true, 'clube');
  spawnOrder(true, 'doca');
  toast(
    '🍾 O Extrato do Mestre está fermentando na prateleira: quando virar [Fermentado], serve ao Salão Clandestino.',
    'disc',
  );
  renderAll();
}

function tutCheckPivotDone() {
  if (state.tutTaskDeliver && state.tutTaskStore) {
    setTimeout(() => {
      if (state.mode === 'tutorial' && state.tutStep === 8) enterTutStep(9);
    }, 450);
  }
}

function renderTutChecklist() {
  if (state.mode !== 'tutorial' || (state.tutStep !== 8 && state.tutStep !== 9)) return;
  let items;
  if (state.tutStep === 8) {
    items = [
      [state.tutTaskDeliver, 'Entregar o lote da Linha A à Confeitaria Central'],
      [state.tutTaskStore, 'Guardar o lote órfão da Linha B na Prateleira Viva'],
    ];
  } else {
    const lb = state.lines[1];
    items = [
      [!!lb.base, 'Na garrafa da prateleira, clicar em Reprocessar'],
      [lb.queue.includes('serpentina'), 'Acoplar a Serpentina de Gelo na Linha B'],
      [false, 'Clicar em Iniciar Produção na Linha B'],
    ];
  }
  const box = $('tut-checklist');
  box.classList.remove('hidden');
  patch(
    box,
    items
      .map(
        ([done, txt]) => `
    <div class="tut-check-item ${done ? 'done' : ''}">
      <span class="chk">${done ? '✓' : ''}</span>
      <span>${txt}</span>
    </div>`,
      )
      .join(''),
  );
}

function gameTick() {
  const now = Date.now();
  const dt = elapsedSeconds(now - lastTs);
  lastTs = now;
  if (state.mode === 'menu' || state.paused) return;
  stepGame(dt);
}

function shopBtn(icon, name, desc, cost, fn, blocked) {
  const cant = !!blocked || cost === null || state.cash < cost;
  return `
    <button class="shop-btn" ${cant ? 'disabled' : ''} data-command="${fn}">
      <span class="shop-name">${ico(icon)} ${name}</span>
      <span class="shop-desc">${desc}</span>
      <span class="shop-cost">${blocked ? blocked : '₡ ' + cost}</span>
    </button>`;
}

function renderDraft() {
  const d = state.draft;
  if (!d) return;
  const nextRent = rentFor(state.day + 1);
  $('draft-title').textContent = `INTERVALO DE OFICINA — TURNO ${state.day}`;
  $('draft-sub').innerHTML = `Aluguel pago! Próximo aluguel: <b style="color:var(--amber)">₡ ${nextRent}</b>`;
  $('draft-summary').innerHTML = turnSummaryHtml(true);
  $('draft-next-event').innerHTML =
    `<b>Próximo Turno (${state.day + 1}):</b> ${ico(state.nextEvent.ic)} <b>${state.nextEvent.name}</b> — ${state.nextEvent.desc}`;
  $('draft-pick-lbl').textContent =
    d.picksLeft > 1
      ? `Escolha ${d.picksLeft} melhorias para o próximo turno:`
      : 'Escolha 1 melhoria para o próximo turno:';

  $('draft-grid').innerHTML = d.opts
    .map(
      (opt, i) => `
    <div class="draft-card" role="button" tabindex="0" data-command="pickDraft(${i})">
      <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--amber);letter-spacing:1px;">${opt.kind === 'relic' ? 'RELÍQUIA' : opt.kind === 'mod' ? 'MÓDULO AVANÇADO' : 'BÔNUS'}</div>
      <div style="font-family:var(--font-display);font-size:14.5px;font-weight:700;">${ico(opt.d.ic)} ${opt.d.name}</div>
      <div style="font-size:12px;color:var(--text-muted);line-height:1.4;">${opt.kind === 'mod' ? `${opt.d.desc} (${opt.d.time}s)` : opt.d.desc}</div>
    </div>`,
    )
    .join('');

  const c = shopCosts();
  const slots = state.shelf.length;
  $('draft-shop').innerHTML = `
    <div class="shop-head"><span>${ico('anchor')} Mercado do Cais</span><span>Caixa: <b>₡ ${state.cash}</b></span></div>
    <div class="shop-row">
      ${shopBtn('cycle', 'Trocar ofertas', 'Sorteia novas melhorias no lugar das atuais.', c.reroll, 'buyReroll()', draftPool().length <= 3 ? 'Sem outras ofertas' : '')}
      ${shopBtn('plus', 'Segunda melhoria', 'Leve duas das ofertas acima neste intervalo.', c.second, 'buySecond()', d.second ? 'Já comprada' : d.opts.length < 2 ? 'Sem ofertas' : '')}
      ${shopBtn('bottle', 'Prateleira extra', c.shelf === null ? 'A prateleira já tem 6 slots.' : `Mais um slot permanente (${slots} → ${slots + 1}).`, c.shelf, 'buyShelf()', c.shelf === null ? 'Máximo' : '')}
    </div>`;
}

function gaugeXY(g, val, r) {
  const c = Math.max(g.min, Math.min(g.max, val));
  const a = ((-110 + ((c - g.min) / (g.max - g.min)) * 220) * Math.PI) / 180;
  return [(50 + r * Math.sin(a)).toFixed(2), (50 - r * Math.cos(a)).toFixed(2)];
}

function initGauges() {
  $('gauges-row').innerHTML = GAUGES.map((g) => {
    const [x0, y0] = gaugeXY(g, g.min, 36),
      [x1, y1] = gaugeXY(g, g.max, 36);
    const arc = `M ${x0} ${y0} A 36 36 0 1 1 ${x1} ${y1}`;
    // Temperatura: marca do Neutro no topo; o preenchimento parte dela para o frio ou para o quente
    const zero =
      g.k === 'temp' ? `<line x1="50" y1="9.5" x2="50" y2="18.5" stroke="#0c0e13" stroke-width="2.2"/>` : '';
    return `
      <div class="gauge-card" id="g-${g.k}">
        <svg width="92" height="66" viewBox="0 0 100 72">
          <path d="${arc}" fill="none" stroke="#242a36" stroke-width="8" stroke-linecap="round"/>
          <path class="gauge-fill" id="g-${g.k}-fill" d="${arc}" pathLength="100" fill="none" stroke="${g.col}" stroke-width="8" stroke-linecap="${g.k === 'temp' ? 'butt' : 'round'}" stroke-dasharray="0 200"/>
          ${zero}
          <g id="g-${g.k}-ticks"></g>
          <g class="gauge-needle" id="g-${g.k}-needle" style="transform:rotate(-110deg)">
            <line x1="50" y1="50" x2="50" y2="20" stroke="#edf0f5" stroke-width="3" stroke-linecap="round"/>
          </g>
          <circle cx="50" cy="50" r="4.5" fill="#e3b278"/>
        </svg>
        <div class="gauge-val" id="g-${g.k}-val">0</div>
        <div class="gauge-lbl">${g.lbl}</div>
        <div class="gauge-zone" id="g-${g.k}-zone"></div>
        <div class="gauge-targets" id="g-${g.k}-targets"></div>
      </div>`;
  }).join('');
}

function collectTargets() {
  const T = { temp: [], press: [], conc: [], instab: [] };
  const add = (k, v, dir, ic) => {
    let t = T[k].find((x) => x.v === v && x.dir === dir);
    if (!t) {
      t = { v, dir, icons: [] };
      T[k].push(t);
    }
    if (!t.icons.includes(ic)) t.icons.push(ic);
  };
  state.orders.forEach((o) => {
    const r = o.reqs;
    if (r.maxTemp !== undefined) add('temp', r.maxTemp, 'max', o.ic);
    if (r.minTemp !== undefined) add('temp', r.minTemp, 'min', o.ic);
    if (r.minPress !== undefined) add('press', r.minPress, 'min', o.ic);
    if (r.minConc !== undefined) add('conc', r.minConc, 'min', o.ic);
    if (r.maxInstab !== undefined && !(hasRelic('contrabando') && !o.clandestine))
      add('instab', r.maxInstab, 'max', o.ic);
    if (r.anyTag && r.anyTag.includes('Cristalizado')) add('temp', -4, 'max', o.ic);
  });
  return T;
}

function initLines() {
  $('lines-grid').innerHTML = state.lines
    .map(
      (l, idx) => `
    <div class="line-box" id="line-${idx}" data-command="selectLine(${idx})">
      <div id="line-${idx}-top"></div>
      <div class="pipe" id="pipe-${idx}">
        <div class="pipe-tube">
          <div class="pipe-liquid" id="pl-${idx}"><div class="pipe-bubbles" id="pb-${idx}"></div></div>
        </div>
        <div class="pipe-stations" id="ps-${idx}"></div>
      </div>
      <div id="line-${idx}-body"></div>
    </div>`,
    )
    .join('');
}

function ico(name, cls) {
  return `<svg class="ic ${cls || ''}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
}

function injectIcons() {
  const holder = document.createElement('div');
  holder.style.display = 'none';
  holder.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg">${Object.entries(ICONS)
    .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`)
    .join('')}</svg>`;
  document.body.insertBefore(holder, document.body.firstChild);
}

function loadRecord() {
  try {
    const r = JSON.parse(localStorage.getItem(REC_KEY));
    if (r && typeof r === 'object') Object.assign(record, r, { muts: Array.isArray(r.muts) ? r.muts : [] });
  } catch (e) {
    /* sem armazenamento: recorde vale só nesta sessão */
  }
}

function saveRecord() {
  try {
    localStorage.setItem(REC_KEY, JSON.stringify(record));
  } catch (e) {
    /* idem */
  }
}

function renderRecord() {
  const el = $('start-record');
  if (!el) return;
  if (record.bestDay === 0 && record.bestRevenue === 0 && record.muts.length === 0) {
    el.innerHTML = `<span>Nenhuma partida registrada ainda.</span>`;
    return;
  }
  el.innerHTML = `
    <span>${ico('trophy')} Recorde: <b>${record.bestDay}</b> ${record.bestDay === 1 ? 'aluguel pago' : 'aluguéis pagos'}</span>
    <span>${ico('coin')} Maior faturamento: <b>₡ ${record.bestRevenue}</b></span>
    <span>${ico('book')} Reações já vistas: <b>${record.muts.length}/5</b></span>
    ${record.wins > 0 ? `<span>${ico('star')} Temporadas vencidas: <b>${record.wins}</b></span>` : ''}`;
}

function turnSummaryHtml(paid) {
  const st = state.stats || newStats();
  const diff = Math.abs(state.turnCash - state.goal);
  const lost =
    RIVALS.map((r) => `<span title="${r.name}">${ico(r.ic)} ${st.lost[r.id]}</span>`).join('') +
    `<span title="Clientes que desistiram">${ico('clock')} ${st.expired}</span>`;
  return `
    <div class="sum-grid">
      <div class="sum-cell"><span class="sum-l">Faturamento</span><span class="sum-n">₡ ${state.turnCash}</span></div>
      <div class="sum-cell"><span class="sum-l">Aluguel</span><span class="sum-n">₡ ${state.goal}</span></div>
      <div class="sum-cell"><span class="sum-l">${paid ? 'Excedente para o caixa' : 'Faltaram'}</span><span class="sum-n ${paid ? 'good' : 'bad'}">${paid ? '+' : '−'}₡ ${diff}</span></div>
      <div class="sum-cell"><span class="sum-l">Entregas</span><span class="sum-n">${st.deliveries}${st.vesper ? ` <small>+${st.vesper} à Vesper</small>` : ''}</span></div>
      <div class="sum-cell"><span class="sum-l">Melhor venda</span><span class="sum-n">${st.best ? `₡ ${st.best.val} <small>${st.best.name}</small>` : '—'}</span></div>
      <div class="sum-cell"><span class="sum-l">Pedidos perdidos</span><span class="sum-n sum-lost">${lost}</span></div>
    </div>
    ${st.muts.length ? `<div class="sum-note">${ico('bolt')} Reações registradas neste turno: <b>${st.muts.join(', ')}</b></div>` : ''}`;
}

function runSummaryHtml() {
  const paidTurns = state.turnCash >= state.goal ? state.day : state.day - 1;
  return `
    <div class="sum-note">
      <b>Aluguéis pagos:</b> ${paidTurns} &nbsp;•&nbsp; <b>Faturamento total:</b> ₡ ${state.totalRevenue} &nbsp;•&nbsp;
      <b>Reações:</b> ${Object.keys(state.discovered).length}/5 &nbsp;•&nbsp; <b>Relíquias:</b> ${state.relics.length}<br>
      <b>Recorde:</b> ${record.bestDay} ${record.bestDay === 1 ? 'aluguel pago' : 'aluguéis pagos'} • maior faturamento ₡ ${record.bestRevenue}
    </div>`;
}

function onKey(e) {
  if (e.ctrlKey || e.metaKey || e.altKey || state.mode === 'menu') return;
  if (e.key === 'Enter' && e.target.matches('[role="button"][data-command]')) {
    e.preventDefault();
    e.target.click();
    return;
  }
  const k = e.key.toLowerCase();
  const pauseOpen = !$('modal-pause').classList.contains('hidden');

  if (document.querySelector('.overlay:not(.hidden)')) {
    if (pauseOpen && (k === 'p' || k === 'escape')) {
      e.preventDefault();
      togglePause();
    }
    return;
  }
  if (k === 'p' || k === 'escape') {
    e.preventDefault();
    togglePause();
    return;
  }
  if (k === 'tab') {
    e.preventDefault();
    selectLine(state.activeLine === 0 ? 1 : 0);
    return;
  }
  if (k === ' ') {
    e.preventDefault();
    keyFire();
    return;
  }
  if (k === 'e') {
    keyDeliver();
    return;
  }
  if (k === 'g') {
    keyStore();
    return;
  }
  if (/^[0-9]$/.test(k)) {
    const m = state.modules[k === '0' ? 9 : Number(k) - 1];
    if (m) addModule(m.id);
  }
}

function keyFire() {
  const l = state.lines[state.activeLine];
  if (l.status === 'idle') fireLine(state.activeLine);
}

function keyDeliver() {
  if (state.selectedShelfIdx !== null && state.shelf[state.selectedShelfIdx]) {
    quickDeliverShelf(state.selectedShelfIdx);
    return;
  }
  const order = [state.activeLine, state.activeLine === 0 ? 1 : 0];
  for (const idx of order) {
    const l = state.lines[idx];
    if (l.status === 'ready' && l.readyBatch && state.orders.some((o) => matchesOrder(l.readyBatch, o))) {
      quickDeliverLine(idx);
      return;
    }
  }
  // nada pronto nas linhas: tenta a melhor garrafa da prateleira
  if (state.mode !== 'tutorial') {
    const bi = state.shelf.findIndex((b) => b && state.orders.some((o) => matchesOrder(b, o)));
    if (bi !== -1) quickDeliverShelf(bi);
  }
}

function keyStore() {
  const order = [state.activeLine, state.activeLine === 0 ? 1 : 0];
  for (const idx of order) {
    if (state.lines[idx].status === 'ready') {
      storeLineBatch(idx);
      return;
    }
  }
}

function togglePause() {
  const m = $('modal-pause');
  if (!m.classList.contains('hidden')) {
    m.classList.add('hidden');
    state.paused = false;
    return;
  }
  if ((state.mode !== 'real' && state.mode !== 'practice') || document.querySelector('.overlay:not(.hidden)'))
    return;
  state.paused = true;
  m.classList.remove('hidden');
}

function askRestart() {
  if (state.mode === 'menu') return;
  state.wasPaused = state.paused;
  state.paused = true;
  $('modal-confirm').classList.remove('hidden');
}

function cancelRestart() {
  $('modal-confirm').classList.add('hidden');
  state.paused = !!state.wasPaused;
}

function liquidColor(s) {
  if (s.isRaw) return 'rgba(183,124,255,0.9)';
  const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const t = Math.max(-5, Math.min(5, s.temp)) / 5;
  let c = t < 0 ? mix([201, 138, 75], [79, 209, 197], -t) : mix([201, 138, 75], [255, 96, 56], t);
  const k = Math.max(0, Math.min(6, s.conc)) / 6;
  c = mix(c, [112, 52, 140], k * 0.4);
  return `rgba(${c[0]},${c[1]},${c[2]},${(0.55 + 0.4 * k).toFixed(2)})`;
}

// Inicialização silenciosa
injectIcons();
loadRecord();
resetModules();
initGauges();
initLines();
renderRecord();
renderAll();
document.addEventListener('keydown', onKey);
// Botão clicado não fica com foco (senão Espaço/Enter o acionariam de novo)
document.addEventListener(
  'click',
  (event) => {
    if (!event.detail) return;
    const a = document.activeElement;
    if (a && a.tagName === 'BUTTON') a.blur();
  },
  true,
);
const commands = {
  openManual,
  openRelicsModal,
  togglePause,
  toggleAudio,
  askRestart,
  skipTutorialToRealGame,
  onTutNextClick,
  startTutorial,
  restartToMenu,
  closeModals,
  continueEndless,
  cancelRestart,
  pickDraft,
  removeMod,
  quickDeliverLine,
  storeLineBatch,
  trashLineBatch,
  fireLine,
  clearLine,
  selectShelfBottle,
  sellToVesper,
  quickDeliverShelf,
  pourBottle,
  trashBottle,
  selectLine,
  buyReroll,
  buySecond,
  buyShelf,
  deliverLineToOrder,
  deliverShelfToOrder,
  addModule,
};
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-command]');
  if (!button || button.disabled) return;
  const match = /^(\w+)\((.*)\)$/.exec(button.dataset.command);
  if (!match || !Object.hasOwn(commands, match[1])) return;
  const args = match[2]
    ? match[2].split(',').map((raw) => {
        const value = raw.trim();
        if (value === 'event') return event;
        if (/^-?\d+$/.test(value)) return Number(value);
        return value.replace(/^['"]|['"]$/g, '');
      })
    : [];
  commands[match[1]](...args);
});
mount(workshop, { interval: 100, tick: gameTick });
