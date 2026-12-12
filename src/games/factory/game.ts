import { bindFrame, raiseFrame } from '../../engine/hud';
import { Notices } from '../../engine/notices';
import { glyphs } from '../../engine/svg';
import { scenarioSeed } from '../../engine/random';
import { workshopArt } from './workshop-art';
import type { Sheet, Choice } from '../../engine/dialog';
import { SoundBank } from '../../engine/audio';
import { Board, teach, type Lesson } from '../../engine/board';
import { cells, Toolbar } from '../../engine/toolbar';
import { Effects } from '../../engine/effects';
import type { Product } from './simulation';
import { lineLevel, workshopView } from './scene';
import { mount } from '../../engine/stage';
import { elapsedSeconds } from '../../engine/clock';
import { createWorkshop } from './simulation.ts';
import { MUTATIONS, RIVALS, SEASON, FERM_T, GAS_T } from './catalog.ts';
const fx = new Effects();
const workshop = workshopView(
  () => state,
  fx,
  (i) => lastColors[i],
  () => $('bench-body').getBoundingClientRect(),
);
/* ============================================================================
   WEB AUDIO API (Sons sintéticos sutis)
   ============================================================================ */
const SFX = new SoundBank('factory-sound', {
  click: {
    wave: 'triangle',
    notes: [
      [340, 0],
      [140, 0.05, true],
    ],
    volume: 0.08,
    duration: 0.055,
  },
  tube: {
    wave: 'sine',
    notes: [
      [220, 0],
      [520, 0.14, true],
    ],
    volume: 0.08,
    duration: 0.16,
  },
  fire: {
    wave: 'sawtooth',
    notes: [
      [110, 0],
      [240, 0.16, true],
    ],
    volume: 0.07,
    duration: 0.18,
  },
  done: {
    wave: 'sine',
    notes: [
      [520, 0],
      [720, 0.07],
    ],
    volume: 0.09,
    duration: 0.2,
  },
  cash: {
    wave: 'sine',
    notes: [
      [840, 0],
      [1260, 0.06],
    ],
    volume: 0.11,
    duration: 0.28,
  },
  rival: {
    wave: 'square',
    notes: [
      [210, 0],
      [155, 0.09],
    ],
    volume: 0.06,
    duration: 0.19,
  },
  burst: {
    wave: 'sawtooth',
    notes: [
      [170, 0],
      [42, 0.3, true],
    ],
    volume: 0.13,
    duration: 0.32,
  },
  disc: {
    wave: 'triangle',
    notes: [
      [440, 0],
      [660, 0.09],
      [990, 0.18],
    ],
    volume: 0.1,
    duration: 0.38,
  },
});
/* ============================================================================
   DADOS DO JOGO (v3)
   Escala única de zonas (pedidos, manômetros e etiquetas usam os mesmos nomes):
     Temperatura:   ≤-4 Congelante | -3..-2 Gelado | -1 Fresco | 0 Neutro | 1 Morno | 2..3 Quente | ≥4 Escaldante
     Pressão:       0 Liso | 1..2 Suave | 3..4 Gaseificado | 5 Espumante | ≥6 Extremo
     Concentração:  0..1 Leve | 2..3 Forte | 4..5 Extrato | ≥6 Saturado
     Instabilidade: 0..2 Seguro | 3..5 Arriscado | ≥6 Perigoso
   ============================================================================ */
type GaugeKey = 'temp' | 'press' | 'conc' | 'instab';
const GAUGES = [
  { k: 'temp', lbl: 'Temperatura', min: -6, max: 6, sMin: -3, sMax: 3, col: '#ff944d' },
  { k: 'press', lbl: 'Pressão', min: 0, max: 8, sMin: 0, sMax: 5, col: '#5ca9ff' },
  { k: 'conc', lbl: 'Concentração', min: 0, max: 8, sMin: 0, sMax: 5, col: '#b77cff' },
  { k: 'instab', lbl: 'Instabilidade', min: 0, max: 8, sMin: 0, sMax: 5, col: '#e63956' },
] as const;

// Production and delivery can span several simulation steps in a single lesson.
const lessonNumbers = [0, 1, 2, 2, 3, 4, 5, 5, 6, 7, 7, 7, 8, 8];

/* Ícones em traço (24×24, stroke = currentColor) */
const ICONS: Record<string, string> = {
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
const $ = (id: string) => document.getElementById(id)!;
/* Recorde entre partidas (localStorage quando disponível; senão, só nesta sessão) */
const REC_KEY = 'fabrica-de-tonicos:recorde';

/* ============================================================================
   TUTORIAL UNIFICADO DE 13 PASSOS BLINDADOS ("NOTAS DO MESTRE VALDEMAR")
   ============================================================================ */
const simulation = createWorkshop({
  seed: scenarioSeed(location.search),
  effects: {
    sound: (kind) => {
      SFX.play(kind);
      if (kind === 'fire' || kind === 'burst')
        fx.at($('line-' + state.activeLine), kind === 'fire' ? '#f6ba60' : '#e98de5');
    },
    transfer: workshop.transfer,
    renderAll,
    renderHUD,
    renderDraft,
    renderFast,
    toast,
    floatCash,
    saveRecord,
    enterTutStep,
    practiceStarted,
    afterTransfer: (done) => setTimeout(done, 450),
    marketOpened() {
      window.scrollTo(0, 0);
      clearFeedback();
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
      $('modal-gameover').classList.remove('hidden');
    },
    victory() {
      $('modal-victory').classList.remove('hidden');
      renderHUD();
    },
    victoryClosed: () => $('modal-victory').classList.add('hidden'),
    draftVisible: (visible) => $('modal-draft').classList.toggle('hidden', !visible),
  },
});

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
  isFermenting,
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
  startTutorial: beginTutorial,
  nextTutorial: onTutNextClick,
  stepGame,
  continueEndless,
} = simulation;

function startTutorial() {
  $('modal-start').classList.add('hidden');
  SFX.init();
  beginTutorial();
}

function enterTutStep(step: number) {
  clearSpotlights();
  $('tut-backdrop').classList.remove('hidden');

  const lbl = step === 13 ? 'Concluído' : 'Etapa ' + lessonNumbers[step] + '/8';

  if (step === 1) {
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
    spotEl('panel-orders', 'view');
    spotEl('panel-bench', 'act');
    showTutCard(
      '⚙️ MONTAR A LINHA A',
      'Na <b>Linha A</b>, acople a <b>Serpentina de Gelo</b> e o <b>Injetor de Gás</b> (clique ou teclas <b>2</b> e <b>3</b>). Repare: o líquido no tubo muda de cor, os manômetros mostram os <b>alvos do pedido</b> e as etiquetas do Clube ganham uma seta quando o plano vai atender. Depois clique em <b>Iniciar Produção</b> (ou <b>Espaço</b>).',
      lbl,
      null,
      'pos-rcol',
      false,
    );
  } else if (step === 3) {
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
    showTutCard(
      '📜 ÚLTIMAS NOTAS',
      '<b>Prateleira Viva:</b> garrafas guardadas continuam reagindo — o gás escapa aos poucos e <b>Extratos</b> não gelados fermentam (<b>Fermentado</b> → <b>Safra Rara</b> → azedo). A <b>Madame Vesper</b> às vezes oferece um trocado por garrafas paradas.<br><br><b>Instabilidade:</b> lote <b>Arriscado</b> sofre desconto em clientes comuns e deixa a purga da linha mais longa. O <b>Éter Acelerador</b> corta o tempo, mas agita o lote.<br><br><b>A ordem importa:</b> alguns módulos reagem ao estado do lote — o Injetor de Gás fica instável em lote Quente.<br><br><b>Atalhos:</b> 1–7 módulos • Tab troca de linha • Espaço inicia • E entrega • G guarda • P pausa.<br><br>Agora pratique: entregue 3 pedidos por conta própria.',
      lbl,
      'Começar prática',
      'pos-center',
      true,
    );
  } else if (step === 13) {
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

function showTutCard(
  title: string,
  html: string,
  stepTxt: string,
  btnTxt: string | null,
  posClass: string,
  btnEnabled: boolean,
) {
  const card = $('tut-card');
  if (posClass === 'pos-center') fx.timeline.clear();
  card.className = `tut-card ${posClass}`;
  lesson = {
    title: title.replace(/^[^\p{L}]+/u, ''),
    step: stepTxt,
    body: html.replace(/<br>/g, '\n').replace(/<[^>]+>/g, ''),
    progress: lessonNumbers[state.tutStep] / 8,
    skip: 'Pular tutorial',
    onSkip: skipTutorialToRealGame,
    next: btnEnabled && btnTxt ? btnTxt : undefined,
    onNext: onTutNextClick,
  };
  card.scrollTop = 0;
  paintLesson();
}

function spotEl(id: string, mode: string) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add(mode === 'act' ? 'tut-spot-act' : 'tut-spot-view');
    raiseFrame(el, 70);
  }
}

function clearSpotlights() {
  document.querySelectorAll<HTMLElement>('.tut-spot-view, .tut-spot-act').forEach((el) => {
    el.classList.remove('tut-spot-view', 'tut-spot-act');
    raiseFrame(el);
  });
}

function skipTutorialToRealGame() {
  clearSpotlights();
  $('modal-start').classList.add('hidden');
  $('modal-gameover').classList.add('hidden');
  $('tut-backdrop').classList.add('hidden');
  $('tut-card').classList.add('hidden');
  $('practice-banner').classList.add('hidden');
  beginRealGame();
}

function restartToMenu() {
  clearFeedback();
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
  renderFast();
  layoutWorkshop();
  renderTutChecklist();
  guideWorkshop();
}

function renderPractice() {
  if (state.mode !== 'practice') return;
  const b = practice;
  b.begin();
  const compact = b.width < 520;
  const bottom = compact ? 86 : 54;
  b.frame(rect(2, 2, b.width - 4, bottom - 4), '#192e30', '#467974');
  const title = 'Prática livre · ' + state.practiceDone + '/3 pedidos entregues';
  b.text(title, 13, 22, b.width - (compact ? 26 : 220), '#aff1db', 'bold 13px system-ui');
  b.text('Entregue três pedidos por conta própria.', 13, 39, b.width - (compact ? 26 : 220));
  b.button(
    'market',
    rect(compact ? 9 : b.width - 196, compact ? 45 : 7, compact ? b.width - 18 : 186, compact ? 36 : 40),
    'Pular para o Mercado →',
    skipTutorialToRealGame,
  );
  b.finish(bottom);
}
function renderFeed() {
  const b = feed;
  b.begin();
  b.text('TELÉGRAFO DE PORTO VAPOR', 4, 15, b.width - 8, brass.accent, 'bold 11px system-ui');
  let y = 24;
  if (!state.feed.length) y = b.paragraph('Aguardando movimentação dos rivais...', 4, y, b.width - 8);
  for (const entry of state.feed) {
    const top = y;
    b.draw((ctx) => {
      const image = glyph(entry.icon);
      if (image) ctx.drawImage(image, 4, top + 1, 16, 16);
    });
    y = b.paragraph(entry.text, 26, y, b.width - 30) + 6;
  }
  b.finish(y + 3);
}
function heading(board: Toolbar, key: string, title: string, note: string) {
  board.begin();
  board.background(38);
  const w = board.width,
    space = Math.min(w * 0.35, Math.max(61, note.length * 7));
  board.draw((ctx) => {
    const icon = glyph(key);
    if (icon) ctx.drawImage(icon, 9, 10, 17, 17);
  });
  board.text(title, 32, 24, w - space - 48, brass.title, 'bold 13px Georgia');
  board.text(note, w - 9, 23, space, brass.text, '11px monospace', 'right');
  board.finish(38);
}
function renderLabels() {
  heading(
    ordersHeading,
    'clipboard',
    'QUADRO PNEUMÁTICO',
    state.orders.length + (state.orders.length === 1 ? ' pedido' : ' pedidos'),
  );
  heading(benchHeading, 'gear', 'BANCADA DE ENGENHARIA', state.lines[state.activeLine].name + ' · Tab');
  heading(
    shelfHeading,
    'bottle',
    'PRATELEIRA VIVA',
    state.shelf.filter(Boolean).length + ' / ' + state.shelf.length,
  );
  renderFeed();
  renderPractice();
}

let tickPending = false;
function renderFast() {
  tickPending = true;
  if (displayTime !== clockText()) renderHUD();
  stage?.invalidate();
}

let displayTime = '';
function clockText() {
  const seconds = Math.max(0, Math.floor(state.timeLeft));
  return [Math.floor(seconds / 60), seconds % 60].map((n) => String(n).padStart(2, '0')).join(':');
}

function renderHUD() {
  const real = state.mode === 'real',
    b = toolbar;
  b.begin();
  const w = b.width,
    stacked = w < 960,
    narrow = w < 640,
    pad = narrow ? 5 : 10;
  const height = narrow ? 126 : stacked ? 100 : 58;
  b.background(height);
  const actionsWidth = Math.min(w - 2 * pad, 418);
  const left = w - pad - actionsWidth;
  const brandWidth = stacked ? left - 2 * pad : Math.min(232, Math.max(0, w - 1020));
  if (brandWidth > 140)
    b.brand(rect(pad, 6, brandWidth, 44), 'flask', 'FÁBRICA DE TÔNICOS', 'Oficina Valdemar · Porto Vapor');
  const available = stacked ? w - 2 * pad : left - 2 * pad - (brandWidth > 140 ? brandWidth : 0);
  const x = stacked ? pad : left - pad - available;
  const row = rect(x, stacked ? 51 : 7, available, 44);
  const [day, timer, revenue, cash, event] = cells(
    row,
    narrow ? [0.91, 1, 1.86, 1] : [0.88, 1, 1.94, 1, 2.18],
    narrow ? 3 : 5,
  );
  b.metric(
    'day',
    day,
    'TURNO',
    real
      ? state.day + '/' + (state.endless ? 'Livre' : SEASON)
      : state.mode === 'practice'
        ? 'Prática'
        : 'Tutorial',
  );
  displayTime = clockText();
  b.metric('timer', timer, 'RELÓGIO', displayTime, {
    timer: 'Relógio do turno',
    color: real && state.timeLeft <= 15 ? '#ff949a' : brass.accent,
  });
  const hit = real && state.turnCash >= state.goal;
  b.metric(
    'revenue',
    revenue,
    hit ? 'ALUGUEL GARANTIDO' : 'FATURAMENTO / ALUGUEL',
    real ? '₡ ' + state.turnCash + ' / ' + state.goal : '—',
    {
      accent: hit ? '#92ebbe' : undefined,
      color: hit ? '#92ebbe' : brass.title,
      progress: real ? Math.min(1, state.turnCash / state.goal) : 0,
      tip: 'O aluguel é cobrado sobre o faturamento deste turno',
    },
  );
  b.metric('cash', cash, 'CAIXA', '₡ ' + state.cash, {
    color: brass.accent,
    tip: 'Gaste no Mercado do Cais o que faturar acima do aluguel.',
  });

  const ev = state.event,
    nx = state.nextEvent;
  const last = !state.endless && state.day >= SEASON;
  const next = real ? 'A seguir · ' + (last ? 'fim da temporada' : nx.name) : '';
  const zone = narrow ? rect(pad, 97, w - 2 * pad, 26) : event;
  b.draw((ctx) => {
    const image = glyph(ev.ic);
    if (image) ctx.drawImage(image, zone.x + 3, zone.y + zone.height / 2 - 9, 18, 18);
  });
  const textX = zone.x + 26;
  b.text(
    ev.name,
    textX,
    zone.y + (narrow ? 17 : real ? 18 : 26),
    narrow ? zone.width * 0.45 - 26 : zone.width - 28,
    brass.accent,
    'bold 12px system-ui',
  );
  if (real)
    b.text(
      next,
      narrow ? zone.x + zone.width * 0.46 : textX,
      zone.y + (narrow ? 17 : 34),
      narrow ? zone.width * 0.53 : zone.width - 28,
      brass.text,
      '11px system-ui',
    );
  const info = b.control('event', zone, ev.name + ' · ' + next, null);
  info.role = 'group';
  info.title = real && !last ? ev.desc + ' · A seguir · ' + nx.name + ' — ' + nx.desc : ev.desc;
  info.ariaDescription = info.title;
  const slots = cells(
    rect(narrow ? (w - actionsWidth) / 2 : left, stacked ? 4 : 7, actionsWidth, 44),
    [2.8, 2.55, 1, 1, 1],
    2,
  );
  const disabled = state.mode === 'tutorial';
  b.action('manual', slots[0], 'Caderno de Reações', openManual, {
    icon: 'book',
    text: 'Reações ' + Object.keys(state.discovered).length + '/5',
    disabled,
  });
  b.action('relics', slots[1], 'Relíquias Ativas', openRelicsModal, {
    icon: 'sparkle',
    text: 'Relíquias ' + state.relics.length,
    disabled,
  });
  b.action('pause', slots[2], 'Pausar (P)', togglePause, { icon: 'pause', id: 'btn-pause', disabled });
  b.action('audio', slots[3], 'Som', toggleAudio, {
    icon: SFX.enabled ? 'sound' : 'mute',
    pressed: SFX.enabled,
    id: 'btn-audio',
    disabled,
  });
  b.action('exit', slots[4], 'Sair para o menu', askRestart, { icon: 'cycle', disabled });
  b.finish(height);
  stage?.invalidate();
}

function renderOrders() {
  const board = orderBoard;
  board.begin();
  const pv = getOrderPreview(),
    w = board.width;
  let y = 0;
  if (!state.orders.length) {
    board.paragraph('Tubos pneumáticos aquecendo… Aguardando pedidos de Porto Vapor.', 10, 20, w - 20);
    y = 94;
  }
  for (const o of state.orders) {
    const src = findDeliverSource(o);
    const plan = !src && pv?.kind === 'plan' && matchesOrder(pv.batch, o);
    const dl = deadlineInfo(o),
      color = o.rival ? '#ff9294' : brass.accent;
    const who = o.rival ? o.rival.name + (o.rivBoost ? ' · acelerando' : '') : 'Cliente aguardando';
    const pills = o.pills
      .map(
        (p) =>
          (src ? '✓ ' : pv && checkReqPill(pv.batch, o, p.id) ? (pv.kind === 'plan' ? '→ ' : '✓ ') : '') +
          p.t,
      )
      .join('    ·    ');
    const h = src ? 134 : plan ? 119 : 97;
    const frame = rect(1, y + 1, w - 2, h - 2);
    board.frame(
      frame,
      o.clandestine ? '#291f34' : '#202530',
      src ? '#6ee2b7' : plan ? brass.accent : '#594536',
    );
    board.text(o.name, 12, y + 23, w - 87, brass.title, 'bold 15px Georgia');
    board.text('₡ ' + o.price, w - 12, y + 23, 61, brass.accent, 'bold 14px monospace', 'right');
    board.text(pills, 12, y + 46, w - 24, src ? '#85edc7' : '#ffdfad', 'bold 13px system-ui');
    board.text(who, 12, y + 69, w - 80, color);
    board.text(dl.txt, w - 12, y + 69, 56, color, 'bold 12px monospace', 'right');
    board.widget(rect(12, y + 78, w - 24, 5), { kind: 'progress', fraction: dl.frac, color });
    if (src) {
      const name =
        'Entregar · ' +
        (src.kind === 'line' ? state.lines[src.idx].name : 'Prateleira #' + (src.idx + 1)) +
        '   +₡ ' +
        calcPrice(quoteBatch(src)!, o);
      board.widget(rect(9, y + 92, w - 18, 34), {
        kind: 'button',
        id: 'sell',
        label: name,
        action: () => {},
        selected: true,
        theme: brass,
      });
      board.control(
        'o' + o.id,
        frame,
        name + ' · ' + o.name,
        (e) =>
          src.kind === 'line' ? deliverLineToOrder(src.idx, o.id, e) : deliverShelfToOrder(src.idx, o.id, e),
        { cls: 'btn-deliver' },
      );
    } else if (plan && pv)
      board.text(
        '→ ' + pv.label + ' vai atender   ≈ ₡ ' + calcPrice(pv.batch, o),
        12,
        y + 105,
        w - 24,
        '#83d7c2',
      );
    y += h + 8;
  }
  board.finish(y);
}
function zoneName(kind: string, v: number) {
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

  const b = gaugeBoard;
  b.begin();
  const cols = b.width < 438 ? 2 : 4;
  const w = (b.width + 6) / cols - 6;
  const T = collectTargets();
  const rows = Math.max(1, ...GAUGES.map((g) => T[g.k].length + Number(g.k === 'instab' && s.instab >= 3)));
  const height = 114 + rows * 20;
  b.text('MANÔMETROS · ' + l.name.toUpperCase(), 1, 15, 145, brass.accent, 'bold 11px system-ui');
  const mutations = s.muts || [];
  const top = 26 + Math.max(0, mutations.length - 1) * 18;
  if (!mutations.length) {
    b.text(
      l.status === 'ready' ? 'Lote Pronto' : 'Lote Padrão (' + s.dur + 's)',
      b.width - 1,
      15,
      b.width - 150,
      brass.text,
      '12px system-ui',
      'right',
    );
  }
  mutations.forEach((k, i) => {
    const known = state.discovered[k],
      item = MUTATIONS[k];
    b.draw((ctx) => {
      const icon = glyph(known ? item.ic : 'bolt');
      if (icon) ctx.drawImage(icon, 151, i * 18 + 2, 15, 15);
    });
    b.text(
      known ? item.name : 'Reação Inédita',
      170,
      i * 18 + 15,
      b.width - 171,
      known ? '#dec0ff' : brass.accent,
      'bold 12px system-ui',
    );
  });
  GAUGES.forEach((g, index) => {
    const x = (index % cols) * (w + 6),
      y = top + Math.floor(index / cols) * (height + 6);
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

    const frame = rect(x + 1, y + 1, w - 2, height - 2);
    const center = x + w / 2;
    b.frame(frame, extreme ? '#30261e' : '#161d25', extreme ? brass.accent : '#465061');
    const isOk = (t: GaugeTarget) => (t.dir === 'min' ? val >= t.v : val <= t.v);
    b.widget(rect(center - 46, y + 3, 92, 64), {
      kind: 'gauge',
      fraction: ratio,
      zero: (0 - g.min) / (g.max - g.min),
      color: col,
      targets: T[g.k].map((t) => ({
        fraction: (t.v - g.min) / (g.max - g.min),
        minimum: t.dir === 'min',
        met: isOk(t),
      })),
    });
    const zone = zoneName(g.k, val);
    b.text(
      (g.k === 'temp' && val > 0 ? '+' : '') + val,
      center,
      y + 72,
      w - 12,
      col,
      'bold 14px monospace',
      'center',
    );
    b.text(g.lbl, center, y + 87, w - 12, '#d1dce9', '11px system-ui', 'center');
    b.text(zone, center, y + 103, w - 12, col, 'bold 12px system-ui', 'center');
    const details: string[] = [];
    T[g.k].forEach((t, row) => {
      const ok = isOk(t),
        yy = y + 109 + 20 * row;
      const relation = t.dir === 'min' ? '≥' : '≤';
      const target = (ok ? '✓ ' : '') + relation + ' ' + zoneName(g.k, t.v);
      details.push((ok ? '✓ ' : '') + relation + ' ' + t.v + ' · ' + zoneName(g.k, t.v));
      b.frame(rect(x + 5, yy, w - 10, 18), ok ? '#19332b' : '#302619', ok ? '#419e74' : '#aa7a37', 5);
      const size = Math.max(5, Math.min(12, (w - 75) / t.icons.length));
      b.draw((ctx) =>
        t.icons.forEach((id, i) => {
          const image = glyph(id);
          if (image) ctx.drawImage(image, x + 9 + i * size, yy + 9 - size / 2, size, size);
        }),
      );
      const start = 11 + size * t.icons.length;
      b.text(target, x + start, yy + 13, w - start - 9, ok ? '#bbf7d0' : '#ffd38a', 'bold 11px system-ui');
    });
    if (g.k === 'instab' && val >= 3) {
      details.push(riskNote(val));
      b.text(
        riskNote(val),
        center,
        y + 122 + T[g.k].length * 20,
        w - 10,
        '#ff9eab',
        'bold 11px system-ui',
        'center',
      );
    }
    b.meter(g.k, frame, g.lbl, val, g.min, g.max, val + ' · ' + zone, details.join(' · '));
  });
  b.finish(top + (height + 6) * (GAUGES.length / cols) - 6);
}

const lastColors: string[] = [];
// Native boards own both the action bounds and the local coordinates of the 3D parts.
const rect = (x: number, y: number, w: number, h: number) => new DOMRect(x, y, w, h);
function properties(b: Product) {
  return [...batchProps(b).map((p) => p.t), ...b.tags].join(' · ');
}
const clearPath = new Path2D('M4 4v6h6 M4 10a8 8 0 1 1 .7 6');
const trashPath = new Path2D('M3 6h18 M9 6V3h6v3 M5 6l1 14q0 1 1 1h10q1 0 1-1l1-14 M10 10v7 M14 10v7');
function batchActions(x: number, y: number, w: number) {
  const row = rect(x + 8, y, w - 66, 44);
  const [first, second] = cells(row, [1, 1], 6);
  return { first, second, row, end: rect(x + w - 52, y, 44, 44) };
}
function renderLines() {
  const board = machines;
  board.begin();
  const stacked = board.width < 500;
  const w = stacked ? board.width : (board.width - 8) / 2;
  const h = state.lines.some((l) => l.readyBatch || l.base) ? 189 : 153;
  state.lines.forEach((l, i) => {
    const active = state.activeLine === i,
      st = l.status;
    const x = stacked ? 0 : i * (w + 8),
      y = stacked && !active ? h + 6 : 0;
    const b = l.readyBatch;
    const product =
      b ??
      (st === 'running' || st === 'armed'
        ? l.plan
        : st === 'idle' && (l.queue.length || l.base)
          ? simLine(l)
          : null);
    if (product) lastColors[i] = liquidColor(product);
    const title =
      st === 'running'
        ? (l.dur - l.prog).toFixed(1) + 's'
        : st === 'draining'
          ? 'Drenando ' + l.drainLeft.toFixed(1) + 's'
          : st === 'armed'
            ? 'Engatilhada'
            : b
              ? 'Pronto'
              : product && 'dur' in product
                ? product.dur + 's'
                : 'Vazia';
    const compact = stacked && !active;
    const frame = rect(x + 1, y + 1, w - 2, compact ? 42 : h - 2);
    board.frame(frame, active ? '#28242a' : '#191c24', active ? brass.accent : '#514337');
    board.text(
      l.name.toUpperCase(),
      x + 12,
      y + 20,
      86,
      active ? brass.accent : brass.title,
      'bold 13px Georgia',
    );
    board.text(
      title,
      x + w - 12,
      y + 20,
      w - 108,
      b ? brass.accent : '#aae4dd',
      'bold 12px monospace',
      'right',
    );
    board.control('select' + i, frame, l.name + ' · ' + title, () => selectLine(i), {
      id: 'line-' + i,
      pressed: active,
    });
    const pipe = compact ? rect(x + 10, y + 30, w - 20, 4) : rect(x + 8, y + 29, w - 16, 52);
    if (st === 'running' || st === 'draining') {
      board.progress(
        'flow' + i,
        pipe,
        (st === 'draining' ? 'Líquido restante · ' : 'Produção · ') + l.name,
        lineLevel(l),
        st === 'running' ? title + ' restantes' : title,
        compact ? brass.accent : undefined,
      );
    } else if (compact) board.widget(pipe, { kind: 'progress', fraction: lineLevel(l), color: brass.accent });
    if (compact) return;
    board.window(pipe, 9);
    workshop.place('line-' + i, board.host, pipe);
    if (!b && st !== 'draining') {
      for (let j = 0; j < 4; j++) {
        const m = state.modules.find((m) => m.id === l.queue[j]),
          cx = pipe.x + ((j + 0.5) * pipe.width) / 4;
        board.text(
          m ? m.name.split(' ')[0] : String(j + 1),
          cx,
          y + 94,
          pipe.width / 4 - 3,
          m ? '#ffde92' : '#a2937b',
          'bold 11px system-ui',
          'center',
        );
        if (m && st === 'idle')
          board.control('remove' + i + j, rect(cx - 21, y + 31, 42, 60), 'Remover ' + m.name, (e) =>
            removeMod(i, j, e),
          );
      }
    }
    if (b || l.base) {
      const batch = (b ?? l.base)!;
      const bottle = rect(x + 9, y + 88, 32, 39);
      board.window(bottle);
      workshop.place('batch-' + batch.id, board.host, bottle);
      board.text(
        (b ? '' : 'Base · ') + batch.name,
        x + 48,
        y + 105,
        w - 58,
        brass.title,
        'bold 13px system-ui',
      );
      board.text(properties(batch), x + 48, y + 122, w - 58, brass.accent, '11px system-ui');
    }
    const { first, second, row, end } = batchActions(x, y + h - 52, w);
    if (b) {
      const canDeliver = !b.isRaw && state.orders.some((o) => matchesOrder(b, o)) && canDeliverLineInTut(i);
      board.button(
        'deliver' + i,
        first,
        'Entregar' + (active ? '  E' : ''),
        (e) => quickDeliverLine(i, e),
        !canDeliver,
        true,
      );
      board.button(
        'store' + i,
        second,
        'Guardar' + (active ? '  G' : ''),
        (e) => storeLineBatch(i, e),
        !canStoreLineInTut(i),
        false,
        'store',
      );
      board.iconButton(
        'trash' + i,
        end,
        'Descartar lote da ' + l.name,
        trashPath,
        (e) => trashLineBatch(i, e),
        { disabled: !canTrashLineInTut(), iconColor: '#ff9e90' },
      );
    } else {
      const enabled = st === 'idle' && l.queue.length >= (l.base ? 1 : 2) && canFireLineInTut(i);
      const name =
        st === 'running'
          ? 'Produzindo…'
          : st === 'armed'
            ? 'Aguardando…'
            : st === 'draining'
              ? 'Drenando dutos…'
              : 'Iniciar produção' + (active ? '  [Espaço]' : '');
      const fire = board.button('fire' + i, row, name, (e) => fireLine(i, e), !enabled, true, 'btn-bottle');
      if (!fire.id) fire.id = 'fire-' + i;
      board.iconButton('clear' + i, end, 'Esvaziar ' + l.name, clearPath, (e) => clearLine(i, e), {
        disabled: st !== 'idle' || (!l.queue.length && !l.base),
        iconColor: brass.accent,
      });
    }
  });
  board.finish(h + (stacked ? 50 : 0));
}
function renderModules() {
  const board = moduleBoard;
  board.begin();
  const cols = Math.max(1, Math.min(4, Math.floor(board.width / 162)));
  const w = (board.width + 6) / cols - 6,
    h = w < 195 ? 145 : 117;
  state.modules.forEach((m, i) => {
    const x = (i % cols) * (w + 6),
      y = Math.floor(i / cols) * h;
    const frozen = m.frozenLeft > 0,
      onCd = m.cdLeft > 0,
      locked = m.lockedBy !== null;
    const disabled = locked || onCd || frozen || (state.mode === 'tutorial' && !isModuleAllowedInTut(m.id));
    const status = locked
      ? 'Linha ' + (m.lockedBy ? 'B' : 'A')
      : onCd
        ? 'Rec. ' + m.cdLeft.toFixed(1) + 's'
        : 'halveTime' in m && m.halveTime
          ? '½ tempo'
          : m.time + 's';
    let res = m.resTip;
    if (m.id === 'caldeira' && m.hotLeft > 0) res = 'Aquecida: o próximo uso esquenta mais';
    else if (frozen) res = 'Serpentina congelada';
    else if (m.id === 'redutor' && m.hasResidue) res = 'Borra doce ativa: concentra mais';
    else if (m.id === 'infusor' && m.storedTag) res = 'Aroma guardado: ' + m.storedTag + ' (1 uso)';
    else if (m.id === 'centrifuga' && m.consec >= 1) res = 'Aquecida por atrito';
    const frame = rect(x + 1, y + 1, w - 2, h - 7);
    board.frame(
      frame,
      disabled ? '#181a21' : '#222734',
      frozen ? '#5fd4e3' : 'adv' in m && m.adv ? brass.accent : '#574432',
    );
    const knob = rect(x + 5, y + 4, 37, 37);
    board.window(knob, 8);
    workshop.place('module-' + m.id, board.host, knob);
    board.text(m.name, x + 47, y + 18, w - 53, disabled ? '#b5b1a9' : brass.title, 'bold 12px system-ui');
    board.text(
      (i < 10 ? '[' + ((i + 1) % 10) + ']  ' : '') + status,
      x + 47,
      y + 33,
      w - 53,
      brass.accent,
      'bold 11px monospace',
    );
    const end = board.paragraph(m.desc, x + 9, y + 41, w - 18, '#e1e5ee', '12px system-ui', 15);
    board.paragraph(
      res,
      x + 9,
      end + 4,
      w - 18,
      res === m.resTip ? '#acb8cb' : brass.accent,
      '11px system-ui',
      14,
    );
    if (onCd)
      board.widget(rect(x + 5, y + h - 11, w - 10, 4), {
        kind: 'progress',
        fraction: m.cdLeft / m.cdMax,
        color: brass.accent,
      });
    board.control(
      m.id,
      frame,
      m.name + ' · ' + status + ' · ' + m.desc + ' · ' + res,
      () => addModule(m.id),
      { id: 'mod-' + m.id, disabled },
    );
  });
  board.finish(Math.ceil(state.modules.length / cols) * h);
}
function renderShelf() {
  const board = shelfBoard;
  board.begin();
  const w = board.width,
    training = state.mode === 'tutorial',
    offer = state.vesper.offer;
  let y = 0;
  state.shelf.forEach((b, i) => {
    const bid = offer && offer.id === b?.id ? offer : null;
    const crystal = b?.tags.includes('Cristalizado');
    const gas = b && !training && !b.isRaw && !b.spoiled && !crystal && b.press > 0;
    const ferment = b && isFermenting(b);
    const h = b ? 124 + (ferment || crystal ? 24 : 0) + (gas ? 24 : 0) + (bid ? 39 : 0) : 76;
    const frame = rect(1, y + 1, w - 2, h - 2);
    board.frame(frame, '#201c1a', state.selectedShelfIdx === i ? brass.accent : '#67492d');
    const rack = rect(5, y + h - 12, w - 10, 10);
    board.window(rack);
    workshop.place('rack-' + i, board.host, rack);
    if (!b) {
      board.text('Suporte ' + (i + 1), w / 2, y + 39, w - 16, '#c9a987', 'bold 13px Georgia', 'center');
      y += h + 6;
      return;
    }
    const slot = rect(11, y + 8, 42, 50);
    board.window(slot);
    workshop.place('batch-' + b.id, board.host, slot);
    board.text('#' + (i + 1) + '  ' + b.name, 60, y + 24, w - 72, brass.title, 'bold 14px Georgia');
    board.text(properties(b), 60, y + 43, w - 72, brass.accent, '12px system-ui');
    board.control('slot' + i, frame, b.name + ' ' + properties(b), () => selectShelfBottle(i), {
      pressed: i === state.selectedShelfIdx,
      id: 'slot-' + i,
    });
    y += 60;
    const bar = (label: string, fraction: number, color: string) => {
      board.text(label, 12, y + 13, w - 24, color);
      board.widget(rect(12, y + 17, w - 24, 3), { kind: 'progress', fraction, color });
      y += 24;
    };
    if (ferment)
      bar(
        ['Fermentando…', 'Maturando Safra Rara…', 'Risco de azedar…'][b.fermStage],
        b.fermProg / FERM_T[Math.min(2, b.fermStage)],
        b.fermStage === 2 ? '#ff9294' : brass.accent,
      );
    else if (crystal) bar('Congelado no tempo', 1, '#78dfec');
    if (gas) bar('Gás ' + b.press + ' · escapando', 1 - b.gasProg / GAS_T, '#98cefc');
    const { first, second, end } = batchActions(0, y, w);
    if (!b.spoiled && !b.isRaw)
      board.button('sell' + i, first, 'Entregar', (e) => quickDeliverShelf(i, e), training);
    if (!b.spoiled)
      board.button(
        'pour' + i,
        second,
        b.isRaw ? 'Injetar' : 'Reprocessar',
        (e) => pourBottle(i, e),
        training && state.tutStep !== 9,
        true,
        'pour',
      );
    board.iconButton(
      'delete' + i,
      end,
      'Descartar ' + b.name + ' do suporte ' + (i + 1),
      trashPath,
      (e) => trashBottle(i, e),
      { disabled: training, iconColor: '#ff9e90' },
    );
    y += 47;
    if (bid) {
      board.button(
        'vesper' + i,
        rect(8, y, w - 16, 31),
        'Vesper paga ₡ ' + bid.price,
        (e) => sellToVesper(i, e),
        false,
        true,
      );
      board.widget(rect(10, y + 31, w - 20, 3), {
        kind: 'progress',
        fraction: bid.left / bid.max,
        color: brass.accent,
      });
      y += 39;
    }
    y += 23;
  });
  board.finish(y);
}
function quickActions() {
  const host = $('quick-nav');
  const hidden = innerWidth > 1040 || !(state.mode === 'real' || state.mode === 'practice');
  if (host.hidden !== hidden) host.hidden = hidden;
  if (hidden) return;
  nav.begin();
  const w = nav.width,
    clock = state.mode === 'practice' ? 'Prática' : displayTime;
  const targets = [
    ['Pedidos', 'panel-orders'],
    ['Produção', 'lines-grid'],
    ['Prateleira', 'panel-shelf'],
  ];
  const unit = (w - 77) / 3;
  targets.forEach(([label, id], i) => {
    const target = $(id);
    nav.button(
      id,
      new DOMRect(i * unit, 2, unit - 4, 43),
      label,
      () => target.scrollIntoView({ block: 'start' }),
      false,
      i === 1,
    );
  });
  const pause = nav.button('clock', new DOMRect(w - 77, 2, 76, 43), 'Ⅱ  ' + clock, togglePause);
  const label = 'Pausar · ' + clock;
  if (pause.ariaLabel !== label) pause.ariaLabel = label;
  nav.finish(48);
}
function layoutWorkshop(full = true) {
  tickPending = false;
  quickActions();
  if (full) {
    renderLabels();
    renderGauges();
  }
  workshop.resetLayout();
  renderLines();
  renderModules();
  renderShelf();
  renderOrders();
}
function toggleAudio() {
  SFX.enabled = !SFX.enabled;
  renderHUD();
}

function openManual() {
  if (state.mode === 'real' || state.mode === 'practice') state.paused = true;
  $('modal-manual').classList.remove('hidden');
}

function openRelicsModal() {
  if (state.mode === 'real' || state.mode === 'practice') state.paused = true;
  $('modal-relics').classList.remove('hidden');
}

function closeModals() {
  $('modal-manual').classList.add('hidden');
  $('modal-relics').classList.add('hidden');
  if (state.mode === 'real' || state.mode === 'practice') state.paused = false;
}

function clearFeedback() {
  notices.clear();
  fx.timeline.clear();
}

function toast(msg: string, cls = '') {
  const color = cls === 'good' ? '#93edbd' : cls === 'warn' ? '#ff93a7' : brass.accent;
  notices.push(msg.replace(/^[^\p{L}\p{N}"\[]+/u, ''), color, 2900);
}

function floatCash(txt: string, ev?: { clientX?: number; clientY?: number }) {
  fx.burst(ev?.clientX || innerWidth / 2, ev?.clientY || innerHeight / 2, '#f5c25d', txt);
}

function riskNote(instab: number) {
  if (instab <= 2) return '';
  const purge = `purga ${instab >= 6 ? '3×' : '2×'}`;
  if (hasRelic('contrabando')) return purge;
  const pct = Math.round((1 - Math.max(0.4, 1 - 0.12 * (instab - 2))) * 100);
  return `−${pct}% · ${purge}`;
}

function batchProps(b: Product) {
  const p: { t: string; c: string }[] = [];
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

function practiceStarted() {
  window.scrollTo(0, 0);
  clearFeedback();
  clearSpotlights();
  $('tut-backdrop').classList.add('hidden');
  $('tut-card').classList.add('hidden');
  $('practice-banner').classList.remove('hidden');
  toast(
    '🍾 O Extrato do Mestre está fermentando na prateleira: quando virar [Fermentado], serve ao Salão Clandestino.',
    'disc',
  );
  renderAll();
}

// Follow an action once, leaving manual scrolling alone between changes.
let guidedTarget: HTMLElement | null = null;
function guideWorkshop() {
  const step = state.tutStep;
  let selector = '';
  if (state.mode === 'tutorial') {
    if (step === 4 || step === 11 || (step === 8 && !state.tutTaskDeliver))
      selector = '#orders-body .btn-deliver';
    else if (step === 8 && !state.tutTaskStore)
      selector = state.activeLine === 1 ? '#lines-grid .store:enabled' : '#line-1';
    else if (step === 9 && !state.lines[1].base) selector = '#shelf-list .pour:enabled';
    else if ([2, 5, 6, 9].includes(step))
      selector = '#lines-grid .btn-bottle:enabled, #mods-grid button:enabled';
  }
  const next = selector ? document.querySelector<HTMLElement>(selector) : null;
  if (next === guidedTarget) return;
  guidedTarget?.classList.remove('tut-target');
  guidedTarget = next;
  next?.classList.add('tut-target');
  if (!next || innerWidth > 1040) return;
  const bounds = next.getBoundingClientRect(),
    bottom = $('tut-card').getBoundingClientRect().top - 12;
  if (bounds.top < 12 || bounds.bottom > bottom)
    window.scrollBy(0, bounds.top + (bounds.height - bottom) / 2);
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
  lesson.hint = items.map(([done, text]) => (done ? '✓ ' : '○ ') + text).join('\n');
  paintLesson();
}

function gameTick() {
  const now = Date.now();
  const dt = elapsedSeconds(now - lastTs);
  lastTs = now;
  stepGame(dt);
}

let revision = 0,
  chosenOffer: number | undefined;
function renderDraft() {
  chosenOffer = undefined;
  $('modal-draft').dataset.revision = String(++revision);
}
function workshopDraft(): Sheet {
  const d = state.draft!,
    c = shopCosts(),
    stats = state.stats ?? newStats();
  const shop = (
    id: string,
    title: string,
    description: string,
    cost: number | null,
    buy: () => void,
    reason = '',
  ): Choice => ({
    id,
    title,
    group: 'Mercado do Cais · ₡ ' + state.cash,
    description: description + '\n' + (reason || '₡ ' + cost),
    disabled: !!reason || cost === null || state.cash < cost,
    action: buy,
  });
  const lost = RIVALS.map((r) => r.name + ' ' + stats.lost[r.id]).join(' · ');
  return {
    width: 900,
    eyebrow: 'Oficina Valdemar · turno ' + state.day,
    title: 'Intervalo de oficina',
    description:
      'Faturamento ₡ ' +
      state.turnCash +
      '   /   Aluguel pago ₡ ' +
      state.goal +
      '   /   Excedente ₡ ' +
      (state.turnCash - state.goal) +
      '\nEntregas ' +
      stats.deliveries +
      ' · Vesper ' +
      stats.vesper +
      ' · Melhor venda ' +
      (stats.best ? stats.best.name + ' ₡ ' + stats.best.val : '—') +
      '\nPedidos perdidos · ' +
      lost +
      ' · Desistências ' +
      stats.expired +
      (stats.muts.length ? '\nReações · ' + stats.muts.join(', ') : '') +
      '\nPróximo aluguel ₡ ' +
      rentFor(state.day + 1) +
      ' · ' +
      state.nextEvent.name +
      ' — ' +
      state.nextEvent.desc,
    choices: [
      ...d.opts.map((o, i) => ({
        id: 'offer-' + i,
        group: 'Escolha de melhoria · restam ' + d.picksLeft,
        title: o.d.name,
        description:
          (o.kind === 'mod'
            ? 'Módulo avançado · ' + o.d.time + 's'
            : o.kind === 'relic'
              ? 'Relíquia'
              : 'Bônus') +
          '\n' +
          o.d.desc,
        selected: chosenOffer === i,
        action: () => {
          chosenOffer = i;
          $('modal-draft').dataset.revision = String(++revision);
        },
      })),
      shop(
        'reroll',
        'Trocar ofertas',
        'Sortear novas melhorias.',
        c.reroll,
        buyReroll,
        draftPool().length <= 3 ? 'Sem outras ofertas' : '',
      ),
      shop(
        'second',
        'Segunda melhoria',
        'Leve duas ofertas neste intervalo.',
        c.second,
        buySecond,
        d.second ? 'Já comprada' : d.opts.length < 2 ? 'Sem ofertas' : '',
      ),
      shop(
        'shelf',
        'Prateleira extra',
        'Mais um suporte permanente. Hoje há ' + state.shelf.length + '.',
        c.shelf,
        buyShelf,
        c.shelf === null ? 'Máximo' : '',
      ),
    ],
    actions: [
      {
        id: 'pick',
        label: 'Confirmar melhoria',
        disabled: chosenOffer === undefined,
        action: () => {
          if (chosenOffer !== undefined) pickDraft(chosenOffer);
        },
      },
    ],
  };
}
type GaugeTarget = { v: number; dir: string; icons: string[] };
function collectTargets() {
  const T: Record<GaugeKey, GaugeTarget[]> = { temp: [], press: [], conc: [], instab: [] };
  const add = (k: GaugeKey, v: number, dir: string, ic: string) => {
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

function loadRecord() {
  try {
    const r = JSON.parse(localStorage.getItem(REC_KEY) ?? 'null');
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

function onKey(e: KeyboardEvent) {
  if (e.ctrlKey || e.metaKey || e.altKey || state.mode === 'menu') return;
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
  if (k === 'tab' && !e.shiftKey && !(e.target instanceof HTMLButtonElement)) {
    e.preventDefault();
    selectLine(state.activeLine === 0 ? 1 : 0);
    return;
  }
  if (k === ' ') {
    if (e.target instanceof HTMLButtonElement) return;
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

let wasPaused = false;
function askRestart() {
  if (state.mode === 'menu') return;
  wasPaused = state.paused;
  state.paused = true;
  $('modal-confirm').classList.remove('hidden');
}

function cancelRestart() {
  $('modal-confirm').classList.add('hidden');
  state.paused = !!wasPaused;
}

function liquidColor(s: Product) {
  if (s.isRaw) return 'rgba(183,124,255,0.9)';
  const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const t = Math.max(-5, Math.min(5, s.temp)) / 5;
  let c = t < 0 ? mix([201, 138, 75], [79, 209, 197], -t) : mix([201, 138, 75], [255, 96, 56], t);
  const k = Math.max(0, Math.min(6, s.conc)) / 6;
  c = mix(c, [112, 52, 140], k * 0.4);
  return `rgba(${c[0]},${c[1]},${c[2]},${(0.55 + 0.4 * k).toFixed(2)})`;
}

const brass = {
  panel: '#28231e',
  card: '#1c1917',
  line: '#715236',
  title: '#fff0ca',
  text: '#e1d2be',
  accent: '#efb965',
  primary: '#905022',
  hover: '#ad692e',
  scrim: '#100d0bec',
};

// Inicialização silenciosa
loadRecord();
resetModules();
const gaugeBoard = new Board($('gauges-deck'), brass);
const glyph = glyphs(ICONS, () => stage?.invalidate());
bindFrame(document.body, { fill: '#111418' });
for (const host of document.querySelectorAll<HTMLElement>('.col-panel'))
  bindFrame(host, { fill: ['#191e25f7', '#111418fc'], border: '#c98a4b4d', radius: 11, clip: true });
for (const [id, label] of [
  ['orders-body', 'Pedidos'],
  ['bench-body', 'Bancada'],
  ['shelf-body', 'Prateleira'],
])
  bindFrame($(id), { scroll: { label, color: brass.accent } });
bindFrame($('tut-backdrop'), { fill: '#080a0eb8', layer: 60 });
bindFrame($('quick-nav'), { fill: '#14181f', border: '#805c37', layer: 80 });
bindFrame($('tut-card'), {
  fill: ['#241e18', '#15120f'],
  border: '#e3b278',
  thickness: 2,
  radius: 13,
  scroll: { label: 'Notas do Mestre Valdemar', color: brass.accent },
  layer: 100,
});
bindFrame($('toast-stack'), { layer: 90 });
const toolbar = new Toolbar($('top'), brass, glyph);
const ordersHeading = new Toolbar($('orders-head'), brass, glyph),
  benchHeading = new Toolbar($('bench-head'), brass, glyph),
  shelfHeading = new Toolbar($('shelf-head'), brass, glyph),
  feed = new Board($('rivals-feed-list'), brass),
  practice = new Board($('practice-banner'), brass);
let lesson: Lesson;
function paintLesson() {
  teach(coach, lesson, innerHeight <= 560);
}
const coach = new Board($('lesson'), brass);
workshop.resize = () => {
  notices.reflow();
  renderHUD();
  layoutWorkshop();
  if (lesson && state.mode === 'tutorial') {
    paintLesson();
    guidedTarget?.classList.remove('tut-target');
    guidedTarget = null;
    guideWorkshop();
  }
};
const nav = new Board($('quick-actions'), brass);
const machines = new Board($('lines-grid'), brass),
  moduleBoard = new Board($('mods-grid'), brass),
  shelfBoard = new Board($('shelf-list'), brass),
  orderBoard = new Board($('order-list'), brass);
const boards = [machines, moduleBoard, shelfBoard, orderBoard, gaugeBoard];
workshop.layoutParts = () => {
  // Scroll only moves the anchors. The simulation requests a full render on recipe or order changes.
  const resized = boards.some((board) => board.host.clientWidth !== board.width);
  if (resized || tickPending) layoutWorkshop(resized);
};
let stage: ReturnType<typeof mount>;
const notices = new Notices(
  $('toast-stack'),
  fx.timeline,
  () => stage?.invalidate(),
  4,
  () => state.mode !== 'tutorial',
);

renderAll();
document.addEventListener('keydown', onKey);
// Botão clicado não fica com foco (senão Espaço/Enter o acionariam de novo)
document.addEventListener(
  'click',
  (event) => {
    if (!event.detail) return;
    const a = document.activeElement;
    if (a instanceof HTMLButtonElement) a.blur();
  },
  true,
);
workshop.dialogs = {
  theme: brass,
  read(id) {
    switch (id) {
      case 'modal-manual':
        return {
          width: 780,
          eyebrow: 'Oficina Valdemar',
          title: 'Caderno de Reações',
          description: 'Mutações descobertas nesta partida e pistas para as próximas.',
          cards: Object.entries(MUTATIONS).map(([key, d]) =>
            state.discovered[key]
              ? { title: d.name, description: d.cond + '\n' + d.desc }
              : {
                  title: 'Reação desconhecida',
                  description:
                    'Pista · ' + d.cond + '\nProduza um lote nessas condições para registrar o efeito.',
                },
          ),
          actions: [{ id: 'closeManual', label: 'Fechar', action: closeModals }],
        };
      case 'modal-relics':
        return {
          width: 660,
          eyebrow: 'Oficina Valdemar',
          title: 'Relíquias da oficina',
          description: state.relics.length
            ? 'Melhorias permanentes ativas nesta partida'
            : 'Nenhuma relíquia ativa ainda. Pague o aluguel de um turno para escolher no Intervalo de Oficina.',
          cards: state.relics.map((r) => ({ title: r.name, description: r.desc })),
          actions: [{ id: 'closeRelics', label: 'Fechar', action: closeModals }],
        };
      case 'modal-gameover':
      case 'modal-victory': {
        const won = id === 'modal-victory';
        const stats = state.stats ?? newStats();
        const lost = RIVALS.map((r) => r.name + ' · ' + stats.lost[r.id]).join('\n');
        return {
          width: 790,
          eyebrow: 'Oficina Valdemar   /   Turno ' + state.day,
          title: won ? 'A oficina é sua!' : 'Despejo',
          description: won
            ? 'Você pagou os aluguéis da temporada e recebeu a escritura da Oficina Valdemar.'
            : 'O faturamento do turno não cobriu o aluguel.',
          cards: [
            {
              title: 'Fechamento do turno',
              description: `Faturamento ₡ ${state.turnCash}\nAluguel ₡ ${state.goal}\n${won ? 'Excedente' : 'Faltaram'} ₡ ${Math.abs(state.turnCash - state.goal)}`,
            },
            {
              title: 'Entregas',
              description:
                stats.deliveries +
                ' pedidos · ' +
                stats.vesper +
                ' à Vesper\nMelhor venda · ' +
                (stats.best ? '₡ ' + stats.best.val + ' ' + stats.best.name : '—'),
            },
            { title: 'Pedidos perdidos', description: lost + '\nDesistências · ' + stats.expired },
            {
              title: 'Partida',
              description: `Aluguéis pagos · ${won ? state.day : state.day - 1}\nFaturamento total ₡ ${state.totalRevenue}\nRelíquias · ${state.relics.length}`,
            },
            {
              title: 'Reações · ' + Object.keys(state.discovered).length + '/5',
              description: stats.muts.length
                ? 'Neste turno · ' + stats.muts.join(', ')
                : 'Nenhuma descoberta neste turno.',
            },
          ],
          footer:
            'Recorde · ' + record.bestDay + ' aluguéis pagos   /   Maior faturamento ₡ ' + record.bestRevenue,
          actions: [
            won
              ? { id: 'endless', label: 'Continuar em modo livre', action: continueEndless }
              : { id: 'newGame', label: 'Nova Partida', action: skipTutorialToRealGame },
            { id: 'menu', label: 'Menu Inicial', action: restartToMenu },
          ],
        };
      }
      case 'modal-draft':
        return workshopDraft();
      case 'modal-start':
        return {
          preview: workshopArt,
          width: 780,
          eyebrow: 'Oficina Valdemar   /   Porto Vapor, 1928',
          title: 'Fábrica de Tônicos',
          description:
            'Você herdou o laboratório do Mestre Valdemar. Combine módulos, prepare tônicos sob pressão e dispute os contratos da cidade. Pague os ' +
            SEASON +
            ' aluguéis da temporada para conquistar a escritura. Se faltar faturamento no fim de um turno, é despejo.',
          cards: [
            {
              title: '01   Ferro & Vapor',
              description: 'Aceleram quando suas duas linhas produzem ao mesmo tempo.',
            },
            {
              title: '02   Gelo Seco Co.',
              description: 'Velozes nos gelados, desistem se você iniciar um lote que atende ao pedido.',
            },
            {
              title: '03   Madame Vesper',
              description: 'Faz ofertas baixas por garrafas paradas na prateleira.',
            },
          ],
          footer:
            record.bestDay || record.bestRevenue || record.muts.length
              ? 'Recorde · ' +
                record.bestDay +
                ' aluguéis pagos   /   Maior faturamento ₡ ' +
                record.bestRevenue +
                '   /   Reações ' +
                record.muts.length +
                '/5   /   Vitórias ' +
                record.wins
              : 'Nenhuma partida registrada ainda.',
          actions: [
            { id: 'tutorial', label: 'Abrir a Oficina (Tutorial)', action: startTutorial },
            { id: 'market', label: 'Pular para o Mercado', action: skipTutorialToRealGame },
          ],
        };
      case 'modal-pause':
        return {
          eyebrow: 'Oficina Valdemar',
          title: 'Pausado',
          description: 'O relógio, os rivais e a prateleira estão parados.',
          cards: [
            {
              title: 'Montagem',
              description:
                '1–0   Acoplar módulo\nTab   Trocar a linha selecionada\nEspaço   Iniciar produção',
            },
            {
              title: 'Lote pronto',
              description: 'E   Entregar ao melhor pedido\nG   Guardar na prateleira\nP ou Esc   Continuar',
            },
          ],
          actions: [{ id: 'resume', label: 'Continuar', action: togglePause }],
        };
      case 'modal-confirm':
        return {
          eyebrow: 'Oficina Valdemar',
          title: 'Sair da partida?',
          description: 'O progresso desta partida será perdido. O recorde fica guardado.',
          actions: [
            { id: 'cancel', label: 'Continuar jogando', action: cancelRestart },
            { id: 'exit', label: 'Sair para o menu', action: restartToMenu },
          ],
        };
    }
  },
};
workshop.paused = () => state.paused;
const disposeWorkshop = workshop.dispose;
workshop.dispose = () => {
  disposeWorkshop?.();
  notices.dispose();
  SFX.dispose();
};
stage = mount(workshop, {
  interval: 100,
  tick: gameTick,
  resetClock: () => {
    lastTs = Date.now();
  },
});
