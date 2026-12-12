import { expeditionRandom } from '../../engine/clock.ts';
const effects = {
  beep(_kind: string) {},
  render() {},
  centerMap() {},
  showEnd() {},
  showDraft() {},
  hideModal() {},
};
export function bindPresentation(callbacks: Partial<typeof effects>) {
  Object.assign(effects, callbacks);
}
export const setModal = (value: string | null) => {
  modalType = value;
};
export const setTutorial = (value: Tutorial | null) => {
  tut = value;
};
export const setPaused = (value: boolean) => {
  paused = value;
};
export const setSpeed = (value: number) => {
  speed = value;
};
/* ---------- 1. Utilidades e balanceamento ---------- */

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const fmt = (t: number) => {
  t = Math.ceil(Math.max(0, t));
  return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
};
const sec = (t: number) => Math.max(0, Math.ceil(t)) + 's';
const pct = (v: number) => Math.round(v * 100) + '%';
const num = (v: number) => Number(v.toFixed(1)).toLocaleString('pt-BR');
const esc = (s: unknown) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!,
  );

// Todos os números de ajuste fino ficam aqui, para facilitar o playtest.
const BAL = {
  reach: [2.6, 2.8, 2.8],
  bossReach: 3.6,
  moveRange: 3.5,
  travel: 1.65,
  spawnEvery: { slow: 4.8, normal: 3.4, fast: 2.4 },
  spawnJitter: 1.8,
  localFloor: 2,
  life: [38, 26],
  moonLife: 4,
  recovery: [11, 6],
  injury: [16, 12],
  recallRest: 3,
  rivalSpeed: { relaxed: 1.25, normal: 0.92, hard: 0.76 },
  rivalJobs: 1,
  bossAt: 0.5,
  bossLead: 18,
  bossLife: 75,
  finalPhase: 22,
  endWarning: 15,
  depletion: 0.12,
  minRich: 0.45,
  regrowth: 0.0015, // riqueza perdida por exploração e recuperada por segundo
  showObstacleAttr: true, // false = o jogador deduz o atributo só pela pista
};

const ATTR = ['Mobilidade', 'Conhecimento', 'Técnica', 'Percepção', 'Resistência'];
const ATTR_ICON = ['mob', 'know', 'gear', 'eye', 'shield'];
const CAT = ['Descoberta', 'Conhecimento', 'Artefatos', 'Transformação'];
const CAT_ICON = ['discovery', 'knowledge', 'artifact', 'bolt'];
const FC = ['#8fe3b9', '#f59a4a', '#9aa5ff']; // cores reservadas às facções
const FCLASS = ['mint', 'amber', 'indigo'];
const IMMUNE = ['Mecânico', 'Ferramenta', 'Artefato', 'Consumível'];
const SIGIL: Record<string, { n: string; g: string; fx: [number, string][] }> = {
  sun: {
    g: '☀',
    n: 'Solar',
    fx: [
      [2, 'Solares recuperam 30% mais rápido'],
      [4, 'Vitórias com Solares aceleram as outras missões em 2s'],
    ],
  },
  moon: { g: '☾', n: 'Lunar', fx: [[2, 'Novas oportunidades duram +4s (a cada 2 Lunares)']] },
  leaf: {
    g: '❋',
    n: 'Verde',
    fx: [
      [2, 'Equipes com Verdes têm 20% menos risco'],
      [4, 'Verdes recuperam 20% mais rápido'],
    ],
  },
};
const TERRAIN: Record<string, { n: string; f: string }> = {
  forest: { n: 'Bosque', f: '#3b5a48' },
  plain: { n: 'Planície', f: '#66735a' },
  mountain: { n: 'Montanha', f: '#6d736c' },
  water: { n: 'Rio', f: '#33626e' },
  ruin: { n: 'Ruínas', f: '#7a6e58' },
};
const PACK_ICON: Record<string, string> = {
  first: 'discovery',
  tech: 'gear',
  lore: 'knowledge',
  safe: 'naturalist',
  follow: 'fox',
  parallel: 'compass',
};
const TREAS_ICON: Record<string, string> = {
  solo: 'eye',
  hour: 'hourglass',
  right: 'flag',
  ghost: 'camp',
  fractal: 'star',
  sacrifice: 'bolt',
  bridge: 'sun',
  surge: 'change',
};

/* ---------- 2. Dados ---------- */
// n nome · a atributos [Mob, Con, Téc, Per, Res] · s sigilo · ab habilidade · k rótulo curto · d descrição
const R: Record<
  string,
  { n: string; a: number[]; tag: string; s: string; ab: string; k: string; d: string }
> = {
  scout: {
    n: 'Batedor',
    a: [4, 0, 0, 4, 1],
    tag: 'Ágil',
    s: 'moon',
    ab: 'pioneer',
    k: 'Inéditas: −30% tempo',
    d: 'Em locais nunca explorados, a missão leva 30% menos tempo.',
  },
  scholar: {
    n: 'Erudito',
    a: [0, 5, 1, 2, 0],
    tag: 'Erudito',
    s: 'sun',
    ab: 'lore',
    k: 'Conhecimento +35%',
    d: '+35% de prestígio em missões de Conhecimento.',
  },
  engineer: {
    n: 'Engenheiro',
    a: [1, 1, 5, 0, 2],
    tag: 'Técnico',
    s: 'sun',
    ab: 'mech',
    k: 'Mecânicos: Técnica ×2',
    d: 'Dobra a Técnica de cada recurso Mecânico que estiver na mesma equipe.',
  },
  climber: {
    n: 'Alpinista',
    a: [5, 0, 0, 1, 3],
    tag: 'Ágil',
    s: 'leaf',
    ab: 'vertical',
    k: 'Ignora altura',
    d: 'Ignora o obstáculo “acesso vertical”.',
  },
  naturalist: {
    n: 'Naturalista',
    a: [1, 3, 0, 3, 2],
    tag: 'Orgânico',
    s: 'leaf',
    ab: 'nature',
    k: 'Bosque: +40%',
    d: '+40% de prestígio em missões situadas em Bosque.',
  },
  rope: {
    n: 'Cordame',
    a: [3, 0, 1, 0, 2],
    tag: 'Ferramenta',
    s: 'leaf',
    ab: 'protect',
    k: 'Menos ferimentos',
    d: 'Reduz bastante o risco de ferimento de toda a equipe.',
  },
  automaton: {
    n: 'Autômato',
    a: [1, 0, 5, 0, 4],
    tag: 'Mecânico',
    s: 'sun',
    ab: 'tireless',
    k: 'Incansável',
    d: 'Não precisa de recuperação: volta livre assim que a missão termina.',
  },
  raven: {
    n: 'Corvo',
    a: [4, 0, 0, 5, 0],
    tag: 'Voador',
    s: 'moon',
    ab: 'reveal',
    k: 'Voa · revela área',
    d: 'Ignora “acesso vertical” e, ao concluir, revela uma área maior do atlas.',
  },
  lens: {
    n: 'Lente prismática',
    a: [0, 2, 2, 4, 0],
    tag: 'Ferramenta',
    s: 'moon',
    ab: 'precision',
    k: 'Mecanismos +20%',
    d: '+20% de qualidade em missões com “mecanismo delicado”.',
  },
  crystal: {
    n: 'Cristal solar',
    a: [0, 3, 2, 0, 0],
    tag: 'Artefato',
    s: 'sun',
    ab: 'amplify',
    k: '+2 Conhec. por aliado',
    d: 'Soma +2 de Conhecimento para cada aliado na equipe.',
  },
  medic: {
    n: 'Curandeira',
    a: [0, 2, 0, 2, 4],
    tag: 'Orgânico',
    s: 'leaf',
    ab: 'heal',
    k: 'Protege e recupera',
    d: 'Reduz muito o risco de ferimento e encurta em 35% a recuperação da equipe.',
  },
  mole: {
    n: 'Escavador',
    a: [1, 0, 4, 1, 4],
    tag: 'Mecânico',
    s: 'sun',
    ab: 'dig',
    k: 'Ignora soterramento',
    d: 'Ignora o obstáculo “material soterrado”.',
  },
  fox: {
    n: 'Raposa',
    a: [3, 0, 0, 4, 1],
    tag: 'Orgânico',
    s: 'leaf',
    ab: 'follow',
    k: 'Desdobramentos +40%',
    d: '+40% de prestígio em desdobramentos.',
  },
  compass: {
    n: 'Bússola',
    a: [2, 1, 0, 4, 0],
    tag: 'Ferramenta',
    s: 'moon',
    ab: 'global',
    k: 'Passiva: acelera',
    d: 'Passiva: basta estar na expedição. Cada Descoberta concluída acelera suas outras missões em 2s.',
  },
  salve: {
    n: 'Unguento',
    a: [0, 0, 0, 0, 5],
    tag: 'Consumível',
    s: 'leaf',
    ab: 'salve',
    k: 'Evita 1 ferimento',
    d: 'Evita o primeiro ferimento da equipe. Só é consumido quando de fato evita um.',
  },
  drone: {
    n: 'Sonda',
    a: [3, 1, 2, 3, 0],
    tag: 'Mecânico',
    s: 'moon',
    ab: 'reveal',
    k: 'Voa · revela área',
    d: 'Ignora “acesso vertical” e, ao concluir, revela uma área maior do atlas.',
  },
  archivist: {
    n: 'Arquivista',
    a: [0, 5, 0, 3, 1],
    tag: 'Erudito',
    s: 'sun',
    ab: 'chain',
    k: 'Passiva: acelera',
    d: 'Passiva: basta estar na expedição. Cada missão de Conhecimento concluída acelera as outras em 2s.',
  },
  lantern: {
    n: 'Lanterna',
    a: [0, 1, 2, 4, 0],
    tag: 'Ferramenta',
    s: 'sun',
    ab: 'follow',
    k: 'Desdobramentos +40%',
    d: '+40% de prestígio em desdobramentos.',
  },
};
// Obstáculos: pista textual, atributo principal (a), alternativo (alt) e habilidades que o ignoram (skip).
const O: Record<string, { text: string; a: number; alt: number; skip?: string[] }> = {
  height: { text: 'acesso vertical', a: 0, alt: 3, skip: ['vertical', 'reveal'] },
  ancient: { text: 'inscrições antigas', a: 1, alt: 3 },
  device: { text: 'mecanismo delicado', a: 2, alt: 1 },
  unstable: { text: 'estrutura instável', a: 4, alt: 2 },
  hidden: { text: 'vestígios discretos', a: 3, alt: 1 },
  terrain: { text: 'terreno acidentado', a: 0, alt: 4 },
  buried: { text: 'material soterrado', a: 2, alt: 4, skip: ['dig'] },
  wild: { text: 'fauna arisca', a: 3, alt: 1 },
  growth: { text: 'vegetação densa', a: 4, alt: 0 },
  rare: { text: 'material incomum', a: 1, alt: 2 },
  water: { text: 'travessia inundada', a: 0, alt: 2 },
};
const T = [
  {
    n: 'Observatório de Nacre',
    c: 1,
    b: 'Uma torre desmoronada guarda inscrições e um mecanismo ainda ativo. A entrada fica acima do solo.',
    o: ['height', 'ancient', 'device', 'unstable'],
    ter: ['ruin', 'mountain'],
    f: 'device',
  },
  {
    n: 'Vestígios na trilha',
    c: 0,
    b: 'Marcas quase apagadas seguem por uma encosta irregular.',
    o: ['hidden', 'terrain'],
    ter: ['forest', 'plain', 'mountain'],
    f: 'hidden',
  },
  {
    n: 'Veio luminoso',
    c: 2,
    b: 'Cristais incomuns estão presos sob camadas de pedra.',
    o: ['buried', 'rare'],
    ter: ['mountain', 'ruin'],
    f: 'buried',
  },
  {
    n: 'Bosque desconhecido',
    c: 0,
    b: 'Vegetação espessa esconde animais ariscos e trilhas quase invisíveis.',
    o: ['growth', 'wild', 'hidden'],
    ter: ['forest'],
    f: 'wild',
  },
  {
    n: 'Arquivo submerso dos Cartógrafos',
    c: 1,
    b: 'Uma passagem inundada leva a inscrições parcialmente preservadas.',
    o: ['water', 'ancient'],
    ter: ['water', 'ruin'],
    f: 'ancient',
  },
  {
    n: 'Engrenagem enterrada',
    c: 3,
    b: 'Um mecanismo delicado emerge de uma estrutura instável, soterrada.',
    o: ['buried', 'device', 'unstable'],
    ter: ['ruin', 'plain'],
    f: 'device',
  },
  {
    n: 'Sinais no horizonte',
    c: 0,
    b: 'Pequenas marcas de referência podem ser vistas além de terreno irregular.',
    o: ['hidden', 'terrain'],
    ter: ['plain', 'mountain'],
    f: 'hidden',
  },
  {
    n: 'Ninho de relíquias',
    c: 2,
    b: 'Objetos incomuns repousam num nicho vertical de paredes frágeis.',
    o: ['height', 'rare', 'unstable'],
    ter: ['mountain', 'ruin'],
    f: 'height',
  },
  {
    n: 'Santuário vivo',
    c: 3,
    b: 'Vegetação densa tomou um conjunto de inscrições. A fauna local reage a mudanças.',
    o: ['growth', 'ancient', 'wild'],
    ter: ['forest', 'ruin'],
    f: 'wild',
  },
  {
    n: 'Ponte dos Cartógrafos',
    c: 3,
    b: 'Uma travessia inundada depende de um mecanismo e de suportes frágeis.',
    o: ['water', 'device', 'unstable'],
    ter: ['water', 'plain'],
    f: 'device',
  },
  {
    n: 'Câmara de Nacre',
    c: 2,
    b: 'Um conjunto de materiais raros e vestígios discretos foi revelado.',
    o: ['rare', 'hidden', 'device'],
    ter: ['ruin', 'mountain'],
    f: 'rare',
  },
];
const F = [
  {
    n: 'Câmara revelada',
    c: 2,
    b: 'Uma passagem recém-aberta revela material incomum e um mecanismo delicado.',
    o: ['rare', 'device'],
  },
  {
    n: 'Inscrições expostas',
    c: 1,
    b: 'Vestígios antes ocultos estão acessíveis. As inscrições são antigas.',
    o: ['ancient', 'hidden'],
  },
  {
    n: 'Atalho descoberto',
    c: 3,
    b: 'Uma nova passagem atravessa terreno acidentado e uma estrutura frágil.',
    o: ['terrain', 'unstable'],
  },
  { n: 'Rastro secundário', c: 0, b: 'Vestígios discretos levam a uma fauna arisca.', o: ['hidden', 'wild'] },
];
const BOSS = [
  {
    n: 'Grande levantamento',
    c: 0,
    b: 'Região extensa com vestígios dispersos, acessos verticais e caminhos instáveis.',
    o: ['hidden', 'terrain', 'height', 'unstable'],
  },
  {
    n: 'Mistério das inscrições',
    c: 1,
    b: 'Inscrições antigas, materiais incomuns e mecanismos delicados se repetem no complexo.',
    o: ['ancient', 'rare', 'device', 'ancient'],
  },
  {
    n: 'Coração do Atlas',
    c: 2,
    b: 'Um tesouro soterrado exige cruzar uma estrutura instável e operar mecanismos delicados.',
    o: ['buried', 'unstable', 'device', 'rare'],
  },
  {
    n: 'Despertar do Vale',
    c: 3,
    b: 'Travessias inundadas conectam estruturas frágeis e mecanismos antigos.',
    o: ['water', 'unstable', 'device', 'ancient'],
  },
];
const BUCKETS = [
  {
    n: 'Pioneirismo',
    d: 'Descobrir antes dos rivais.',
    r: ['scout', 'raven', 'compass', 'drone'],
    p: 'first',
  },
  {
    n: 'Mecanismos',
    d: 'Combinações de técnica e automação.',
    r: ['engineer', 'automaton', 'mole', 'lens'],
    p: 'tech',
  },
  {
    n: 'Conhecimento solar',
    d: 'Coleção e valor arqueológico.',
    r: ['scholar', 'crystal', 'archivist', 'lantern'],
    p: 'lore',
  },
  {
    n: 'Trilhas vivas',
    d: 'Exploração natural, segurança e terreno.',
    r: ['naturalist', 'climber', 'medic', 'rope'],
    p: 'safe',
  },
  {
    n: 'Segunda onda',
    d: 'Aproveitar oportunidades deixadas por outros.',
    r: ['fox', 'lantern', 'lens', 'drone'],
    p: 'follow',
  },
  {
    n: 'Operação paralela',
    d: 'Sinergias entre missões simultâneas.',
    r: ['compass', 'archivist', 'automaton', 'raven'],
    p: 'parallel',
  },
];
const PASS: Record<string, string> = {
  first: 'Primeiras descobertas: +15% valor.',
  tech: 'Missões de Transformação: −10% tempo.',
  lore: 'Conhecimento: +15% valor.',
  safe: 'Recuperação por ferimento: −20%.',
  follow: 'Desdobramentos: +20% valor.',
  parallel: 'Cada conclusão acelera outras missões em 1s.',
};
const TREAS = [
  {
    id: 'solo',
    n: 'Paradoxo da solidão',
    d: 'Uma equipe de um recurso ativa suas habilidades ×3; +35% qualidade.',
  },
  { id: 'hour', n: 'Ampulheta invertida', d: 'Missões concluídas em até 12s não exigem recuperação.' },
  {
    id: 'right',
    n: 'Direito de passagem',
    d: 'Perder uma corrida revela uma oportunidade exclusiva próxima.',
  },
  {
    id: 'ghost',
    n: 'Acampamento fantasma',
    d: 'Mudanças levam metade do tempo; alcance anterior persiste 35s.',
  },
  { id: 'fractal', n: 'Fractal', d: 'Se sua missão gera um desdobramento, gera um segundo.' },
  { id: 'sacrifice', n: 'Sacrifício produtivo', d: 'Ferimentos aceleram todas as outras missões em 5s.' },
  { id: 'bridge', n: 'Convergência', d: 'Cada 2 sigilos iguais concede +10% valor às equipes que os usam.' },
  { id: 'surge', n: 'Corrente de descobertas', d: 'Cada vitória sua acelera outras missões em 2s.' },
];
const ICONS: Record<string, string> = {
  scout:
    '<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.3 5.3-5.3 2.3 2.3-5.3z" fill="currentColor"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>',
  scholar: '<path d="M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 0-4-2-9 0zM12 6v14M6 9l3 1m-3 3 3 1m6-4 3-1m-3 5 3-1"/>',
  engineer: '<path d="m4 20 9-9m-2-7 4 4 4-1 1-4q4 5 0 9l-4 1-9 9q-3 2-5-1-1-2 2-4"/>',
  climber: '<path d="M2 20 10 5l4 7 3-5 5 13ZM7 11l3 2 2-3m-5 10 4-6 3 6"/>',
  naturalist: '<path d="M4 20C1 7 12 3 21 3c0 10-6 17-15 15m-2 3L16 9M9 16l-1-5m4 2 5-1"/>',
  rope: '<ellipse cx="12" cy="12" rx="8" ry="9"/><ellipse cx="12" cy="12" rx="5" ry="6"/><ellipse cx="12" cy="12" rx="2" ry="3"/><path d="M18 17q5 4 0 5"/>',
  automaton:
    '<rect x="4" y="6" width="16" height="13" rx="3"/><path d="M12 6V2m-2 0h4M1 10v6m22-6v6M8 15h8M8 10h.1m7.9 0h.1"/><circle cx="8" cy="10" r="1"/><circle cx="16" cy="10" r="1"/>',
  raven: '<path d="M2 17 8 9l6-5 5 2 3 4-6 1-3 6-7 1-3 4m5-12 5 4-4 3m8-10h1"/>',
  lens: '<circle cx="10" cy="10" r="7"/><circle cx="10" cy="10" r="4"/><path d="m15 15 6 6-2 2-6-6M8 8l3-2"/>',
  crystal: '<path d="m12 2 8 6-2 9-6 5-6-5-2-9zM4 8l8 4 8-4m-8-6v10l-6 5m6-5 6 5m-6-5v10"/>',
  medic: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
  mole: '<path d="m3 6 17 15M2 9q3-6 9-7 7 0 11 5-7-2-12 4M16 15l-3 3"/>',
  fox: '<path d="m3 3 7 5h4l7-5-2 13-7 6-7-6zm2 13 7 2 7-2M8 12h.1m7.9 0h.1"/>',
  compass:
    '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18m-15-6 12 12m0-12L6 18"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',
  salve: '<path d="M9 3h6v4l3 4v9q-6 3-12 0v-9l3-4zm0 4h6m-9 6h12M12 15v4m-2-2h4"/>',
  drone: '<path d="M2 10h20l-5 7H7zM8 10l1-5h6l1 5M6 19l-2 2m14-2 2 2m-8-2v3"/>',
  archivist: '<path d="M3 3h5v18H3zM9 4h5v17H9zm6 1 4-1 4 16-4 1zM4 7h3m3 1h3m4 1 3-1"/>',
  lantern: '<path d="M9 2h6l3 5-2 3 3 9-2 3H7l-2-3 3-9-2-3zm-3 5h12M8 10h8M6 19h12M12 12l-2 5h4z"/>',
  discovery: '<path d="M12 2v20M2 12h20m-17-7 14 14m0-14L5 19"/><circle cx="12" cy="12" r="6"/>',
  knowledge: '<path d="M3 4h14a3 3 0 0 1 3 3v13H6a3 3 0 0 1-3-3zm3 12h14M7 8h9m-9 4h6"/>',
  artifact: '<path d="m3 8 5-5h8l5 5-9 13zM3 8h18M8 3l4 18 4-18"/>',
  change: '<path d="M4 10a8 8 0 0 1 14-5l3 3m0-5v5h-5M20 14a8 8 0 0 1-14 5l-3-3m0 5v-5h5"/>',
  camp: '<path d="M2 21 12 3l10 18zM7 21l5-9 5 9M12 3V1l6 2-6 2"/>',
  shield: '<path d="m12 2 9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6zM12 6v11"/>',
  eye: '<path d="M2 12q10-14 20 0-10 14-20 0z"/><circle cx="12" cy="12" r="3"/>',
  star: '<path d="m12 1 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>',
  mob: '<path d="m4 6 6 6-6 6m8-12 6 6-6 6"/>',
  know: '<path d="M7 4h11v13a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2v-1h10v1a2 2 0 0 0 2 2M7 4a2 2 0 0 0-2 2v11M10 8h5m-5 4h5"/>',
  gear: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.2 2.2m8.4 8.4 2.2 2.2m0-12.8-2.2 2.2m-8.4 8.4-2.2 2.2"/>',
  bolt: '<path d="M13 2 5 13h6l-1 9 9-12h-6z"/>',
  pause: '<path d="M8 5v14m8-14v14"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7m0 3v.1"/>',
  restart: '<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/>',
  sound: '<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6m2.5-9a8 8 0 0 1 0 12"/>',
  mute: '<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6m0-6-5 6"/>',
  panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',
  data: '<path d="M4 20V10m6 10V4m6 16v-7m4 7H2"/>',
  gift: '<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12M12 9c-5 0-6-6-2-5 2 .5 2 5 2 5zm0 0c5 0 6-6 2-5-2 .5-2 5-2 5z"/>',
  hourglass: '<path d="M6 3h12M6 21h12M7 3c0 5 10 7 10 9s-10 4-10 9M17 3c0 5-10 7-10 9s10 4 10 9"/>',
  flag: '<path d="M5 21V4m0 1h12l-3 4 3 4H5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-9v.1"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/>',
};
const FIELD_LORE: Record<string, string> = {
  scout: 'Lê as marcas da terra como quem lê uma carta. Nunca volta pelo mesmo caminho.',
  scholar: 'Carrega mais perguntas do que livros. Uma inscrição esquecida vale uma noite sem dormir.',
  engineer: 'Onde os outros veem ferrugem, enxerga uma máquina à espera de uma segunda chance.',
  climber: 'Aprendeu a confiar nos dedos e na pedra antes de confiar em mapas.',
  naturalist: 'Reconhece a presença de uma criatura pelo silêncio que ela deixa na mata.',
  rope: 'Trançado para resistir a chuva e rocha. Já trouxe mais de um explorador de volta ao acampamento.',
  automaton:
    'Seu mecanismo é antigo; a origem, desconhecida. Continua trabalhando quando todos precisam descansar.',
  raven: 'Atrai-se por objetos brilhantes e caminhos que ninguém ainda percorreu.',
  lens: 'Uma pequena falha no vidro revela detalhes invisíveis a olho nu.',
  crystal: 'Aquece suavemente quando alguém tenta decifrar inscrições antigas.',
  medic: 'Conhece as ervas da trilha e sabe quando uma expedição precisa voltar para casa.',
  mole: 'Feito para abrir passagem onde a pedra parece não ceder. Seu ruído ecoa por longos corredores.',
  fox: 'Segue rastros abandonados por outras expedições. Raramente retorna sem encontrar algo.',
  compass: 'A agulha hesita diante de lugares que ainda não constam de nenhum atlas.',
  salve: 'Uma mistura de resinas e folhas aromáticas. Cada frasco guarda apenas uma aplicação.',
  drone: 'Paira acima dos caminhos, silenciosa como uma sombra em movimento.',
  archivist: 'Organiza fragmentos de histórias até que um mapa maior comece a aparecer.',
  lantern: 'Sua chama revela marcas que passam despercebidas à luz do dia.',
};

/* ---------- 3. Motor ---------- */
type Point = { x: number; y: number };
export type Tile = ReturnType<typeof createNodes>[number];
export type Unit = (typeof R)[keyof typeof R] & {
  id: string;
  uid: number;
  job: number | null;
  rank: number;
  status: string;
  until: number;
  phaseStart: number;
  phaseTotal: number;
};
export type Job = {
  id: number;
  m: number;
  f: number;
  from: number;
  start: number;
  end: number;
  duration: number;
  rs: number[];
  ev: ReturnType<typeof evaluate> | { q: number; ok: true };
};
export function jobProgress(job: Pick<Job, 'start' | 'end'>, now: number) {
  return job.end <= job.start
    ? Number(now >= job.end)
    : clamp((now - job.start) / (job.end - job.start), 0, 1);
}

export type Mission = {
  id: number;
  node: number;
  n: string;
  c: number;
  desc: string;
  o: { k: string; req: number }[];
  base: number;
  points: number;
  created: number;
  expires: number;
  jobs: Job[];
  boss: boolean;
  follow: boolean;
  exclusive: number | null;
  canFollow: boolean;
  reward: boolean;
  closed: boolean;
  slots: number;
  first: boolean;
  winner?: number;
};
export type Faction = {
  n: string;
  full: string;
  camp: number;
  points: number[];
  wins: number;
  style?: number;
  next?: number;
  move?: { id: number; end: number } | null;
};
export type Claim = {
  id: number;
  node: number;
  title: string;
  from: string;
  options: (({ type: 'points'; c: number } | { type: 'supply' | 'buff' }) & { n: string; d: string })[];
};
export type Configuration = {
  seed: number;
  ops: number;
  duration: number;
  ai: keyof typeof BAL.rivalSpeed;
  pace: keyof typeof BAL.spawnEvery;
};
type Tutorial = { cfg: Configuration; i: number; camp: boolean; m1: Mission | null; m2: Mission | null };
type Draft = {
  packs: ((typeof BUCKETS)[number] & { units: string[] })[];
  treasures: typeof TREAS;
  pack: number | null;
  treasure: number | null;
  fused: boolean;
};
type Options = {
  node?: number;
  near?: number;
  radius?: number;
  template?: (typeof BOSS)[number];
  force?: boolean;
  boss?: boolean;
  follow?: boolean;
  exclusive?: number | null;
};
let G: ReturnType<typeof initialState>,
  seq = 0;
const ui = {
  mission: null as number | null,
  chosen: [] as number[],
  claim: null as number | null,
  profile: null as number | null,
  moving: false,
  panel: false,
  legend: false,
};
let modalType: string | null = null,
  paused = false,
  speed = 1,
  draft: Draft | null = null,
  tut: Tutorial | null = null;

function rand(): number {
  G.seed = expeditionRandom(G.seed);
  return G.seed / 4294967296;
}
const pick = <Item>(a: Item[]) => a[Math.floor(rand() * a.length)];
function weighted<Item>(a: Item[], w: (item: Item) => number) {
  const ws = a.map(w),
    sum = ws.reduce((s, v) => s + v, 0);
  let r = rand() * sum;
  for (let i = 0; i < a.length; i++) {
    r -= ws[i];
    if (r <= 0) return a[i];
  }
  return a[a.length - 1];
}
function shuffle<Item>(a: Item[]) {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const uid = () => ++seq;
const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const node = (id: number) => G.nodes[id];
const total = (f: Faction) => f.points.reduce((a, b) => a + b, 0);
const rankOf = (i: number) => 1 + G.factions.filter((f) => total(f) > total(G.factions[i])).length;
const has = (id: string) => G.treas.includes(id);
const stacks = (id: string) => G.pass.filter((p) => p === id).length;
const sigCounts = () =>
  G.pool.reduce<Record<string, number>>((s, r) => ((s[r.s] = (s[r.s] || 0) + 1), s), {});
const unitById = (id: number) => G.pool.find((r) => r.uid === id);
const mission = (id: number | null) => G.missions.find((m) => m.id === id);
const openM = () => G.missions.filter((m) => !m.closed);
const visibleM = () => openM().filter((m) => m.exclusive === null || m.exclusive === 0);
const isCamp = (id: number) =>
  G.factions.some((f) => f.camp === id || (f.move && f.move.id === id)) ||
  (G.campMove && G.campMove.id === id);
const val = (r: Unit, i: number) => r.a[i] * (r.rank === 1 ? 1 : 1.8 + (r.rank - 2) * 0.5);
const richTier = (n: Tile) => (n.rich >= 1.35 ? 2 : n.rich >= 1.12 ? 1 : 0);
const opLimit = () => Math.min(G.cfg.duration, G.bossEnd ?? Infinity);
const canAct = () => !!G && G.phase === 'play' && !paused && !modalType && !G.campMove;
function unit(id: string): Unit {
  return {
    ...R[id],
    a: [...R[id].a],
    id,
    uid: uid(),
    rank: 1,
    status: 'free',
    until: 0,
    job: null,
    phaseStart: 0,
    phaseTotal: 0,
  };
}

function createNodes() {
  const ns = [];
  for (let y = 0; y < 6; y++)
    for (let x = 0; x < 9; x++) {
      const terrain =
        x >= 6 && y < 3
          ? 'mountain'
          : x <= 2 && y <= 2
            ? 'forest'
            : y === 3 && x >= 2 && x <= 6
              ? 'water'
              : (x + y) % 5 === 0
                ? 'ruin'
                : rand() < 0.18
                  ? 'ruin'
                  : rand() < 0.3
                    ? 'forest'
                    : 'plain';
      ns.push({
        id: ns.length,
        x,
        y,
        terrain,
        known: false,
        trans: 0,
        visits: 0,
        depletedUntil: 0,
        campable: terrain !== 'water',
        rich: 1,
        base: 1,
      });
    }
  // Riqueza regional: um foco perto do centro (zona de disputa) e dois aleatórios.
  const hs = [
    { x: 3.4 + rand() * 1.6, y: 2 + rand() * 1.2 },
    { x: rand() * 8, y: rand() * 5 },
    { x: rand() * 8, y: rand() * 5 },
  ];
  for (const n of ns)
    n.rich = clamp(
      0.55 +
        hs.reduce((s, h) => s + 0.75 * Math.exp(-((n.x - h.x) ** 2 + (n.y - h.y) ** 2) / 3.2), 0) +
        (n.terrain === 'ruin' ? 0.15 : 0),
      0.5,
      1.6,
    );
  for (const n of ns) n.base = n.rich;
  return ns;
}

function initialState(cfg: Configuration, scripted: boolean) {
  return {
    cfg,
    survey: {} as Record<string, string>,
    feedback: '',
    scripted,
    seed: cfg.seed >>> 0,
    initialSeed: cfg.seed,
    t: 0,
    op: 1,
    ot: 0,
    phase: 'ready' as 'ready' | 'play' | 'checkpoint' | 'end',
    mapVer: 0,
    nodes: [] as Tile[],
    pool: [] as Unit[],
    missions: [] as Mission[],
    jobs: [] as Job[],
    logs: [] as { id: number; t: number; msg: string; type: string; node: number | null; real: number }[],
    floats: [] as { id: number; node: number; text: string; type: string; real: number }[],
    claims: [] as Claim[],
    factions: [
      { n: 'Você', full: 'Liga do Horizonte', camp: 20, points: [0, 0, 0, 0], wins: 0 },
      { n: 'Âmbar', full: 'Companhia Âmbar', camp: 16, points: [0, 0, 0, 0], wins: 0, style: 0, next: 3 },
      { n: 'Índigo', full: 'Círculo Índigo', camp: 42, points: [0, 0, 0, 0], wins: 0, style: 1, next: 5 },
    ] as Faction[],
    campMove: null as { id: number; old: number; start: number; end: number } | null,
    oldCamp: null as { id: number; until: number } | null,
    treas: [] as string[],
    pass: [] as string[],
    nextSpawn: 2.5,
    herald: null as { node: number; at: number } | null,
    bossSpawned: false,
    bossEnd: null as number | null,
    warned: false,
    fieldFindOp: 0,
    lastSend: 0,
    opStartSent: 0,
    opStartScore: 0,
    lastSample: 0,
    stats: {
      best: null as { n: string; points: number } | null,
      uses: {} as Record<string, number>,
      racesWon: 0,
      racesLost: 0,
    },
    metrics: {
      sent: 0,
      won: 0,
      loss: 0,
      partial: 0,
      injured: 0,
      expired: 0,
      followups: 0,
      relocations: 0,
      synergies: 0,
      solo: 0,
      slots: 0,
      reinforced: 0,
      recalled: 0,
      decisionTimes: [] as number[],
      idle: 0,
      active: 0,
      attention: 0,
      opStats: [] as Record<string, number>[],
      history: [] as { t: number; op: number; event: string; type: string }[],
      samples: [] as Record<string, number>[],
      choices: 0,
      rewards: 0,
      competition: 0,
      quality: 0,
      waited: 0,
    },
  };
}

function init(cfg: Configuration, scripted = false) {
  tut = null;
  seq = 0;
  paused = false;
  speed = 1;
  draft = null;
  Object.assign(ui, { mission: null, chosen: [], claim: null, profile: null, moving: false, panel: false });
  G = initialState(cfg, scripted);
  G.nodes = createNodes();
  for (const f of G.factions) {
    const n = node(f.camp);
    if (!n.campable) {
      n.terrain = 'plain';
      n.campable = true;
    }
  }
  G.pool = ['scout', 'scholar', 'engineer', 'climber', 'naturalist', 'rope'].map(unit);
  reveal(20, 2.5);
  if (!scripted) {
    for (let i = 0; i < 3; i++) spawn({ near: 20, radius: BAL.reach[0] });
    for (let i = 0; i < 5; i++) spawn();
    log('Expedição iniciada. Escolha um sinal no atlas e envie até 3 recursos.', 'mint');
  }
}

function reveal(id: number, r = 1.55) {
  for (const n of G.nodes) if (dist(node(id), n) <= r) n.known = true;
  G.mapVer++;
}

function inReach(m: Mission, f = 0, ignoreMove = false) {
  if (m.exclusive !== null && m.exclusive !== f) return false;
  if (f === 0 && G.campMove && !ignoreMove) return false;
  const n = node(m.node),
    d = dist(n, node(G.factions[f].camp));
  return (
    d <= BAL.reach[f] ||
    (m.boss && d <= BAL.bossReach) ||
    (f === 0 && !!G.oldCamp && G.oldCamp.until > G.t && dist(n, node(G.oldCamp.id)) <= BAL.reach[0])
  );
}
const available = () =>
  visibleM().filter((m) => node(m.node).known && inReach(m) && !m.jobs.some((j) => j.f === 0));

function log(msg: string, type = '', nodeId: number | null = null) {
  G.logs.unshift({ id: uid(), t: G.t, msg, type, node: nodeId, real: performance.now() });
  if (G.logs.length > 150) G.logs.pop();
  G.metrics.history.push({ t: Math.round(G.t * 10) / 10, op: G.op, event: msg, type });
}
function float(nodeId: number, text: string, type: string) {
  G.floats.push({ id: uid(), node: nodeId, text, type, real: performance.now() });
}

/* Geração: os sinais nascem onde a região é rica, não onde o acampamento está.
   Só há um piso mínimo perto do jogador para a partida nunca ficar vazia. */
function spawn(o: Options = {}) {
  const taken = new Set(openM().map((m) => m.node));
  let ns = G.nodes.filter(
    (n) =>
      !taken.has(n.id) &&
      !isCamp(n.id) &&
      (o.force || n.depletedUntil <= G.t) &&
      (o.boss || !G.herald || G.herald.node !== n.id),
  );
  if (o.node !== undefined) ns = ns.filter((n) => n.id === o.node);
  else if (o.near !== undefined) ns = ns.filter((n) => dist(n, node(o.near!)) <= o.radius!);
  if (!ns.length) return null;
  const n = o.node !== undefined ? ns[0] : weighted(ns, (x) => x.rich * x.rich);
  const fits = T.filter((t) => t.ter.includes(n.terrain)),
    t = o.template || pick(fits.length ? fits : T);
  const m: Mission = {
    id: uid(),
    node: n.id,
    n: t.n,
    c: t.c,
    desc: t.b,
    o: t.o.map((k, i) => ({
      k,
      req: Math.max(2, Math.round((o.boss ? 5.5 : 3.1) + G.op * 0.47 + rand() * 2 + (i === 0 ? 0.5 : 0))),
    })),
    base: o.boss ? 27 + G.op * 2 : 10 + rand() * 10 + G.op * 0.9,
    points: o.boss ? 180 + G.op * 25 : Math.round((30 + rand() * 16 + G.op * 6) * (0.7 + 0.45 * n.rich)),
    created: G.t,
    expires:
      G.t +
      (o.boss ? BAL.bossLife : BAL.life[0] + rand() * BAL.life[1]) +
      Math.floor((sigCounts().moon || 0) / 2) * BAL.moonLife,
    jobs: [],
    boss: !!o.boss,
    follow: !!o.follow,
    exclusive: o.exclusive ?? null,
    canFollow: !o.follow && !o.boss && rand() < 0.55,
    reward: !!o.boss,
    closed: false,
    slots: o.boss ? 4 : 3,
    first: n.visits === 0,
  };
  G.missions.push(m);
  return m;
}

// O grande objetivo é anunciado antes de surgir, longe o bastante para exigir uma decisão de posição.
function heraldBoss() {
  const camp = node(G.factions[0].camp),
    taken = new Set(openM().map((m) => m.node));
  const rivalD = (n: Tile) => G.factions.slice(1).reduce((s, f) => s + dist(n, node(f.camp)), 0) / 2;
  const ns = G.nodes
    .filter((n) => !taken.has(n.id) && !isCamp(n.id))
    .map((n) => ({ n, s: Math.abs(dist(n, camp) - 3.9) + 0.4 * Math.abs(rivalD(n) - 3) + rand() * 0.3 }))
    .sort((a, b) => a.s - b.s);
  if (!ns.length) return;
  const site = ns[0].n;
  G.herald = { node: site.id, at: G.ot + BAL.bossLead };
  reveal(site.id, 1.5);
  log(
    `Sinais convergem: um grande objetivo surgirá em ${BAL.bossLead}s. Avalie a posição do acampamento.`,
    'gold',
    site.id,
  );
  effects.beep('boss');
  for (let i = 1; i < 3; i++) {
    const f = G.factions[i];
    if (dist(node(f.camp), site) > BAL.bossReach && !f.move && rand() < 0.65) {
      const c = G.nodes
        .filter(
          (a) =>
            a.campable &&
            dist(a, site) <= BAL.bossReach &&
            dist(a, node(f.camp)) <= 3.4 &&
            !isCamp(a.id) &&
            a.id !== site.id,
        )
        .sort((a, b) => dist(a, site) - dist(b, site));
      if (c.length) f.move = { id: c[0].id, end: G.t + 12 };
    }
  }
}
function spawnBoss() {
  const m = spawn({ node: G.herald!.node, boss: true, template: pick(BOSS), force: true });
  G.herald = null;
  G.bossSpawned = true;
  if (m) {
    node(m.node).known = true;
    G.mapVer++;
    log(
      `Grande objetivo: ${m.n} · ${CAT[m.c]}. Vale muito e encerra a operação pouco depois de resolvido.`,
      'gold',
      m.node,
    );
    effects.beep('boss');
  }
}

/* Avaliação de uma equipe diante de uma missão. Não consome o gerador aleatório. */
function evaluate(m: Mission, rs: Unit[]) {
  const a = [0, 0, 0, 0, 0],
    abs = rs.map((r) => r.ab),
    sy = [],
    mult = rs.length === 1 && has('solo') ? 3 : 1;
  for (const r of rs) for (let i = 0; i < 5; i++) a[i] += val(r, i);
  const mech = rs.filter((r) => r.tag === 'Mecânico');
  if (abs.includes('mech') && mech.length) {
    a[2] += mech.reduce((s, r) => s + val(r, 2), 0);
    sy.push('Engenheiro + Mecânico');
  }
  if (abs.includes('amplify') && rs.length > 1) {
    a[1] += 2 * (rs.length - 1);
    sy.push('Amplificação solar');
  }
  const results = m.o.map((o) => {
    const b = O[o.k],
      skip = !!(b.skip && b.skip.some((s) => abs.includes(s)));
    return { k: o.k, skip, ratio: skip ? 1.45 : (a[b.a] + a[b.alt] * 0.38) / o.req };
  });
  const avg = results.reduce((s, r) => s + clamp(r.ratio, 0, 1.65), 0) / results.length;
  const coverage = results.filter((r) => r.ratio >= 0.78).length / results.length;
  let q = clamp(avg * 0.72 + coverage * 0.28, 0.12, 1.48),
    time = clamp(1.38 - avg * 0.48, 0.58, 1.45),
    value = 1;
  if (m.first && abs.includes('pioneer')) {
    time *= Math.pow(0.7, mult);
    sy.push('Pioneirismo');
  }
  if (m.c === 1 && abs.includes('lore')) {
    value += 0.35 * mult;
    sy.push('Erudição');
  }
  if (node(m.node).terrain === 'forest' && abs.includes('nature')) {
    value += 0.4 * mult;
    sy.push('Naturalista em Bosque');
  }
  if (m.o.some((o) => o.k === 'device') && abs.includes('precision')) {
    q += 0.2 * mult;
    sy.push('Precisão');
  }
  if (m.follow && abs.includes('follow')) {
    value += 0.4 * mult;
    sy.push('Segunda onda');
  }
  if (results.some((r) => r.skip)) sy.push('Obstáculo ignorado');
  if (m.first) value += 0.15 * stacks('first');
  if (m.c === 3) time *= Math.pow(0.9, stacks('tech'));
  if (m.c === 1) value += 0.15 * stacks('lore');
  if (m.follow) value += 0.2 * stacks('follow');
  const sig = sigCounts();
  if (has('bridge'))
    for (const s of new Set(rs.map((r) => r.s))) value += Math.floor((sig[s] || 0) / 2) * 0.1;
  if (mult > 1) {
    q += 0.35;
    sy.push('Paradoxo da solidão');
  }
  const risky = results
    .filter((r) => ['unstable', 'growth', 'water', 'height', 'buried'].includes(r.k))
    .map((r) => clamp(1 - r.ratio, 0, 1));
  let risk = clamp(
    (risky.length ? (risky.reduce((s, v) => s + v, 0) / risky.length) * 0.65 : 0.02) +
      Math.max(0, 0.7 - coverage) * 0.25 -
      (abs.includes('protect') ? 0.24 : 0) -
      (abs.includes('heal') ? 0.35 : 0),
    0,
    0.8,
  );
  if ((sig.leaf || 0) >= 2 && rs.some((r) => r.s === 'leaf')) risk *= 0.8;
  // Chance real: cada membro vulnerável rola "per"; "hurt" é a chance de ao menos um ferimento.
  const per = risk * 0.65,
    vul = rs.filter((r) => !IMMUNE.includes(r.tag)).length,
    none = Math.pow(1 - per, vul);
  let hurt = 1 - none;
  if (abs.includes('salve')) {
    hurt = Math.max(0, hurt - vul * per * Math.pow(1 - per, Math.max(0, vul - 1)));
    if (vul) sy.push('Unguento de prontidão');
  }
  q = clamp(q, 0.1, 2);
  const duration = clamp(
    m.base * time + dist(node(m.node), node(G.factions[0].camp)) * BAL.travel,
    4,
    m.boss ? 60 : 42,
  );
  const ok = q >= 0.48 && coverage >= 0.25;
  return {
    duration,
    q,
    per,
    hurt,
    value,
    results,
    sy,
    coverage,
    ok,
    points: ok ? Math.round(m.points * q * value) : Math.max(1, Math.round(m.points * q * 0.18)),
  };
}

function busy(r: Unit, j: Job) {
  r.status = 'busy';
  r.job = j.id;
  r.until = j.end;
}
function setFree(r: Unit) {
  r.status = 'free';
  r.until = 0;
  r.job = null;
  r.phaseStart = 0;
  r.phaseTotal = 0;
}
function setRest(r: Unit, secs: number, hurt: boolean) {
  if (secs <= 0.1) return setFree(r);
  r.status = hurt ? 'hurt' : 'rest';
  r.job = null;
  r.phaseStart = G.t;
  r.phaseTotal = secs;
  r.until = G.t + secs;
}

// Despacha uma equipe nova ou reforça a que já está em campo.
function send() {
  const m = mission(ui.mission);
  if (!canAct() || !m || m.closed || !inReach(m)) return;
  const mine = m.jobs.find((j) => j.f === 0),
    room = m.slots - (mine ? mine.rs.length : 0);
  const rs = ui.chosen
    .map(unitById)
    .filter((r): r is Unit => !!r && r.status === 'free')
    .slice(0, room);
  if (!rs.length) return;
  const M = G.metrics;
  if (mine) {
    const team = [...mine.rs.map(unitById).filter((r) => r !== undefined), ...rs],
      ev = evaluate(m, team),
      p = jobProgress(mine, G.t);
    Object.assign(mine, {
      ev,
      rs: team.map((r) => r.uid),
      duration: ev.duration,
      start: G.t - p * ev.duration,
      end: G.t + (1 - p) * ev.duration,
    });
    team.forEach((r) => busy(r, mine));
    M.reinforced++;
    log(`Reforço em ${m.n}: ${rs.map((r) => r.n).join(' + ')}.`, 'mint', m.node);
  } else {
    const ev = evaluate(m, rs),
      j = {
        id: uid(),
        m: m.id,
        f: 0,
        from: G.factions[0].camp,
        start: G.t,
        end: G.t + ev.duration,
        duration: ev.duration,
        ev,
        rs: rs.map((r) => r.uid),
      };
    m.jobs.push(j);
    G.jobs.push(j);
    rs.forEach((r) => busy(r, j));
    M.sent++;
    M.slots += rs.length;
    if (rs.length === 1) M.solo++;
    if (ev.sy.length) M.synergies++;
    M.decisionTimes.push(Math.round((G.t - m.created) * 10) / 10);
    if (m.jobs.some((x) => x.f !== 0)) M.competition++;
    if (G.t - G.lastSend > 8 && M.sent > 1) M.waited++;
    G.lastSend = G.t;
    log(`Equipe enviada a ${m.n}: ${rs.map((r) => r.n).join(' + ')}.`, '', m.node);
  }
  for (const r of rs) G.stats.uses[r.id] = (G.stats.uses[r.id] || 0) + 1;
  effects.beep('send');
  ui.chosen = [];
  ui.mission = null;
  refresh();
}

function recall() {
  const m = mission(ui.mission),
    j = m && m.jobs.find((x) => x.f === 0);
  if (!j || G.phase !== 'play' || paused || modalType) return;
  G.jobs = G.jobs.filter((x) => x !== j);
  m.jobs = m.jobs.filter((x) => x !== j);
  release(j, 'recall', m);
  G.metrics.recalled++;
  log(`Equipe recolhida de ${m.n}. O local continua aberto.`, '', m.node);
  ui.chosen = [];
  refresh();
}

function accelerate(n: number, except?: number) {
  if (n <= 0) return;
  for (const j of G.jobs)
    if (j.f === 0 && j.id !== except) {
      j.end = Math.max(G.t + 0.2, j.end - n);
      for (const id of j.rs) {
        const r = unitById(id);
        if (r) r.until = j.end;
      }
    }
}

// Devolve a equipe ao acampamento. kind: 'done' (missão resolvida), 'lost' (corrida perdida) ou 'recall'.
function release(j: Job, kind: string, m: Mission) {
  if (j.f !== 0) return;
  const rs = j.rs.map(unitById).filter((r) => r !== undefined),
    sig = sigCounts(),
    quick = has('hour') && G.t - j.start <= 12,
    healer = rs.some((r) => r.ab === 'heal'),
    hurtList = [];
  let salve = kind === 'done' ? rs.find((r) => r.ab === 'salve') : null;
  for (const r of rs) {
    if (!G.pool.includes(r)) continue;
    let hurt = kind === 'done' && !IMMUNE.includes(r.tag) && 'per' in j.ev && rand() < j.ev.per;
    if (hurt && salve) {
      hurt = false;
      G.pool = G.pool.filter((x) => x !== salve);
      log(`Unguento usado: ${r.n} escapou de um ferimento.`, 'gold', m.node);
      salve = null;
    }
    let rec =
      r.ab === 'tireless' || r.ab === 'salve'
        ? 0
        : kind === 'recall'
          ? BAL.recallRest
          : quick
            ? 0
            : (BAL.recovery[0] + rand() * BAL.recovery[1]) * (kind === 'lost' ? 0.5 : 1);
    if ((sig.sun || 0) >= 2 && r.s === 'sun') rec *= 0.7;
    if (healer) rec *= 0.65;
    if ((sig.leaf || 0) >= 4 && r.s === 'leaf') rec *= 0.8;
    if (hurt) {
      rec += (BAL.injury[0] + rand() * BAL.injury[1]) * Math.pow(0.8, stacks('safe'));
      hurtList.push(r);
      G.metrics.injured++;
    }
    setRest(r, rec, hurt);
  }
  if (hurtList.length) {
    log(
      `Ferimento em ${m.n}: ${hurtList.map((r) => `${r.n} (volta em ${sec(r.until - G.t)})`).join(', ')}.`,
      'rose',
      m.node,
    );
    float(m.node, '✚ ' + hurtList.map((r) => r.n).join(', '), 'rose');
    effects.beep('hurt');
    if (has('sacrifice')) accelerate(5 * hurtList.length, j.id);
  }
}

function addClaim(m: Mission) {
  G.claims.push({
    id: uid(),
    node: m.node,
    title: m.boss ? 'Recompensa do grande objetivo' : 'Achado de campo',
    from: m.n,
    options: [
      { type: 'points', n: 'Registrar descoberta', d: '+25 de prestígio em ' + CAT[m.c], c: m.c },
      { type: 'supply', n: 'Usar suprimentos', d: 'Todos os recursos em recuperação voltam agora.' },
      { type: 'buff', n: 'Guardar impulso', d: 'Suas missões em andamento aceleram 4s.' },
    ],
  });
  log(`Achado em ${m.n}: escolha a recompensa no marcador dourado.`, 'gold', m.node);
}
function resolveClaim(id: number, i: number) {
  const c = G.claims.find((x) => x.id === id),
    o = c && c.options[i];
  if (!o) return;
  if (o.type === 'points') G.factions[0].points[o.c] += 25;
  if (o.type === 'supply') for (const r of G.pool) if (r.status === 'rest' || r.status === 'hurt') setFree(r);
  if (o.type === 'buff') accelerate(4);
  G.metrics.choices++;
  G.claims = G.claims.filter((x) => x !== c);
  if (ui.claim === id) ui.claim = null;
  log('Recompensa: ' + o.n + '.', 'gold');
  effects.beep('win');
  refresh();
}

function fieldFinds() {
  if (G.fieldFindOp !== G.op && rand() < 0.035 && G.pool.length < 16) {
    const id = pick(['lens', 'rope', 'lantern', 'salve']);
    G.pool.push(unit(id));
    G.fieldFindOp = G.op;
    G.metrics.rewards++;
    log(`Achado de campo: ${R[id].n} entrou na expedição.`, 'gold');
  } else if (rand() < 0.1) {
    const r = G.pool.filter((x) => x.status === 'rest').sort((a, b) => b.until - a.until)[0];
    if (r) {
      setFree(r);
      log(`Suprimentos encontrados: ${r.n} volta à ação.`, 'mint');
    } else if (G.pool.filter((x) => x.tag === 'Consumível').length < 2) {
      G.pool.push(unit('salve'));
      G.metrics.rewards++;
      log('Achado de campo: Unguento entrou na expedição.', 'gold');
    }
  }
}

function finish(j: Job) {
  const m = mission(j.m);
  if (!m || m.closed) return;
  const f = G.factions[j.f],
    ev = j.ev,
    me = j.f === 0,
    n = node(m.node);
  G.jobs = G.jobs.filter((x) => x !== j);
  m.jobs = m.jobs.filter((x) => x !== j);
  if (me && 'results' in ev && !ev.ok) {
    // resultado parcial: poucos pontos e o local continua aberto
    f.points[m.c] += ev.points;
    G.metrics.partial++;
    G.metrics.quality += ev.q;
    const weak = ev.results
      .filter((r) => r.ratio < 0.78)
      .map((r) => O[r.k].text)
      .join(', ');
    float(m.node, `+${ev.points} parcial`, 'rose');
    log(
      `Resultado parcial em ${m.n}: +${ev.points}. Faltou resolver: ${weak}. O local continua aberto.`,
      'rose',
      m.node,
    );
    effects.beep('lose');
    release(j, 'done', m);
    return;
  }
  m.closed = true;
  m.winner = j.f;
  n.visits++;
  n.rich = Math.max(BAL.minRich, n.rich - BAL.depletion);
  if (n.visits % 2 === 0) n.depletedUntil = G.t + 75;
  G.mapVer++;
  const points = me && 'points' in ev ? ev.points : Math.round(m.points * ev.q);
  f.points[m.c] += points;
  f.wins++;
  if (me) {
    const rivals = m.jobs.filter((x) => x.f !== 0),
      rs = j.rs.map(unitById).filter((r) => r !== undefined),
      great = ev.q >= 1.2;
    G.metrics.won++;
    G.metrics.quality += ev.q;
    if (rivals.length) G.stats.racesWon++;
    if (!G.stats.best || points > G.stats.best.points) G.stats.best = { n: m.n, points };
    float(m.node, '+' + points, great ? 'gold' : 'mint');
    log(
      `${great ? 'Descoberta excepcional' : 'Concluída'}: ${m.n} · +${points} em ${CAT[m.c]}${rivals.length ? ' · corrida vencida contra ' + rivals.map((x) => G.factions[x.f].n).join(' e ') : ''}.`,
      great ? 'gold' : 'mint',
      m.node,
    );
    effects.beep(great ? 'great' : 'win');
    release(j, 'done', m);
    reveal(m.node, rs.some((r) => r.ab === 'reveal') ? 2.1 : 1.35);
    let acc = stacks('parallel') + (has('surge') ? 2 : 0);
    if (m.c === 0 && G.pool.some((r) => r.ab === 'global')) acc += 2;
    if (m.c === 1 && G.pool.some((r) => r.ab === 'chain')) acc += 2;
    if ((sigCounts().sun || 0) >= 4 && rs.some((r) => r.s === 'sun')) acc += 2;
    accelerate(acc, j.id);
    if (!G.scripted) fieldFinds();
    if ((m.reward || (!G.scripted && rand() < 0.105)) && G.claims.length < 4) addClaim(m);
  } else if (n.known) log(`${f.n} concluiu ${m.n}.`, FCLASS[j.f], m.node);
  for (const l of m.jobs) {
    // quem ainda estava no local perdeu a corrida
    G.jobs = G.jobs.filter((x) => x !== l);
    if (l.f !== 0) continue;
    const c = Math.round(m.points * 0.1 * clamp((G.t - l.start) / l.duration, 0.2, 1));
    G.factions[0].points[m.c] += c;
    G.metrics.loss++;
    G.stats.racesLost++;
    float(m.node, `+${c} reconhecimento`, 'rose');
    log(`Corrida perdida: ${f.n} concluiu ${m.n} primeiro. +${c} por reconhecimento.`, 'rose', m.node);
    effects.beep('lose');
    release(l, 'lost', m);
    if (has('right') && !G.scripted) spawnFollow(m, 0);
  }
  m.jobs = [];
  if (!G.scripted && (m.canFollow || m.boss || (me && ev.q > 1.3 && rand() < 0.35))) {
    spawnFollow(m, null);
    if (me && has('fractal')) spawnFollow(m, null, true);
  }
  if (m.boss) {
    G.bossEnd = Math.min(G.cfg.duration, G.ot + BAL.finalPhase);
    log(
      `Grande objetivo resolvido por ${f.n}. Fase final: a operação encerra em ${sec(G.bossEnd - G.ot)}.`,
      'gold',
      m.node,
    );
    effects.beep('boss');
  }
  if (ui.mission === m.id) {
    ui.mission = null;
    ui.chosen = [];
  }
}

const freeNear = (n: Point, r: number) =>
  G.nodes.filter((x) => dist(n, x) <= r && !openM().some((q) => q.node === x.id) && !isCamp(x.id));
function spawnFollow(m: Mission, exclusive: number | null = null, extra = false) {
  const n = node(m.node);
  n.trans++;
  let target = n.id;
  if (extra || openM().some((q) => q.node === target)) {
    const o = freeNear(n, 1.6).filter((x) => x.id !== n.id);
    if (!o.length) return;
    target = pick(o).id;
  }
  const x = spawn({ node: target, template: pick(F), follow: true, exclusive, force: true });
  if (!x) return;
  G.metrics.followups++;
  if (n.known || exclusive === 0) {
    node(target).known = true;
    G.mapVer++;
    log(`Desdobramento: ${x.n}${exclusive === 0 ? ' (exclusivo seu)' : ''}.`, 'sky', target);
  }
  if (m.c === 3) {
    reveal(target, 1.5);
    const near = freeNear(node(target), 1.5);
    if (near.length && rand() < 0.6) spawn({ node: pick(near).id, force: true });
  }
}

const moveCost = (n: Tile) => (7 + dist(n, node(G.factions[0].camp)) * 3) * (has('ghost') ? 0.5 : 1);
function canMoveTo(n: Tile) {
  const d = dist(n, node(G.factions[0].camp));
  return (
    n.known &&
    n.campable &&
    d >= 0.5 &&
    d <= BAL.moveRange &&
    !isCamp(n.id) &&
    !openM().some((m) => m.node === n.id) &&
    !(G.herald && G.herald.node === n.id)
  );
}
function moveCamp(id: number) {
  const n = node(id);
  if (!G || G.phase !== 'play' || paused || G.campMove || !ui.moving || !canMoveTo(n)) return;
  const old = G.factions[0].camp,
    time = moveCost(n);
  G.campMove = { id, old, start: G.t, end: G.t + time };
  G.metrics.relocations++;
  if (has('ghost')) G.oldCamp = { id: old, until: G.t + time + 35 };
  Object.assign(ui, { moving: false, mission: null, chosen: [] });
  log(`Acampamento em mudança: ${sec(time)} sem novos envios. Equipes em campo continuam.`, 'gold');
  refresh();
}

function rivalAct(i: number) {
  const f = G.factions[i];
  if (f.move) {
    if (f.move.end <= G.t) {
      f.camp = f.move.id;
      f.move = null;
    }
    return;
  }
  if (f.next !== undefined && f.next > G.t) return;
  f.next = G.t + 2.4 + rand() * 3;
  if (G.jobs.filter((j) => j.f === i).length >= Math.min(3, BAL.rivalJobs + Math.floor(G.op / 2))) return;
  const options = openM().filter(
    (m) => inReach(m, i) && !m.jobs.some((j) => j.f === i) && m.expires > G.t + 4,
  );
  if (!options.length || rand() < 0.04) {
    const near = (n: Tile) => openM().filter((m) => dist(node(m.node), n) <= 2.8).length;
    const ns = G.nodes
      .filter(
        (n) => n.campable && dist(n, node(f.camp)) <= 3.2 && dist(n, node(f.camp)) >= 1.5 && !isCamp(n.id),
      )
      .sort((a, b) => near(b) - near(a));
    if (ns.length) {
      f.move = { id: ns[0].id, end: G.t + 12 + rand() * 4 };
      f.next = G.t + 15;
    }
    return;
  }
  const worth = (m: Mission) =>
    (m.points / (m.base + dist(node(m.node), node(f.camp)) * 2)) *
    (m.c === f.style ? 1.3 : 1) *
    (m.jobs.length ? 0.82 : 1);
  options.sort((a, b) => worth(b) - worth(a));
  const m = options[Math.floor(rand() * Math.min(3, options.length))];
  const duration =
    clamp(
      m.base * (0.7 + rand() * 0.45 - G.op * 0.025) + dist(node(m.node), node(f.camp)) * BAL.travel,
      5,
      55,
    ) * BAL.rivalSpeed[G.cfg.ai];
  const j: Job = {
    id: uid(),
    m: m.id,
    f: i,
    from: f.camp,
    start: G.t,
    end: G.t + duration,
    duration,
    ev: { q: 0.82 + rand() * 0.45, ok: true },
    rs: [],
  };
  m.jobs.push(j);
  G.jobs.push(j);
  if (node(m.node).known && inReach(m, 0, true)) log(`${f.n} iniciou ${m.n}.`, FCLASS[i], m.node);
}

function expire(m: Mission) {
  m.closed = true;
  if (node(m.node).known && inReach(m, 0, true)) G.metrics.expired++;
  if (ui.mission === m.id) {
    ui.mission = null;
    ui.chosen = [];
  }
}

function step(dt: number) {
  if (!G || G.phase !== 'play' || paused || modalType) return;
  if (tut && tut.i !== 6) return;
  G.t += dt;
  G.ot += dt;
  const free = G.pool.filter((r) => r.status === 'free').length,
    M = G.metrics;
  M.active += dt;
  if (!free && G.jobs.some((j) => j.f === 0)) M.idle += dt;
  if (free && available().length) M.attention += dt;
  if (G.campMove && G.campMove.end <= G.t) {
    G.factions[0].camp = G.campMove.id;
    reveal(G.campMove.id, 2.5);
    G.campMove = null;
    log('Novo acampamento estabelecido. Região revelada.', 'mint');
    effects.beep('win');
    effects.centerMap();
  }
  for (const r of G.pool) if ((r.status === 'rest' || r.status === 'hurt') && r.until <= G.t) setFree(r);
  // A validade de um sinal fica congelada enquanto houver equipe trabalhando nele.
  for (const m of G.missions)
    if (!m.closed && m.jobs.length) {
      m.expires += dt;
      m.created += dt;
    }
  for (const j of [...G.jobs].sort((a, b) => a.end - b.end))
    if (j.end <= G.t && G.jobs.includes(j)) finish(j);
  if (G.scripted) {
    checkPrologue();
    return;
  }
  for (const m of openM()) if (m.expires <= G.t && !m.jobs.length) expire(m);
  if (G.missions.length > 240) G.missions = G.missions.filter((m) => !m.closed);
  if (G.t >= G.nextSpawn) {
    const camp = G.factions[0].camp,
      local = openM().filter((m) => inReach(m, 0, true)).length;
    if (local < BAL.localFloor && rand() < 0.6) spawn({ near: camp, radius: BAL.reach[0] });
    else spawn();
    G.nextSpawn = G.t + BAL.spawnEvery[G.cfg.pace] + rand() * BAL.spawnJitter;
  }
  if (!G.bossSpawned) {
    if (!G.herald && G.ot >= G.cfg.duration * BAL.bossAt - BAL.bossLead) heraldBoss();
    else if (G.herald && G.ot >= G.herald.at) spawnBoss();
  }
  for (let i = 1; i < 3; i++) rivalAct(i);
  if (G.t - G.lastSample >= 5) {
    // Regiões exploradas voltam a enriquecer aos poucos; o atlas é redesenhado quando um brilho muda.
    for (const n of G.nodes)
      if (n.rich < n.base) {
        const before = richTier(n);
        n.rich = Math.min(n.base, n.rich + BAL.regrowth * (G.t - G.lastSample));
        if (richTier(n) !== before) G.mapVer++;
      }
    G.lastSample = G.t;
    M.samples.push({
      t: Math.round(G.t),
      op: G.op,
      free,
      opportunities: available().length,
      active: G.jobs.filter((j) => j.f === 0).length,
      score: total(G.factions[0]),
    });
  }
  const limit = opLimit();
  if (!G.warned && limit - G.ot <= BAL.endWarning) {
    G.warned = true;
    log(`Últimos ${sec(limit - G.ot)} da operação.`, 'gold');
    effects.beep('warn');
  }
  if (G.ot >= limit) endOp();
}

function endOp() {
  const M = G.metrics;
  G.phase = 'checkpoint';
  Object.assign(ui, { mission: null, chosen: [], claim: null, moving: false });
  M.opStats.push({
    op: G.op,
    seconds: Math.round(G.ot),
    sent: M.sent - G.opStartSent,
    points: total(G.factions[0]) - G.opStartScore,
    pool: G.pool.length,
    camp: G.factions[0].camp,
  });
  log(`Fim da operação ${G.op}. O mundo e as equipes ficam preservados.`, 'gold');
  if (G.op >= G.cfg.ops) {
    G.phase = 'end';
    effects.showEnd();
    return;
  }
  draft = {
    packs: shuffle(BUCKETS)
      .slice(0, 3)
      .map((b) => ({ ...b, units: shuffle(b.r).slice(0, G.op % 2 === 0 ? 2 : 1) })),
    treasures: [1, 3, G.cfg.ops - 1].includes(G.op)
      ? shuffle(TREAS.filter((t) => !has(t.id))).slice(0, 3)
      : [],
    pack: null,
    treasure: null,
    fused: false,
  };
  effects.showDraft();
}

function fuse(id: string) {
  if (!draft || draft.fused) return;
  const rs = G.pool.filter((r) => r.id === id && r.rank === 1 && r.status === 'free');
  if (rs.length < 2) return;
  rs[0].rank = 2;
  G.pool = G.pool.filter((r) => r !== rs[1]);
  draft.fused = true;
  log(`Fusão: dois ${rs[0].n} viram uma versão superior.`, 'gold');
  effects.showDraft();
}

function continueOp() {
  const d = draft;
  if (!d || d.pack === null || (d.treasures.length && d.treasure === null)) return;
  const b = d.packs[d.pack];
  b.units.forEach((k) => G.pool.push(unit(k)));
  G.pass.push(b.p);
  G.metrics.rewards += b.units.length;
  log(`Pacote: ${b.n} · ${b.units.map((k) => R[k].n).join(', ')}.`, 'gold');
  if (d.treasure !== null) {
    const t = d.treasures[d.treasure];
    G.treas.push(t.id);
    log('Tesouro: ' + t.n + '.', 'gold');
  }
  Object.assign(G, {
    op: G.op + 1,
    ot: 0,
    herald: null,
    bossSpawned: false,
    bossEnd: null,
    warned: false,
    opStartSent: G.metrics.sent,
    opStartScore: total(G.factions[0]),
    phase: 'play',
  });
  draft = null;
  effects.hideModal();
  refresh();
}

export {
  ATTR,
  ATTR_ICON,
  BAL,
  CAT,
  CAT_ICON,
  F,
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
  T,
  TERRAIN,
  TREAS,
  TREAS_ICON,
  available,
  busy,
  canAct,
  canMoveTo,
  clamp,
  continueOp,
  draft,
  esc,
  evaluate,
  float,
  fmt,
  fuse,
  inReach,
  init,
  log,
  mission,
  modalType,
  moveCamp,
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
  uid,
  unit,
  unitById,
  val,
  visibleM,
};

export function selectMission(id: number) {
  const m = mission(id);
  if (!m || m.closed) return;
  const mine = m.jobs.find((j) => j.f === 0),
    room = m.slots - (mine ? mine.rs.length : 0);
  Object.assign(ui, {
    mission: id,
    claim: null,
    moving: false,
    chosen: ui.chosen.filter((x) => unitById(x)?.status === 'free').slice(0, room),
  });
  refresh();
}
export function selectNode(id: number) {
  if (tut?.i === 0 && id === G.factions[0].camp) {
    tut.camp = true;
    refresh();
    return;
  }
  if (ui.moving) return moveCamp(id);
  const n = node(id),
    m = visibleM().find((x) => x.node === id);
  if (m && n.known) return selectMission(m.id);
  const c = G.claims.find((x) => x.node === id);
  if (c) {
    Object.assign(ui, { claim: c.id, mission: null, chosen: [] });
    refresh();
  }
}
export function toggleUnit(id: number) {
  const r = unitById(id),
    m = mission(ui.mission);
  if (!r) return;
  const mine = m && m.jobs.find((j) => j.f === 0),
    room = m ? m.slots - (mine ? mine.rs.length : 0) : 0;
  const composing = m && !m.closed && !ui.claim && inReach(m, 0, true) && room > 0;
  if (!composing || r.status !== 'free') {
    ui.profile = ui.profile === id ? null : id;
    refresh();
    return;
  }
  if (ui.chosen.includes(id)) ui.chosen = ui.chosen.filter((x) => x !== id);
  else if (ui.chosen.length < room) ui.chosen.push(id);
  refresh();
}

function tutMission(k: number) {
  const first = k === 1,
    id = first ? 21 : 13;
  node(id).known = true;
  G.mapVer++;
  const m: Mission = {
    id: uid(),
    node: id,
    n: first ? 'Torre dos Ventos' : 'Farol de Nacre',
    c: first ? 1 : 3,
    desc: first
      ? 'Uma torre de Nacre guarda inscrições em uma câmara elevada. A escada desabou, mas há uma abertura no alto.'
      : 'Um mecanismo antigo vibra sob o farol. Marcas quase invisíveis indicam como reativá-lo.',
    o: first
      ? [
          { k: 'height', req: 4 },
          { k: 'ancient', req: 4 },
        ]
      : [
          { k: 'device', req: 4 },
          { k: 'hidden', req: 4 },
        ],
    base: first ? 12 : 13,
    points: first ? 45 : 65,
    created: G.t,
    expires: G.t + 60,
    jobs: [],
    boss: false,
    follow: false,
    exclusive: null,
    canFollow: false,
    reward: first,
    closed: false,
    slots: 3,
    first: true,
  };
  G.missions.push(m);
  return m;
}
export function beginPrologue(cfg: Configuration) {
  init({ ...cfg, ops: 1, duration: 90, seed: 1729 }, true);
  for (const [id, t] of [
    [21, 'ruin'],
    [13, 'ruin'],
    [15, 'plain'],
  ] as const)
    Object.assign(node(id), { terrain: t, campable: true, known: true });
  G.factions[1].camp = 15;
  G.mapVer++;
  G.phase = 'play';
  setModal(null);
  setTutorial({ cfg, i: 0, camp: false, m1: null, m2: null });
}

function checkPrologue() {
  if (!tut) return;
  const picked = (key: string) => ui.chosen.some((id) => unitById(id)?.id === key);
  if (tut.i === 0 && tut.camp) {
    tut.m1 = tutMission(1);
    tut.i++;
  }
  if (tut.i === 1 && ui.mission === tut.m1?.id) tut.i++;
  if (tut.i === 2 && picked('climber')) tut.i++;
  if (tut.i === 3 && picked('scholar')) tut.i++;
  if (tut.i === 4 && tut.m1?.jobs.some((j) => j.f === 0)) {
    tut.i++;
    const m = (tut.m2 = tutMission(2)),
      j: Job = {
        id: uid(),
        m: m.id,
        f: 1,
        from: G.factions[1].camp,
        start: G.t,
        end: G.t + 26,
        duration: 26,
        ev: { q: 1, ok: true },
        rs: [],
      };
    m.jobs.push(j);
    G.jobs.push(j);
    log('Âmbar iniciou Farol de Nacre.', 'amber', m.node);
  }
  if (tut.i === 5 && tut.m2?.jobs.some((j) => j.f === 0)) tut.i++;
  if (tut.i === 6 && tut.m1?.closed && tut.m2?.closed) tut.i++;
  if (tut.i === 7 && !G.claims.length) tut.i++;
}

function refresh() {
  checkPrologue();
  effects.render();
}
