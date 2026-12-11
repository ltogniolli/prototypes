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

Nos dois portes, a engine também usa o layout semântico já existente para medir texto, rolagem e alvos de entrada, e desenha a interface em uma textura do canvas Three.js. Isso preserva atalhos, formulários de configuração, foco e seletores do tutorial. Os scripts de apresentação dos protótipos permanecem em JavaScript. As duas simulações, o renderizador, as primitivas de UI, as câmeras e as cenas estão em TypeScript. O adaptador de layout é opcional. Jogos novos podem usar apenas `widgets()` para desenhar o HUD.
