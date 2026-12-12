# Próxima onda da engine

Consulte os [resultados e os pontos em aberto](avaliacao-0.7.md) desta rodada.

Proposta para as versões 0.5 a 0.7, a partir da [0.4.0](https://github.com/ltogniolli/prototypes/commit/eeebdecac4590e605947e4148fca6327bb8a35c8). A meta é que o jogador interaja diretamente com o mapa e a oficina. A cena define onde estão os objetos e a interface acompanha sua posição.

## O que preservar

- Mesmas regras, economia, tempos, atalhos, opções de partida, tutoriais e informações disponíveis. As mudanças visuais podem enfatizar um prazo ou uma recompensa, sem revelar informação oculta.
- Mesmas URLs estáticas. Expedition inicia em isometria e mantém a vista frontal. A Fábrica abre de frente.
- Manter a paleta e a hierarquia atuais como referência para comparar a leitura. Validar uma cena jogável de cada vez antes de ampliar a direção de arte.
- Conservar controles semânticos para teclado e leitores de tela, além da edição nativa de texto. A geometria e os alvos visuais passam a vir da engine.

## 0.5 · Expedition com mapa independente do SVG

**Primeira entrega jogável** — abrir uma operação, selecionar um local no terreno, montar a equipe, despachar e acompanhar a chegada nas duas câmeras.

1. **Fixar a referência.** Registrar a mesma partida da 0.4 com semente e comandos conhecidos, incluindo uma missão acelerada, uma revelação e a troca de câmera. Medir quadros, CPU, repinturas, chamadas de desenho e recursos com `?profile`. Em [parity.spec.ts](../tests/parity.spec.ts), separar as ações da partida dos seletores de cada versão. Preservar a comparação de regras com o protótipo de `85318f9`.
2. **Definir a área da cena.** Em [stage.ts](../src/engine/stage.ts), permitir que uma superfície receba um retângulo da engine sem exigir um elemento de layout por objeto. Usar o mesmo retângulo para câmera, recorte, projeção, ponteiro e toque. Estender [interface.ts](../src/engine/interface.ts) para que itens recortados também percam o alvo de interação fora da área visível.
3. **Selecionar por identidade.** Em [scene.ts](../src/games/expedition/scene.ts), converter a interseção do ponteiro com o terreno em um identificador de local. Encaminhar ponteiro, teclado e tutorial para a mesma ação de seleção. Remover o clique sintético em `#dyn`. Dar prioridade a diálogos, HUD, marcadores e terreno, nessa ordem. Separar arrasto de toque curto.
4. **Migrar o mapa por camadas.** Substituir terreno e rotas, depois marcadores, prazos, disputas e destaques do tutorial. Projetar os rótulos a partir dos objetos e manter o local selecionado visível ao redimensionar ou alternar a câmera. Remover a geração de SVG correspondente em [game.ts](../src/games/expedition/game.ts) a cada etapa.
5. **Dar legibilidade ao mundo.** Usar relevo baixo, silhuetas distintas por bioma, acampamento identificável e equipes orientadas pela rota. Animar a chegada a partir do progresso da simulação. Agrupar geometria repetida se a medição indicar excesso de chamadas de desenho.

**Aceite da 0.5** — concluir o prólogo e uma operação sem `#atlas`, `#terrain` ou `#dyn` no jogo atualizado. Clicar no mesmo local antes e depois de trocar a câmera deve selecionar o mesmo identificador. Um gesto deve produzir no máximo um comando. Locais desconhecidos e equipes ocultas devem continuar protegidos pelas regras de visibilidade.

## 0.6 · Fábrica com bancada 3D

**Entrega jogável** — operar as duas linhas em paralelo, guardar uma garrafa, reprocessá-la e entregar o pedido com a oficina visível.

1. Criar um modelo de apresentação da bancada em [factory/scene.ts](../src/games/factory/scene.ts). Distribuir linhas, módulos e prateleira por coordenadas locais. Cada lote usa seu identificador para permanecer associado à mesma garrafa durante transferências. Reutilizar a projeção e os controles da 0.5.
2. Compor uma oficina frontal com duas máquinas, tubos, válvulas e suportes para as garrafas. Mostrar o progresso no enchimento dos tubos e nos ponteiros. Fixar nomes, tempos e ações nos objetos. Reservar o HUD para pedidos, relógio, caixa e aluguel.
3. Migrar em sequência as linhas, a prateleira e os módulos. Remover a leitura de posições de `.pipe-tube`, `.mod-name > svg` e `#slot-*` conforme cada grupo entra na cena. Manter a escolha de melhorias funcional durante a migração.
4. Em telas estreitas, priorizar a linha selecionada e manter o estado da outra visível. Permitir trocar de linha durante uma produção. Preservar ações por toque e atalhos. Ao reduzir movimento, sinalizar imediatamente o destino de uma transferência.

**Aceite da 0.6** — completar tutorial, prática e turno com entrega. Cobrir duas transferências simultâneas, pausa, redimensionamento durante o trajeto e reinício. Verificar identidade dos lotes, conteúdo da prateleira, caixa e aluguel. A posição dos modelos deve independer das medidas de elementos HTML individuais.

## 0.7 · Interface compartilhada e acabamento

1. Migrar as escolhas de melhorias dos dois jogos para a mesma primitiva de cartas selecionáveis. Incluir estados indisponível, em foco e selecionado, descrição de efeitos, rolagem e confirmação. Usar os temas de cada jogo.
2. Migrar os painéis de missão e equipe do Expedition e os pedidos da Fábrica. Em seguida, migrar configuração, relatórios e destaques dos tutoriais. Remover estilos, seletores e trechos de [hud.ts](../src/engine/hud.ts) e [svg.ts](../src/engine/svg.ts) à medida que perderem o último consumidor.
3. Revisar contraste, tamanho dos alvos e sobreposição de mensagens. Garantir que cada ação tenha uma resposta legível com som desligado e movimento reduzido. Usar a mesma linguagem visual para seleção, progresso, sucesso e falha nos dois jogos.
4. Expandir a [cena de exemplo](../tests/widget-scene.ts) com uma escolha de carta e uma interação no mundo. Documentar como criar uma terceira apresentação sem copiar HTML ou CSS dos jogos.

**Aceite da 0.7** — concluir os fluxos migrados com ponteiro, toque e teclado. O foco deve voltar à origem após fechar um diálogo. Os painéis migrados devem funcionar sem a leitura de estilos pelo adaptador legado. Inventariar no README qualquer dependência restante e sua finalidade.

## Verificação em cada entrega

| Área | Como demonstrar |
| --- | --- |
| Regras | Executar a suíte de simulação e comparar estados com entradas, tempos e aleatoriedade controlados. Testar a seleção real com coordenadas na cena, além dos testes semânticos. |
| Visual | Comparar capturas em 390 × 800 e 1280 × 800 no mesmo ponto da partida. Revisar recortes, obstrução de alvos, foco e legibilidade nas duas câmeras. |
| Desempenho | Repetir três vezes a mesma sequência de 30 segundos no mesmo dispositivo e navegador. Comparar mediana e percentil 95 do tempo de CPU por quadro com a 0.4. Investigar regressões acima de 10% antes de avançar. Medir separadamente em celular real. |
| Repouso e recursos | Após o fim dos efeitos, a pausa deve manter os contadores de quadros e repinturas estáveis por três segundos. Repetir dez reinícios e verificar se geometrias e texturas estabilizam após o aquecimento. |
| Publicação | Executar `npm run release` e `npm test`. Verificar a raiz e `dist/` sob `/prototypes/`. Comparar o tamanho comprimido com a referência de 145 kB para `stage.js` e manter recursos exclusivos de um jogo fora do pacote compartilhado. |

## Decisões de escopo

O primeiro corte termina com o despacho jogável no Expedition. Ele valida o contrato de cena antes de aplicá-lo à Fábrica. Manter a implementação anterior disponível no histórico e retirar cada caminho duplicado assim que o substituto passar nos testes.

Salvamento de partidas, replay para o jogador, novas mecânicas e um terceiro jogo completo ficam para uma decisão posterior. Para preparar salvamento e replay, o passo seguinte será tornar serializável a fonte de aleatoriedade da Fábrica e separar os tempos visuais de `performance.now()` do estado persistente do Expedition.
