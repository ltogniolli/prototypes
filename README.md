# Protótipos de jogos

Expedition abre com câmera isométrica. O botão de câmera alterna para a vista frontal durante a partida. A Fábrica de Tônicos usa câmera frontal. As URLs públicas continuam sendo `expedition.html` e `fabrica-de-tonicos.html`.

## Desenvolvimento e publicação

Com Node 24, execute `npm ci` e `npm run dev`. Para preparar as páginas estáticas, execute `npm run build` e sirva o conteúdo de `dist/`. Os endereços dos assets são relativos. Para o GitHub Pages servido pela raiz da branch `main`, execute `npm run release` e inclua a pasta `published/` no commit. A verificação no GitHub compara esses arquivos com um novo build.

Os testes comparam partidas controladas com os HTML do commit `85318f9`, que deve estar disponível no histórico local. Instale o navegador com `npx playwright install chromium` e execute `npm run release` e `npm test`. Para usar um Chromium já instalado, defina `PLAYWRIGHT_CHROMIUM_EXECUTABLE` com o caminho do executável.

## Como adicionar um jogo

1. Crie o modelo da partida em `src/games/<nome>/`. Ele deve aceitar comandos e tempo decorrido sem depender de Three.js, do DOM ou do armazenamento do navegador.
2. Crie a cena Three.js, uma câmera e um elemento que define a área do mundo. Implemente `Presentation.surfaces()` e entregue a apresentação a `mount`. Para avançar a simulação, passe um driver de quadro ou de intervalo. Quando o estado mudar fora do driver, use `invalidate()` para pedir um novo desenho. Para desmontar a apresentação, chame `dispose()`.
3. Use `Presentation.widgets()` para compor a UI. Cada item tem um identificador estável, o widget e sua posição. `{screen: rect}` fixa o widget no HUD. `{point, camera, viewport, width, height}` ancora o mesmo widget à cena. Botões recebem nome, foco e alvo de clique pela engine.
4. Adicione uma entrada HTML com seu módulo, registre-a em `vite.config.ts` e inclua o link no índice.

Exemplo de uma barra acompanhando uma entidade:

```ts
const item: UiItem = {
  id: 'producao',
  placement: { point: posicaoDaLinha, camera, viewport, width: 90, height: 6 },
  widget: { kind: 'progress', fraction: linha.progresso, color: '#e4b977' }
};
```

## Engine 0.4

O [plano da próxima onda](docs/proxima-onda.md) propõe a evolução das cenas 3D e da interface compartilhada nas versões 0.5 a 0.7.

Os controladores, as regras e a apresentação dos dois jogos estão em TypeScript. O build verifica também os testes. As URLs da raiz executam o código gerado pelo último `npm run release`. Durante o desenvolvimento, o Vite aponta as mesmas páginas diretamente para os arquivos `game.ts`.

### Interface e renderização

- `mount` devolve `invalidate()` para uma mudança de cena ou de layout e `invalidateUI()` para mudanças nas sobreposições, como a posição de uma dica. `animate` pode manter a cena em movimento entre atualizações do HUD.
- `GameInterface` desenha a interface fixa e a ancorada. A mesma posição define a área de clique e toque e o controle acessível ao teclado. `showDialog(sheet, theme)` e `closeDialog()` permitem exibir uma tela com título, instruções, cartões, ações, foco e rolagem sem escrever HTML para a tela. Veja [a cena mínima usada pelo teste](tests/widget-scene.ts).
- `Widget` inclui cartões de ação, manômetros, espaços de inventário, contadores, barras, prazos, botões, dicas, ícones, texto, painéis, linhas, colunas e grades. `Theme` define a paleta. Os diálogos ajustam a quantidade de colunas à largura disponível.
- Nos jogos existentes, `bindWidget` associa uma primitiva a um alvo semântico. A engine usa o adaptador em `hud.ts` para as partes ainda baseadas no layout HTML e no SVG dos protótipos, incluindo os formulários, os painéis de jogo e a escolha de melhorias. A UI é composta no canvas do Three.js. A área de edição nativa continua disponível para seleção de texto, cursor e teclado virtual.

### Animação, efeitos e som

Use uma instância de `Effects` por apresentação. A propriedade `timeline` aceita sequências em milissegundos. Cada etapa recebe o progresso entre 0 e 1. Reutilizar a chave substitui a animação e chama a limpeza anterior. A trilha `game` segue a pausa da partida e a trilha `ui` continua funcionando nos menus. O navegador informa a preferência por movimento reduzido.

```ts
effects.timeline.play('entrada', [
  { ms: 240, ease: easeOut, apply: p => objeto.scale.setScalar(p) },
  { ms: 160, apply: p => objeto.position.y = 4 * p },
], 'game');
```

`Effects.burst` cria partículas e aceita um texto opcional. `SoundBank` sintetiza as sequências de notas e guarda a preferência de som de cada jogo separadamente. Libere os recursos próprios da apresentação no método `dispose`.

### Verificação

Os testes de simulação cobrem o progresso após aceleração, as etapas dos tutoriais sem tela, a pausa e a liquidação de turnos. Os testes com Chromium cobrem os jogos, uma cena sem layout HTML, controles por teclado e toque e os arquivos estáticos da raiz e de `dist/`.

Com `?profile` na URL, inspecione `document.querySelector('#game-canvas').dataset` para ver quadros, repinturas do HUD, chamadas de desenho, triângulos, texturas, geometrias e tempo de CPU da renderização mais recente. A referência devolvida por `mount` também expõe `metrics`. O tempo de CPU não mede a execução da GPU.
