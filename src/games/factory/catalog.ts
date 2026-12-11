export const BASE_MODULES = [
  {
    id: 'caldeira',
    name: 'Caldeira de Cobre',
    icon: '🔥',
    ic: 'flame',
    time: 4,
    cd: 3,
    eff: { temp: 2, press: 1 },
    desc: 'Esquenta muito • Leve pressão',
    resTip: 'Fica aquecida por 10s: o próximo uso esquenta mais',
  },
  {
    id: 'serpentina',
    name: 'Serpentina de Gelo',
    icon: '❄️',
    ic: 'snow',
    time: 4,
    cd: 3,
    eff: { temp: -2, instab: -1 },
    desc: 'Gela muito • Reduz instabilidade',
    resTip: '2 usos seguidos congelam a serpentina',
  },
  {
    id: 'injetor',
    name: 'Injetor de Gás',
    icon: '💨',
    ic: 'wind',
    time: 3,
    cd: 3,
    eff: { press: 3, instab: 1, temp: -1 },
    desc: 'Gaseifica forte • Resfria pouco • Leve instabilidade',
    resTip: 'Em lote Quente, a instabilidade dispara',
  },
  {
    id: 'redutor',
    name: 'Redutor a Vapor',
    icon: '🍯',
    ic: 'drop',
    time: 5,
    cd: 3,
    eff: { conc: 2, temp: 1 },
    desc: 'Concentra muito • Esquenta pouco',
    resTip: 'Deixa borra doce para o próximo lote',
  },
  {
    id: 'centrifuga',
    name: 'Centrífuga Fina',
    icon: '🌀',
    ic: 'rotor',
    time: 4,
    cd: 3,
    eff: { instab: -2, press: 1 },
    desc: 'Estabiliza muito • Leve pressão',
    resTip: '2º uso seguido aquece um pouco',
  },
  {
    id: 'infusor',
    name: 'Infusor Botânico',
    icon: '🌿',
    ic: 'leaf',
    time: 3,
    cd: 3,
    eff: { conc: 2, instab: 1 },
    desc: 'Concentra muito • Leve instabilidade',
    resTip: 'Guarda o aroma de um Fermentado ou Safra Rara para 1 uso',
  },
  {
    id: 'eter',
    name: 'Éter Acelerador',
    icon: '⚗️',
    ic: 'flask',
    time: 0,
    cd: 8,
    halveTime: true,
    eff: { instab: 3, temp: -1 },
    desc: 'Corta o tempo pela metade • Resfria pouco • Muita instabilidade',
    resTip: 'Recuperação longa (8s)',
  },
];

export const ADV_MODULES = [
  {
    id: 'criogenica',
    name: 'Câmara Criogênica',
    icon: '🧊',
    ic: 'cube',
    time: 4,
    cd: 3,
    adv: true,
    eff: { temp: -4, instab: -1 },
    desc: 'Resfriamento extremo • Reduz instabilidade',
    resTip: 'Ideal para cristalização imediata',
  },
  {
    id: 'autoclave',
    name: 'Autoclave Industrial',
    icon: '⚙️',
    ic: 'gear',
    time: 4,
    cd: 3,
    adv: true,
    eff: { temp: 3, press: 3, instab: 2 },
    desc: 'Calor intenso • Pressão extrema',
    resTip: 'Força mutações de alta pressão',
  },
  {
    id: 'alambique',
    name: 'Alambique Dourado',
    icon: '🧪',
    ic: 'tube',
    time: 3,
    cd: 3,
    adv: true,
    eff: { conc: 3, instab: -2 },
    desc: 'Concentração máxima • Estabiliza muito',
    resTip: 'Extrato puro sem elevar risco',
  },
];

export const RELICS = [
  {
    id: 'choque',
    name: 'Choque Térmico',
    icon: '⚡',
    ic: 'bolt',
    desc: 'Combinar aquecimento e resfriamento na mesma linha gera pressão extra sem instabilidade.',
  },
  {
    id: 'contrabando',
    name: 'Selo de Contrabando',
    icon: '🕶️',
    ic: 'mask',
    desc: 'Clientes comuns ignoram o desconto de risco, dispensam a exigência de lote Seguro e pagam bônus por lotes Perigosos.',
  },
  {
    id: 'recirc',
    name: 'Válvula de Recirculação',
    icon: '🔄',
    ic: 'cycle',
    desc: 'Quando um lote estoura, transfere calor e pressão para acelerar a outra linha ativa.',
  },
  {
    id: 'barril',
    name: 'Barril Acelerado',
    icon: '🛢️',
    ic: 'barrel',
    desc: 'Acelera a maturação de Fermentado e Safra Rara na Prateleira Viva.',
  },
  {
    id: 'luxo',
    name: 'Condensador de Luxo',
    icon: '🏆',
    ic: 'trophy',
    desc: 'Todas as mutações especiais pagam valor comercial elevado.',
  },
];

export const MUTATIONS = {
  Cristalizado: {
    icon: '❄️',
    ic: 'crystal',
    name: 'Cristalizado',
    cond: 'Temperatura Congelante',
    desc: 'Congela no tempo (não perde gás, não fermenta e não azeda). Indispensável para expedições; vale um pouco mais nos demais clientes.',
  },
  Caramelizado: {
    icon: '🍯',
    ic: 'candy',
    name: 'Caramelizado',
    cond: 'Temperatura Escaldante + Concentração Extrato',
    desc: 'Alto valor comercial, mas o gás escapa e zera a pressão.',
  },
  EspumaDensa: {
    icon: '🫧',
    ic: 'bubbles',
    name: 'Espuma Densa',
    cond: 'Pressão Extrema em lote Fresco ou mais frio',
    desc: 'Muito valorizado em bares e festas, mas perde gás aos poucos na prateleira.',
  },
  ElixirVolatil: {
    icon: '☢️',
    ic: 'hazard',
    name: 'Elixir Volátil',
    cond: 'Instabilidade Perigosa + Concentração Extrato',
    desc: 'Sofre multa em clientes comuns, mas paga fortuna em pedidos clandestinos.',
  },
  EstouroDeLote: {
    icon: '💥',
    ic: 'burst',
    name: 'Estouro de Lote',
    cond: 'Pressão Extrema + Instabilidade Perigosa',
    desc: 'Explode em Essência Bruta: injete numa linha para concentração altíssima instantânea.',
  },
};
export const MUT_NAMES = ['Cristalizado', 'Caramelizado', 'Espuma Densa', 'Elixir Volátil'];

export const EVENTS = [
  {
    id: 'comum',
    name: 'Dia Comum',
    icon: '⚖️',
    ic: 'scales',
    desc: 'Condições comerciais padrão em Porto Vapor.',
  },
  {
    id: 'calor',
    name: 'Onda de Calor',
    icon: '☀️',
    ic: 'sun',
    desc: 'Pedidos gelados pagam 50% a mais, mas todo lote começa Morno (+1): gelar e cristalizar exige mais esforço.',
  },
  {
    id: 'blitz',
    name: 'Blitz da Fiscalização',
    icon: '🚓',
    ic: 'shield',
    desc: 'Lotes Arriscados ou Perigosos levam multa extra; lotes Seguros recebem bônus.',
  },
  {
    id: 'festival',
    name: 'Festival Noturno',
    icon: '🎆',
    ic: 'star',
    desc: 'Fermentado e Safra Rara pagam valor especial!',
  },
  {
    id: 'gas',
    name: 'Racionamento de Gás',
    icon: '⛽',
    ic: 'canister',
    desc: 'O Injetor de Gás tem tempo de recuperação dobrado.',
  },
];

export const RIVALS = [
  {
    id: 'ferro',
    name: 'Ferro & Vapor',
    icon: '⚙️',
    ic: 'gear',
    prefs: ['doca', 'ferrovia'],
    trait: 'Acelera quando suas duas linhas estão produzindo ao mesmo tempo.',
  },
  {
    id: 'gelo',
    name: 'Gelo Seco Co.',
    icon: '❄️',
    ic: 'snow',
    prefs: ['clube', 'bar', 'expedicao'],
    trait: 'É rápida, mas desiste se você iniciar um lote que atende o pedido.',
  },
  {
    id: 'vesper',
    name: 'Madame Vesper',
    icon: '🕯️',
    ic: 'candle',
    prefs: ['clandestino', 'confeitaria'],
    trait: 'Faz ofertas baixas pelas garrafas paradas na sua prateleira.',
  },
];

export const CLIENTS = [
  {
    arch: 'clube',
    name: 'Clube do Cais',
    icon: '🍸',
    ic: 'cocktail',
    price: 85,
    reqs: { maxTemp: -2, minPress: 3 },
    pills: [
      { id: 'cold', t: 'Gelado', c: 'cold' },
      { id: 'press', t: 'Gaseificado', c: 'press' },
    ],
  },
  {
    arch: 'bar',
    name: 'Bar do Vapor',
    icon: '🥂',
    ic: 'glass',
    price: 85,
    reqs: { maxTemp: -2, minPress: 3 },
    pills: [
      { id: 'cold', t: 'Gelado', c: 'cold' },
      { id: 'press', t: 'Gaseificado', c: 'press' },
    ],
  },
  {
    arch: 'doca',
    name: 'Turno da Doca',
    icon: '⚓',
    ic: 'anchor',
    price: 95,
    reqs: { minTemp: 2, minConc: 2 },
    pills: [
      { id: 'hot', t: 'Quente', c: 'hot' },
      { id: 'conc', t: 'Forte', c: 'conc' },
    ],
  },
  {
    arch: 'ferrovia',
    name: 'Estação Ferroviária',
    icon: '🚂',
    ic: 'train',
    price: 95,
    reqs: { minConc: 4, maxInstab: 2 },
    pills: [
      { id: 'conc', t: 'Extrato', c: 'conc' },
      { id: 'safe', t: 'Seguro', c: 'safe' },
    ],
  },
  {
    arch: 'clandestino',
    name: 'Salão Clandestino',
    icon: '🕯️',
    ic: 'candle',
    price: 130,
    clandestine: true,
    reqs: { minConc: 2, anyTag: ['Fermentado', 'Safra Rara', 'Elixir Volátil'] },
    pills: [
      { id: 'conc', t: 'Forte', c: 'conc' },
      { id: 'tag', t: 'Fermentado · Safra Rara · Elixir Volátil', c: 'tag' },
    ],
  },
  {
    arch: 'expedicao',
    name: 'Expedição Polar',
    icon: '🧭',
    ic: 'compass',
    price: 140,
    reqs: { anyTag: ['Cristalizado'] },
    pills: [{ id: 'tag', t: 'Cristalizado', c: 'tag' }],
  },
  {
    arch: 'confeitaria',
    name: 'Confeitaria Central',
    icon: '🍮',
    ic: 'cake',
    price: 120,
    reqs: { minTemp: 2, minConc: 4 },
    pills: [
      { id: 'hot', t: 'Quente', c: 'hot' },
      { id: 'conc', t: 'Extrato', c: 'conc' },
    ],
  },
];

/* Temporada: um aluguel por turno. Faturamento do turno < aluguel = despejo.
   Valores calibrados com bots (ver notas da v3); depois do último, +15% por turno. */
export const SEASON = 8;
export const RENTS = [260, 320, 390, 470, 570, 690, 830, 1000];

/* Constantes de ritmo (tempo de jogo, em segundos) */
export const DRAIN_BASE = 2.2; // purga normal de uma linha
export const FERM_T = [25, 35, 45]; // Fermentado → Safra Rara → Azedo
export const GAS_T = 15; // 1 ponto de gás a cada 15s na prateleira
export const HOT_T = 10; // caldeira aquecida
export const FREEZE_T = 6; // serpentina congelada
export const FERRO_BOOST = 1.6; // Ferro & Vapor com as duas linhas do jogador ocupadas
export const GELO_SPEED = 0.75; // Gelo Seco Co. fecha pedidos em 75% do tempo
