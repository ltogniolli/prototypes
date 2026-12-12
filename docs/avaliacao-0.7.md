# Engine 0.7 · Resultados e lacunas

O [plano da rodada](proxima-onda.md) usou a versão 0.4 como referência de apresentação. A comparação das regras continua usando os protótipos do commit `85318f9`.

## Entregas jogáveis

| Etapa | Entrega | Como verificar |
| --- | --- | --- |
| 0.5 | O Expedition gera terreno, vegetação, rotas, marcadores e equipes em Three.js. A seleção e a viagem mantêm a identidade ao trocar de câmera. | Comece o prólogo, despache a primeira equipe e alterne a vista. |
| 0.6 | A Fábrica posiciona tubos, válvulas, frascos e prateleiras com as coordenadas dos painéis. A identidade de cada lote acompanha a transferência. | Execute as duas linhas, guarde o lote da linha B e reprocese na mesma linha. |
| 0.7 | Os dois jogos usam componentes compartilhados para diálogos, cartas, instruções, ações e progresso. O exemplo mínimo combina HUD, botão ancorado e escolha de carta. | Abra as melhorias com teclado, navegue pelas opções e confirme. Consulte [a cena mínima](../tests/widget-scene.ts). |

## Reavaliações e correções

- **Tela pequena.** A Fábrica ganhou atalhos para pedidos, produção, prateleira e pausa. O primeiro módulo do tutorial ficava a 966 px do topo em uma tela de 800 px. Agora o tutorial acompanha as ações. No Expedition, a instrução muda de posição para liberar o alvo. Os testes de toque conferem a visibilidade antes de tocar.
- **Leitura e foco.** O placar, o diário, a coleção, as fichas e os manômetros passaram a usar `Board`. A descrição acessível preserva o parágrafo inteiro. Cada manômetro expõe seu valor, a zona e as metas do pedido. Fechar a ficha devolve o foco ao botão de origem.
- **Custo de desenho.** A oficina agrupa peças semelhantes em instâncias. A rolagem reposiciona os modelos sem reconstruir os módulos. O teste de regressão mede tanto o desenho de um novo quadro quanto o número de reconstruções.
- **Aberturas.** As telas iniciais usam cenas 3D com câmera própria, recortadas junto com o conteúdo do diálogo.
- **Reprodutibilidade.** A semente opcional da URL permite repetir uma sequência de pedidos, rivais e preços. As notificações e os tempos visuais do Expedition ficam fora da simulação. O jogo continua sem salvamento da partida em andamento ou replay para o jogador.
- **Recuperação de WebGL.** A perda do contexto suspendia a renderização, mas ainda permitia comandos do jogo. O aviso agora retém o foco e isola os atalhos durante a recuperação. Os dois jogos reiniciam a referência de tempo ao restaurar a imagem, preservando o tempo restante.

## Segunda revisão da interface e das cenas

- **Interface compartilhada.** Os dois cabeçalhos usam `Toolbar`. Os testes verificam os alvos e o foco entre 320 e 1440 px. Mensagens temporárias e indicações persistentes usam `Notices` em registros separados. A pausa permanece legível após a expiração dos avisos.
- **Apresentação e regras.** A legenda, a faixa de prática e o telégrafo passaram para a engine. A simulação da oficina guarda uma chave de ícone e texto por notícia. As páginas dispensam o carregamento de fontes externas.
- **Oficina.** Cada um dos dez equipamentos tem um modelo próprio. As garrafas compartilham geometrias, inclusive durante transferências. As bolhas seguem o tempo de produção e respeitam a preferência por movimento reduzido. No teste com dois lotes armazenados, a versão anterior exigia dez chamadas de desenho. O teste exige no máximo oito.
- **Expedition.** Os dirigíveis usam o progresso de cada missão e a cor da facção. A apresentação só cria o modelo quando a rota é visível. O cenário de duas equipes em voo com efeitos simultâneos chegou a 66 chamadas de desenho. Com todas as partículas agrupadas, a suíte exige no máximo oito nas duas vistas.
- **Recursos.** Cada efeito reutiliza um dos doze espaços de um único conjunto de partículas. A limpeza remove as legendas e libera os mapas de textura. Os testes também simulam mais de doze efeitos sobrepostos.

## Terceira revisão da engine

- **Molduras e destaque.** O HUD deixou de interpretar estilos computados. A apresentação declara as superfícies com `bindFrame` e promove os painéis do tutorial com `raiseFrame`. Um teste confere os pixels das áreas recortadas e sobrepostas enquanto bloqueia a consulta de estilos.
- **Primeiro quadro.** Ao estreitar a janela, os painéis podiam mudar de coluna antes do cabeçalho. O aviso de pausa podia reservar uma linha para um texto de duas. A engine passou a sincronizar a interface com o tamanho do quadro. A suíte simula atrasos no evento de redimensionamento e no observador dos contêineres. Se apenas um contêiner muda de largura, a altura do aviso é recalculada fora do callback do observador para evitar notificações recursivas.
- **Liberação da cena.** Uma abertura com duas formas disparava seis eventos de descarte para cinco recursos. Duas chamadas de encerramento durante um voo disparavam treze para cinco recursos. Agora os dois testes exigem um evento por recurso.
- **Projeção e seleção.** Um botão atrás da câmera podia continuar disponível pelo teclado. O recorte agora acompanha a profundidade da câmera e os limites da área visível. Os testes verificam o recorte parcial, o retorno do botão à tela e a seleção de objetos em câmeras ortográficas e de perspectiva.

## Navegação e uso em paisagem

- **Rolagem.** As barras do navegador ficavam atrás do canvas. A engine agora desenha o indicador e o alvo de arrasto com a mesma geometria. A barra acompanha os gestos nativos, aceita teclado e desaparece quando o painel sai de cena ou o conteúdo volta a caber. Os diálogos passam a receber o foco inicial quando a primeira ação está abaixo da área visível.
- **Expedition.** A 844 × 390, apenas 44% da primeira instrução do prólogo aparecia. A diagramação em paisagem separa a instrução do atlas e compacta a barra superior e as fichas. O mapa preserva a distância entre marcadores e aceita deslocamento nos dois eixos. A suíte percorre o prólogo até a recompensa e a entrada na campanha por toque em 568 × 320, 667 × 375 e 844 × 390.
- **Fábrica.** Em 844 × 390, o botão de prática ficava com o centro a 414 px do topo. Agora a ação vem antes das notas em janelas baixas. A barra de progresso acompanha as oito etapas indicadas ao jogador. A suíte percorre produção, entrega, transferência, reprocessamento e entrada na prática em 390 × 800, 568 × 320 e 844 × 390.

## Movimento e indicadores

- **Expedition.** A troca de vista percorre uma órbita de 420 ms. Um novo comando inverte o trajeto a partir da orientação atual. O mapa acompanha a seleção até que o jogador role manualmente. A câmera funciona com a partida pausada e passa direto à vista final com movimento reduzido. Os testes conferem os oito cantos do volume de terreno em 17 orientações e comparam o estado da partida antes e depois das trocas.
- **Fábrica.** Os ponteiros avançam à medida que o líquido alcança cada válvula. A linha compacta usava a quantidade de módulos na purga, quando a fila já estava vazia. Agora a barra e o tubo usam a mesma fração de líquido restante. O desenho entre passos da simulação cessa com a pausa, com movimento reduzido ou quando a rolagem oculta as linhas em atividade. Em 1150 × 450, o teste mede uma janela de 640 ms com o tubo escondido atrás da borda superior da bancada. Antes do ajuste, o contador registrou 33 quadros extras. O teste aceita até dois e exige a retomada dos quadros ao revelar a linha.
- **Acessibilidade.** As viagens, a produção e a purga usam `Board.progress` para expor nome, percentual e tempo. O indicador respeita o recorte da interface e permite selecionar a linha pelo mesmo ponto.

## Missões em telas pequenas

A seleção de missão podia sair do mapa ao abrir o painel. A ficha de um recurso também podia ficar debaixo do painel e o prólogo omitia a explicação dos obstáculos em telas estreitas. As três correções estão cobertas pelos testes de interação.

- A ficha fica acima da missão. Ao abrir pela ação de informações, o foco vai para o botão de fechar. Escape e o botão devolvem o foco ao recurso sem mudar a equipe.
- Na campanha, o painel divide o espaço com o mapa. O atlas enquadra o destino quando ele muda. O jogador pode deslocar a câmera depois da seleção sem perder a posição na próxima atualização da simulação.
- O painel conserva a descrição da missão em todas as larguras e mantém as ações no rodapé durante a leitura. A suíte realiza um despacho por toque depois de rolar o texto e girar a tela.

## Medições

A coleta abaixo antecede a segunda revisão de interface e cenas. Ela compara as medianas de três execuções de 30 segundos em Chromium a 1280 × 800. A medição intermediária inclui o agrupamento das peças. A medição seguinte inclui a visão geral do Expedition e os manômetros da Fábrica na engine. O custo medido corresponde ao trabalho de CPU na renderização. A última coluna registra as chamadas de desenho no quadro final da sequência.

| Cenário | Versão | p50 (ms) | p95 (ms) | Chamadas |
| --- | --- | ---: | ---: | ---: |
| Expedition | 0.4 | 23,4 | 38,4 | 98 |
| Expedition | 0.7 intermediária | 6,3 | 12,7 | 4 |
| Expedition | 0.7 com painéis | 3,9 | 9,0 | 4 |
| Fábrica | 0.4 | 16,0 | 29,4 | 22 |
| Fábrica | 0.7 intermediária | 5,7 | 17,3 | 7 |
| Fábrica | 0.7 com painéis | 4,6 | 15,1 | 7 |

Para repetir, execute `node tools/profile.mjs eeebdec` e `node tools/profile.mjs` após o release. Alguns testes rodaram na mesma máquina durante a coleta. A carga afeta os tempos, por isso os resultados são indicativos. O teste não mede GPU nem garante uma taxa de quadros em celular.

### Partidas com comandos

O roteiro `node tools/profile.mjs --active eeebdec` mede a versão 0.4. Repita com `node tools/profile.mjs --active` para os arquivos locais gerados por `npm run release`. A coleta a seguir já inclui as novas molduras. A segunda medição da 0.7 no Expedition inclui também os ajustes na desmontagem da cena e na quebra de linha dos avisos. As linhas com órbita e produção contínua incluem também as revisões de seleção por profundidade, do observador de tamanho e da rolagem. As condições foram as mesmas da coleta anterior, com Chromium e SwiftShader. Cada coluna mostra a mediana das três execuções. O pico é o maior número de chamadas de desenho em um quadro de cada execução.

| Cenário | Versão | p50 (ms) | p95 (ms) | Quadros desenhados | Repinturas do HUD | Pico de chamadas |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Expedition | 0.4 | 2,0 | 20,0 | 640 | 242 | 128 |
| Expedition | 0.7 com molduras | 0,4 | 4,5 | 650 | 273 | 7 |
| Expedition | 0.7 com repinturas corrigidas | 0,3 | 4,6 | 580 | 175 | 7 |
| Expedition | 0.7 com câmera fixa | 0,4 | 4,6 | 590 | 162 | 7 |
| Expedition | 0.7 com órbita | 0,4 | 5,3 | 562 | 192 | 7 |
| Fábrica | 0.4 | 9,7 | 18,8 | 408 | 373 | 43 |
| Fábrica | 0.7 revisada | 2,2 | 5,3 | 368 | 330 | 9 |
| Fábrica | 0.7 com produção contínua | 0,6 | 4,1 | 871 | 327 | 9 |

No Expedition o roteiro confirma o despacho, aciona a velocidade 2×, troca de câmera duas vezes e espera a missão sair da lista de viagens. Na Fábrica, ele produz nas duas linhas e verifica a ocupação do segundo suporte. O número de quadros inclui desenhos pedidos por efeitos e movimentos, enquanto períodos sem mudança dispensam desenho. A contagem de chamadas do teste de prateleira em repouso difere do pico com as duas transferências em andamento.

O excesso de repinturas no Expedition vinha de duas atribuições repetidas ao atributo `hidden` da ficha e da legenda. Elas acionavam o observador do layout mesmo quando os dois painéis permaneciam fechados. A correção reduziu a mediana de 273 para 175 repinturas em 30 segundos. O teste de regressão acompanha quatro atualizações consecutivas com a partida em andamento. Para repetir a medição isolada, use `node tools/profile.mjs --active --game=expedition`.

Para investigar o aumento de 4,6 para 5,3 ms no p95 do Expedition, o controle `node tools/profile.mjs --active --fixed-camera` repetiu a mesma missão com as mesmas esperas e sem os dois comandos de câmera. A mediana de repinturas passou de 192 para 162 e o p95 voltou a 4,6 ms. Naquela coleta a troca de vista reprojetava os marcadores no mesmo HUD dos painéis fixos.

### Camada de rótulos do atlas

Uma primeira implementação manteve os rótulos separados o tempo todo. A mediana de repinturas do HUD caiu de 192 para 145, mas a cena precisava de uma textura e de uma chamada de desenho adicionais mesmo fora da órbita. A versão seguinte separa os rótulos apenas durante a troca de vista. Ao concluir ou inverter o movimento até o ponto inicial, a engine libera a camada e volta a desenhar os marcadores no HUD. A opção de movimento reduzido dispensa a camada temporária.

O teste com a partida pausada mede os primeiros 192 ms da órbita depois de terminar a animação do aviso de início. Os marcadores acompanham todos os quadros e o HUD é repintado no máximo duas vezes. Os contadores de textura e geometria precisam voltar aos valores iniciais. Uma segunda verificação lê os pixels do WebGL com duas superfícies a 1,5× e 2×. Ela cobre sobreposição pelo HUD, retirada e retorno da primeira superfície, incluindo um erro corrigido em que a segunda cena herdava os rótulos da primeira.

Na coleta seguinte, os dois roteiros usam o mesmo build com a camada temporária. A coluna de rótulos conta somente os desenhos na textura separada. A coluna de CPU acumulada soma os tempos de renderização dos quadros observados em 30 segundos. Os números da tabela são medianas de três execuções.

| Expedition | p50 (ms) | p95 (ms) | CPU acumulada (ms) | Quadros | HUD | Rótulos | Pico de chamadas |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Duas trocas de vista | 0,8 | 8,2 | 1394 | 581 | 158 | 47 | 7 |
| Vista isométrica fixa | 0,7 | 13,1 | 1511 | 588 | 153 | 0 | 7 |

A diferença entre os roteiros passou de 30 para 5 repinturas do HUD. A camada temporária representa uma chamada adicional enquanto está visível. O pico observado no roteiro permaneceu em sete chamadas. O p95 variou entre 6,7 e 9,3 ms com a órbita e entre 11,1 e 13,2 ms com a câmera fixa. Os dois intervalos ficaram acima da coleta anterior, inclusive com a camada inativa. A redução de repinturas está comprovada pelo teste de quadros. A medição seguinte intercala os roteiros para avaliar a variação de CPU.

### Comparação intercalada

O comando `node tools/profile.mjs --compare-camera` executou três pares de 30 segundos por cenário, alternando qual câmera começou cada par. Esta coleta usa o build anterior à ampliação dos alvos de toque. Os números são as medianas de três execuções. Os grupos de quadros são mutuamente exclusivos. O p95 de cada grupo foi calculado por execução antes da mediana.

| Medida | Duas trocas | Câmera fixa |
| --- | ---: | ---: |
| Quadros | 582 | 588 |
| Repinturas do HUD | 159 | 156 |
| CPU acumulada no desenho (ms) | 1496 | 1411 |
| p95 geral (ms) | 10,3 | 11,5 |
| p95 com repintura do HUD apenas (ms) | 17,5 | 17,8 |
| p95 com rótulos separados apenas (ms) | 10,1 | sem amostras |
| p95 com ambas as repinturas (ms) | 10,6 | sem amostras |
| p95 sem essas repinturas (ms) | 1,3 | 1,1 |

Os quadros que repintaram somente o HUD responderam por 68% a 71% do tempo de desenho nas três execuções com órbita. O custo total mediano com duas trocas foi 85 ms maior nos 30 segundos. A dispersão permanece alta mesmo com a câmera fixa, cujo p95 geral variou de 4,0 a 12,6 ms. A investigação seguinte isolou a entrada dos avisos temporários nos dois jogos.

### Animação de avisos

O aviso pedia uma repintura da tela inteira a cada quadro de sua entrada de 170 ms. Uma região que pode ser desenhada acima dos painéis passa a usar uma pequena textura própria durante a animação. Ao terminar, a mensagem volta ao HUD e a engine libera a textura. A interface continua usando o registro acessível do navegador. Quando o jogo precisa preservar a sobreposição de um painel, como a ficha de um recurso, a composição permanece no HUD.

Os testes acompanham a mesma janela de 144 ms nos dois jogos. Antes da mudança, o Expedition redesenhava o HUD em todos os nove quadros. A verificação exige pelo menos oito quadros animados e aceita até quatro repinturas completas, incluindo atualizações da simulação. A suíte também verifica a chegada de um segundo aviso durante o primeiro, redimensionamento, liberação da textura e expiração.

Depois da alteração, três execuções de `node tools/profile.mjs --active --game=expedition` produziram as seguintes medianas em 30 segundos.

| Medida | Resultado |
| --- | ---: |
| Quadros desenhados | 595 |
| Repinturas completas do HUD | 137 |
| Pinturas da camada de avisos | 37 |
| CPU acumulada no desenho | 871 ms |
| p95 geral | 4,2 ms |
| Pico de chamadas de desenho | 8 |

A mediana de repinturas completas caiu de 159 para 137, cerca de 14%. O pico de chamadas subiu de sete para oito. O p95 dos quadros em que apenas a camada de avisos foi repintada ficou em 1,0 ms. A variação de carga entre as coletas impede atribuir toda a diferença no tempo de CPU à nova camada.

A coleta revelou picos nos quadros que atualizam duas ou mais camadas. O grupo teve 15, 18 e 15 amostras nas três execuções, com p95 de 199,9, 66,5 e 56,1 ms. Nessas amostras pequenas o p95 usado pelo roteiro coincide com o maior valor. O rastreamento abaixo permitiu separar a espera de WebGL do trabalho de repintura.

### Primeiro envio de equipe

O comando `node tools/profile.mjs --active --game=expedition --trace` acompanha o primeiro quadro após o envio. Na coleta inicial, o pior quadro das três execuções coincidiu com a partida do dirigível e a entrada de um aviso. A instrumentação adicional mostrou uma espera em `getProgramInfoLog` no primeiro uso dos materiais. Antecipar apenas a compilação das partículas ainda deixava uma consulta durante o envio.

Os dirigíveis agora usam o mesmo sombreamento plano do terreno. Ao montar a cena, a engine prepara as partículas com uma chamada de renderização de zero vértices. Assim o Three.js já consulta o programa antes do primeiro efeito. A preparação também ocorre depois de recuperar o contexto quando não há efeitos ativos. A preferência por movimento reduzido dispensa essa etapa. Um teste exige zero chamadas a `linkProgram` e `getProgramInfoLog` durante a seleção e o primeiro envio.

| Tempo de renderização do primeiro envio | 1ª execução | 2ª execução | 3ª execução | Mediana |
| --- | ---: | ---: | ---: | ---: |
| Antes | 71,3 ms | 38,3 ms | 72,8 ms | 71,3 ms |
| Depois | 6,6 ms | 7,9 ms | 5,0 ms | 6,6 ms |

No mesmo roteiro de 30 segundos, a mediana do p95 geral passou de 5,3 para 5,2 ms e a do p95 dos quadros com várias repinturas passou de 71,3 para 8,9 ms. O pico continuou em oito chamadas de desenho. A coleta começa após a abertura da partida e exclui o custo antecipado na inicialização. São medições locais com SwiftShader, sujeitas à carga da máquina e ao custo do rastreamento.

### Custo da produção

A Fábrica passou a desenhar mais quadros durante a produção, sem aumentar a frequência de repintura do HUD. As três execuções atingiram picos de 11, 9 e 9 chamadas de desenho. O percentil por quadro inclui os quadros intermediários mais baratos. Essa medida isolada não permite concluir quanto a CPU e a bateria gastam durante uma partida inteira.

## Comandos por toque

O botão de ficha do Expedition passou de 26 × 26 para 40 × 40 px. Os botões de fechar têm 44 × 44 px e o texto dos cartões reserva espaço para a ação. Na Fábrica, uma seta dourada esvazia a linha, enquanto uma lixeira vermelha descarta o lote ou a garrafa. Os comandos principais de produção e prateleira têm 44 px de altura. A linha compacta continua visível durante a produção.

Os testes tocam a borda inferior desses controles. No Expedition, abrir e fechar uma ficha preserva a seleção. Na Fábrica, descartar o segundo lote mantém a identidade do primeiro na prateleira. As regras de descarte e as restrições do tutorial permanecem na simulação.

## Verificações e pontos em aberto

- `npm run release` verifica tipos e gera as páginas. O pacote compartilhado chegou a 151,80 kB com gzip, 6,80 kB acima da referência de 145 kB. O Vite avisa que o arquivo minificado supera 500 kB. O conteúdo específico dos jogos permanece nos respectivos pontos de entrada.
- `npm test` inclui comparação de partidas, fluxos de tutorial, teclado, toque, movimento reduzido, transferências, perda e restauração do contexto WebGL, dez reinícios e três segundos de repouso após a pausa. A suíte estática verifica a raiz e `dist/` com o prefixo `/prototypes/`.
- **Validação física pendente.** Conferir latência, uso de memória e legibilidade em Android e iOS reais. A cobertura automatizada usa o Chromium com dimensões e toque emulados. O suporte a tecnologias assistivas ainda precisa de validação com leitores de tela reais.
- **Próximas dependências do navegador.** Restam as áreas externas de rolagem e o posicionamento responsivo dos contêineres. O [inventário no README](../README.md#o-que-ainda-usa-o-navegador) detalha o papel de cada parte. Uma próxima migração deve preservar a ordem do foco, a edição nativa e os alvos de toque.
