# Protótipos de jogos

Expedition abre com câmera isométrica. O botão de câmera alterna para a vista frontal durante a partida. A Fábrica de Tônicos usa câmera frontal. As URLs públicas continuam sendo `expedition.html` e `fabrica-de-tonicos.html`.

Veja o [balanço da versão 0.7](docs/avaliacao-0.7.md) para consultar as verificações, os limites conhecidos e as medições.

## Desenvolvimento e publicação

Com Node 24, execute `npm ci` e `npm run dev`. Para preparar as páginas estáticas, execute `npm run build` e sirva o conteúdo de `dist/`. Os endereços dos assets são relativos. Para o GitHub Pages servido pela raiz da branch `main`, execute `npm run release` e inclua a pasta `published/` no commit. A verificação no GitHub compara esses arquivos com um novo build.

Os testes comparam partidas controladas com os HTML do commit `85318f9`, que deve estar disponível no histórico local. Instale o navegador com `npx playwright install chromium` e execute `npm run release` e `npm test`. Para usar um Chromium já instalado, defina `PLAYWRIGHT_CHROMIUM_EXECUTABLE` com o caminho do executável.

## Como adicionar um jogo

1. Crie o modelo da partida em `src/games/<nome>/`. Ele deve aceitar comandos e tempo decorrido sem depender de Three.js, do DOM ou do armazenamento do navegador.
2. Crie a cena Three.js e uma câmera. Defina a área do mundo com um retângulo fornecido por `viewport()` ou um elemento de layout. Implemente `Presentation.surfaces()` e entregue a apresentação a `mount`. Para avançar a simulação, passe um driver de quadro ou de intervalo. Quando o estado mudar fora do driver, use `invalidate()` para pedir um novo desenho. Para desmontar a apresentação, chame `dispose()`.
3. Use `Presentation.widgets()` para compor a UI. Cada item tem um identificador estável, o widget e sua posição. `{screen: rect}` fixa o widget no HUD. `{point, camera, viewport, width, height}` ancora o mesmo widget à cena. Botões recebem nome, foco e alvo de clique pela engine. Um botão ancorado perde o alvo e sai da navegação pelo teclado quando está fora da área visível ou dos planos de corte da câmera. A seleção 3D por `pickObject` respeita esses planos, as camadas e a visibilidade dos grupos.
4. Adicione uma entrada HTML com seu módulo, registre-a em `vite.config.ts` e inclua o link no índice.

A barra abaixo acompanha uma entidade durante a produção.

```ts
const item: UiItem = {
  id: 'producao',
  placement: { point: posicaoDaLinha, camera, viewport, width: 90, height: 6 },
  widget: { kind: 'progress', fraction: linha.progresso, color: '#e4b977' }
};
```

## Engine 0.7

O [plano da onda 0.5–0.7](docs/proxima-onda.md) descreve os critérios de aceite. O mapa do Expedition usa terreno em instâncias de Three.js. A Fábrica posiciona linhas, válvulas, módulos, suportes e lotes em coordenadas locais da bancada.

Os controladores, as regras e a apresentação dos dois jogos estão em TypeScript. O build verifica também os testes. As URLs da raiz executam o código gerado pelo último `npm run release`. Durante o desenvolvimento, o Vite aponta as mesmas páginas diretamente para os arquivos `game.ts`.

### Interface e renderização

- `mount` devolve `invalidate()` para uma mudança de cena ou de layout e `invalidateUI()` para mudanças nas sobreposições, como a posição de uma dica. `animate` pode manter a cena em movimento entre atualizações do HUD.
- `GameInterface` desenha a interface fixa e a ancorada. A mesma posição define a área de clique e toque e o controle acessível ao teclado. `showDialog(sheet, theme)` e `closeDialog()` permitem exibir uma tela com título, instruções, cartões, ações, foco e rolagem sem escrever HTML para a tela. Veja [a cena mínima usada pelo teste](tests/widget-scene.ts).
- `Widget` inclui cartões de ação, manômetros, espaços de inventário, contadores, barras, prazos, botões, dicas, ícones, texto, painéis, linhas, colunas e grades. `Theme` define a paleta. Os diálogos ajustam a quantidade de colunas à largura disponível.
- `Board` organiza uma área rolável da interface. Chame `begin()`, distribua componentes e controles em coordenadas locais e termine com `finish(altura)`. Uma chave estável preserva o botão semântico e o foco. Use `meter` para expor a escala, o valor e as metas de um instrumento. Em um contêiner com `role="group"` e `aria-label`, o painel fornece os textos em ordem de leitura por meio de `aria-description`. `window(retangulo)` revela a peça 3D naquela área. A oficina usa esse mesmo retângulo para encaixar a peça, inclusive quando a janela muda de tamanho.
- `Board.iconButton(chave, retângulo, nome, ícone, ação, opções)` recebe um `Path2D` de traços em uma grade de 24 × 24. Use `inset` para reduzir a face do botão mantendo a área de toque. `iconColor` define a cor do traço. O nome é o texto acessível do botão. O widget `button` aceita o mesmo ícone em controles ancorados na cena.
- `Board.progress(chave, retângulo, nome, fração, detalhe, cor)` informa o percentual e o detalhe pelo papel `progressbar`. Com a cor, o painel desenha a barra. Sem a cor, o modelo 3D dá a indicação visual. O alvo semântico permite clicar na peça que está por baixo.
- `bindFrame(host, { fill, border, radius, clip, layer, scroll })` associa uma moldura a um contêiner. Use uma cor ou duas cores em `fill` para um gradiente vertical. A camada controla o desenho e o empilhamento dos alvos de interação. Use `pin: 'top'` ou `pin: 'bottom'` para manter uma faixa de comandos visível durante a rolagem. Coloque o `Board` dessa faixa no início ou no fim do contêiner e use um fundo opaco. A barra de despacho do Expedition é um exemplo. Para destacar um painel de tutorial, use `raiseFrame(host, camada)` e depois `raiseFrame(host)` para restaurá-lo.
- Para ativar a barra de rolagem de um painel com `overflow: auto`, passe `scroll: { label: 'Pedidos', color: tema.accent }` a `bindFrame`. Acrescente `horizontal: true` para uma faixa de cartões. O atlas usa uma lista com as duas orientações. Reserve 12 px na borda correspondente e mantenha o contêiner sem transformações CSS. A barra aceita arrasto, toque, setas, Home, End, Page Up e Page Down. O navegador continua cuidando dos gestos sobre o conteúdo.
- Use `teach(painel, lição, true)` em telas baixas para mostrar a dica e a ação principal antes do texto. As cartas de ação com menos de 110 px de altura alinham os valores ao lado dos ícones.
- `Toolbar` acrescenta títulos, indicadores e comandos a um `Board`. Distribua os controles com `cells(retangulo, pesos, espaço)`. O relógio de `metric` usa o papel acessível `timer` quando recebe a opção `timer` com o nome do contador.
- `Notices` desenha e anuncia mensagens. Use `push(texto, cor, duraçãoEmMs)` para avisos breves e `status(texto, cor)` em outra instância para uma indicação persistente. A entrada acompanha a preferência de movimento reduzido. O quinto argumento opcional do construtor, `canLift(área)`, deve retornar verdadeiro só quando o aviso puder aparecer acima dos painéis, sem recorte de um ancestral. Nesse caso, a animação usa uma textura temporária do tamanho do aviso. Se outra região já ocupa essa camada, o aviso mantém sua posição na ordem de desenho do HUD. A duração do texto é independente da animação. Ao redimensionar a janela, chame `reflow()` em `Presentation.resize` para recompor o texto antes da próxima pintura. Libere a instância com `dispose()`.
- `Sheet.choices` define cartas por grupo, cada uma com identificador, título, descrição, disponibilidade e ação. A apresentação guarda o item selecionado. A confirmação é uma ação separada. `Sheet.fields` oferece seleção, entrada numérica e edição de texto, com foco nativo para teclado, cursor e seleção.
- Para criar uma apresentação independente, consulte [tests/widget-scene.ts](tests/widget-scene.ts). A cena registra uma câmera e uma função que devolve a área de desenho. Um botão acompanha um cubo, uma carta muda sua posição e outro botão permanece no HUD. Só é preciso carregar um módulo a partir da página. O exemplo substitui o conteúdo da página de teste para isolar a demonstração.

### O que ainda usa o navegador

Os dois jogos usam contêineres HTML para delimitar áreas de rolagem e organizar as colunas. A engine lê os retângulos externos e calcula as posições internas. A função `Presentation.resize(largura, altura, escala)` é chamada antes do primeiro desenho em cada tamanho e escala de tela, mesmo quando o evento do navegador chega atrasado. Os botões semânticos e os campos de edição preservam o uso por teclado e tecnologias assistivas. O navegador continua responsável pelo foco e pelos gestos de rolagem.

- `hud.ts` consulta a geometria dos contêineres. A engine define o recorte, o fundo, a borda e a ordem das molduras em TypeScript. Os dois jogos desenham textos, ícones, controles, cabeçalhos e avisos pelas primitivas da engine. Os ícones vetoriais são locais e ficam em cache. As páginas estáticas usam fontes do sistema.
- No Expedition, arraste o mapa com o mouse ou com o dedo. O atlas mantém uma escala mínima nas telas baixas. Q e E centralizam a missão escolhida e o mapa pode ser arrastado livremente depois disso. O navegador guarda a posição de rolagem do mapa, da equipe e dos painéis. A Fábrica usa as colunas externas para posicionar os grupos de máquinas, pedidos e garrafas. Os botões transparentes e os registros de avisos preservam a semântica do conteúdo desenhado.
- Os tutoriais usam a primitiva `teach` para compor os textos, o progresso e os botões. As regras de cada jogo determinam quais alvos estão disponíveis. O posicionamento externo do cartão e o bloqueio das áreas da oficina ainda usam CSS.

### Recuperação da cena

Se o navegador perder o contexto WebGL, `mount` suspende o intervalo ou os quadros e abre um aviso nativo que funciona mesmo sem o canvas. Quando o contexto retorna, o driver pode reiniciar a referência de tempo em `resetClock`. Use o mesmo relógio do seu `tick` ou `onFrame`. O estado da partida permanece na memória durante a interrupção. Recarregar manualmente inicia outra sessão.

### Animação, efeitos e som

Use [fitOrbit](src/engine/orbit.ts) para girar uma câmera ortográfica em torno da origem. Informe o tamanho do volume centrado, o enquadramento mínimo em unidades de mundo, a distância e os ângulos em radianos. A função ajusta a escala ao projetar o volume em cada orientação. O Expedition usa a mesma câmera para o terreno, os marcadores e o toque durante a órbita.

Uma superfície pode definir `paintLabels(ctx, área)` para desenhar nomes, rotas e outros indicadores entre a cena 3D e o HUD. Use coordenadas da tela em pixels CSS. A engine aplica a escala da tela e o recorte da superfície. Use uma função estável para reutilizar a textura enquanto a cena se anima. Chame `invalidateScene()` para atualizar a projeção e esses indicadores sem repintar os painéis. Use `invalidate()` se o HUD ou seus recortes também mudarem. No Expedition, essa camada existe só durante a troca de câmera. O teste [com duas cenas](tests/surface-scene.ts) exemplifica o uso sem um layout HTML.

Para jogos com `interval`, o segundo argumento de `Presentation.animate(agora, desdeTickMs)` dá o tempo desde o último passo, limitado a um intervalo. Vale zero na pausa e com movimento reduzido. Use esse tempo apenas para o desenho e retorne `true` enquanto a cena precisar de novos quadros. Na Fábrica, o líquido e as válvulas acompanham a produção entre passos de 100 ms, sem recalcular o HUD.

Para desenhar muitas peças opacas, adicione modelos com materiais Lambert de cor sólida a `SolidInstances.source`, coloque o grupo `SolidInstances` na cena e chame `sync()` depois de mover as peças. Objetos que usam a mesma geometria compartilham uma chamada de desenho. Os [dirigíveis](src/games/expedition/airships.ts) e a [oficina](src/games/factory/scene.ts) usam esse mecanismo.

Use uma instância de `Effects` por apresentação. A propriedade `timeline` aceita sequências em milissegundos. Cada etapa recebe o progresso entre 0 e 1. Reutilizar a chave substitui a animação e chama a limpeza anterior. A trilha `game` segue a pausa da partida e a trilha `ui` continua funcionando nos menus. O navegador informa a preferência por movimento reduzido.

```ts
effects.timeline.play('entrada', [
  { ms: 240, ease: easeOut, apply: p => objeto.scale.setScalar(p) },
  { ms: 160, apply: p => objeto.position.y = 4 * p },
], 'game');
```

`Effects.burst` cria partículas e aceita um texto opcional. `SoundBank` sintetiza as sequências de notas e guarda a preferência de som de cada jogo separadamente. Ao desmontar a cena, a engine conclui a limpeza das animações e chama `Presentation.dispose`. Libere ali os grupos `SolidInstances` e as geometrias e materiais de origem. A engine libera as malhas, geometrias e materiais que permanecem na cena. Remova da cena os objetos que você já liberou ou deseja reutilizar.

### Verificação

Para repetir um cenário, abra [Expedition](expedition.html?seed=1729) ou [Fábrica de Tônicos](fabrica-de-tonicos.html?seed=1729) com `?seed=1729`. Use um inteiro entre 1 e 4294967295. O Expedition preenche o campo de semente e a Fábrica reinicia a sequência a cada partida real. Sem esse parâmetro, cada jogo mantém a geração original. A reprodução do mesmo estado depende também de repetir os comandos e tempos. Combine com `&profile` para medir o cenário.

Os testes de simulação cobrem o progresso após aceleração, as etapas dos tutoriais sem tela, a pausa e a liquidação de turnos. Os testes com Chromium cobrem os jogos, uma cena sem layout HTML, controles por teclado e toque e os arquivos estáticos da raiz e de `dist/`.

Com `?profile` na URL, inspecione `document.querySelector('#game-canvas').dataset` para ver quadros, repinturas do HUD (`hudPaints`), pinturas independentes de rótulos (`labelPaints`) e de avisos (`animationPaints`), chamadas de desenho, triângulos, texturas, geometrias e tempo de CPU da renderização mais recente. A referência devolvida por `mount` também expõe `metrics`. O tempo de CPU não mede a execução da GPU.

Para comparar o custo de renderização das partidas estáticas, use `node tools/profile.mjs eeebdec` para a referência 0.4 e `node tools/profile.mjs` após gerar a versão local. Cada execução mede três sequências de 30 segundos por jogo com Chromium a 1280 × 800. O campo `renderMs` soma os tempos de CPU de renderização registrados nos quadros da sequência. Esses tempos variam conforme a máquina. A simulação e o custo da GPU ficam fora da medição. O script lê a revisão pelo Git e não troca o conteúdo do diretório de trabalho.

Para medir as ações de jogo, acrescente `--active` aos dois comandos. O roteiro despacha dois integrantes na primeira missão, acelera o relógio e alterna a câmera duas vezes. Na Fábrica, ele aciona as duas linhas e guarda os dois lotes. A saída inclui a mediana das três execuções e o pico de chamadas de desenho de cada execução. Para comparar com a mesma missão mantendo a vista isométrica, use `node tools/profile.mjs --active --fixed-camera`. Para repetir só um dos jogos, use `--game=expedition` ou `--game=fabrica-de-tonicos`.

Para localizar travamentos, use `node tools/profile.mjs --active --game=expedition --trace`. O relatório mostra o quadro mais lento, o mais lento com várias camadas repintadas e o primeiro quadro observado após cada comando distinto. Cada registro inclui o tempo desde o início da coleta, o último comando observado, as camadas repintadas e o tempo de chamadas WebGL selecionadas entre amostras. Um comando pode ser substituído por outro antes do próximo quadro. A instrumentação roda só na página do teste e pode afetar os tempos.

Para comparar as câmeras no mesmo processo do Chromium, execute `node tools/profile.mjs --compare-camera`. O roteiro intercala três pares de execuções de 30 segundos do Expedition e inverte a ordem a cada par. Em `byFrame`, cada quadro entra em um único grupo conforme os contadores de repintura. Os grupos `hud`, `labels` e `animation` registram os quadros em que apenas o HUD, os rótulos ou os avisos foram repintados, respectivamente. O grupo `mixed` reúne quadros com mais de uma dessas repinturas e `scene` reúne os quadros sem nenhuma delas. O p95 de um grupo sem amostras aparece como `null`. A coleta falha se detectar lacunas na sequência de quadros.
