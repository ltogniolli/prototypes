/*!
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var ku={")? Para mantê-lo, cancele e grave uma cópia em F2.":")? To keep it, cancel and save a copy with F2.","A aceleração 3D está indisponível. Ative-a no navegador e recarregue o jogo.":"3D acceleration is unavailable. Enable it in your browser and reload the game.","Alta · sombras no atlas":"High · atlas shadows",Alto:"High","Alto contraste":"High contrast","Alvos e limites visíveis":"Visible targets and bounds",Ambiente:"Ambience",Anterior:"Previous","Argumentos demais.":"Too many arguments.","Armazenamento indisponível":"Storage unavailable","Arquivo de sessão incompatível.":"Incompatible session file.","Arquivo incompatível":"Incompatible file","Arquivo muito grande":"File too large","Atalho salvo.":"Shortcut saved.",Atalhos:"Shortcuts",Automática:"Automatic",Automático:"Autosave","Ação sem parâmetros.":"Missing action arguments.",Baixa:"Low","Baixar sessão":"Download session",COLEÇÃO:"COLLECTION",Carregar:"Load","Comece uma partida com semente antes de gravar.":"Start a seeded game before recording.",Concluir:"Done","Conquistas ·":"Achievements ·","Copiar link da partida":"Copy game link",Cópia:"Copy","Cópia disponível somente nesta aba.":"Copy available in this tab only.","Cópia gravada.":"Copy saved.",DIÁRIO:"JOURNAL","Desafio diário":"Daily challenge",Descartar:"Discard",Diário:"Journal",Efeitos:"Effects",Espaço:"Space","Essa tecla já está em uso.":"That key is already in use.","Estúdio de cenários":"Scenario studio","Exportar progresso":"Export progress",Fechar:"Close","Fechar  ×":"Close  ×","Fechar ×":"Close ×",Galeria:"Gallery",Gravando:"Recording",Gravar:"Save",Gravação:"Recording","Gravação da partida":"Session recording","Gravação encerrada":"Recording stopped","Gravação incompatível. Sua coleção continua disponível.":"Incompatible save. Your collection is still available.","Gráficos 3D indisponíveis":"3D graphics unavailable",Idioma:"Language","Imagem e movimento":"Display and motion","Importar o progresso e voltar ao menu?":"Import progress and return to the menu?","Importar progresso":"Import progress",Iniciar:"Start","Iniciar gravação":"Start recording","Inspeção da cena":"Scene inspector",Jogo:"Game","Limite atingido":"Limit reached","Link copiado.":"Link copied.",Mudar:"Move","A partida está só nesta aba. Sair sem salvar?":"Your game is only in this tab. Leave without saving?","Sair e descartar a gravação desta aba?":"Leave and discard the recording in this tab?","Mudar o idioma e voltar ao menu? A partida ficará salva.":"Change language and return to the menu? Your game will be saved.",Média:"Medium",Música:"Music","Nenhuma gravação nesta aba.":"No recording in this tab.","Não foi possível importar. Confira o jogo, o formato e o espaço disponível.":"Import failed. Check the game, file format and available storage.","O armazenamento local está indisponível.":"Local storage is unavailable.","O cenário ultrapassou o limite de passos.":"This scenario exceeds the step limit.","O desafio diário e a partida comum têm salvamentos separados. Carregar uma cópia substitui o automático do mesmo modo ao salvar.":"Daily challenges and regular games have separate saves. Saving a loaded copy replaces the autosave for that mode.","O navegador interrompeu os gráficos. A partida está pausada enquanto a imagem é recuperada.":"The browser interrupted rendering. The game is paused while the display recovers.",Oficina:"Workshop","Opções e progresso":"Settings and progress","Outra aba alterou esta partida. Exporte a cópia desta aba.":"Another tab changed this game. Export your copy from this tab.","Outra aba alterou os dados":"Another tab changed the data","Parar gravação":"Stop recording",Partida:"Game","Partida inválida":"Invalid game","Partidas neste navegador":"Games on this device","Passo de tempo inválido.":"Invalid time step.",Pausar:"Pause","Preferências locais · F2 para abrir durante a partida.":"Local preferences · Press F2 during play to open settings.",Progresso:"Progress","Recarregar e reiniciar":"Reload and restart","Recuperamos a cópia anterior.":"We recovered the previous copy.","Reduzir movimento":"Reduce motion","Registra a simulação e os comandos nesta aba. Use F2 para parar e baixar.":"Records the simulation and commands in this tab. Press F2 to stop and download.",Reiniciar:"Restart",Reproduzir:"Play","Reproduzir e editar":"Replay and edit","Resolução de renderização":"Render resolution","Restaurar atalhos":"Reset shortcuts",Retomar:"Resume","Retomar esta partida e substituir o salvamento automático desse modo?":"Resume this game and replace the autosave for this mode?","Sem espaço nesta aba. Baixe a sessão e abra o JSON no estúdio.":"No room in this tab. Download the session and open the JSON file in the studio.",Semente:"Seed",Som:"Sound",Substituir:"Replace","Substituir a gravação desta aba?":"Replace the recording in this tab?","Substituir o salvamento":"Replace the save for",TEMPO:"TIME","Tab navega. Enter ativa. No controle, use o direcional para navegar, A para confirmar, B para voltar e Start para pausar. Os atalhos do manual indicam as teclas padrão.":"Press Tab to navigate and Enter to activate. On a controller, use the D-pad to move, A to confirm, B to go back and Start to pause. The manual shows the default shortcuts.","Teclado e controle":"Keyboard and controller","Tela cheia":"Full screen","Tela cheia indisponível.":"Full screen unavailable.",Tempo:"Time","Testar som":"Test sound","Texto dos painéis":"Panel text",Vazio:"Empty",Voltar:"Back",alta:"high",até:"up to",automático:"automatic",chamadas:"draw calls","comandos. A gravação fica nesta aba.":"commands. This recording stays in this tab.",de:"of",disponível:"available",diário:"daily",em:"in",encerrada:"complete",geometrias:"geometries","ms · entrada até desenho":"ms · input to render","ms · simulação":"ms · simulation","pinturas de HUD\nCPU p95":`HUD repaints
CPU p95`,sem:"without",tempo:"time",texturas:"textures",triângulos:"triangles",vazio:"empty"};function dm(){if(typeof location>"u")return!1;let i=new URLSearchParams(location.search).get("lang");if(i==="en"||i==="pt-BR")return i==="en";try{return localStorage.getItem("oficina-language")==="en"}catch{return!1}}var ai=dm();function Bu(i){let e=new URL(location.href);try{localStorage.setItem("oficina-language",i)}catch{}e.searchParams.set("lang",i),location.assign(e)}var Br={},Za=new Map,zr=new Map,zu=new Map,Lc=!1,Ic=i=>i.toLowerCase().replace(/\s+/g," ");function Dc(i){if(ai){for(let[e,t]of Object.entries(i)){Br[e]=t;let n=Ic(e);n&&Za.set(n,t)}zr.clear(),Lc=!0}}function um(){Lc=!1;let i=new Map;for(let e of Za.keys()){let t=i.get(e[0])??[];t.push(e),i.set(e[0],t)}for(let[e,t]of i){let n=t.sort((s,r)=>r.length-s.length).map(s=>s.replace(/[.*+?^{}$()|[\]\\]/g,"\\$&").replaceAll(" ","\\s+")).join("|");zu.set(e,new RegExp("(?:"+n+")(?!\\p{L})","iuy"))}}ai&&(document.documentElement.lang="en");Dc(ku);function Xe(i){if(!ai||!i||!/[a-zÀ-ÿ]/i.test(i))return i;let e=zr.get(i);if(e!==void 0)return e;let t=s=>{let r=Object.hasOwn(Br,s)?Br[s]:Za.get(Ic(s))??s;return s===s.toUpperCase()&&s!==s.toLowerCase()?r.toUpperCase():r};Lc&&um();let n="";if(Object.hasOwn(Br,i))n=Br[i];else if(Za.has(Ic(i)))n=t(i);else for(let s=0;s<i.length;){let r=zu.get(i[s].toLowerCase());if(r&&(!s||!new RegExp("\\p{L}","u").test(i[s-1]))){r.lastIndex=s;let o=r.exec(i);if(o){n+=t(o[0]),s=r.lastIndex;continue}}n+=i[s++]}return n=n.replace(/ e /g," and ").replace(/(\d)º/g,"#$1").replace(/(\d),(\d)/g,"$1.$2"),zr.size>4096&&zr.clear(),zr.set(i,n),n}function oi(i){return confirm(Xe(i))}function Vu(i,e=!1){if(!ai)return;let t=n=>{if(n instanceof Text){let s=n.data,r=Xe(s.trim());r!==s.trim()&&(n.data=s.replace(s.trim(),()=>r))}else if(n instanceof HTMLElement&&!n.matches("style,script,textarea,input,canvas,svg,[translate=no]")){for(let s of["aria-label","aria-description","title"]){let r=n.getAttribute(s);r&&Xe(r)!==r&&n.setAttribute(s,Xe(r))}n.childNodes.forEach(t)}};if(t(i),e){let n=new MutationObserver(r=>{n.disconnect();for(let o of r)o.addedNodes.forEach(t);s()}),s=()=>n.observe(i,{subtree:!0,childList:!0});s()}}function Gu(){if(!(!ai||typeof document>"u")){document.title=Xe(document.title);for(let i of document.querySelectorAll("[aria-label]"))i.ariaLabel=Xe(i.ariaLabel??"")}}Dc({"Cais restaurado":"Wharf repaired","Canal cartografado":"Channel charted","Balizas instaladas":"Beacons installed","Nascentes mapeadas":"Springs mapped","Aqueduto restaurado":"Aqueduct restored","Inscrições decifradas":"Inscriptions deciphered","Provisões coletadas":"Supplies gathered","Trilhas traçadas":"Trails mapped","Cabos estendidos":"Cables secured","Abrigo pronto":"Shelter built","Farol reativado":"Lighthouse restored","Estrelas catalogadas":"Stars charted","Vigia · revela um raio de 3 casas ao vencer":"Lookout · reveals a 3-tile radius on success","Paleografia · ignora vestígios discretos":"Palaeography · bypasses subtle traces","Pontões · ignora travessias inundadas":"Pontoons · bypasses flooded crossings","Travessia · ignora terreno acidentado":"Traversing · bypasses rough terrain","Rastreio · ignora fauna arisca":"Tracking · bypasses skittish wildlife","Técnica alternativa":"Alternative technique","Viagem −65% em até 2,6 casas":"Travel −65% within 2.6 tiles","Rota segura":"Safe route","Pesquisa exclusiva":"Exclusive research","Carta de travessia":"Crossing chart","Mapa privado · pesquisa exclusiva.":"Private map · exclusive research.","Rota segura sempre disponível. A travessia aberta beneficia todas as ligas.":"The safe route is always available. An open crossing benefits all leagues.","Viagem até o local":"Travel to site","Rota regional":"Regional route","Trilhas · viagem pela metade em locais visitados":"Trails · half travel time on revisits","Epigrafia · ignora inscrições antigas":"Epigraphy · bypass ancient inscriptions","Oficina · ignora mecanismos delicados":"Workshop · bypass delicate mechanisms","Ancoragem · ignora estruturas instáveis":"Anchoring · bypass unstable structures","Herbário · a equipe descansa pela metade nos bosques":"Herbarium · halve crew rest in forests","Treino de campo":"Field training","Delta · cais ou arquivo supera a travessia inundada.":"Delta · use the wharf or archive to bypass the flooded crossing.","Nacre · aqueduto ou inscrições decifram o mapa antigo.":"Nacre · use the aqueduct or inscriptions to decipher the ancient map.","Serra · abrigo ou cabos superam a escalada.":"Ridge · use the shelter or cables to bypass the climb.","Segundo projeto concluído · −14% em campo no objetivo final.":"Second project completed · −14% field time on the final objective.","Apoio regional":"Regional support","Exploração · mapa ampliado e inéditos +6%":"Exploration · larger starting map and new sites +6%","Logística · recolha imediata e trabalho −4%":"Logistics · instant recall and fieldwork −4%","Logística · campo −4% · recolha imediata":"Logistics · fieldwork −4% · instant recall","Ciência · pistas por instrumentos e saber +8%":"Science · instrument clues and knowledge +8%","Ciência · interpretação por instrumentos":"Science · instrument readings","Travessia pública":"Public crossing","Disputa territorial":"Territory contest","Pesquisa em cadeia":"Research chain","Diário ilustrado":"Illustrated journal","Descubra os dois caminhos de cada lugar. As cores alteram apenas a lona do acampamento.":"Discover both paths at each site. Colors only change the tent fabric.","Lona escolhida":"Selected canvas","Lona original":"Original canvas",Lona:"Canvas","O canal das marés":"The tidal channel","Cais abandonado":"Abandoned wharf","Reparar o cais":"Repair the wharf","Na maré alta, todas as ligas reduzem em 65% o tempo de viagem perto do cais.":"At high tide, all leagues cut travel time near the wharf by 65%.","Cartografar o canal":"Chart the channel","Revele um arquivo exclusivo e mantenha o canal fechado.":"Reveal a private archive and keep the channel closed.","As lanternas do mangue":"Mangrove lanterns",Palafita:"Stilt house","Instalar balizas":"Place beacons","Alcance de 2 casas em torno do sinal da Liga.":"Reach two tiles around the League beacon.","Mapear as nascentes":"Map the springs","Revele 3 casas ao redor e ganhe 45 de descoberta.":"Reveal a three-tile radius and earn 45 Discovery.","O aqueduto partido":"The broken aqueduct","Arco de Nacre":"Nacre Arch","Restaurar o aqueduto":"Restore the aqueduct","Todas as ligas reduzem em 65% o tempo de viagem perto do arco.":"All leagues cut travel time near the arch by 65%.","Decifrar inscrições":"Decipher inscriptions","Revele um arquivo exclusivo nas ruínas.":"Reveal a private archive in the ruins.","Os jardins suspensos":"The hanging gardens","Terraço antigo":"Ancient terrace","Colher provisões":"Gather supplies","Recupere a equipe mais rápido depois das missões.":"Recover faster after missions.","Traçar as trilhas":"Trace the trails","A garganta do vento":"Wind Gorge","Mirante de pedra":"Stone lookout","Estender cabos":"Stretch cables","Com vento a favor, todas as ligas reduzem em 65% o tempo de viagem perto dos cabos.":"In a tailwind, all leagues cut travel time near the cables by 65%.","Erguer abrigo":"Build a shelter","Reduza pela metade o risco individual de ferimento nas montanhas.":"Halve each member’s injury risk in the mountains.","O sinal das agulhas":"Signal from the peaks","Torre abandonada":"Abandoned tower","Reativar o farol":"Relight the beacon","Ler as estrelas":"Read the stars","Revele um arquivo exclusivo no alto da serra.":"Reveal a private archive in the highlands.","O atlas das correntes":"The atlas of currents","Os segredos de Nacre":"The secrets of Nacre","O observatório das nuvens":"The cloud observatory","Maré alta":"High tide","Maré baixa":"Low tide","Vento a favor":"Tailwind","Vento contrário":"Headwind","Travessia permanente":"Permanent crossing","Caderno de campo":"Field journal","Projetos opcionais · uma escolha por operação. As obras principais continuam disponíveis.":"Optional projects · one choice per operation. Your main construction project remains available.","Retome a partida e conclua o deslocamento antes de escolher.":"Resume the game and finish moving camp before choosing.","Aguarde um integrante livre.":"Wait for a crew member to become available.","Tempo poupado":"Time saved","Travessias rivais":"Rival crossings","Oportunidade encerrada.":"Opportunity closed.","Grande objetivo final · −20% em campo.":"Final objective · −20% field time.","Abrigo de altitude":"Mountain shelter","Atalho regional · viagem −65%":"Regional shortcut · −65% travel time","Arquivo recuperado · +80 de conhecimento":"Archive recovered · +80 Knowledge","dois pedidos rápidos":"two quick orders","encomenda premium":"premium order","% de risco":"% risk","(exclusivo seu)":"(exclusive to you)","(volta em":"(back in","+1 até o fim da campanha.":"+1 until the campaign ends.","+2 Conhec. por aliado":"+2 Knowledge per ally","+20% de qualidade em missões com “mecanismo delicado”.":"+20% quality on missions with a delicate mechanism.","+25 de prestígio em":"+25 prestige in","+35% de prestígio em missões de Conhecimento.":"+35% prestige on Knowledge missions.","+40% de prestígio em desdobramentos.":"+40% prestige on follow-up missions.","+40% de prestígio em missões situadas em Bosque.":"+40% prestige on forest missions.","/3 pedidos entregues":"/3 orders delivered","0 · Estado inicial":"0 · Initial state","0,5×":"0.5×","0,75×":"0.75×","1 uso":"1 use","1 · discordo":"1 · disagree","1–9 recursos":"1–9 units","2 usos seguidos congelam a serpentina":"Two consecutive uses freeze the coil","2º uso seguido aquece um pouco":"Heats slightly on the second consecutive use","5 · concordo":"5 · agree",": escolha a recompensa no marcador dourado.":". Choose a reward at the gold marker.",": purga da":" · draining","A Companhia Âmbar começou a explorar o Farol de Nacre. Quem concluir primeiro leva a descoberta. Agora é com você: abra o farol e monte a equipe que preferir. O painel avisa se você chega antes.":"The Amber Company has started exploring Nacre Lighthouse. Whoever finishes first claims the discovery. Open the lighthouse and assemble your own team. The panel shows whether you will arrive first.","A Expedição Polar só aceita tônico Cristalizado — veja o alvo Congelante no manômetro. O lote órfão já está Gelado: reprocessado, ele vira a base do próximo lote e os efeitos se somam.":"The Polar Expedition only accepts Crystallized tonic. Find the Freezing target on the gauge. The spare batch is already Chilled. Reprocess it as the base for your next batch to stack the effects.","A Ferro & Vapor entregou antes e levou o pedido do Bar. Acontece — mas nenhum lote se perde:":"Iron & Steam delivered first and took the Bar order. It happens. You can still use both batches.","A Liga cruza as montanhas em metade do tempo, com duas casas extras de alcance. Substitui o observatório.":"The League crosses mountains in half the time with two extra tiles of range. Replaces the observatory.","A Liga do Horizonte venceu!":"The Horizon League wins!","A Liga ganha um posto de alcance 2,6 aqui. Substitui a estação de pesquisa.":"The League gains an outpost with 2.6 range here. Replaces the research station.","A Linha A está trabalhando. Módulos em uso ficam travados e passam por uma breve recuperação depois de cada lote.":"Line A is running. Modules lock during use and need a short cooldown after each batch.","A Linha A ficou engatilhada — e Caldeira, Redutor e Infusor estão presos nela: cada módulo serve uma linha por vez. Na Linha B (a tecla":"Line A is armed. The Boiler, Reducer and Infuser are locked to it. Each module serves one line at a time. On Line B (press","A agulha hesita diante de lugares que ainda não constam de nenhum atlas.":"The needle hesitates near places yet to appear in any atlas.","A geografia importa":"Geography matters","A liga":"The league","A liga parceira ganha 60 pontos. Usa a ação de intervalo.":"The partner league earns 60 points. Uses your intermission action.","A partida fica pausada enquanto você consulta o manual.":"The game pauses while you read the manual.","A simulação divergiu do resultado gravado.":"The simulation diverged from the recorded result.","ACHADOS PENDENTES":"PENDING FINDS","ATLAS VIVO":"LIVING ATLAS","Abra a Torre dos Ventos.":"Open the Tower of Winds.","Abra o Farol de Nacre.":"Open Nacre Lighthouse.","Abrir JSON":"Open JSON","Abrir atlas":"Open atlas","Abrir oficina":"Open workshop",Acampamento:"Camp","Acampamento em mudança ·":"Moving camp ·","Acampamento em mudança:":"Moving camp ·","Acampamento fantasma":"Ghost camp",Acampar:"Set up camp","Acampar em":"Camp in",Acervo:"Archive","Achado de campo":"Field discovery","Achado de campo:":"Field discovery ·","Achado de campo: Unguento entrou na expedição.":"Field discovery · Salve joined the expedition.","Achado em":"Discovery at","Acompanhe os resultados.":"Watch the results.",Ajustes:"Settings","Alcance · V":"Range · V","Algumas descobertas trazem um achado: o marcador dourado guarda uma recompensa à sua escolha.":"Some discoveries come with a find. The gold marker holds a reward of your choice.","Algumas habilidades ignoram este obstáculo.":"Some abilities bypass this obstacle.",Alpinista:"Climber","Alternar câmera:":"Switch camera ·","Amplificação solar":"Solar amplification","Ampulheta invertida":"Inverted hourglass","Ampulheta · região temporariamente esgotada.":"Hourglass · temporarily depleted region.","Aplicação ·":"Use ·","Aprendeu a confiar nos dedos e na pedra antes de confiar em mapas.":"Learned to trust her fingertips and the rock before she trusted maps.","Aprendeu a ler rastros levando cartas pela serra.":"Learned to track footprints delivering letters across the mountains.","Aproveitar oportunidades deixadas por outros.":"Seize opportunities left by others.","Aquece suavemente quando alguém tenta decifrar inscrições antigas.":"Grows warm when someone tries to decipher ancient inscriptions.",Aquecido:"Hot",Arquivista:"Archivist","Arquivo da Liga ·":"League Archive ·","Arquivo maior que 20 MB.":"File exceeds 20 MB.","Arquivo submerso dos Cartógrafos":"Sunken Cartographers’ Archive",Artefato:"Artifact",Artefatos:"Artifacts","As alterações ficam no estúdio. Baixe a sessão para guardar suas decisões. Os salvamentos dos jogos permanecem intactos.":"Edits stay in the studio. Download the session to keep your decisions. Game saves are unaffected.","As duas linhas trabalham ao mesmo tempo. Fique de olho no prazo vermelho do pedido: quando ele esvazia, a rival leva. Cada rival tem um jeito — a Ferro & Vapor acelera justamente quando suas duas linhas estão ocupadas.":"Both lines run together. Watch the order’s red deadline. When it runs out, the rival wins. Each rival acts differently. Iron & Steam speeds up when both of your lines are busy.","Assumir maioria · +":"Gain majority · +","Atalho descoberto":"New shortcut",Atenção:"Attention","Atlas Vivo":"Living Atlas","Atlas cartografado":"Atlas mapped","Atlas da Liga":"League Atlas","Atlas de exploração":"Exploration atlas","Atlas de exploração · horizontal":"Exploration atlas · horizontal","Atlas de exploração · vertical":"Exploration atlas · vertical","Atrai-se por objetos brilhantes e caminhos que ninguém ainda percorreu.":"Drawn to shiny objects and paths no one has walked.",Autômato:"Automaton",Avançar:"Advance","Avisos da expedição":"Expedition notifications","Ação desconhecida no atlas.":"Unknown atlas action.","Ação inválida na posição":"Invalid action at position","Ação sem efeito nesta posição.":"This action has no effect at this point.","Ações da missão":"Mission actions",Baixada:"Lowlands",Baixo:"Low","Base · 5 operações de 5 min":"Standard · 5 operations of 5 min",Batedor:"Scout",Boa:"Good",Bosque:"Forest","Bosque desconhecido":"Uncharted forest","Bosque: +40%":"Forest +40%",Bosques:"Woodlands","Brilhos dourados indicam uma região rica em sinais valiosos. Cada exploração reduz a riqueza.":"Golden sparkles mark regions rich in valuable signals. Each visit reduces their richness.",Bônus:"Bonus",Bússola:"Compass","Cada 2 sigilos iguais concede +10% valor às equipes que os usam.":"Each pair of matching sigils adds 10% value to teams using them.","Cada conclusão acelera outras missões em 1s.":"Each completion speeds up other missions by 1s.","Cada sinal mostra o prestígio que vale e os segundos até expirar; o anel se esvazia junto com o prazo.":"Each signal shows its prestige value and the seconds until it expires. The ring empties as time runs out.","Cada vitória sua acelera outras missões em 2s.":"Each victory speeds up your other missions by 2s.",Caderno:"Notebook",Cais:"Quay",Calma:"Calm",Camadas:"Layers","Camadas  [":"Layers  [","Caminhos equilibrados e equipe completa.":"Balanced routes and a full team.",Campanha:"Campaign","Campanha e desafio diário":"Campaign and daily challenge","Campanha encerrada":"Campaign complete","Campanha encerrada ·":"Campaign complete ·",Campo:"Field",Cancelar:"Cancel","Cancelar mudança (":"Cancel move (","Carrega mais perguntas do que livros. Uma inscrição esquecida vale uma noite sem dormir.":"Carries more questions than books. A forgotten inscription is worth a sleepless night.","Cartógrafo do dia":"Cartographer of the day","Celina · curadora":"Celina · curator","Chegada após o fim da campanha":"Arrival after the campaign ends","Chegada na próxima operação":"Arrival in the next operation","Chegaram juntos: Bar do Vapor (Gelado + Gaseificado — a rival Ferro & Vapor já está de olho) e Confeitaria Central (Quente + Extrato). Comece pela Linha A: acople Caldeira, Redutor e Infusor e clique em Iniciar Produção.":"The Steam Bar wants a Chilled, Carbonated drink and rival Iron & Steam has its eye on the order. The Central Bakery wants a Hot Extract. Start on Line A. Connect Boiler, Reducer and Infuser and click Start production.","Chegou ao vale no último dirigível de socorro.":"Arrived in the valley on the last rescue airship.","Ciência · +18%":"Science · +18%","Ciência · saber +18%":"Science · knowledge +18%","Clique em Despachar.":"Click Dispatch.","Clique em um sinal do atlas, escolha de 1 a 3 recursos na barra inferior (4 em grandes objetivos) e despache. Cada obstáculo pede um atributo e mostra quanto: a soma da equipe nesse atributo, mais uma parte do atributo alternativo, é comparada ao número. O painel mostra, para a equipe montada, duração, qualidade, chance real de ferimento e prestígio esperado.":"Click a signal, choose 1 to 3 units on the bottom bar (4 for major objectives), then dispatch. Each obstacle lists an attribute and a target. Your team’s total in that attribute plus part of its alternative is measured against the target. The panel shows duration, quality, actual injury risk and expected prestige.","Clique em um sinal onde você já tem equipe para reforçá-la com recursos livres ou recolhê-la. A validade de um sinal fica congelada enquanto houver alguém trabalhando nele. Resultados aparecem sobre o mapa e no diário; só achados com recompensa pedem um clique.":"Click a signal where you already have a team to reinforce it with free units or recall it. Signals cannot expire while someone is working there. Results appear on the map and in the journal. Only finds with rewards require a click.","Clique no marcador dourado.":"Click the gold marker.","Clique no seu acampamento.":"Click your camp.","Clique para escolher a recompensa":"Click to choose your reward","Clique para montar a equipe":"Click to assemble a team","Clássica · regras originais":"Classic · original rules","Coleção e valor arqueológico.":"Build a collection of archaeological value.",Comando:"Command","Combinações de técnica e automação.":"Combine engineering and automation.","Combine máquinas, invente bebidas e conquiste a escritura da sua oficina em oito turnos no porto.":"Combine machines, invent drinks and earn the deed to your workshop in eight shifts at the harbor.",Começar:"Begin","Começar a operação":"Begin operation","Companhia Âmbar":"Amber Company",Comparar:"Compare","Comparar rotas":"Compare routes","Comparar rotas  [":"Compare routes  [","Compare três destinos com":"Compare three destinations with","Complete a equipe":"Complete the team","Conclui em":"Finishes in",Concluída:"Completed",Concluídas:"Completed",Concluído:"Complete","Condição inicial":"Starting conditions","Conhec.":"Know.","Conhece as ervas da trilha e sabe quando uma expedição precisa voltar para casa.":"Knows the herbs along the trail and when an expedition needs to head home.","Conhece cada rebite da velha travessia.":"Knows every rivet on the old crossing.",Conhecimento:"Knowledge","Conhecimento +35%":"Knowledge +35%","Conhecimento solar":"Solar lore","Conhecimento: +15% valor.":"Knowledge gains 15% value.","Conquiste a serra":"Conquer the highlands","Conquiste o delta":"Conquer the delta","Conquiste o vale":"Conquer the valley",Consumível:"Consumable",Continuar:"Resume","Continuar jogando":"Keep playing",Convergência:"Convergence","Coração do Atlas":"Heart of the Atlas",Cordame:"Rigging",Cordilheira:"Mountain Range","Corrente de descobertas":"Discovery chain",Corrida:"Race","Corrida perdida:":"Race lost ·",Corridas:"Races","Corridas perdidas":"Races lost",Corvo:"Raven","Criar uma variação aqui? Os passos seguintes serão substituídos. Você pode desfazer a edição.":"Branch here? This will replace the next steps. You can undo the edit.","Cristais incomuns estão presos sob camadas de pedra.":"Layers of rock cover unusual crystals.","Cristal solar":"Sun crystal",Curandeira:"Healer",Câmara:"Chamber","Câmara de Nacre":"Nacre Chamber","Câmara revelada":"Hidden chamber","Círculo Índigo":"Indigo Circle","Dados da campanha":"Campaign data","Dados da sessão":"Session data","Dados do teste":"Test data","Decifrou o alfabeto dos Cartógrafos.":"Deciphered the Cartographers’ alphabet.","Delta das Águas":"River Delta",Descansa:"Resting","Descartar as edições desta sessão?":"Discard your changes to this session?",Descoberta:"Discovery","Descoberta excepcional":"Exceptional discovery","Descoberta · semente":"Discovery · seed","Descobertas ·":"Discoveries ·","Descobrir antes dos rivais.":"Discover sites before your rivals.",Desconhecido:"Unknown",Desdobramento:"Follow-up","Desdobramento:":"Follow-up ·","Desdobramentos +40%":"Follow-ups +40%","Desdobramentos gerados":"Follow-ups generated","Desdobramentos: +20% valor.":"Follow-ups gain 20% value.",Desfazer:"Undo","Desfazer edição":"Undo edit","Desligar som":"Sound off",Despachar:"Dispatch","Despachar  [Espaço]":"Dispatch  [Space]","Despache quando estiver satisfeito.":"Dispatch when ready.",Despacho:"Dispatch","Despertar do Vale":"Awakening of the Valley",Destino:"Destination","Direito de passagem":"Right of passage","Dirigíveis e arcos de progresso":"Airships and progress arcs","Diária ·":"Daily ·","Diário de bordo":"Logbook","Diário ·":"Daily ·","Dobra a Técnica de cada recurso Mecânico que estiver na mesma equipe.":"Doubles the Technique of each Mechanical unit on the team.","Dois jogos de estratégia em tempo real, com ilustrações originais e áudio sintetizado. Feitos com TypeScript e Three.js.":"Two real-time strategy games with original illustrations and synthesized sound. Built with TypeScript and Three.js.","Dois recursos bastam: cada vaga ocupada é um recurso a menos para o próximo sinal. A previsão mostra duração, qualidade, chance de ferimento e prestígio esperado.":"Two units are enough. Each slot you fill leaves one fewer unit for the next signal. The forecast shows duration, quality, injury risk and expected prestige.","Dois recursos livres viram um com atributos ×1,8. Você perde uma vaga na reserva e um sigilo.":"Two free units become one with ×1.8 attributes. You lose a reserve slot and one sigil.","Domine pelo menos dois locais e supere cada rival na região até o intervalo. Escolha uma obra e prepare a mudança de acampamento para alcançar o grande objetivo.":"Hold at least two sites and outnumber each rival in a region by intermission. Choose a project and prepare to move camp within range of the major objective.","Duas missões, uma expedição":"Two missions, one expedition","Duplicata para fusão.":"Duplicate available for merging.",Duração:"Duration","EM CAMPO ·":"IN THE FIELD ·",Edição:"Edit","Edição aplicada ·":"Edit applied ·","Edição desfeita.":"Edit undone.","Em campo":"In the field","Em locais nunca explorados, a missão leva 30% menos tempo.":"Missions on uncharted sites take 30% less time.","Em missão":"On mission","Em mudança":"Moving","Em produção":"In production",Engenheiro:"Engineer","Engenheiro + Mecânico":"Engineer + Mechanical","Engrenagem enterrada":"Buried gears","Entre operações o mundo congela: escolha um pacote (recursos e um passivo) e, em algumas etapas, um tesouro. Duplicatas livres podem ser fundidas. Sigilos contam pela coleção inteira; os efeitos ativos ficam em “Coleção”, no painel.":"Time stops between operations. Choose a pack of units and a passive bonus, and sometimes a treasure. Free duplicates can merge. All collected sigils count. Check Collection in the side panel for active effects.","Envios em local disputado":"Dispatches to contested sites",Equipe:"Team","Equipe completa":"Full team","Equipe de":"Team of","Equipe enviada a":"Team sent to","Equipe recolhida de":"Team recalled from","Equipe · até":"Team · up to",Equipes:"Teams","Equipes com Verdes têm 20% menos risco":"Teams with Green units face 20% less risk","Equipes com sinergia":"Teams with synergy","Equipes em campo continuam.":"Teams in the field keep working.","Equipes enviadas":"Teams dispatched",Erudito:"Scholar",Erudição:"Scholarship","Escalou as agulhas de basalto numa manhã de neblina.":"Climbed the basalt spires on a foggy morning.",Escavador:"Excavator","Escolha de 1 a 3 recursos livres.":"Choose 1 to 3 free units.","Escolha sua próxima partida":"Choose your next game","Escolha um destino · o número é o tempo sem novos envios":"Choose a destination · numbers show how long dispatches will stop","Escolha um pacote":"Choose a pack","Escolha um tesouro":"Choose a treasure","Escolha uma ação ou avance o tempo para simular.":"Choose an action or advance time to simulate.","Escolha uma obra ·":"Choose a project ·","Escolha uma recompensa.":"Choose a reward.","Escolha uma recompensa. O relógio continua correndo.":"Choose a reward. The clock keeps running.",Especialidade:"Specialty",Especialização:"Specialization","Esta campanha não possui amostras de todas as ligas.":"This campaign has no samples covering all leagues.",Estação:"Station","Estação de Pesquisa":"Research Station","Estação de pesquisa · +25%":"Research station · +25%","Estrategista · normais":"Strategist · normal","Estrela · grande objetivo.":"Star · major objective.","Evita 1 ferimento":"Prevents 1 injury","Evita o primeiro ferimento da equipe. Só é consumido quando de fato evita um.":"Prevents the team’s first injury. Consumed only when it prevents an injury.","Excelente trabalho, aprendiz! Agora é para valer: ao fim de cada turno o senhorio cobra o aluguel. Se o faturamento do turno não cobrir, é despejo. O que você faturar acima do aluguel vira caixa para o Mercado do Cais. Pague os":"Excellent work, apprentice! At the end of each shift, the landlord collects rent. If shift revenue falls short, you face eviction. Extra revenue becomes cash to spend at the Quay Market. Pay all",Excepcional:"Exceptional","Expedition · Operação":"Expedition · Operation","Expedição concluída em":"Expedition finished in","Expedição diária · influência em":"Daily expedition · influence in","Expedição iniciada. Escolha um sinal no atlas e envie até 3 recursos.":"Expedition started. Choose a signal on the atlas and send up to 3 units.",Explorado:"Explored","Explorador · mais lentos":"Explorer · slower","Exploração natural, segurança e terreno.":"Natural exploration, safety and terrain.","Exploração · +12%":"Exploration · +12%","Exploração · inéditos +12%":"Exploration · new sites +12%","Exploração　 /　 8 a 60 min":"Exploration　 /　 8–60 min","Explore novas regiões, compare rotas ou pratique receitas sem aluguel. As partidas diárias usam a data UTC. As cópias e as coleções ficam neste navegador.":"Explore new regions, compare routes or practice recipes without paying rent. Daily games use UTC dates. Saves and collections stay in this browser.","Exportar JSON":"Export JSON","FASE FINAL":"FINAL PHASE","Faltam as inscrições antigas, que pedem Conhecimento. O Erudito tem 5 e ainda aumenta o prestígio de missões dessa categoria. Repare na previsão mudando a cada escolha.":"The ancient inscriptions still require Knowledge. The Scholar has 5 and boosts prestige on missions in this category. Watch the forecast change with each choice.","Faltou resolver":"Unresolved","Farol de Nacre":"Nacre Lighthouse","Fase final · a operação encerra em":"Final phase · operation ends in","Fase final: a operação encerra em":"Final phase. The operation ends in",Favoritas:"Favorites","Faça dez descobertas e termine sem feridos.":"Make ten discoveries and finish without injuries.","Fechar ficha":"Close profile","Fechar missão":"Close mission","Fechar recompensa":"Close reward","Feito para abrir passagem onde a pedra parece não ceder. Seu ruído ecoa por longos corredores.":"Built to break through unyielding stone. Its roar echoes down long corridors.",Ferido:"Injured",Ferimento:"Injury","Ferimento em":"Injury at",Ferimentos:"Injuries","Ferimentos aceleram todas as outras missões em 5s.":"Injuries speed up all other missions by 5s.",Ferramenta:"Tool","Ficha de":"Profile of","Ficha individual":"Unit profile",Fim:"End","Fim da operação":"End of operation",Foco:"Focus","Fora de alcance · mude o acampamento":"Out of range · move camp","Fora do alcance do acampamento":"Out of camp range",Frenético:"Frantic",Fundir:"Merge","Fusão opcional":"Optional merge","Fusão: dois":"Merge two",Geografia:"Geography","Gestão　 /　 12 a 24 min":"Management　 /　 12–24 min","Grande levantamento":"Grand survey","Grande objetivo":"Major objective","Grande objetivo a caminho":"Major objective approaching","Grande objetivo resolvido por":"Major objective completed by","Grande objetivo:":"Major objective","Guarda sementes de cada bosque cartografado.":"Saves seeds from every forest she maps.",Guardar:"Store","Guardar impulso":"Save momentum",HABILIDADE:"ABILITY","Histórico de comandos":"Command history","Há algo além da área cartografada. Explore por perto ou mude o acampamento para revelar.":"Something lies beyond the charted area. Explore nearby or move camp to reveal it.","INFLUÊNCIA · +":"INFLUENCE · +","Iara · Liga do Horizonte":"Iara · Horizon League","Iara · cartógrafa":"Iara · cartographer","Ignora altura":"Ignores heights","Ignora o obstáculo “acesso vertical”.":"Ignores vertical access obstacles.","Ignora o obstáculo “material soterrado”.":"Ignores buried material obstacles.","Ignora soterramento":"Ignores burials","Ignora “acesso vertical” e, ao concluir, revela uma área maior do atlas.":"Ignores vertical access and reveals more of the atlas on completion.",Incansável:"Tireless","Influência ·":"Influence ·","Influência · +":"Influence · +","Influência · V":"Influence · V","Iniciar campanha →":"Start campaign →","Iniciar operação":"Start operation","Inscrições antigas, materiais incomuns e mecanismos delicados se repetem no complexo.":"Ancient inscriptions, unusual materials and delicate mechanisms recur throughout the complex.","Inscrições expostas":"Exposed inscriptions","Instruções do prólogo":"Prologue instructions",Insuficiente:"Insufficient","Intensa · 4 operações de 15 min":"Intense · 4 operations of 15 min","Intervalo · operação":"Intermission · operation","Intervalo · reforços e tesouro":"Intermission · reinforcements and treasure",Intervalos:"Intermissions","Inéditas: −30% tempo":"New sites −30% time",Início:"Start","Ir direto à campanha":"Skip to campaign",Jogabilidade:"Gameplay","Jogar prólogo →":"Play prologue →",Jogos:"Games","Já explorada. Rende um pouco menos a cada visita.":"Already explored. Each visit yields slightly less.",Lanterna:"Lantern","Latência média até o envio":"Average time to dispatch","Legado no vale":"Valley legacy",Legenda:"Legend","Legenda do atlas":"Atlas legend","Leia os obstáculos":"Read the obstacles","Lente prismática":"Prismatic lens","Liga do Horizonte":"Horizon League","Liga do Horizonte   /   Atlas Vivo":"Horizon League   /   Living Atlas","Ligar som":"Sound on",Limpar:"Clear",Linha:"Line",Livre:"Free","Local inédito":"New site","Local já controlado · −40%":"Site already controlled · −40%","Logística · campo −8%":"Logistics · field time −8%","Logística · trabalho −8%":"Logistics · work time −8%","Longa · 6 operações de 10 min":"Long · 6 operations of 10 min","Lote pronto! As etiquetas do Clube do Cais ficaram verdes: clique no pedido (ou em Entregar, tecla E) para fechar a venda.":"Batch ready! The Quay Club tags turned green. Click the order, select Deliver or press E to close the sale.","Lê as marcas da terra como quem lê uma carta. Nunca volta pelo mesmo caminho.":"Reads tracks in the soil like a letter. Never takes the same way back.","Líder da Liga":"League leader",MAIORIA:"MAJORITY","Mais espaçado":"Relaxed","Manual de campo":"Field manual","Mapa, pontos e missões em curso continuam na próxima operação. O tempo está parado.\nPrestígio +":`Your map, points and active missions carry over to the next operation. Time is paused.
Prestige +`,"Mapas de":"Maps from","Mapas recebidos de":"Maps received from","Marca de verificação · região explorada.":"Check mark · explored region.","Marcas quase apagadas seguem por uma encosta irregular.":"Faint marks lead up a rugged hillside.",Mecanismos:"Mechanisms","Mecanismos +20%":"Mechanisms +20%",Mecânico:"Mechanical","Mecânicos: Técnica ×2":"Mechanical units ×2 tech","Melhor descoberta":"Best discovery","Menos ferimentos":"Fewer injuries","Menos opções":"Fewer options","Mesa de cartografia":"Map table",Missão:"Mission","Missão e equipe":"Mission and team","Missão fora do alcance atual.":"Mission out of range.",Missões:"Missions","Missões concluídas":"Completed missions","Missões concluídas em até 12s não exigem recuperação.":"Missions completed within 12s require no recovery.","Missões de Transformação: −10% tempo.":"Transformation missions take 10% less time.","Missões de conhecimento rendem mais 25% à Liga. Substitui o porto.":"Knowledge missions pay the League 25% more. Replaces the port.","Mistério das inscrições":"Riddle of the inscriptions",Mobilidade:"Mobility",Moderado:"Moderate","Momento da viagem":"Journey time",Montanha:"Mountain",Montar:"Assemble","Montar equipes é intuitivo":"Building teams feels intuitive","Monte sua equipe, atravesse o vale e decida qual descoberta vale uma corrida contra duas ligas rivais.":"Build a team, cross the valley and decide which discovery is worth racing two rival leagues for.","Mover acampamento":"Move camp","Mudanças de acampamento":"Camp moves","Mudanças levam metade do tempo; alcance anterior persiste 35s.":"Halves relocation time. Keeps the previous range for 35s.","Mudar acampamento":"Move camp","Mudar acampamento (":"Move camp (","Mutações nascem quando um manômetro cruza um extremo — e valem mais. Entregue à Expedição Polar. As pistas das outras quatro estão no Caderno de Reações.":"Mutations occur when a gauge reaches an extreme. They sell for more. Deliver to the Polar Expedition. The Reaction Notebook has clues for the other four.",Mínimo:"Minimal","Na Linha A, acople a Serpentina de Gelo e o Injetor de Gás (clique ou teclas 2 e 3). Repare: o líquido no tubo muda de cor, os manômetros mostram os alvos do pedido e as etiquetas do Clube ganham uma seta quando o plano vai atender. Depois clique em Iniciar Produção (ou Espaço).":"Connect the Ice Coil and Gas Injector on Line A with a click or keys 2 and 3. The liquid changes color, the gauges show the order targets and the Club’s tags gain arrows when the plan meets them. Click Start production or press Space.","Na campanha o tempo não espera. Regiões se esgotam; mude o acampamento para alcançar sinais distantes e o grande objetivo de cada operação. Nos intervalos você escolhe novos recursos e tesouros. Vence quem somar mais prestígio.":"The clock keeps ticking in the campaign. Regions become depleted. Move camp to reach distant signals and each operation’s major objective. Choose new units and treasures at intermissions. The most prestige wins.","Na equipe":"On team","Na frente":"In the lead",Naturalista:"Naturalist","Naturalista em Bosque":"Naturalist in a forest","Nenhum rival no local por enquanto.":"No rival here yet.","Nenhuma dupla livre pode chegar a tempo. Aguarde o retorno de uma equipe ou mova o acampamento.":"No free pair can arrive in time. Wait for a team to return or move camp.","Nenhuma equipe em campo. Clique em um sinal do atlas.":"No team in the field. Select a signal on the atlas.","Nenhuma maioria":"No majority","Nilo · guia":"Nilo · guide","Ninho de relíquias":"Nest of relics","No primeiro intervalo, cada maioria vale 180 pontos. O controle persiste e pontua de novo nos intervalos seguintes. Locais sob seu domínio rendem 40% menos em missões comuns. Mudar o acampamento mantém um posto de alcance curto onde você estava. Âmbar e Índigo recebem bônus por especialidade e grandes objetivos. As regras territoriais se aplicam à campanha viva.":"Each majority earns 180 points at the first intermission. Control persists and scores again at later intermissions. Regular missions on your own sites earn 40% less. Moving camp leaves a short-range outpost behind. Amber and Indigo earn bonuses for their specialties and major objectives. Territory rules apply in the living campaign.","Nova campanha":"New campaign","Novas oportunidades duram +4s (a cada 2 Lunares)":"New opportunities last 4s longer per pair of Lunar units","Novo acampamento estabelecido. Região revelada.":"New camp established. Region revealed.","Novo cenário":"New scenario","Não avaliado":"Not rated","Não estamos sozinhos":"We’re not alone","Não foi possível abrir o cenário.":"Unable to open this scenario.","Não precisa de recuperação: volta livre assim que a missão termina.":"Ready for another assignment as soon as the mission ends.",Névoa:"Mist","Névoa ancestral nas ruínas · trabalho 35% mais lento por 32s.":"Ancient mist in the ruins · work takes 35% longer for 32s.","Névoa das ruínas · +35% em campo":"Ruins mist · +35% field time",Nível:"Level","O Vale de Nacre":"Nacre Valley","O atlas de Nacre leva o seu nome.":"The Nacre atlas bears your name.","O desafio diário usa campanha rápida e rivais normais. Restaure obras ou colecione tesouros para liberar guias.":"Daily challenges use a quick campaign and normal rivals. Restore projects or collect treasures to unlock guides.","O local continua aberto.":"The site stays open.","O mundo e as equipes ficam preservados.":"The map and teams carry over.","O número dourado indica prestígio. Ao lado fica o prazo. O anel fica rosa nos últimos 10 segundos.":"The gold number shows prestige, followed by the deadline. The ring turns pink in the last 10 seconds.","O painel lista o que a missão pede: cada obstáculo indica um atributo e um número. “Acesso vertical” pede Mobilidade, mas a Alpinista simplesmente o ignora. A linha dourada de cada cartão é a habilidade do recurso.":"Each obstacle lists an attribute and a number. Vertical access requires Mobility, but the Climber bypasses it. The gold line on each card describes the unit’s ability.","O vale vivo":"The living valley","O vale é seu":"The valley is yours",OPERAÇÃO:"OPERATION",OPERAÇÕES:"OPERATIONS","Objetos incomuns repousam num nicho vertical de paredes frágeis.":"Unusual objects rest in a vertical alcove with fragile walls.","Obra em curso · recolha a outra equipe":"Project in progress · recall the other team","Obras, tesouros e últimas campanhas":"Projects, treasures and recent campaigns",Observatório:"Observatory","Observatório das Marés":"Tidal Observatory","Observatório de Nacre":"Nacre Observatory",Observações:"Notes","Obstáculo ignorado":"Obstacle bypassed",Obstáculos:"Obstacles","Oficina de jogos":"Game Workshop","Oficina de jogos · Expedition e Fábrica de Tônicos":"Game Workshop · Expedition and Tonic Factory","Onde os outros veem ferrugem, enxerga uma máquina à espera de uma segunda chance.":"Where others see rust, he sees a machine waiting for a second chance.",Operação:"Operation","Operação 1 de":"Operation 1 of","Operação inválida neste cenário.":"Invalid command for this scenario.","Operação normal":"Standard operation","Operação paralela":"Parallel operations",Operações:"Operations","Opções e partidas · F2":"Settings and saves · F2","Opções · F2":"Settings · F2","Organiza fragmentos de histórias até que um mapa maior comece a aparecer.":"Pieces together fragments of stories until a larger map emerges.",Orgânico:"Organic","Os arcos em volta de cada sinal mostram o avanço de cada equipe, na cor da facção. Os resultados aparecem sobre o mapa e no diário. Ao voltar, os recursos descansam alguns segundos sozinhos.":"Arcs around each signal show team progress in the league’s color. Results appear on the map and in the journal. Returning units rest automatically for a few seconds.","Os cinco números do cartão são Mobilidade, Conhecimento, Técnica, Percepção e Resistência. A linha dourada é a habilidade; passe o mouse ou toque no “i” para a ficha completa. Depois de uma missão o recurso descansa sozinho; feridos demoram mais. Mecânicos, ferramentas e artefatos não se ferem.":"The five numbers on each card show Mobility, Knowledge, Technique, Perception and Endurance. The gold line describes the unit’s ability. Hover or tap “i” for a full profile. Units rest automatically after missions. Injured units take longer. Mechanical units, tools and artifacts cannot be injured.","Os manômetros partiram dos valores da garrafa e a Serpentina levou o lote a Congelante. O selo Reação Inédita avisa quando um plano vai gerar uma mutação.":"The gauges started at the bottle’s values. The Coil took the batch to Freezing. The New reaction badge appears when a plan will produce a mutation.","Os rivais geram urgência":"Rivals create urgency","Os sinais nascem onde a região é rica (brilhos dourados), não ao redor do acampamento, e cada exploração empobrece um pouco o local. Mudar o acampamento revela a nova vizinhança, mas suspende envios pelo tempo indicado em cada casa. O grande objetivo de cada operação é anunciado antes de surgir e só pode ser disputado a até":"Signals appear in rich regions marked by golden sparkles. Each visit makes a site slightly poorer. Moving camp reveals a new area and stops dispatches for the time shown on the tile. Each operation’s major objective is announced in advance. You can compete within",PARCIAL:"PARTIAL",PLACAR:"SCORES","POR MAIORIA":"PER MAJORITY","PRÓLOGO ·":"PROLOGUE ·","Pacote:":"Pack ·","Painel da expedição":"Expedition panel","Paira acima dos caminhos, silenciosa como uma sombra em movimento.":"Hovers over the trails, silent as a passing shadow.","Paradoxo da solidão":"Solitude paradox","Partir!":"Set out!",Passagem:"Pass","Passagem das Agulhas":"Spire Pass","Passiva: acelera":"Passive speed boost","Passiva: basta estar na expedição. Cada Descoberta concluída acelera suas outras missões em 2s.":"Passive while part of your expedition. Each completed Discovery speeds up your other missions by 2s.","Passiva: basta estar na expedição. Cada missão de Conhecimento concluída acelera as outras em 2s.":"Passive while part of your expedition. Each completed Knowledge mission speeds up the others by 2s.",Pausa:"Pause",Pausado:"Paused","Pausado · Monte a equipe e retome para despachar":"Paused · Assemble your team and resume to dispatch","Pausar (":"Pause (",País:"Country",Pede:"Requires","Pequenas marcas de referência podem ser vistas além de terreno irregular.":"Small landmarks are visible beyond the rough ground.",Percepção:"Perception","Perder uma corrida revela uma oportunidade exclusiva próxima.":"Losing a race reveals a nearby opportunity just for you.","Pesquisa exclusiva · +50% de prestígio.":"Exclusive research · +50% prestige.",Pioneirismo:"Pioneers",Placar:"Scores",Planície:"Plains",Ponte:"Bridge","Ponte de Nacre":"Nacre Bridge","Ponte dos Cartógrafos":"Cartographers’ Bridge",Pontos:"Points",Porto:"Port","Porto Fluvial":"River Port",Posição:"Position",Posto:"Outpost","Pouca espera passiva":"Little idle time","Prateleira Viva: garrafas guardadas continuam reagindo — o gás escapa aos poucos e Extratos não gelados fermentam (Fermentado → Safra Rara → azedo). A Madame Vesper às vezes oferece um trocado por garrafas paradas.\n\nInstabilidade: lote Arriscado sofre desconto em clientes comuns e deixa a purga da linha mais longa. O Éter Acelerador corta o tempo, mas agita o lote.\n\nA ordem importa: alguns módulos reagem ao estado do lote — o Injetor de Gás fica instável em lote Quente.\n\nAtalhos: 1–7 módulos •":`Living shelf. Stored bottles keep reacting. They slowly lose gas. Unchilled Extracts ferment, becoming Fermented, then Rare vintage and finally sour. Madame Vesper sometimes offers a little cash for idle bottles.

Instability. Regular customers pay less for Risky batches and the line takes longer to drain. The Ether Accelerator cuts production time but agitates the batch.

Order matters. Some modules react to the current batch. The Gas Injector becomes unstable with a Hot batch.

Shortcuts. 1–7 modules •`,Precisão:"Precision","Presente · escolha uma recompensa.":"Gift · choose a reward.",Pressão:"Pressure","Pressão sem virar corrida de cliques":"Pressure without frantic clicking",Prestígio:"Prestige","Primeiras descobertas: +15% valor.":"First discoveries gain 15% value.","Progresso neste navegador · F2 abre opções e partidas dentro dos jogos.":"Progress stays in your browser. Press F2 in either game for settings and saves.",Pronto:"Ready","Pronto, comandante?":"Ready, commander?","Protege e recupera":"Protects and heals",Prólogo:"Prologue","Próxima operação":"Next operation",Próximo:"Next","Pular prólogo":"Skip prologue",Qualidade:"Quality","Quebrar maioria rival ·":"Break rival majority ·",RELÓGIO:"CLOCK","ROTAS E INTENÇÕES":"ROUTES AND PLANS",Raposa:"Fox","Rastro secundário":"Secondary trail",Recolher:"Recall","Recolher equipe":"Recall team",Recompensa:"Reward","Recompensa do grande objetivo":"Major objective reward","Recompensa:":"Reward ·",Recompensas:"Rewards","Reconhece a presença de uma criatura pelo silêncio que ela deixa na mata.":"Knows a creature is near by the silence it leaves in the trees.","Recuperação por ferimento: −20%.":"Injury recovery takes 20% less time.",Recurso:"Unit","Recurso mais enviado":"Most dispatched unit",Recursos:"Units","Recursos da expedição":"Expedition units","Recursos na expedição":"Expedition units","Reduz bastante o risco de ferimento de toda a equipe.":"Greatly reduces the entire team’s injury risk.","Reduz muito o risco de ferimento e encurta em 35% a recuperação da equipe.":"Greatly reduces injury risk and shortens team recovery by 35%.",Reforçar:"Reinforce","Reforço em":"Reinforcements at","Reforços · recolhas":"Reinforcements · recalls","Registrar descoberta":"Log discovery",Região:"Region","Região desconhecida":"Uncharted region","Região esgotada por":"Region depleted for","Região extensa com vestígios dispersos, acessos verticais e caminhos instáveis.":"A vast region of scattered traces, vertical climbs and unstable paths.","Região rica, com sinais mais frequentes e valiosos.":"Rich region with more frequent and valuable signals.","Regresso seguro":"Safe return",Regular:"Fair","Reiniciar a campanha?":"Restart the campaign?","Reiniciar campanha":"Restart campaign","Rejogar prólogo":"Replay prologue",Relíquias:"Relics",Remover:"Remove","Reorganizar a expedição":"Regroup your expedition","Repetir semente":"Replay seed",Reprodução:"Playback",Reserva:"Reserve",Resistência:"Endurance","Restaure a ponte ou o observatório. Escolha uma equipe, vença a corrida por descobertas e deixe sua marca no vale.":"Restore the bridge or the observatory. Build a team, race to make discoveries and leave your mark on the valley.","Restaurou a primeira carta náutica de Nacre.":"Restored the first nautical chart of Nacre.","Resultado parcial em":"Partial result at","Resultado parcial. O local continuará aberto.":"Partial result. The site will stay open.","Resultados parciais":"Partial results","Retomar (":"Resume (","Retomar ·":"Resume ·",Revele:"Reveal","Rever a campanha":"Review campaign",Revisita:"Revisit",Rio:"River","Riqueza · V":"Richness · V",Risco:"Risk","Ritmo dos sinais":"Signal frequency","Ritmo e rivais":"Pace and rivals",Rivais:"Rivals","Rivais lentos":"Slow rivals","Rivais rápidos":"Fast rivals",Ruínas:"Ruins","Ruínas rendem 45% mais. A mudança de acampamento demora 25% a mais.":"Ruins pay 45% more. Moving camp takes 25% longer.","Rápida · 4 operações de 2 min":"Quick · 4 operations of 2 min","Sacrifício produtivo":"Productive sacrifice","Salvamento disponível só nesta aba.":"Save available in this tab only.","Santuário vivo":"Living sanctuary","Se sua missão gera um desdobramento, gera um segundo.":"When a mission creates a follow-up, it creates a second one too.","Se vencer e mantiver a maioria · +":"Win and hold the majority for +","Se vencer,":"If you win,","Segue rastros abandonados por outras expedições. Raramente retorna sem encontrar algo.":"Follows trails left by other expeditions. Rarely comes back empty-handed.","Segunda onda":"Second wave",Seguro:"Safe",Selecionar:"Select","Selecione a Alpinista.":"Select the Climber.","Selecione o Erudito.":"Select the Scholar.","Selecione recursos na barra inferior. Os números indicam quanto cada obstáculo exige.":"Select units on the bottom bar. The numbers show each obstacle’s requirements.","Selecione um sinal, use":"Select a signal, press","Selecione uma missão no mapa.":"Select a mission on the map.","Sem dupla livre a tempo. Tente outro sinal ou reforce uma equipe.":"No free pair can make it in time. Try another signal or reinforce a team.","Sem obras":"No projects","Sem obras no vale":"No projects in the valley","Sem rota viável para uma dupla livre. Confira o alcance e o tempo.":"No viable route for a free pair. Check range and timing.","Sem sinais ativos.":"No active signals.","Semanal · rivais veteranos":"Weekly · veteran rivals",Serra:"Highlands","Serra das Agulhas":"Spire Range","Sessão indisponível. Abra o arquivo JSON.":"Session unavailable. Open the JSON file.","Sessão verificada · resultado idêntico à gravação.":"Session verified · the result matches the recording.","Seu mecanismo é antigo; a origem, desconhecida. Continua trabalhando quando todos precisam descansar.":"An ancient mechanism of unknown origin. It keeps working while everyone else rests.",Sigilo:"Sigil",Sigilos:"Sigils","Sinais convergem: um grande objetivo surgirá em":"Signals converge. A major objective will appear in","Sinais expirados no alcance":"Signals expired in range","Sinais no horizonte":"Signals on the horizon",Sinal:"Signal","Sinal distante":"Distant signal","Sinergias entre missões simultâneas.":"Synergies between simultaneous missions.","Sinergias mudam decisões":"Synergies affect decisions","Sobre a edição":"About this edition","Solares recuperam 30% mais rápido":"Solar units recover 30% faster","Soma +2 de Conhecimento para cada aliado na equipe.":"Adds 2 Knowledge for each teammate.","Some mais prestígio que Âmbar e Índigo até o fim da última operação. O relógio só começa quando você confirmar.":"Earn more prestige than Amber and Indigo by the end of the last operation. The clock starts when you confirm.",Sonda:"Probe","Sua campanha ficará salva neste navegador. Uma nova campanha substituirá esse salvamento.":"Your campaign will be saved in this browser. A new campaign will replace that save.","Sua chama revela marcas que passam despercebidas à luz do dia.":"Its flame reveals marks that go unnoticed in daylight.","Sua equipe conclui em":"Your team finishes in","Sua primeira equipe":"Your first team","Suas missões em andamento aceleram 4s.":"Speed up active missions by 4s.","Sugerir destino":"Suggest destination","Sugerir destino  [":"Suggest destination  [","Sugerir equipe":"Suggest team","Sugerir equipe  [":"Suggest team  [",Sugestão:"Suggestion","Suprimentos encontrados:":"Supplies found ·","Surge em":"Appears in","Só pode ser disputado a até":"You can compete within","TEMPO DA OPERAÇÃO":"OPERATION TIME",Tabela:"Table","Telemetria do teste":"Playtest metrics","Tempo com decisão possível":"Time with a decision available","Tempo da fase final":"Final phase time","Tempo da operação":"Operation time","Tempo de simulação":"Simulation time","Tempo sem recurso livre":"Time without free units","Tempo sem recurso livre aproxima a espera forçada. Nenhum dado é enviado ao servidor.":"Time without free units estimates forced waiting. No data is sent to a server.","Tempo suspenso · Compare o retorno, a disputa e o risco antes de escolher.":"Time paused · Compare the payoff, competition and risk before choosing.","Temporada e laboratório":"Season and lab","Termine uma campanha em primeiro.":"Finish a campaign in first place.",Terreno:"Tile","Tesouro:":"Treasure ·","Tesouros e passivos escolhidos nos intervalos aparecem aqui.":"Treasures and passive bonuses chosen between operations appear here.","Todos os recursos em recuperação voltam agora.":"All recovering units return now.","Torre dos Ventos":"Tower of Winds",Transformação:"Transformation","Trançado para resistir a chuva e rocha. Já trouxe mais de um explorador de volta ao acampamento.":"Braided to withstand rain and rock. It has brought more than one explorer back to camp.","Travessia pela ponte":"Bridge crossing","Travessias inundadas conectam estruturas frágeis e mecanismos antigos.":"Flooded crossings connect fragile structures and ancient mechanisms.",Treinar:"Train","Trilhas vivas":"Living trails","Trocar mapas com":"Trade maps with",Turnos:"Shifts",Técnica:"Technique",Técnico:"Technical","Um conjunto de materiais raros e vestígios discretos foi revelado.":"Rare materials and faint traces have come to light.","Um fragmento do atlas":"A fragment of the atlas","Um mecanismo antigo vibra sob o farol. Marcas quase invisíveis indicam como reativá-lo.":"An ancient mechanism vibrates beneath the lighthouse. Faint marks show how to restart it.","Um mecanismo delicado emerge de uma estrutura instável, soterrada.":"A delicate mechanism emerges from a buried, unstable structure.","Um ponto na névoa indica um sinal distante. Aproxime o acampamento ou explore a vizinhança.":"A dot in the mist indicates a distant signal. Move camp closer or explore nearby.","Um sinal nas ruínas":"A signal in the ruins","Um tesouro soterrado exige cruzar uma estrutura instável e operar mecanismos delicados.":"Cross an unstable structure and operate delicate mechanisms to unearth buried treasure.","Uma ação no intervalo":"One action between operations","Uma ação opcional · treinar, trocar mapas ou fundir":"One optional action · train, trade maps or merge","Uma equipe de um recurso ativa suas habilidades ×3; +35% qualidade.":"Solo teams triple their abilities and gain 35% quality.","Uma mistura de resinas e folhas aromáticas. Cada frasco guarda apenas uma aplicação.":"A blend of resins and aromatic leaves. Each bottle holds a single dose.","Uma nova passagem atravessa terreno acidentado e uma estrutura frágil.":"A new passage crosses rough terrain and a fragile structure.","Uma obra por campanha. Travessia pública · até 2 casas da ponte, todos viajam mais rápido e ganham alcance.":"One project per campaign. Everyone gains speed and range within 2 tiles of the bridge.","Uma obra por campanha. Veja os próximos grandes objetivos 14s antes dos rivais para reposicionar a equipe.":"One project per campaign. See major objectives 14s before rivals so you can reposition.","Uma passagem inundada leva a inscrições parcialmente preservadas.":"A flooded passage leads to partially preserved inscriptions.","Uma passagem recém-aberta revela material incomum e um mecanismo delicado.":"A newly opened passage reveals unusual material and a delicate mechanism.","Uma pequena falha no vidro revela detalhes invisíveis a olho nu.":"A tiny flaw in the glass reveals details invisible to the naked eye.","Uma torre de Nacre guarda inscrições em uma câmara elevada. A escada desabou, mas há uma abertura no alto.":"A tower in Nacre holds inscriptions in an upper chamber. The stairs collapsed, but there is an opening at the top.","Uma torre desmoronada guarda inscrições e um mecanismo ainda ativo. A entrada fica acima do solo.":"A collapsed tower houses inscriptions and a working mechanism. The entrance is above ground.","Uma travessia inundada depende de um mecanismo e de suportes frágeis.":"A flooded crossing relies on a mechanism and fragile supports.",Unguento:"Salve","Unguento de prontidão":"Salve ready","Unguento usado:":"Salve used ·","Usar suprimentos":"Use supplies",VENTOS:"WINDS","Vagas por equipe":"Slots per team",Vale:"Valley","Vale de Nacre":"Nacre Valley","Vale muito e encerra a operação pouco depois de resolvido.":"A high-value mission. The operation ends shortly after completion.","Vegetação densa tomou um conjunto de inscrições. A fauna local reage a mudanças.":"Dense vegetation covers a series of inscriptions. Local animals react to disturbances.","Vegetação espessa esconde animais ariscos e trilhas quase invisíveis.":"Thick undergrowth hides skittish animals and faint trails.","Veio luminoso":"Luminous vein","Velocidade de teste":"Simulation speed","Vença três corridas na mesma campanha.":"Win three races in one campaign.","Vença uma campanha diária.":"Win a daily campaign.",Verde:"Green","Verdes recuperam 20% mais rápido":"Green units recover 20% faster","Vestígios antes ocultos estão acessíveis. As inscrições são antigas.":"Once hidden, these ancient inscriptions are now within reach.","Vestígios discretos levam a uma fauna arisca.":"Faint traces lead to skittish wildlife.","Vestígios na trilha":"Tracks on the trail","Veterano · mais rápidos":"Veteran · faster","Viagens 35% mais curtas. Missões de conhecimento rendem 20% menos.":"Travel takes 35% less time. Knowledge missions pay 20% less.","Vista frontal":"Front view","Vista isométrica":"Isometric view","Visão geral":"Overview",Vitórias:"Wins","Vitórias com Solares aceleram as outras missões em 2s":"Solar victories speed up other missions by 2s","Voa · revela área":"Flies · reveals area",Voador:"Flying",Você:"You","Você lidera a Liga do Horizonte. O vale abandonado pelos Cartógrafos de Nacre voltou a emitir sinais. Este é o seu acampamento: o círculo tracejado mostra até onde as equipes alcançam.":"You lead the Horizon League. The valley abandoned by the Cartographers of Nacre is sending signals again. This is your camp. The dashed circle shows how far your teams can travel.","Você venceu a corrida pelo farol.":"You won the lighthouse race.","Voltar ao jogo":"Back to game","Voltar ao menu encerra o prólogo.":"Returning to the menu ends the prologue.","Voltar ao resumo":"Back to summary",acampamento:"camp",acelerando:"speeding up","acesso vertical":"vertical access",ajuda:"help","ajuda em parte.":"partly helps.","aluguéis pagos   /   Maior faturamento ₡":"rent payments   /   Best revenue ₡","aluguéis</b> da temporada e a escritura da oficina é sua.":"rent payments this season to earn the deed to the workshop.",arquivos:"records","assume a maioria · +":"takes the majority · +","atalho pelas montanhas":"mountain shortcut",atraso:"delay","até o fim da campanha. Usa a ação de intervalo.":"until the campaign ends. Uses this intermission’s action.",ações:"actions","bom retorno pelo tempo em campo":"good return for time in the field","busca ruínas e conhecimento":"seeks ruins and knowledge","bônus de pesquisa ativo":"research bonus active",cada:"each","camadas · roda do mouse aproxima · F2 opções · Espaço despachar ·":"layers · mouse wheel to zoom · F2 settings · Space dispatch ·",campanha:"campaign","casas do acampamento.":"tiles from camp.","casas.":"tiles.","casas; resolvê-lo inicia a fase final de":"tiles. Completing it starts the final phase of",centro:"Downtown","com os juros de 15%.":"including 15% interest.",começar:"start","conclui em ~":"finishes in ~",concluiu:"completed",concluído:"complete",contrabando:"contraband",contratos:"contracts","contratos diários ·":"daily contracts ·","da 3ª à 5ª":"from 3rd to 5th","da operação":"of this operation","da operação.":"of this operation.","de atividade · semente":"active · seed","de duração":"duration","de expedição":"on expedition","de ferimento":"injury risk","de prestígio":"prestige","de prestígio  ·":"prestige  ·","de prestígio ·":"prestige ·","de risco":"risk",depois:"later",descartes:"discards",descobertas:"discoveries",descrição:"description","desistiu de esperar.":"gave up waiting.",disputa:"contest",diária:"daily","do suporte":"from slot","domínio de":"controlled by","e experimente trocar alguém. Um resultado parcial mantém o local aberto. Só uma obra será concluída. Confira quem se beneficia antes de enviá-los.":"and try swapping someone out. Partial results leave a site open. Only one project can be built. Check who benefits before sending your team.","em cada turno.":"every shift.","em campo":"in the field","em disputa":"contested","em espera":"standby","em movimento":"in motion",empate:"tie","entrega •":"deliver •",entregas:"deliveries",entregue:"delivered","entrou na expedição.":"joined the expedition.",envio:"dispatch",envios:"dispatches",escapando:"escaping","escapou de um ferimento.":"avoided an injury.","estrutura instável":"unstable structure","expira em":"expires in",faturamento:"revenue","fauna arisca":"skittish wildlife",fechou:"won","fim da temporada":"end of season",folga:"spare",fraco:"weak","grande objetivo":"major objective","guarda •":"store •",ignorado:"bypassed",iniciou:"started","inscrições antigas":"ancient inscriptions",jogos:"games","já incluídos no preço":"already included in the price",leva:"takes",levou:"took",liberou:"unlocked",livres:"free","locais perto do acampamento de":"sites near the camp of","material incomum":"unusual material","material soterrado":"buried material","mecanismo delicado":"delicate mechanism",medidor:"gauge",missões:"missions",moedas:"coins","monta a equipe sugerida. Você confirma o despacho.":"assembles the suggested team. You confirm the dispatch.","módulos.":"modules.","na expedição":"in expedition","neste turno":"this shift","no intervalo":"at intermission","novo ponto de alcance":"new outpost","obra permanente":"permanent project",ou:"or","para pagar o aluguel. Vesper cobre a diferença uma vez por temporada. O próximo aluguel sobe de ₡":"short of rent. Vesper covers one shortfall per season. Next rent rises from ₡","para ₡":"to ₡","pausa · Esc fecha/limpa":"pause · Esc close/clear","pausa.\n\nAgora pratique: entregue 3 pedidos por conta própria.":`pause.

Now practice by delivering 3 orders on your own.`,pedido:"order",pedidos:"orders","perde a maioria ·":"loses the majority ·",perdidas:"lost","pode assumir a maioria":"could secure a majority","pode quebrar a maioria rival":"could break a rival majority",ponto:"point",pontos:"points","pontos por região":"points per region",por:"for","por reconhecimento.":"for scouting.","por ₡":"for ₡","previsão antecipada dos grandes objetivos":"early warning of major objectives",primeiro:"first","procura travessias e descobertas":"seeks crossings and discoveries","pts em":"pts in",purga:"draining",reaproveitadas:"reprocessed",reaproveitados:"reprocessed",recolher:"recall",reconhecimento:"scouting",regiões:"regions",restante:"left",restantes:"remaining",restaurado:"restored",resultado:"result","s restantes":"s left","s à frente":"s ahead","s. Avalie a posição do acampamento.":"s. Check your camp position.",segundos:"seconds","sem novos envios. Equipes em campo continuam.":"without new dispatches. Teams in the field keep working.","sem pressa":"no rush",sigilo:"sigil","sinal anterior/próximo ·":"previous/next signal ·","sob seu controle":"under your control","somou mais prestígio.":"earned more prestige.","surge em":"appears in","terreno acidentado":"rough terrain","travessia aberta para todos":"crossing open to everyone","travessia inundada":"flooded crossing","troca de linha • Espaço inicia •":"switch lines • Space starts production •","troca de linha), acople Serpentina e Injetor para o Bar do Vapor e clique em Iniciar Produção.":"to switch lines), connect the Coil and Injector for the Steam Bar and click Start production.","uma ação":"one action",vaga:"slot",vagas:"slots","vai atender   ≈ ₡":"will match   ≈ ₡","vale o dobro.":"counts double.","validade congelada":"time frozen",vantagem:"lead","vegetação densa":"dense vegetation",vencidas:"won",vendas:"sales","vestígios discretos":"faint traces","viram uma versão superior.":"into an upgraded unit.",você:"you","volta à ação.":"returns to action.","· Equipes enviadas":"· Teams dispatched","· Pode treinar no intervalo":"· Can train at intermission","· Treinamento concluído":"· Training complete","· Treine após duas descobertas":"· Train after two discoveries","· a liga parceira ganhou 60 de conhecimento.":"· the partner league gained 60 Knowledge.","· alcance do objetivo":"· objective range","· bônus de variedade ₡":"· variety bonus ₡","· cerca de":"· about","· clique para reforçar ou recolher":"· click to reinforce or recall","· contorno dourado: alcance do grande objetivo":"· gold outline shows major objective range","· corrida vencida contra":"· won race against","· equipamento imune a ferimentos":"· equipment immune to injuries","· equipes em campo continuam":"· teams in the field keep working","· exclusivo seu":"· exclusive to you","· influência":"· influence","· não sofre ferimentos":"· immune to injuries","· resultado parcial não vence a corrida":"· a partial result cannot win the race","· rival à frente":"· rival ahead","· sem rival":"· no rival","· venda por":"· sell for","· você chega antes":"· you arrive first","º lugar":" place","½ tempo":"½ time",Ágil:"Agile",Âmbar:"Amber","Âmbar e Índigo disputam os mesmos sinais. Quem concluir primeiro leva a descoberta; o outro recebe só um reconhecimento. Os arcos coloridos em volta do sinal mostram o avanço de cada equipe.":"Amber and Indigo compete for the same signals. The first team to finish claims the discovery. Others receive scouting points only. Colored arcs around the signal show each team’s progress.","Âmbar iniciou Farol de Nacre.":"Amber started Nacre Lighthouse.","Âmbar levou o farol desta vez: corridas perdidas rendem só um reconhecimento.":"Amber took the lighthouse this time. Losing a race earns only scouting points.",Índigo:"Indigo","× mais longa.":"× longer.",Última:"Last game",Últimos:"Last","à Vesper\nMelhor venda ·":`to Vesper
Best sale ·`,"⚑ Acampamento　◆ Missão　◉ Equipe em campo":"⚑ Camp　◆ Mission　◉ Team in the field","Esta gravação é de outro jogo.":"This recording is from another game."});var Yi={delta:[{title:"O canal das marés",place:"Cais abandonado",branches:[{title:"Reparar o cais",completed:"Cais restaurado",roles:["engineer"],seconds:14,benefit:"cross",effect:"Na maré alta, todas as ligas reduzem em 65% o tempo de viagem perto do cais."},{title:"Cartografar o canal",completed:"Canal cartografado",roles:["naturalist","scout"],seconds:12,benefit:"archive",effect:"Revele um arquivo exclusivo e mantenha o canal fechado."}]},{title:"As lanternas do mangue",place:"Palafita",branches:[{title:"Instalar balizas",completed:"Balizas instaladas",roles:["engineer","scout"],seconds:16,benefit:"signal",effect:"Alcance de 2 casas em torno do sinal da Liga."},{title:"Mapear as nascentes",completed:"Nascentes mapeadas",roles:["naturalist"],seconds:12,benefit:"survey",effect:"Revele 3 casas ao redor e ganhe 45 de descoberta."}]}],vale:[{title:"O aqueduto partido",place:"Arco de Nacre",branches:[{title:"Restaurar o aqueduto",completed:"Aqueduto restaurado",roles:["engineer"],seconds:15,benefit:"cross",effect:"Todas as ligas reduzem em 65% o tempo de viagem perto do arco."},{title:"Decifrar inscrições",completed:"Inscrições decifradas",roles:["scholar"],seconds:13,benefit:"archive",effect:"Revele um arquivo exclusivo nas ruínas."}]},{title:"Os jardins suspensos",place:"Terraço antigo",branches:[{title:"Colher provisões",completed:"Provisões coletadas",roles:["naturalist"],seconds:11,benefit:"supply",effect:"Recupere a equipe mais rápido depois das missões."},{title:"Traçar as trilhas",completed:"Trilhas traçadas",roles:["scout","climber"],seconds:13,benefit:"survey",effect:"Revele 3 casas ao redor e ganhe 45 de descoberta."}]}],serra:[{title:"A garganta do vento",place:"Mirante de pedra",branches:[{title:"Estender cabos",completed:"Cabos estendidos",roles:["engineer","climber"],seconds:14,benefit:"cross",effect:"Com vento a favor, todas as ligas reduzem em 65% o tempo de viagem perto dos cabos."},{title:"Erguer abrigo",completed:"Abrigo pronto",roles:["climber"],seconds:16,benefit:"shelter",effect:"Reduza pela metade o risco individual de ferimento nas montanhas."}]},{title:"O sinal das agulhas",place:"Torre abandonada",branches:[{title:"Reativar o farol",completed:"Farol reativado",roles:["engineer"],seconds:15,benefit:"signal",effect:"Alcance de 2 casas em torno do sinal da Liga."},{title:"Ler as estrelas",completed:"Estrelas catalogadas",roles:["scout","scholar"],seconds:12,benefit:"archive",effect:"Revele um arquivo exclusivo no alto da serra."}]}]},Nc={delta:"O atlas das correntes",vale:"Os segredos de Nacre",serra:"O observatório das nuvens"};function Hu(i){return i===void 0||!!(i&&i.version===2&&Array.isArray(i.fields)&&i.fields.length<=2&&i.fields.every(e=>e&&Number.isInteger(e.site)&&e.site>=0&&e.site<54&&[null,0,1].includes(e.choice)&&(e.worker===null||Number.isSafeInteger(e.worker))&&typeof e.complete=="boolean"&&(!e.complete||e.choice!==null)&&[e.start,e.end,e.saved,e.rivals,e.benefitUsed].every(t=>Number.isFinite(t)&&t>=0)))}function ps(i,e){let t=(e+6)%36,n=i==="vale"||t>=18;return{open:n,seconds:Math.ceil(t<18?18-t:36-t),title:i==="delta"?n?"Maré alta":"Maré baixa":i==="serra"?n?"Vento a favor":"Vento contrário":"Travessia permanente"}}var qn={scout:"Trilhas · viagem pela metade em locais visitados",scholar:"Epigrafia · ignora inscrições antigas",engineer:"Oficina · ignora mecanismos delicados",climber:"Ancoragem · ignora estruturas instáveis",naturalist:"Herbário · a equipe descansa pela metade nos bosques"},Xn={scout:{label:"Vigia · revela um raio de 3 casas ao vencer"},scholar:{label:"Paleografia · ignora vestígios discretos",obstacle:"hidden"},engineer:{label:"Pontões · ignora travessias inundadas",obstacle:"water"},climber:{label:"Travessia · ignora terreno acidentado",obstacle:"terrain"},naturalist:{label:"Rastreio · ignora fauna arisca",obstacle:"wild"}},Ka={delta:{key:"water",hint:"Delta · cais ou arquivo supera a travessia inundada."},vale:{key:"ancient",hint:"Nacre · aqueduto ou inscrições decifram o mapa antigo."},serra:{key:"height",hint:"Serra · abrigo ou cabos superam a escalada."}};function Wu(i){let e=JSON.stringify(i,(n,s)=>s&&typeof s=="object"&&!Array.isArray(s)?Object.fromEntries(Object.keys(s).sort().map(r=>[r,s[r]])):s),t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0).toString(16).padStart(8,"0")}var Qa=class{tape;used=0;elapsed=0;batchTime=0;running=!1;full=!1;game;seed;snapshot;constructor(e,t,n){this.game=e,this.seed=t,this.snapshot=n}get available(){return!!this.tape}get seconds(){return this.elapsed}get count(){return this.tape?.steps.filter(e=>e.op!=="time").length??0}start(){let e=this.seed();if(!e)throw Error("Comece uma partida com semente antes de gravar.");this.tape={format:"oficina-session-1",game:this.game,seed:e,initial:structuredClone(this.snapshot()),steps:[]},this.running=!0,this.full=!1,this.used=this.elapsed=this.batchTime=0}stop(){!this.running||!this.tape||(this.tape.expected=Wu(this.snapshot()),this.running=!1)}read(){if(!this.tape)throw Error("Nenhuma gravação nesta aba.");let e=structuredClone(this.tape);return this.running&&(e.expected=Wu(this.snapshot())),e}next(){if(!(!this.running||!this.tape)){if(++this.used>6e5||this.tape.steps.length>=2e4){this.full=!0,this.stop();return}return this.tape.steps}}tick(e){let t=this.next();if(!t)return;let n=t.at(-1);n?.op==="time"&&n.args.length<600&&this.batchTime<1?n.args.push(e):(t.push({op:"time",args:[e]}),this.batchTime=0),this.batchTime+=e,this.elapsed+=e}action(e,...t){this.next()?.push({op:e,args:structuredClone(t)})}};function qu(i){return Math.imul(i,1664525)+1013904223>>>0}function Xu(i){let e=new URLSearchParams(i).get("seed");if(!e||!/^\d+$/.test(e))return;let t=Number(e);if(Number.isInteger(t)&&t>=1&&t<=4294967295)return t}var yn=(i,e,t)=>Math.max(e,Math.min(t,i)),Ri=i=>(i=Math.ceil(Math.max(0,i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),Et=i=>Math.max(0,Math.ceil(i))+"s",Gs=i=>Math.round(i*100)+"%",Hs=i=>Number(i.toFixed(1)).toLocaleString("pt-BR"),et={reach:[2.6,2.8,2.8],bossReach:3.6,moveRange:3.5,travel:1.65,spawnEvery:{slow:4.8,normal:3.4,fast:2.4},spawnJitter:1.8,localFloor:2,life:[38,26],moonLife:4,recovery:[11,6],injury:[16,12],recallRest:3,rivalSpeed:{relaxed:1.25,normal:.92,hard:.76},rivalJobs:1,bossAt:.5,bossLead:18,bossLife:75,finalPhase:22,endWarning:15,depletion:.12,minRich:.45,regrowth:.0015,showObstacleAttr:!0},Ji=["Mobilidade","Conhecimento","Técnica","Percepção","Resistência"],Uc=["mob","know","gear","eye","shield"],Fn=["Descoberta","Conhecimento","Artefatos","Transformação"],Gr=["discovery","knowledge","artifact","bolt"],qt=["#8fe3b9","#f59a4a","#9aa5ff"],ms=["mint","amber","indigo"],Vr=["Mecânico","Ferramenta","Artefato","Consumível"],gs={sun:{g:"☀",n:"Solar",fx:[[2,"Solares recuperam 30% mais rápido"],[4,"Vitórias com Solares aceleram as outras missões em 2s"]]},moon:{g:"☾",n:"Lunar",fx:[[2,"Novas oportunidades duram +4s (a cada 2 Lunares)"]]},leaf:{g:"❋",n:"Verde",fx:[[2,"Equipes com Verdes têm 20% menos risco"],[4,"Verdes recuperam 20% mais rápido"]]}},ci={forest:{n:"Bosque",f:"#3b5a48"},plain:{n:"Planície",f:"#66735a"},mountain:{n:"Montanha",f:"#6d736c"},water:{n:"Rio",f:"#33626e"},ruin:{n:"Ruínas",f:"#7a6e58"}},Yu={first:"discovery",tech:"gear",lore:"knowledge",safe:"naturalist",follow:"fox",parallel:"compass"},Ju={solo:"eye",hour:"hourglass",right:"flag",ghost:"camp",fractal:"star",sacrifice:"bolt",bridge:"sun",surge:"change"},_n={scout:{n:"Batedor",a:[4,0,0,4,1],tag:"Ágil",s:"moon",ab:"pioneer",k:"Inéditas: −30% tempo",d:"Em locais nunca explorados, a missão leva 30% menos tempo."},scholar:{n:"Erudito",a:[0,5,1,2,0],tag:"Erudito",s:"sun",ab:"lore",k:"Conhecimento +35%",d:"+35% de prestígio em missões de Conhecimento."},engineer:{n:"Engenheiro",a:[1,1,5,0,2],tag:"Técnico",s:"sun",ab:"mech",k:"Mecânicos: Técnica ×2",d:"Dobra a Técnica de cada recurso Mecânico que estiver na mesma equipe."},climber:{n:"Alpinista",a:[5,0,0,1,3],tag:"Ágil",s:"leaf",ab:"vertical",k:"Ignora altura",d:"Ignora o obstáculo “acesso vertical”."},naturalist:{n:"Naturalista",a:[1,3,0,3,2],tag:"Orgânico",s:"leaf",ab:"nature",k:"Bosque: +40%",d:"+40% de prestígio em missões situadas em Bosque."},rope:{n:"Cordame",a:[3,0,1,0,2],tag:"Ferramenta",s:"leaf",ab:"protect",k:"Menos ferimentos",d:"Reduz bastante o risco de ferimento de toda a equipe."},automaton:{n:"Autômato",a:[1,0,5,0,4],tag:"Mecânico",s:"sun",ab:"tireless",k:"Incansável",d:"Não precisa de recuperação: volta livre assim que a missão termina."},raven:{n:"Corvo",a:[4,0,0,5,0],tag:"Voador",s:"moon",ab:"reveal",k:"Voa · revela área",d:"Ignora “acesso vertical” e, ao concluir, revela uma área maior do atlas."},lens:{n:"Lente prismática",a:[0,2,2,4,0],tag:"Ferramenta",s:"moon",ab:"precision",k:"Mecanismos +20%",d:"+20% de qualidade em missões com “mecanismo delicado”."},crystal:{n:"Cristal solar",a:[0,3,2,0,0],tag:"Artefato",s:"sun",ab:"amplify",k:"+2 Conhec. por aliado",d:"Soma +2 de Conhecimento para cada aliado na equipe."},medic:{n:"Curandeira",a:[0,2,0,2,4],tag:"Orgânico",s:"leaf",ab:"heal",k:"Protege e recupera",d:"Reduz muito o risco de ferimento e encurta em 35% a recuperação da equipe."},mole:{n:"Escavador",a:[1,0,4,1,4],tag:"Mecânico",s:"sun",ab:"dig",k:"Ignora soterramento",d:"Ignora o obstáculo “material soterrado”."},fox:{n:"Raposa",a:[3,0,0,4,1],tag:"Orgânico",s:"leaf",ab:"follow",k:"Desdobramentos +40%",d:"+40% de prestígio em desdobramentos."},compass:{n:"Bússola",a:[2,1,0,4,0],tag:"Ferramenta",s:"moon",ab:"global",k:"Passiva: acelera",d:"Passiva: basta estar na expedição. Cada Descoberta concluída acelera suas outras missões em 2s."},salve:{n:"Unguento",a:[0,0,0,0,5],tag:"Consumível",s:"leaf",ab:"salve",k:"Evita 1 ferimento",d:"Evita o primeiro ferimento da equipe. Só é consumido quando de fato evita um."},drone:{n:"Sonda",a:[3,1,2,3,0],tag:"Mecânico",s:"moon",ab:"reveal",k:"Voa · revela área",d:"Ignora “acesso vertical” e, ao concluir, revela uma área maior do atlas."},archivist:{n:"Arquivista",a:[0,5,0,3,1],tag:"Erudito",s:"sun",ab:"chain",k:"Passiva: acelera",d:"Passiva: basta estar na expedição. Cada missão de Conhecimento concluída acelera as outras em 2s."},lantern:{n:"Lanterna",a:[0,1,2,4,0],tag:"Ferramenta",s:"sun",ab:"follow",k:"Desdobramentos +40%",d:"+40% de prestígio em desdobramentos."}},li={height:{text:"acesso vertical",a:0,alt:3,skip:["vertical","reveal"]},ancient:{text:"inscrições antigas",a:1,alt:3},device:{text:"mecanismo delicado",a:2,alt:1},unstable:{text:"estrutura instável",a:4,alt:2},hidden:{text:"vestígios discretos",a:3,alt:1},terrain:{text:"terreno acidentado",a:0,alt:4},buried:{text:"material soterrado",a:2,alt:4,skip:["dig"]},wild:{text:"fauna arisca",a:3,alt:1},growth:{text:"vegetação densa",a:4,alt:0},rare:{text:"material incomum",a:1,alt:2},water:{text:"travessia inundada",a:0,alt:2}},ju=[{n:"Observatório de Nacre",c:1,b:"Uma torre desmoronada guarda inscrições e um mecanismo ainda ativo. A entrada fica acima do solo.",o:["height","ancient","device","unstable"],ter:["ruin","mountain"],f:"device"},{n:"Vestígios na trilha",c:0,b:"Marcas quase apagadas seguem por uma encosta irregular.",o:["hidden","terrain"],ter:["forest","plain","mountain"],f:"hidden"},{n:"Veio luminoso",c:2,b:"Cristais incomuns estão presos sob camadas de pedra.",o:["buried","rare"],ter:["mountain","ruin"],f:"buried"},{n:"Bosque desconhecido",c:0,b:"Vegetação espessa esconde animais ariscos e trilhas quase invisíveis.",o:["growth","wild","hidden"],ter:["forest"],f:"wild"},{n:"Arquivo submerso dos Cartógrafos",c:1,b:"Uma passagem inundada leva a inscrições parcialmente preservadas.",o:["water","ancient"],ter:["water","ruin"],f:"ancient"},{n:"Engrenagem enterrada",c:3,b:"Um mecanismo delicado emerge de uma estrutura instável, soterrada.",o:["buried","device","unstable"],ter:["ruin","plain"],f:"device"},{n:"Sinais no horizonte",c:0,b:"Pequenas marcas de referência podem ser vistas além de terreno irregular.",o:["hidden","terrain"],ter:["plain","mountain"],f:"hidden"},{n:"Ninho de relíquias",c:2,b:"Objetos incomuns repousam num nicho vertical de paredes frágeis.",o:["height","rare","unstable"],ter:["mountain","ruin"],f:"height"},{n:"Santuário vivo",c:3,b:"Vegetação densa tomou um conjunto de inscrições. A fauna local reage a mudanças.",o:["growth","ancient","wild"],ter:["forest","ruin"],f:"wild"},{n:"Ponte dos Cartógrafos",c:3,b:"Uma travessia inundada depende de um mecanismo e de suportes frágeis.",o:["water","device","unstable"],ter:["water","plain"],f:"device"},{n:"Câmara de Nacre",c:2,b:"Um conjunto de materiais raros e vestígios discretos foi revelado.",o:["rare","hidden","device"],ter:["ruin","mountain"],f:"rare"}],Oc=[{n:"Câmara revelada",c:2,b:"Uma passagem recém-aberta revela material incomum e um mecanismo delicado.",o:["rare","device"]},{n:"Inscrições expostas",c:1,b:"Vestígios antes ocultos estão acessíveis. As inscrições são antigas.",o:["ancient","hidden"]},{n:"Atalho descoberto",c:3,b:"Uma nova passagem atravessa terreno acidentado e uma estrutura frágil.",o:["terrain","unstable"]},{n:"Rastro secundário",c:0,b:"Vestígios discretos levam a uma fauna arisca.",o:["hidden","wild"]}],hm=[{n:"Grande levantamento",c:0,b:"Região extensa com vestígios dispersos, acessos verticais e caminhos instáveis.",o:["hidden","terrain","height","unstable"]},{n:"Mistério das inscrições",c:1,b:"Inscrições antigas, materiais incomuns e mecanismos delicados se repetem no complexo.",o:["ancient","rare","device","ancient"]},{n:"Coração do Atlas",c:2,b:"Um tesouro soterrado exige cruzar uma estrutura instável e operar mecanismos delicados.",o:["buried","unstable","device","rare"]},{n:"Despertar do Vale",c:3,b:"Travessias inundadas conectam estruturas frágeis e mecanismos antigos.",o:["water","unstable","device","ancient"]}],fm=[{n:"Pioneirismo",d:"Descobrir antes dos rivais.",r:["scout","raven","compass","drone"],p:"first"},{n:"Mecanismos",d:"Combinações de técnica e automação.",r:["engineer","automaton","mole","lens"],p:"tech"},{n:"Conhecimento solar",d:"Coleção e valor arqueológico.",r:["scholar","crystal","archivist","lantern"],p:"lore"},{n:"Trilhas vivas",d:"Exploração natural, segurança e terreno.",r:["naturalist","climber","medic","rope"],p:"safe"},{n:"Segunda onda",d:"Aproveitar oportunidades deixadas por outros.",r:["fox","lantern","lens","drone"],p:"follow"},{n:"Operação paralela",d:"Sinergias entre missões simultâneas.",r:["compass","archivist","automaton","raven"],p:"parallel"}],Fc={first:"Primeiras descobertas: +15% valor.",tech:"Missões de Transformação: −10% tempo.",lore:"Conhecimento: +15% valor.",safe:"Recuperação por ferimento: −20%.",follow:"Desdobramentos: +20% valor.",parallel:"Cada conclusão acelera outras missões em 1s."},eo=[{id:"solo",n:"Paradoxo da solidão",d:"Uma equipe de um recurso ativa suas habilidades ×3; +35% qualidade."},{id:"hour",n:"Ampulheta invertida",d:"Missões concluídas em até 12s não exigem recuperação."},{id:"right",n:"Direito de passagem",d:"Perder uma corrida revela uma oportunidade exclusiva próxima."},{id:"ghost",n:"Acampamento fantasma",d:"Mudanças levam metade do tempo; alcance anterior persiste 35s."},{id:"fractal",n:"Fractal",d:"Se sua missão gera um desdobramento, gera um segundo."},{id:"sacrifice",n:"Sacrifício produtivo",d:"Ferimentos aceleram todas as outras missões em 5s."},{id:"bridge",n:"Convergência",d:"Cada 2 sigilos iguais concede +10% valor às equipes que os usam."},{id:"surge",n:"Corrente de descobertas",d:"Cada vitória sua acelera outras missões em 2s."}],$u={scout:'<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.3 5.3-5.3 2.3 2.3-5.3z" fill="currentColor"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>',scholar:'<path d="M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 0-4-2-9 0zM12 6v14M6 9l3 1m-3 3 3 1m6-4 3-1m-3 5 3-1"/>',engineer:'<path d="m4 20 9-9m-2-7 4 4 4-1 1-4q4 5 0 9l-4 1-9 9q-3 2-5-1-1-2 2-4"/>',climber:'<path d="M2 20 10 5l4 7 3-5 5 13ZM7 11l3 2 2-3m-5 10 4-6 3 6"/>',naturalist:'<path d="M4 20C1 7 12 3 21 3c0 10-6 17-15 15m-2 3L16 9M9 16l-1-5m4 2 5-1"/>',rope:'<ellipse cx="12" cy="12" rx="8" ry="9"/><ellipse cx="12" cy="12" rx="5" ry="6"/><ellipse cx="12" cy="12" rx="2" ry="3"/><path d="M18 17q5 4 0 5"/>',automaton:'<rect x="4" y="6" width="16" height="13" rx="3"/><path d="M12 6V2m-2 0h4M1 10v6m22-6v6M8 15h8M8 10h.1m7.9 0h.1"/><circle cx="8" cy="10" r="1"/><circle cx="16" cy="10" r="1"/>',raven:'<path d="M2 17 8 9l6-5 5 2 3 4-6 1-3 6-7 1-3 4m5-12 5 4-4 3m8-10h1"/>',lens:'<circle cx="10" cy="10" r="7"/><circle cx="10" cy="10" r="4"/><path d="m15 15 6 6-2 2-6-6M8 8l3-2"/>',crystal:'<path d="m12 2 8 6-2 9-6 5-6-5-2-9zM4 8l8 4 8-4m-8-6v10l-6 5m6-5 6 5m-6-5v10"/>',medic:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',mole:'<path d="m3 6 17 15M2 9q3-6 9-7 7 0 11 5-7-2-12 4M16 15l-3 3"/>',fox:'<path d="m3 3 7 5h4l7-5-2 13-7 6-7-6zm2 13 7 2 7-2M8 12h.1m7.9 0h.1"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18m-15-6 12 12m0-12L6 18"/><circle cx="12" cy="12" r="2" fill="currentColor"/>',salve:'<path d="M9 3h6v4l3 4v9q-6 3-12 0v-9l3-4zm0 4h6m-9 6h12M12 15v4m-2-2h4"/>',drone:'<path d="M2 10h20l-5 7H7zM8 10l1-5h6l1 5M6 19l-2 2m14-2 2 2m-8-2v3"/>',archivist:'<path d="M3 3h5v18H3zM9 4h5v17H9zm6 1 4-1 4 16-4 1zM4 7h3m3 1h3m4 1 3-1"/>',lantern:'<path d="M9 2h6l3 5-2 3 3 9-2 3H7l-2-3 3-9-2-3zm-3 5h12M8 10h8M6 19h12M12 12l-2 5h4z"/>',discovery:'<path d="M12 2v20M2 12h20m-17-7 14 14m0-14L5 19"/><circle cx="12" cy="12" r="6"/>',knowledge:'<path d="M3 4h14a3 3 0 0 1 3 3v13H6a3 3 0 0 1-3-3zm3 12h14M7 8h9m-9 4h6"/>',artifact:'<path d="m3 8 5-5h8l5 5-9 13zM3 8h18M8 3l4 18 4-18"/>',change:'<path d="M4 10a8 8 0 0 1 14-5l3 3m0-5v5h-5M20 14a8 8 0 0 1-14 5l-3-3m0 5v-5h5"/>',camp:'<path d="M2 21 12 3l10 18zM7 21l5-9 5 9M12 3V1l6 2-6 2"/>',shield:'<path d="m12 2 9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6zM12 6v11"/>',eye:'<path d="M2 12q10-14 20 0-10 14-20 0z"/><circle cx="12" cy="12" r="3"/>',star:'<path d="m12 1 3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>',mob:'<path d="m4 6 6 6-6 6m8-12 6 6-6 6"/>',know:'<path d="M7 4h11v13a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2v-1h10v1a2 2 0 0 0 2 2M7 4a2 2 0 0 0-2 2v11M10 8h5m-5 4h5"/>',gear:'<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.2 2.2m8.4 8.4 2.2 2.2m0-12.8-2.2 2.2m-8.4 8.4-2.2 2.2"/>',bolt:'<path d="M13 2 5 13h6l-1 9 9-12h-6z"/>',pause:'<path d="M8 5v14m8-14v14"/>',play:'<path d="M7 4v16l13-8z"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7m0 3v.1"/>',restart:'<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/>',sound:'<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6m2.5-9a8 8 0 0 1 0 12"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6m0-6-5 6"/>',panel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',data:'<path d="M4 20V10m6 10V4m6 16v-7m4 7H2"/>',gift:'<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12M12 9c-5 0-6-6-2-5 2 .5 2 5 2 5zm0 0c5 0 6-6 2-5-2 .5-2 5-2 5z"/>',hourglass:'<path d="M6 3h12M6 21h12M7 3c0 5 10 7 10 9s-10 4-10 9M17 3c0 5-10 7-10 9s10 4 10 9"/>',flag:'<path d="M5 21V4m0 1h12l-3 4 3 4H5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-9v.1"/>',check:'<path d="m5 12 5 5 9-10"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2"/>'},Zu={scout:"Lê as marcas da terra como quem lê uma carta. Nunca volta pelo mesmo caminho.",scholar:"Carrega mais perguntas do que livros. Uma inscrição esquecida vale uma noite sem dormir.",engineer:"Onde os outros veem ferrugem, enxerga uma máquina à espera de uma segunda chance.",climber:"Aprendeu a confiar nos dedos e na pedra antes de confiar em mapas.",naturalist:"Reconhece a presença de uma criatura pelo silêncio que ela deixa na mata.",rope:"Trançado para resistir a chuva e rocha. Já trouxe mais de um explorador de volta ao acampamento.",automaton:"Seu mecanismo é antigo; a origem, desconhecida. Continua trabalhando quando todos precisam descansar.",raven:"Atrai-se por objetos brilhantes e caminhos que ninguém ainda percorreu.",lens:"Uma pequena falha no vidro revela detalhes invisíveis a olho nu.",crystal:"Aquece suavemente quando alguém tenta decifrar inscrições antigas.",medic:"Conhece as ervas da trilha e sabe quando uma expedição precisa voltar para casa.",mole:"Feito para abrir passagem onde a pedra parece não ceder. Seu ruído ecoa por longos corredores.",fox:"Segue rastros abandonados por outras expedições. Raramente retorna sem encontrar algo.",compass:"A agulha hesita diante de lugares que ainda não constam de nenhum atlas.",salve:"Uma mistura de resinas e folhas aromáticas. Cada frasco guarda apenas uma aplicação.",drone:"Paira acima dos caminhos, silenciosa como uma sombra em movimento.",archivist:"Organiza fragmentos de histórias até que um mapa maior comece a aparecer.",lantern:"Sua chama revela marcas que passam despercebidas à luz do dia."};function Pi(i,e){return i.end<=i.start?+(e>=i.end):yn((e-i.start)/(i.end-i.start),0,1)}var Ws={league:["Iara · cartógrafa","Caminhos equilibrados e equipe completa."],ranger:["Nilo · guia","Viagens 35% mais curtas. Missões de conhecimento rendem 20% menos."],curator:["Celina · curadora","Ruínas rendem 45% mais. A mudança de acampamento demora 25% a mais."]};function pm(i,e){let t=[];for(let s=0;s<6;s++)for(let r=0;r<9;r++){let o=e==="delta"&&(r===4||s===4)&&r!==2?"water":e==="serra"&&s===1&&r!==2||r>=6&&s<3?"mountain":r<=2&&s<=2?"forest":s===3&&r>=2&&r<=6?"water":(r+s)%5===0||i()<.18?"ruin":i()<.3?"forest":"plain";t.push({id:t.length,x:r,y:s,terrain:o,known:!1,trans:0,visits:0,depletedUntil:0,campable:o!=="water",rich:1,base:1})}let n=[{x:3.4+i()*1.6,y:2+i()*1.2},{x:i()*8,y:i()*5},{x:i()*8,y:i()*5}];for(let s of t)s.rich=yn(.55+n.reduce((r,o)=>r+.75*Math.exp(-((s.x-o.x)**2+(s.y-o.y)**2)/3.2),0)+(s.terrain==="ruin"?.15:0),.5,1.6);for(let s of t)s.base=s.rich;return t}function mm(i,e){return{cfg:i,journey:!e&&!i.daily&&!i.classic?{version:2,fields:[]}:void 0,works:{bridge:null,tower:null,port:null,station:null,pass:null},outposts:[],landmarks:[],hazards:{},innovations:0,control:{},districtResults:[],discoveries:[],survey:{},feedback:"",scripted:e,seed:i.seed>>>0,initialSeed:i.seed,t:0,op:1,ot:0,phase:"ready",mapVer:0,nodes:[],pool:[],missions:[],jobs:[],logs:[],claims:[],factions:[{n:"Você",full:"Liga do Horizonte",camp:20,points:[0,0,0,0],wins:0},{n:"Âmbar",full:"Companhia Âmbar",camp:16,points:[0,0,0,0],wins:0,style:0,next:3},{n:"Índigo",full:"Círculo Índigo",camp:42,points:[0,0,0,0],wins:0,style:1,next:5}],campMove:null,oldCamp:null,treas:[],pass:[],nextSpawn:2.5,herald:null,bossSpawned:!1,alertAt:null,bossEnd:null,warned:!1,fieldFindOp:0,lastSend:0,opStartSent:0,opStartScore:0,lastSample:0,stats:{best:null,uses:{},racesWon:0,racesLost:0},metrics:{sent:0,won:0,loss:0,partial:0,injured:0,expired:0,followups:0,relocations:0,synergies:0,solo:0,slots:0,reinforced:0,recalled:0,decisionTimes:[],idle:0,active:0,attention:0,opStats:[],history:[],samples:[],choices:0,rewards:0,competition:0,quality:0,waited:0}}}var A,kc=null,tn=null,nn=!1,vs=1,yt=null;function gm(i=()=>{}){let e={beep(y){},notice(y){},reward(y){},clearFeedback(){},render(){},centerMap(){},showEnd(){},showDraft(){},hideModal(){}};function t(y){Object.assign(e,y)}let n=y=>{d=y,i()},s=y=>{m=y,i()},r=y=>{f=y,i()},o=y=>{u=y,i()},a,l=0,c={mission:null,chosen:[],claim:null,profile:null,moving:!1,panel:!1,legend:!1},d=null,f=!1,u=1,h=null,m=null;function M(){return a.seed=qu(a.seed),a.seed/4294967296}let g=y=>y[Math.floor(M()*y.length)];function p(y,C){let B=y.map(C),ee=B.reduce((fe,be)=>fe+be,0),G=M()*ee;for(let fe=0;fe<y.length;fe++)if(G-=B[fe],G<=0)return y[fe];return y[y.length-1]}function T(y){y=[...y];for(let C=y.length-1;C>0;C--){let B=Math.floor(M()*(C+1));[y[C],y[B]]=[y[B],y[C]]}return y}let I=()=>++l,_=(y,C)=>Math.hypot(y.x-C.x,y.y-C.y),E=y=>a.nodes[y],R=y=>y.points.reduce((C,B)=>C+B,0),v=y=>1+a.factions.filter(C=>R(C)>R(a.factions[y])).length,S=y=>a.treas.includes(y),O=y=>a.pass.filter(C=>C===y).length,D=()=>a.pool.reduce((y,C)=>(y[C.s]=(y[C.s]||0)+1,y),{}),U=y=>a.pool.find(C=>C.uid===y),V=y=>a.missions.find(C=>C.id===y),Z=()=>a.missions.filter(y=>!y.closed),P=()=>Z().filter(y=>y.exclusive===null||y.exclusive===0),W=y=>a.factions.some(C=>C.camp===y||C.move&&C.move.id===y)||a.campMove&&a.campMove.id===y,J=(y,C)=>y.a[C]*(y.rank===1?1:1.8+(y.rank-2)*.5),K=y=>y.rich>=1.35?2:y.rich>=1.12?1:0,oe=()=>Math.min(a.cfg.duration,a.bossEnd??1/0),$=()=>!!a&&a.phase==="play"&&!f&&!d&&!a.campMove;function le(y){return{..._n[y],a:[..._n[y].a],id:y,uid:I(),rank:1,status:"free",until:0,job:null,phaseStart:0,phaseTotal:0}}function he(y,C=!1){Kt.stop(),e.clearFeedback(),m=null,l=0,f=!1,u=1,h=null,Object.assign(c,{mission:null,chosen:[],claim:null,profile:null,moving:!1,panel:!1}),a=mm(y,C),i(),a.nodes=pm(M,C||y.daily||y.classic?void 0:y.landscape);for(let B of a.factions){let ee=E(B.camp);ee.campable||(ee.terrain="plain",ee.campable=!0)}if(a.pool=["scout","scholar","engineer","climber","naturalist","rope"].map(le),Ee(20,a.journey&&y.focus==="survey"?3.3:2.5),!C){for(let B=0;B<3;B++)te({near:20,radius:et.reach[0]});for(let B=0;B<5;B++)te();y.classic||vt(),Ke(),ue("Expedição iniciada. Escolha um sinal no atlas e envie até 3 recursos.","mint")}}function Ee(y,C=1.55){for(let B of a.nodes)_(E(y),B)<=C&&(B.known=!0);a.mapVer++}function Fe(){return!a.cfg.classic&&!a.scripted}let ae=["Bosques","Baixada","Cordilheira"],Ce=180,Ue=y=>Math.floor(y.x/3);function je(y){let C=Math.max(...y);return C>=2&&y.filter(B=>B===C).length===1?y.indexOf(C):-1}function Pe(y){return Ce*(a.cfg.daily&&a.initialSeed%ae.length===y?2:1)}function Ge(){return ae.map((y,C)=>{let B=[0,0,0];for(let ee of a.nodes)Ue(ee)===C&&a.control[ee.id]!==void 0&&B[a.control[ee.id]]++;return{name:y,owner:je(B),count:B,prize:Pe(C)}})}function bt(y,C=Ge()){let{owner:B,count:ee,prize:G}=C[Ue(E(y))],fe=a.control[y],be=ee.slice();return fe!==void 0&&be[fe]--,be[0]++,{from:B,to:je(be),prize:G}}function Je(){let y=[];for(let{name:B,owner:ee,prize:G}of Ge())ee<0||(a.factions[ee].points[0]+=G,y.push(B+" · "+a.factions[ee].n+" +"+G));let C=y.length?y.join(" / "):"Nenhuma maioria";a.districtResults.push(C),ue("Influência · "+C,"gold")}function vt(){let y=a.cfg.landscape==="delta"?["port","station"]:a.cfg.landscape==="serra"?["pass","tower"]:["bridge","tower"];for(let C of y){let B=E(a.factions[0].camp),ee=x=>C==="bridge"||C==="port"?x.x+(x.terrain==="water"?3:0):6-x.y+(x.terrain==="ruin"?2:0),G=Se(B,et.reach[0]).filter(x=>x.known).sort((x,N)=>ee(N)-ee(x))[0];if(!G)continue;let fe=te({node:G.id,force:!0,exclusive:0});if(!fe)continue;let be=C==="bridge"||C==="pass"||C==="port";Object.assign(fe,{project:C,n:{bridge:"Ponte de Nacre",tower:"Observatório das Marés",port:"Porto Fluvial",station:"Estação de Pesquisa",pass:"Passagem das Agulhas"}[C],c:be?3:1,desc:C==="port"?"A Liga ganha um posto de alcance 2,6 aqui. Substitui a estação de pesquisa.":C==="station"?"Missões de conhecimento rendem mais 25% à Liga. Substitui o porto.":C==="pass"?"A Liga cruza as montanhas em metade do tempo, com duas casas extras de alcance. Substitui o observatório.":be?"Uma obra por campanha. Travessia pública · até 2 casas da ponte, todos viajam mais rápido e ganham alcance.":"Uma obra por campanha. Veja os próximos grandes objetivos 14s antes dos rivais para reposicionar a equipe.",base:17,points:85,expires:a.t+a.cfg.duration,canFollow:!1,reward:!1,o:[{k:"device",req:5},{k:be?"terrain":"ancient",req:5}]})}}function $e(){return a.cfg.landscape??"vale"}function Ke(){let y=a.journey;if(!y||y.fields.length>=2||y.fields.length>=a.op)return;let C={delta:"water",serra:"mountain",vale:"ruin"}[$e()],B=E(a.factions[0].camp),ee=a.nodes.filter(be=>be.known&&!W(be.id)&&!y.fields.some(x=>x.site===be.id)&&!Object.values(a.works).includes(be.id)&&!Z().some(x=>x.project&&x.node===be.id)),G=be=>_(be,B)+(be.terrain===C?0:3)+(Z().some(x=>x.node===be.id)?4:0),fe=ee.sort((be,x)=>G(be)-G(x))[0];fe&&y.fields.push({site:fe.id,choice:null,worker:null,start:0,end:0,complete:!1,rivals:0,saved:0,benefitUsed:0})}function Tt(){return(a.journey?.fields??[]).map((y,C)=>{let B=Yi[$e()][C],ee=B.branches.map(G=>({...G,worker:G.roles.flatMap(fe=>a.pool.filter(be=>be.id===fe&&be.status==="free"))[0],roles:G.roles.map(fe=>_n[fe].n).join(" / ")}));return{...y,travel:ut(E(y.site),0),index:C,title:B.title,place:B.place,options:ee,selected:y.choice===null?null:B.branches[y.choice],weather:ps($e(),a.t),active:C===a.op-1&&y.choice===null}})}function ie(y){let C=a.journey?.fields[a.op-1];if(!C||C.choice!==null||!(y===0||y===1)||!$())return!1;let B=Tt()[a.op-1].options[y],ee=B.worker;return!ee||a.cfg.ops===a.op&&a.ot+B.seconds>oe()?!1:(Kt.action("fieldwork",y),C.choice=y,C.worker=ee.uid,C.start=a.t,C.end=a.t+B.seconds,ge(ee,B.seconds,!1),c.chosen=c.chosen.filter(G=>G!==ee.uid),a.mapVer++,ue(B.title+" · "+ee.n+" · "+Et(B.seconds),"gold",C.site),on(),!0)}function Ye(y){let C=a.journey?.fields[y];if(C?.complete&&C.choice!==null)return Yi[$e()][y].branches[C.choice].benefit}function Ze(){a.journey?.fields.forEach((y,C)=>{if(y.complete||y.choice===null||y.end>a.t)return;let B=Yi[$e()][C].branches[y.choice];if(y.complete=!0,a.mapVer++,B.benefit==="survey"&&(Ee(y.site,3),a.factions[0].points[0]+=45),B.benefit==="archive"){let ee=Se(E(y.site),10).filter(fe=>fe.id!==a.herald?.node).sort((fe,be)=>_(fe,E(y.site))-_(be,E(y.site)))[0],G=ee&&te({node:ee.id,template:Oc[1],exclusive:0,follow:!0,force:!0});G?(Ee(ee.id,1.5),G.n="Arquivo da Liga · "+G.n,G.desc="Pesquisa exclusiva · +50% de prestígio. "+G.desc,G.c=1,G.archive=!0,G.expires=a.t+65):(a.factions[0].points[1]+=80,ue("Arquivo recuperado · +80 de conhecimento","gold",y.site))}a.landmarks.push(B.title),ue(B.title+" · "+B.effect,"mint",y.site),we(y.site,B.title,"mint"),e.render()})}function at(y,C){let B=a.journey?.fields[0];return!B||Ye(0)!=="cross"||!ps($e(),a.t).open?1:_(y,E(B.site))<=2.6?.35:1}function gt(y,C){let B=a.journey?.fields[0],ee=E(y.node);!B||at(ee,C)===1||(C?B.rivals++:(B.benefitUsed++,B.saved+=ut(ee,C)*(1/.35-1)))}function lt(y){return a.works.bridge!==null&&_(E(a.works.bridge),y)<=2.05}function wt(y,C=0){return Math.max(et.reach[C],y.boss?et.bossReach:0)+(lt(E(y.node))?1.6:0)+(C===0&&a.works.pass!=null&&E(y.node).terrain==="mountain"?2:0)}function ut(y,C){return _(y,E(a.factions[C].camp))*et.travel*at(y,C)*(lt(y)?.35:1)*(C===0&&a.works.pass!=null&&y.terrain==="mountain"?.5:1)*(C===0&&a.cfg.leader==="ranger"?.65:1)}function F(y,C=0,B=!1){if(y.exclusive!==null&&y.exclusive!==C||C===0&&a.campMove&&!B)return!1;let ee=E(y.node);return _(ee,E(a.factions[C].camp))<=wt(y,C)||C===0&&!!y.archive||C===0&&Ye(1)==="signal"&&_(ee,E(a.journey.fields[1].site))<=2||C===0&&a.works.port!=null&&_(ee,E(a.works.port))<=2.6||C===0&&a.outposts.some(fe=>_(ee,E(fe))<=1.5)||C===0&&!!a.oldCamp&&a.oldCamp.until>a.t&&_(ee,E(a.oldCamp.id))<=et.reach[0]}let _e=()=>P().filter(y=>E(y.node).known&&F(y)&&!y.jobs.some(C=>C.f===0));function ue(y,C="",B=null){let ee={id:I(),t:a.t,msg:y,type:C,node:B};a.logs.unshift(ee),e.notice(ee),a.logs.length>150&&a.logs.pop(),a.metrics.history.push({t:Math.round(a.t*10)/10,op:a.op,event:y,type:C})}function we(y,C,B){e.reward({id:I(),node:y,text:C,type:B})}function te(y={}){let C=new Set(Z().map(x=>x.node)),B=a.nodes.filter(x=>!C.has(x.id)&&!W(x.id)&&(y.force||x.depletedUntil<=a.t)&&(y.boss||!a.herald||a.herald.node!==x.id));if(y.node!==void 0?B=B.filter(x=>x.id===y.node):y.near!==void 0&&(B=B.filter(x=>_(x,E(y.near))<=y.radius)),!B.length)return null;let ee=y.node!==void 0?B[0]:p(B,x=>x.rich*x.rich),G=ju.filter(x=>x.ter.includes(ee.terrain)),fe=y.template||g(G.length?G:ju),be={id:I(),node:ee.id,n:fe.n,c:fe.c,desc:fe.b,o:fe.o.map((x,N)=>({k:x,req:Math.max(2,Math.round((y.boss?5.5:3.1)+a.op*.47+M()*2+(N===0?.5:0)))})),base:y.boss?27+a.op*2:10+M()*10+a.op*.9,points:y.boss?(Fe()?305:180)+a.op*25:Math.round((30+M()*16+a.op*6)*(.7+.45*ee.rich)),created:a.t,expires:a.t+(y.boss?et.bossLife:et.life[0]+M()*et.life[1])+Math.floor((D().moon||0)/2)*et.moonLife,jobs:[],boss:!!y.boss,follow:!!y.follow,exclusive:y.exclusive??null,canFollow:!y.follow&&!y.boss&&M()<.55,reward:!!y.boss,closed:!1,slots:y.boss?4:3,first:ee.visits===0};return a.missions.push(be),be}function De(){let y=et.bossLead+(a.works.tower===null?0:14),C=E(a.factions[0].camp),B=new Set(Z().map(be=>be.node)),ee=be=>a.factions.slice(1).reduce((x,N)=>x+_(be,E(N.camp)),0)/2,G=a.nodes.filter(be=>!B.has(be.id)&&!W(be.id)).map(be=>({n:be,s:Math.abs(_(be,C)-3.9)+.4*Math.abs(ee(be)-3)+M()*.3})).sort((be,x)=>be.s-x.s);if(!G.length)return;let fe=G[0].n;a.herald={node:fe.id,at:a.ot+y},Ee(fe.id,1.5),ue(`Sinais convergem: um grande objetivo surgirá em ${y}s. Avalie a posição do acampamento.`,"gold",fe.id),e.beep("boss"),a.works.tower===null?Me(fe):a.alertAt=a.herald.at-et.bossLead}function Me(y){for(let C=1;C<3;C++){let B=a.factions[C];if(_(E(B.camp),y)>et.bossReach&&!B.move&&M()<.65){let ee=a.nodes.filter(G=>G.campable&&_(G,y)<=et.bossReach&&_(G,E(B.camp))<=3.4&&!W(G.id)&&G.id!==y.id).sort((G,fe)=>_(G,y)-_(fe,y));ee.length&&(B.move={id:ee[0].id,end:a.t+12})}}}function z(){let y=te({node:a.herald.node,boss:!0,template:g(hm),force:!0});if(a.herald=null,a.bossSpawned=!0,y){if(a.journey&&a.op===a.cfg.ops){y.n=Nc[$e()];let C=Ka[$e()];y.o[0].k=C.key;let B=Tt().filter(ee=>ee.complete).map(ee=>ee.selected.title);y.desc=C.hint+" "+(B.length?B.join(" · ")+" · ":"")+y.desc}E(y.node).known=!0,a.mapVer++,ue(`Grande objetivo: ${y.n} · ${Fn[y.c]}. Vale muito e encerra a operação pouco depois de resolvido.`,"gold",y.node),e.beep("boss")}}function w(y,C){let B=[0,0,0,0,0],ee=C.map(Oe=>Oe.ab),G=[],fe=C.length===1&&S("solo")?3:1;for(let Oe of C)for(let Dt=0;Dt<5;Dt++)B[Dt]+=J(Oe,Dt);let be=C.filter(Oe=>Oe.tag==="Mecânico");ee.includes("mech")&&be.length&&(B[2]+=be.reduce((Oe,Dt)=>Oe+J(Dt,2),0),G.push("Engenheiro + Mecânico")),ee.includes("amplify")&&C.length>1&&(B[1]+=2*(C.length-1),G.push("Amplificação solar"));let x=Oe=>!!a.journey&&C.some(Dt=>Dt.id===Oe&&Dt.specialist),N=a.journey?C.filter(Oe=>Oe.technique).map(Oe=>Xn[Oe.id]):[];N.includes(Xn.scout)&&G.push(Xn.scout.label);let j=a.journey&&y.boss&&a.op===a.cfg.ops,X=y.o.map((Oe,Dt)=>{let Ht=li[Oe.k],fs=j&&Dt===0&&!!Ye(0);fs&&G.push("Rota regional · "+Nc[$e()]);let ri=Oe.k==="ancient"&&x("scholar")||Oe.k==="device"&&x("engineer")||Oe.k==="unstable"&&x("climber"),Un=N.find(It=>It?.obstacle===Oe.k);Un&&!G.includes(Un.label)&&G.push(Un.label);let xt=!!(fs||ri||Un||Ht.skip?.some(It=>ee.includes(It))),Wt=B[Ht.a]+B[Ht.alt]*.38,bn=a.journey&&a.cfg.focus==="science"&&["ancient","hidden","rare"].includes(Oe.k)?B[2]+B[3]*.6:0;return!xt&&bn>Wt&&G.push("Ciência · interpretação por instrumentos"),{k:Oe.k,skip:xt,ratio:xt?1.45:Math.max(Wt,bn)/Oe.req}}),H=X.reduce((Oe,Dt)=>Oe+yn(Dt.ratio,0,1.65),0)/X.length,ye=X.filter(Oe=>Oe.ratio>=.78).length/X.length,Re=yn(H*.72+ye*.28,.12,1.48),Ae=yn(1.38-H*.48,.58,1.45),Te=1;y.first&&ee.includes("pioneer")&&(Ae*=Math.pow(.7,fe),G.push("Pioneirismo")),y.c===1&&ee.includes("lore")&&(Te+=.35*fe,G.push("Erudição")),E(y.node).terrain==="forest"&&ee.includes("nature")&&(Te+=.4*fe,G.push("Naturalista em Bosque")),y.o.some(Oe=>Oe.k==="device")&&ee.includes("precision")&&(Re+=.2*fe,G.push("Precisão")),y.follow&&ee.includes("follow")&&(Te+=.4*fe,G.push("Segunda onda")),X.some(Oe=>Oe.skip)&&G.push("Obstáculo ignorado"),y.first&&(Te+=.15*O("first")),y.c===3&&(Ae*=Math.pow(.9,O("tech"))),y.c===1&&(Te+=.15*O("lore")),y.follow&&(Te+=.2*O("follow"));let ze=D();if(S("bridge"))for(let Oe of new Set(C.map(Dt=>Dt.s)))Te+=Math.floor((ze[Oe]||0)/2)*.1;fe>1&&(Re+=.35,G.push("Paradoxo da solidão"));let Qe=X.filter(Oe=>["unstable","growth","water","height","buried"].includes(Oe.k)).map(Oe=>yn(1-Oe.ratio,0,1)),pt=yn((Qe.length?Qe.reduce((Oe,Dt)=>Oe+Dt,0)/Qe.length*.65:.02)+Math.max(0,.7-ye)*.25-(ee.includes("protect")?.24:0)-(ee.includes("heal")?.35:0),0,.8);(ze.leaf||0)>=2&&C.some(Oe=>Oe.s==="leaf")&&(pt*=.8),Ye(0)==="shelter"&&E(y.node).terrain==="mountain"&&(pt*=.5,G.push("Abrigo de altitude")),at(E(y.node),0)<1&&G.push("Atalho regional · viagem −65%");let ke=pt*.65,ht=C.filter(Oe=>!Vr.includes(Oe.tag)).length,Ct=1-Math.pow(1-ke,ht);ee.includes("salve")&&(Ct=Math.max(0,Ct-ht*ke*Math.pow(1-ke,Math.max(0,ht-1))),ht&&G.push("Unguento de prontidão")),Re=yn(Re,.1,2);let Mt=E(y.node);Fe()&&(a.works.station!=null&&y.c===1&&(Te*=1.25,G.push("Estação de pesquisa · +25%")),a.cfg.focus==="science"&&y.c===1&&(Te*=a.journey?1.08:1.18,G.push(a.journey?"Ciência · +8%":"Ciência · +18%")),a.cfg.focus==="survey"&&!Mt.visits&&(Te*=a.journey?1.06:1.12,G.push(a.journey?"Exploração · +6%":"Exploração · +12%")),a.cfg.focus==="logistics"&&(Ae*=a.journey?.96:.92,G.push(a.journey?"Logística · campo −4% · recolha imediata":"Logística · campo −8%")),a.cfg.leader==="ranger"&&y.c===1&&(Te*=.8),a.cfg.leader==="curator"&&Mt.terrain==="ruin"&&(Te*=1.45),lt(Mt)&&G.push("Travessia pela ponte"),a.hazards[Mt.id]>a.t&&(Ae*=1.35,G.push("Névoa das ruínas · +35% em campo")),y.boss?Te+=.4:a.control[y.node]===0&&!y.follow&&(G.push("Local já controlado · −40%"),Te*=.6),y.follow&&y.c===1&&y.exclusive===0&&(Te+=.5));let Yt=x("scout")&&Mt.visits>0;Yt&&G.push(qn.scout),x("naturalist")&&Mt.terrain==="forest"&&G.push(qn.naturalist),j&&Ye(1)&&(Ae*=.86,G.push("Apoio regional · campo −14%"));let Ve=yn(y.base*Ae+ut(Mt,0)*(Yt?.5:1),4,y.boss?60:42),Qt=Re>=.48&&ye>=.25;return{duration:Ve,q:Re,per:ke,hurt:Ct,value:Te,results:X,sy:G,coverage:ye,ok:Qt,points:Qt?Math.round(y.points*Re*Te):Math.max(1,Math.round(y.points*Re*.18))}}function b(){if(!Fe()||a.phase!=="play")return;let y=_e(),C=a.pool.filter(fe=>fe.status==="free"),B=Ge(),ee=oe()-a.ot,G;for(let fe of y){if(fe.project&&a.jobs.some(ye=>V(ye.m)?.project))continue;let{from:be,to:x,prize:N}=bt(fe.node,B),j=be===x||x>0?0:x===0?N:N/2,X=Math.min(a.op===a.cfg.ops?ee:1/0,...fe.jobs.map(ye=>ye.end-a.t)),H=ye=>{let Re=w(fe,ye);if(!Re.ok||Re.duration>=X)return;let Te=Re.duration<ee?j:0,ze=(Re.points+Te*.55)*(1-Re.hurt*.45)/(12+Re.duration);if(G&&ze<=G.score)return;let Qe=Te?x===0?"pode assumir a maioria":"pode quebrar a maioria rival":fe.boss?"grande objetivo":fe.project?"obra permanente":"bom retorno pelo tempo em campo";G={m:fe,score:ze,reason:Qe}};for(let ye=0;ye<C.length;ye++)if(H([C[ye]]),fe.slots>1)for(let Re=ye+1;Re<C.length;Re++)H([C[ye],C[Re]])}return G}function k(y){if(!Fe()||a.phase!=="play"||!_e().includes(y)||y.jobs.some(fe=>fe.f===0))return;let C=a.pool.filter(fe=>fe.status==="free"),B,ee=Math.min(a.op===a.cfg.ops?oe()-a.ot:1/0,...y.jobs.map(fe=>fe.end-a.t)),G=fe=>{let be=w(y,fe);if(!be.ok||be.duration>=ee)return;let x=be.points*(1-be.hurt*.45)/(be.duration+12)/(1+.12*(fe.length-1));(!B||x>B.score)&&(B={members:fe,forecast:be,score:x})};for(let[fe,be]of C.entries())if(G([be]),y.slots>1)for(let x of C.slice(fe+1))G([be,x]);return B}function de(y,C){y.status="busy",y.job=C.id,y.until=C.end}function re(y){return a.journey?.fields.some(C=>!C.complete&&C.worker===y.uid&&C.end>a.t)}function me(y){y.status="free",y.until=0,y.job=null,y.phaseStart=0,y.phaseTotal=0}function ge(y,C,B){if(C<=.1)return me(y);y.status=B?"hurt":"rest",y.job=null,y.phaseStart=a.t,y.phaseTotal=C,y.until=a.t+C}function se(){let y=V(c.mission);if(!$()||!y||y.closed||!F(y)||y.project&&a.jobs.some(fe=>fe.m!==y.id&&V(fe.m)?.project))return;let C=y.jobs.find(fe=>fe.f===0),B=y.slots-(C?C.rs.length:0),ee=c.chosen.map(U).filter(fe=>!!fe&&fe.status==="free").slice(0,B);if(!ee.length)return;Kt.running&&Kt.action("dispatch",y.id,ee.map(fe=>fe.uid));let G=a.metrics;if(C){let fe=[...C.rs.map(U).filter(N=>N!==void 0),...ee],be=w(y,fe),x=Pi(C,a.t);Object.assign(C,{ev:be,rs:fe.map(N=>N.uid),duration:be.duration,start:a.t-x*be.duration,end:a.t+(1-x)*be.duration}),fe.forEach(N=>de(N,C)),G.reinforced++,ue(`Reforço em ${y.n}: ${ee.map(N=>N.n).join(" + ")}.`,"mint",y.node)}else{let fe=w(y,ee),be={id:I(),m:y.id,f:0,from:a.factions[0].camp,start:a.t,end:a.t+fe.duration,duration:fe.duration,ev:fe,rs:ee.map(x=>x.uid)};y.jobs.push(be),a.jobs.push(be),ee.forEach(x=>de(x,be)),gt(y,0),G.sent++,G.slots+=ee.length,ee.length===1&&G.solo++,fe.sy.length&&G.synergies++,G.decisionTimes.push(Math.round((a.t-y.created)*10)/10),y.jobs.some(x=>x.f!==0)&&G.competition++,a.t-a.lastSend>8&&G.sent>1&&G.waited++,a.lastSend=a.t,ue(`Equipe enviada a ${y.n}: ${ee.map(x=>x.n).join(" + ")}.`,"",y.node)}for(let fe of ee)a.stats.uses[fe.id]=(a.stats.uses[fe.id]||0)+1;e.beep("send"),c.chosen=[],c.mission=null,on()}function ce(){let y=V(c.mission),C=y&&y.jobs.find(B=>B.f===0);!C||a.phase!=="play"||f||d||(Kt.action("recall",C.m),a.jobs=a.jobs.filter(B=>B!==C),y.jobs=y.jobs.filter(B=>B!==C),L(C,"recall",y),a.metrics.recalled++,ue(`Equipe recolhida de ${y.n}. O local continua aberto.`,"",y.node),c.chosen=[],on())}function q(y,C){if(!(y<=0)){for(let B of a.jobs)if(B.f===0&&B.id!==C){B.end=Math.max(a.t+.2,B.end-y);for(let ee of B.rs){let G=U(ee);G&&(G.until=B.end)}}}}function L(y,C,B){if(y.f!==0)return;let ee=y.rs.map(U).filter(j=>j!==void 0),G=D(),fe=S("hour")&&a.t-y.start<=12,be=ee.some(j=>j.ab==="heal"),x=[],N=C==="done"?ee.find(j=>j.ab==="salve"):null;for(let j of ee){if(!a.pool.includes(j))continue;let X=C==="done"&&!Vr.includes(j.tag)&&"per"in y.ev&&M()<y.ev.per;X&&N&&(X=!1,a.pool=a.pool.filter(ye=>ye!==N),ue(`Unguento usado: ${j.n} escapou de um ferimento.`,"gold",B.node),N=null);let H=j.ab==="tireless"||j.ab==="salve"?0:C==="recall"?et.recallRest:fe?0:(et.recovery[0]+M()*et.recovery[1])*(C==="lost"?.5:1);(G.sun||0)>=2&&j.s==="sun"&&(H*=.7),be&&(H*=.65),(G.leaf||0)>=4&&j.s==="leaf"&&(H*=.8),X&&(H+=(et.injury[0]+M()*et.injury[1])*Math.pow(.8,O("safe")),x.push(j),a.metrics.injured++),Ye(1)==="supply"&&(H*=.65),a.journey&&C==="recall"&&a.cfg.focus==="logistics"&&(H=0),a.journey&&E(B.node).terrain==="forest"&&ee.some(ye=>ye.id==="naturalist"&&ye.specialist)&&!X&&(H*=.5),ge(j,H,X)}x.length&&(ue(`Ferimento em ${B.n}: ${x.map(j=>`${j.n} (volta em ${Et(j.until-a.t)})`).join(", ")}.`,"rose",B.node),we(B.node,"✚ "+x.map(j=>j.n).join(", "),"rose"),e.beep("hurt"),S("sacrifice")&&q(5*x.length,y.id))}function ne(y){a.claims.push({id:I(),node:y.node,title:y.boss?"Recompensa do grande objetivo":"Achado de campo",from:y.n,options:[{type:"points",n:"Registrar descoberta",d:"+25 de prestígio em "+Fn[y.c],c:y.c},{type:"supply",n:"Usar suprimentos",d:"Todos os recursos em recuperação voltam agora."},{type:"buff",n:"Guardar impulso",d:"Suas missões em andamento aceleram 4s."}]}),ue(`Achado em ${y.n}: escolha a recompensa no marcador dourado.`,"gold",y.node)}function Y(y,C){let B=a.claims.find(G=>G.id===y),ee=B&&B.options[C];if(ee){if(Kt.action("claim",y,C),ee.type==="points"&&(a.factions[0].points[ee.c]+=25),ee.type==="supply")for(let G of a.pool)!re(G)&&(G.status==="rest"||G.status==="hurt")&&me(G);ee.type==="buff"&&q(4),a.metrics.choices++,a.claims=a.claims.filter(G=>G!==B),c.claim===y&&(c.claim=null),ue("Recompensa: "+ee.n+".","gold"),e.beep("win"),on()}}function pe(){if(a.fieldFindOp!==a.op&&M()<.035&&a.pool.length<16){let y=g(["lens","rope","lantern","salve"]);a.pool.push(le(y)),a.fieldFindOp=a.op,a.metrics.rewards++,ue(`Achado de campo: ${_n[y].n} entrou na expedição.`,"gold")}else if(M()<.1){let y=a.pool.filter(C=>C.status==="rest"&&!re(C)).sort((C,B)=>B.until-C.until)[0];y?(me(y),ue(`Suprimentos encontrados: ${y.n} volta à ação.`,"mint")):a.pool.filter(C=>C.tag==="Consumível").length<2&&(a.pool.push(le("salve")),a.metrics.rewards++,ue("Achado de campo: Unguento entrou na expedição.","gold"))}}function ve(y){let C=V(y.m);if(!C||C.closed)return;let B=a.factions[y.f],ee=y.ev,G=y.f===0,fe=E(C.node);if(a.jobs=a.jobs.filter(x=>x!==y),C.jobs=C.jobs.filter(x=>x!==y),G&&"results"in ee&&!ee.ok){B.points[C.c]+=ee.points,a.metrics.partial++,a.metrics.quality+=ee.q;let x=ee.results.filter(N=>N.ratio<.78).map(N=>li[N.k].text).join(", ");we(C.node,`+${ee.points} parcial`,"rose"),ue(`Resultado parcial em ${C.n}: +${ee.points}. Faltou resolver: ${x}. O local continua aberto.`,"rose",C.node),e.beep("lose"),L(y,"done",C);return}C.closed=!0,C.winner=y.f,fe.visits++,fe.rich=Math.max(et.minRich,fe.rich-et.depletion),fe.visits%2===0&&(fe.depletedUntil=a.t+75),a.mapVer++;let be=G&&"points"in ee?ee.points:Math.round(C.points*ee.q);if(B.points[C.c]+=be,!G&&Fe()&&(C.boss||C.c===B.style)&&(B.points[C.c]+=Math.round(be*(C.boss?.65:.32))),B.wins++,Fe()&&(a.control[C.node]=y.f,G&&!a.discoveries.includes(C.n)&&a.discoveries.push(C.n)),G&&C.project){a.works[C.project]=C.node,a.landmarks.push(C.n);for(let x of Z())x.project&&(x.closed=!0);Ee(C.node,2.6),ue(C.n+" restaurado · "+{bridge:"travessia aberta para todos",tower:"previsão antecipada dos grandes objetivos",port:"novo ponto de alcance",station:"bônus de pesquisa ativo",pass:"atalho pelas montanhas"}[C.project],"gold",C.node)}if(Fe()&&fe.terrain==="ruin"&&!C.project){for(let x of a.nodes)_(fe,x)<=1.5&&(a.hazards[x.id]=a.t+32);fe.known&&ue("Névoa ancestral nas ruínas · trabalho 35% mais lento por 32s.","rose",fe.id)}if(Fe()&&G&&C.c===1&&!C.follow&&!C.project&&!C.boss&&(a.innovations++,Be(C,0,!1,!0)),G){let x=C.jobs.filter(H=>H.f!==0),N=y.rs.map(U).filter(H=>H!==void 0),j=ee.q>=1.2;if(Fe())for(let H of N)H.discoveries=(H.discoveries??0)+1;a.metrics.won++,a.metrics.quality+=ee.q,x.length&&a.stats.racesWon++,(!a.stats.best||be>a.stats.best.points)&&(a.stats.best={n:C.n,points:be}),we(C.node,"+"+be,j?"gold":"mint"),ue(`${j?"Descoberta excepcional":"Concluída"}: ${C.n} · +${be} em ${Fn[C.c]}${x.length?" · corrida vencida contra "+x.map(H=>a.factions[H.f].n).join(" e "):""}.`,j?"gold":"mint",C.node),e.beep(j?"great":"win"),L(y,"done",C),Ee(C.node,a.journey&&N.some(H=>H.id==="scout"&&H.technique)?3:N.some(H=>H.ab==="reveal")?2.1:1.35);let X=O("parallel")+(S("surge")?2:0);C.c===0&&a.pool.some(H=>H.ab==="global")&&(X+=2),C.c===1&&a.pool.some(H=>H.ab==="chain")&&(X+=2),(D().sun||0)>=4&&N.some(H=>H.s==="sun")&&(X+=2),q(X,y.id),a.scripted||pe(),(C.reward||!a.scripted&&M()<.105)&&a.claims.length<4&&ne(C)}else fe.known&&ue(`${B.n} concluiu ${C.n}.`,ms[y.f],C.node);for(let x of C.jobs){if(a.jobs=a.jobs.filter(j=>j!==x),x.f!==0)continue;let N=Math.round(C.points*.1*yn((a.t-x.start)/x.duration,.2,1));a.factions[0].points[C.c]+=N,a.metrics.loss++,a.stats.racesLost++,we(C.node,`+${N} reconhecimento`,"rose"),ue(`Corrida perdida: ${B.n} concluiu ${C.n} primeiro. +${N} por reconhecimento.`,"rose",C.node),e.beep("lose"),L(x,"lost",C),S("right")&&!a.scripted&&Be(C,0)}C.jobs=[],!a.scripted&&!C.project&&(C.canFollow||C.boss||G&&ee.q>1.3&&M()<.35)&&(Be(C,null),G&&S("fractal")&&Be(C,null,!0)),C.boss&&(a.bossEnd=Math.min(a.cfg.duration,a.ot+et.finalPhase),ue(`Grande objetivo resolvido por ${B.n}. Fase final: a operação encerra em ${Et(a.bossEnd-a.ot)}.`,"gold",C.node),e.beep("boss")),c.mission===C.id&&(c.mission=null,c.chosen=[])}let Se=(y,C)=>a.nodes.filter(B=>_(y,B)<=C&&!Z().some(ee=>ee.node===B.id)&&!W(B.id));function Be(y,C=null,B=!1,ee=!1){let G=E(y.node);G.trans++;let fe=G.id;if(B||Z().some(x=>x.node===fe)){let x=Se(G,1.6).filter(N=>N.id!==G.id);if(!x.length)return;fe=g(x).id}let be=te({node:fe,template:g(Oc),follow:!0,exclusive:C,force:!0});if(be&&(ee&&(be.c=1,be.n="Arquivo da Liga · "+be.n,be.desc="Pesquisa exclusiva · +50% de prestígio. "+be.desc),a.metrics.followups++,(G.known||C===0)&&(E(fe).known=!0,a.mapVer++,ue(`Desdobramento: ${be.n}${C===0?" (exclusivo seu)":""}.`,"sky",fe)),y.c===3)){Ee(fe,1.5);let x=Se(E(fe),1.5);x.length&&M()<.6&&te({node:g(x).id,force:!0})}}let He=y=>(a.cfg.leader==="curator"?1.25:1)*(7+_(y,E(a.factions[0].camp))*3)*(S("ghost")?.5:1);function xe(y){let C=_(y,E(a.factions[0].camp));return y.known&&y.campable&&C>=.5&&C<=et.moveRange&&!W(y.id)&&!Z().some(B=>B.node===y.id)&&!(a.herald&&a.herald.node===y.id)}function We(y){let C=E(y);if(!a||a.phase!=="play"||f||a.campMove||!c.moving||!xe(C))return;let B=a.factions[0].camp,ee=He(C);Kt.action("camp",y),a.campMove={id:y,old:B,start:a.t,end:a.t+ee},a.metrics.relocations++,S("ghost")&&(a.oldCamp={id:B,until:a.t+ee+35}),Object.assign(c,{moving:!1,mission:null,chosen:[]}),ue(`Acampamento em mudança: ${Et(ee)} sem novos envios. Equipes em campo continuam.`,"gold"),on()}function ct(y){let C=a.factions[y];if(C.move){C.move.end<=a.t&&(C.camp=C.move.id,C.move=null);return}if(C.next!==void 0&&C.next>a.t||(C.next=a.t+2.4+M()*3,a.jobs.filter(x=>x.f===y).length>=Math.min(3,et.rivalJobs+Math.floor(a.op/2))))return;let B=Z().filter(x=>F(x,y)&&!x.jobs.some(N=>N.f===y)&&x.expires>a.t+4);if(!B.length||M()<.04){let x=j=>Z().filter(X=>_(E(X.node),j)<=2.8).length,N=a.nodes.filter(j=>j.campable&&_(j,E(C.camp))<=3.2&&_(j,E(C.camp))>=1.5&&!W(j.id)).sort((j,X)=>x(X)-x(j));N.length&&(C.move={id:N[0].id,end:a.t+12+M()*4},C.next=a.t+15);return}let ee=x=>(Fe()&&a.control[x.node]!==y?1.35:1)*(x.points/(x.base+_(E(x.node),E(C.camp))*2))*(Fe()?x.boss?3.4:y===1&&lt(E(x.node))?2.1:y===2&&E(x.node).terrain==="ruin"?2:x.c===C.style?1.45:1:x.c===C.style?1.3:1)*(a.journey&&y===1&&(at(E(x.node),y)<1||a.control[x.node]===0)?1.7:1)*(a.journey&&y===2&&(x.follow||x.c===1)?1.65:1)*(x.jobs.length?.82:1);B.sort((x,N)=>ee(N)-ee(x));let G=Fe()&&B[0].boss?B[0]:B[Math.floor(M()*Math.min(a.journey?2:3,B.length))],fe=yn(G.base*(.7+M()*.45-a.op*.025)*(a.hazards[G.node]>a.t?1.35:1)+ut(E(G.node),y),5,55)*et.rivalSpeed[a.cfg.ai],be={id:I(),m:G.id,f:y,from:C.camp,start:a.t,end:a.t+fe,duration:fe,ev:{q:(.82+M()*.45)*(Fe()&&!G.boss&&!G.follow&&a.control[G.node]===y?.6:1),ok:!0},rs:[]};if(G.jobs.push(be),a.jobs.push(be),gt(G,y),E(G.node).known&&F(G,0,!0)){let x=a.journey?y===1&&at(E(G.node),y)<1?" · Travessia pública":y===1&&a.control[G.node]===0?" · Disputa territorial":y===2&&(G.follow||G.c===1)?" · Pesquisa em cadeia":"":"";ue(C.n+" iniciou "+G.n+"."+x,ms[y],G.node)}}function Le(y){y.closed=!0,E(y.node).known&&F(y,0,!0)&&a.metrics.expired++,c.mission===y.id&&(c.mission=null,c.chosen=[])}function At(y){if(!a||a.phase!=="play"||f||d||m&&m.i!==6)return;Kt.running&&Kt.tick(y),a.t+=y,a.ot+=y;let C=a.pool.filter(G=>G.status==="free").length,B=a.metrics;B.active+=y,!C&&a.jobs.some(G=>G.f===0)&&(B.idle+=y),C&&_e().length&&(B.attention+=y),a.campMove&&a.campMove.end<=a.t&&(Fe()&&!a.outposts.includes(a.campMove.old)&&(a.outposts.push(a.campMove.old),a.landmarks.push("Posto "+(a.campMove.old+1)),a.mapVer++),a.factions[0].camp=a.campMove.id,Ee(a.campMove.id,2.5),a.campMove=null,ue("Novo acampamento estabelecido. Região revelada.","mint"),e.beep("win"),e.centerMap());for(let G of a.pool)(G.status==="rest"||G.status==="hurt")&&G.until<=a.t&&me(G);Ze();for(let G of a.missions)!G.closed&&G.jobs.length&&(G.expires+=y,G.created+=y);for(let G of[...a.jobs].sort((fe,be)=>fe.end-be.end))G.end<=a.t&&a.jobs.includes(G)&&ve(G);if(a.scripted){kr();return}for(let G of Z())G.expires<=a.t&&!G.jobs.length&&Le(G);if(a.missions.length>240&&(a.missions=a.missions.filter(G=>!G.closed)),a.t>=a.nextSpawn){let G=a.factions[0].camp;Z().filter(be=>F(be,0,!0)).length<et.localFloor&&M()<.6?te({near:G,radius:et.reach[0]}):te(),a.nextSpawn=a.t+et.spawnEvery[a.cfg.pace]+M()*et.spawnJitter}a.bossSpawned||(!a.herald&&a.ot>=a.cfg.duration*et.bossAt-et.bossLead-(a.works.tower===null?0:14)?De():a.herald&&a.alertAt!==null&&a.ot>=a.alertAt?(Me(E(a.herald.node)),a.alertAt=null):a.herald&&a.ot>=a.herald.at&&z());for(let G=1;G<3;G++)ct(G);if(a.t-a.lastSample>=5){for(let G of a.nodes)if(G.rich<G.base){let fe=K(G);G.rich=Math.min(G.base,G.rich+et.regrowth*(a.t-a.lastSample)),K(G)!==fe&&a.mapVer++}a.lastSample=a.t,B.samples.push({t:Math.round(a.t),op:a.op,free:C,opportunities:_e().length,active:a.jobs.filter(G=>G.f===0).length,score:R(a.factions[0]),...Fe()?{amber:R(a.factions[1]),indigo:R(a.factions[2]),camp:a.factions[0].camp}:{}})}let ee=oe();!a.warned&&ee-a.ot<=et.endWarning&&(a.warned=!0,ue(`Últimos ${Et(ee-a.ot)} da operação.`,"gold"),e.beep("warn")),a.ot>=ee&&Gt()}function Gt(){let y=a.metrics;Fe()&&Je(),a.phase="checkpoint";for(let C of Z())C.project&&!C.jobs.length&&(C.closed=!0);if(Object.assign(c,{mission:null,chosen:[],claim:null,moving:!1}),y.opStats.push({op:a.op,seconds:Math.round(a.ot),sent:y.sent-a.opStartSent,points:R(a.factions[0])-a.opStartScore,pool:a.pool.length,camp:a.factions[0].camp}),ue(`Fim da operação ${a.op}. O mundo e as equipes ficam preservados.`,"gold"),a.op>=a.cfg.ops){a.phase="end",e.showEnd();return}h={packs:T(fm).slice(0,3).map(C=>({...C,units:T(C.r).slice(0,a.op%2===0?2:1)})),treasures:[1,3,a.cfg.ops-1].includes(a.op)?T(eo.filter(C=>!S(C.id))).slice(0,3):[],pack:null,treasure:null,fused:!1},i(),e.showDraft()}function si(y,C){if(!(!h||h.fused||a.phase!=="checkpoint"||!Fe())){if(y==="train"||y==="mentor"||y==="practice"){let B=U(C);if(!B||B.status!=="free"||B.trained||(B.discoveries??0)<2)return;let ee=B.a.indexOf(Math.max(...B.a));if(y==="mentor"&&(!a.journey||!qn[B.id])||y==="practice"&&(!a.journey||!Xn[B.id]))return;Kt.action(y,C),B.trained=!0,y==="practice"?(B.technique=!0,h.decision=B.n+" · "+Xn[B.id].label):y==="mentor"?(B.specialist=!0,h.decision=B.n+" · "+qn[B.id]):(B.a[ee]++,h.decision=B.n+" · "+Ji[ee]+" +1 até o fim da campanha.")}else{if(C!==1&&C!==2)return;let B=a.factions[C],ee=E(B.camp);if(!a.nodes.some(G=>!G.known&&_(G,ee)<=2.5))return;Kt.action(y,C),Ee(ee.id,2.5),B.points[1]+=60,h.decision="Mapas recebidos de "+B.n+" · a liga parceira ganhou 60 de conhecimento."}h.fused=!0,ue(h.decision,"gold"),i(),e.showDraft()}}function ja(y){if(!h||h.fused)return;let C=a.pool.filter(B=>B.id===y&&B.rank===1&&B.status==="free");C.length<2||(Kt.action("fuse",y),C[0].rank=2,a.pool=a.pool.filter(B=>B!==C[1]),h.fused=!0,ue(`Fusão: dois ${C[0].n} viram uma versão superior.`,"gold"),i(),e.showDraft())}function Ur(){let y=h;if(!y||y.pack===null||y.treasures.length&&y.treasure===null)return;Kt.action("draft",y.pack,y.treasure);let C=y.packs[y.pack];if(C.units.forEach(ee=>a.pool.push(le(ee))),a.pass.push(C.p),a.metrics.rewards+=C.units.length,ue(`Pacote: ${C.n} · ${C.units.map(ee=>_n[ee].n).join(", ")}.`,"gold"),y.treasure!==null){let ee=y.treasures[y.treasure];a.treas.push(ee.id),ue("Tesouro: "+ee.n+".","gold")}Object.assign(a,{op:a.op+1,ot:0,herald:null,bossSpawned:!1,alertAt:null,bossEnd:null,warned:!1,opStartSent:a.metrics.sent,opStartScore:R(a.factions[0]),phase:"play"}),h=null,Ke();let B=a.journey?.fields[0];if(B&&a.op===2){let ee=E(B.site),G=a.nodes.filter(x=>!W(x.id)&&!Z().some(N=>N.node===x.id)&&!a.journey.fields.some(N=>N.site===x.id)).sort((x,N)=>_(ee,x)-_(ee,N)||_(E(a.factions[0].camp),x)-_(E(a.factions[0].camp),N))[0],fe=Ye(0)==="archive",be=G&&te({node:G.id,template:Oc[1],follow:!0,exclusive:fe?0:null,force:!0});be&&(be.n="Carta de travessia",be.c=1,be.desc=fe?"Mapa privado · pesquisa exclusiva.":"Rota segura sempre disponível. A travessia aberta beneficia todas as ligas.",be.archive=fe,be.expires=a.t+70,G.known=!0,a.mapVer++,ue(be.n+" · "+be.desc,"mint",G.id))}i(),e.hideModal(),on()}function Pc(){return{game:a,seq:l,draft:h,speed:u}}function Fr(){return{game:{...a,feedback:"",survey:{},missions:a.missions.map(C=>({...C,jobs:a.jobs.filter(B=>B.m===C.id)}))},seq:l,speed:1,draft:h&&{...h,pack:null,treasure:null}}}let Kt=new Qa("expedition",()=>a?.initialSeed,Fr);function Ei(y){Kt.stop(),e.clearFeedback(),a=y.game,a.works={station:null,pass:null,port:null,...a.works},l=y.seq,h=y.draft,u=y.speed,m=null,f=!1,d=null,i();for(let C of a.missions)C.jobs=a.jobs.filter(B=>B.m===C.id);Object.assign(c,{mission:null,chosen:[],claim:null,profile:null,moving:!1,panel:!1,legend:!1})}function Vs(y){let C=V(y);if(!C||C.closed)return;let B=C.jobs.find(G=>G.f===0),ee=C.slots-(B?B.rs.length:0);Object.assign(c,{mission:y,claim:null,moving:!1,chosen:c.chosen.filter(G=>U(G)?.status==="free").slice(0,ee)}),on()}function Ya(y){if(m?.i===0&&y===a.factions[0].camp){m.camp=!0,on();return}if(c.moving)return We(y);let C=E(y),B=P().find(G=>G.node===y);if(B&&C.known)return Vs(B.id);let ee=a.claims.find(G=>G.node===y);ee&&(Object.assign(c,{claim:ee.id,mission:null,chosen:[]}),on())}function Ja(y){let C=U(y),B=V(c.mission);if(!C)return;let ee=B&&B.jobs.find(be=>be.f===0),G=B?B.slots-(ee?ee.rs.length:0):0;if(!(B&&!B.closed&&!c.claim&&F(B,0,!0)&&G>0)||C.status!=="free"){c.profile=c.profile===y?null:y,on();return}c.chosen.includes(y)?c.chosen=c.chosen.filter(be=>be!==y):c.chosen.length<G&&c.chosen.push(y),on()}function hs(y){let C=y===1,B=C?21:13;E(B).known=!0,a.mapVer++;let ee={id:I(),node:B,n:C?"Torre dos Ventos":"Farol de Nacre",c:C?1:3,desc:C?"Uma torre de Nacre guarda inscrições em uma câmara elevada. A escada desabou, mas há uma abertura no alto.":"Um mecanismo antigo vibra sob o farol. Marcas quase invisíveis indicam como reativá-lo.",o:C?[{k:"height",req:4},{k:"ancient",req:4}]:[{k:"device",req:4},{k:"hidden",req:4}],base:C?12:13,points:C?45:65,created:a.t,expires:a.t+60,jobs:[],boss:!1,follow:!1,exclusive:null,canFollow:!1,reward:C,closed:!1,slots:3,first:!0};return a.missions.push(ee),ee}function $a(y){he({...y,ops:1,duration:90,seed:1729},!0);for(let[C,B]of[[21,"ruin"],[13,"ruin"],[15,"plain"]])Object.assign(E(C),{terrain:B,campable:!0,known:!0});a.factions[1].camp=15,a.mapVer++,a.phase="play",n(null),s({cfg:y,i:0,camp:!1,m1:null,m2:null})}function kr(){if(!m)return;let y=C=>c.chosen.some(B=>U(B)?.id===C);if(m.i===0&&m.camp&&(m.m1=hs(1),m.i++),m.i===1&&c.mission===m.m1?.id&&m.i++,m.i===2&&y("climber")&&m.i++,m.i===3&&y("scholar")&&m.i++,m.i===4&&m.m1?.jobs.some(C=>C.f===0)){m.i++;let C=m.m2=hs(2),B={id:I(),m:C.id,f:1,from:a.factions[1].camp,start:a.t,end:a.t+26,duration:26,ev:{q:1,ok:!0},rs:[]};C.jobs.push(B),a.jobs.push(B),ue("Âmbar iniciou Farol de Nacre.","amber",C.node)}m.i===5&&m.m2?.jobs.some(C=>C.f===0)&&m.i++,m.i===6&&m.m1?.closed&&m.m2?.closed&&m.i++,m.i===7&&!a.claims.length&&m.i++}function on(){kr(),e.render()}return{fieldwork:ie,fieldReport:Tt,crossing:at,recordingState:Fr,recorder:Kt,available:_e,busy:de,canAct:$,canMoveTo:xe,continueOp:Ur,evaluate:w,float:we,intervalAction:si,fuse:ja,inReach:F,init:he,log:ue,mission:V,moveCamp:We,moveCost:He,node:E,opLimit:oe,rankOf:v,recall:ce,resolveClaim:Y,richTier:K,send:se,sigCounts:D,stacks:O,step:At,total:R,ui:c,uid:I,unit:le,unitById:U,val:J,visibleM:P,bindPresentation:t,setModal:n,setTutorial:s,setPaused:r,setSpeed:o,regions:ae,regionPrize:Ce,regionOf:Ue,standings:Ge,regionImpact:bt,nearBridge:lt,routeRange:wt,routeHint:b,snapshot:Pc,restore:Ei,selectMission:Vs,selectNode:Ya,toggleUnit:Ja,beginPrologue:$a,teamHint:k,get G(){return a},get draft(){return h},get modalType(){return d},get paused(){return f},get speed(){return u},get tut(){return m}}}var Ku=gm(()=>{({G:A,draft:kc,modalType:tn,paused:nn,speed:vs,tut:yt}=Ku)}),{fieldwork:Qu,fieldReport:Ii,crossing:eh,recorder:Bc,available:to,busy:ky,canAct:zc,canMoveTo:qs,continueOp:th,evaluate:no,float:By,intervalAction:Hr,fuse:nh,inReach:Xs,init:ih,log:zy,mission:di,moveCamp:Vy,moveCost:io,node:xs,opLimit:Wr,rankOf:$i,recall:sh,resolveClaim:rh,richTier:so,send:Vc,sigCounts:ro,stacks:Gc,step:ah,total:Tn,ui:Ie,uid:Gy,unit:Hy,unitById:Zi,val:ao,visibleM:bs,bindPresentation:oh,setModal:Hc,setTutorial:Wc,setPaused:qc,setSpeed:lh,regions:qr,regionPrize:Xc,regionOf:jc,standings:ch,regionImpact:Yc,nearBridge:Wy,routeRange:qy,routeHint:dh,snapshot:uh,restore:hh,selectMission:Xr,selectNode:fh,toggleUnit:Jc,beginPrologue:ph,teamHint:$c}=Ku;function mh(i){let e=i?.game,t=i?.draft,n=s=>Number.isInteger(s)&&s>=0&&s<54;return!!e&&Hu(e.journey)&&(!e.cfg?.landscape||["vale","delta","serra"].includes(e.cfg.landscape))&&Number.isInteger(i.seq)&&[.5,1,2,4].includes(i.speed)&&!!e.cfg&&(!e.cfg.leader||Object.hasOwn(Ws,e.cfg.leader))&&Object.hasOwn(et.rivalSpeed,e.cfg.ai)&&Object.hasOwn(et.spawnEvery,e.cfg.pace)&&[e.cfg.ops,e.cfg.duration,e.seed,e.initialSeed,e.op,e.ot,e.t,e.mapVer].every(Number.isFinite)&&e.op>=1&&e.op<=e.cfg.ops&&e.cfg.duration>0&&!e.scripted&&(e.phase==="play"||e.phase==="checkpoint"&&!!t&&Array.isArray(t.packs)&&t.packs.every(s=>Array.isArray(s.units)&&s.units.every(r=>Object.hasOwn(_n,r)))&&Array.isArray(t.treasures)&&t.treasures.every(s=>s?.id))&&Array.isArray(e.nodes)&&e.nodes.length===54&&e.nodes.every((s,r)=>s?.id===r&&s.x===r%9&&s.y===Math.floor(r/9)&&Object.hasOwn(ci,s.terrain))&&Array.isArray(e.pool)&&e.pool.length>0&&e.pool.every(s=>s&&Object.hasOwn(_n,s.id)&&(s.technique===void 0||typeof s.technique=="boolean")&&(s.specialist===void 0||typeof s.specialist=="boolean")&&(!s.technique||e.journey&&s.trained&&!s.specialist&&Object.hasOwn(Xn,s.id))&&(!s.specialist||e.journey&&s.trained&&Object.hasOwn(qn,s.id))&&Array.isArray(s.a)&&s.a.length===5&&s.a.every(Number.isFinite)&&["free","busy","rest","hurt"].includes(s.status))&&(!e.journey||!e.cfg.daily&&!e.cfg.classic&&e.journey.fields.length<=e.op&&e.journey.fields.every((s,r)=>e.nodes[s.site].known&&e.journey.fields.findIndex(o=>o.site===s.site)===r&&(s.choice===null?s.worker===null:s.worker!==null&&s.end>s.start&&(s.complete||e.pool.some(o=>o.uid===s.worker)))))&&Array.isArray(e.factions)&&e.factions.length===3&&e.factions.every(s=>n(s.camp)&&Array.isArray(s.points)&&s.points.length===4&&s.points.every(Number.isFinite))&&Array.isArray(e.missions)&&e.missions.every(s=>n(s.node)&&Array.isArray(s.o)&&s.o.every(r=>Object.hasOwn(li,r.k))&&Number.isFinite(s.expires))&&Array.isArray(e.jobs)&&e.jobs.every(s=>s.ev&&e.factions[s.f]&&e.missions.some(r=>r.id===s.m)&&Number.isFinite(s.end)&&Array.isArray(s.rs)&&s.rs.every(r=>e.pool.some(o=>o.uid===r)))&&Array.isArray(e.claims)&&e.claims.every(s=>n(s.node)&&Array.isArray(s.options)&&s.options.every(r=>r.n))&&!!e.stats?.uses&&!!e.control&&!!e.hazards&&!!e.survey&&!!e.works&&[e.landmarks,e.discoveries,e.outposts,e.treas,e.pass,e.logs,e.districtResults,e.metrics?.decisionTimes,e.metrics?.opStats,e.metrics?.samples,e.metrics?.history].every(Array.isArray)}var Vt="#784735",ui="#ffc677",kn="#df9745",Li="#ffedbf",hi="#283d3d",jr="#20857c";function Yr(i,e,t,n,s){for(let r of[-1,1])i("#b88363",e+r*14*s,t+10*s,n,7*s,21*s,12*s),i("#f7da9e",e+r*14*s,t+19*s,n,10*s,3*s,15*s);for(let r=0;r<9;r++){let o=(r-4)*Math.PI/9;i(r===4?ui:"#e0b988",e+Math.sin(o)*14*s,t+(20+Math.cos(o)*14)*s,n,5.6*s,7*s,12*s,0,-o)}}function oo(i,e,t,n,s){let r=n.choice!==null&&!n.complete,o=n.complete?1:r?Math.min(.98,(s-n.start)/(n.end-n.start)):0,a=n.complete&&n.selected?.benefit==="cross",l=n.weather.open;if(n.index===1){for(let c of[-1,1])for(let d of[-1,1])i(Vt,c*18,12,d*13,4,24,4),t==="vale"&&Yr(i,16*c,0,d*14,.7);if(i(t==="serra"?hi:Vt,0,21,0,55,5,43),i(Li,0,33,0,33,21,28),t==="serra"){for(let c=0;c<3;c++)i(c===1?Li:jr,0,49+c*7,0,22,7,18);i(n.complete?ui:hi,0,68,0,16,14,16),e(jr,0,79,0,30,13,30)}else{for(let c of[-1,1])i(jr,c*11,47,0,26,4,37,0,-c*.45);for(let c=-2;c<=2;c++)t==="vale"?e("#75b354",c*13,27,23,14,23,15):i(n.complete?ui:kn,c*10,37,18,6,10,6)}}else if(t==="delta"){for(let d=-3;d<=3;d++)if(i("#40acaa",d*15,1,6,14,1,85),i("#b9ead4",d*15,2,23+Math.sin(d*2)*5,10,1,2),(d<=-1||a||n.choice===0&&o>0&&d<=o*4-1)&&i(d%2?"#af6b3b":"#d39557",d*12,10,9,11,4,31),d%2)for(let f of[-8,25])i(Vt,d*12,10,f,4,22,4),i(vm(d),d*12,20,f,5,3,5);for(let d of[-34,28]){let f=l?14:5;i("#18495d",d,14,38,3,29,3),i(l?"#70f6bf":ui,d,f,38,10,8,9),i(Li,d,f+2,38,11,2,10)}i(Vt,-19,22,-22,30,21,19),i(hi,-19,21,-12,9,17,2);for(let d of[-1,1])i("#2c7168",-19+d*10,36,-22,26,4,29,0,-d*.52);i(ui,-19,42,-22,4,4,30),i("#562f2b",36,28,-8,3,55,3),i(Vt,21,46,-8,39,3,4,0,.32);let c=r?16+10*Math.sin(o*16):14;i(Vt,5,41-c/2,-8,1,c,1),i(kn,5,41-c,-8,5,4,5)}else if(t==="vale"){i("#97664b",0,2,0,99,4,46),Yr(i,-21,4,0,1.35),Yr(i,20,4,0,1.35),i("#f4d49a",0,52,0,94,6,19),a&&i("#66d6ce",0,56,0,94,3,11);for(let c=0;c<7;c++)e("#427357",-39+c*12,52,10,10,5+c*7%21,5)}else{for(let c of[-1,1])e("#546073",c*33,15,0,55,59,65),e("#b9d7da",c*33,34,0,24,23,28),i(hi,c*33,48,0,4,46,4);for(let c=-4;c<=4;c++){let d=c*c*.65;i(Vt,c*8,34+d,0,7,3,18,0,c*.15);for(let f of[-1,1])i(ui,c*8,42+d,f*9,9,1.3,1.3,0,c*.15)}i(l?jr:kn,l?45:21,66,0,25,7,4,0,l?.12:-.46)}o>0&&(i("#66422c",-28,4,29,36,7,22),i(Vt,-38,9+18*o,28,2,36*o,2),i(n.complete?"#86ffd6":ui,-30,9+31*o,28,15,9,2),n.complete&&!a&&(i(Li,-21,17,28,19,20,18),e(jr,-21,33,28,32,19,30),i(kn,-21,17,38,5,13,2)))}function vm(i){return i<0?Li:kn}function gh(i,e,t,n,s,r,o){let a=(n%3-1)*.16;if(t==="delta"){for(let l of[-1,1])i(Vt,s+4*l,6,r,3,15,4,n,.63*l);i("#643a32",s,14,r,6,22,5,0,a);for(let l=0;l<3;l++){let c=n+l*2.1;e(["#185e51","#25805b","#7daa4b"][l],s+8*Math.sin(c),o*.55+l*4,r+8*Math.cos(c),30,17,26,c)}}else if(t==="vale"){i(Vt,s,12,r,5,26,5,0,a);for(let l=0;l<3;l++){let c=n%3===0?["#ac642a","#dd8c2e","#fbc956"]:n%3===1?["#32744a","#73a342","#b5c64c"]:["#275842","#417647","#86a645"];e(c[l],s+a*l*10,16+o*l*.21,r,34-l*6,o*.62,32-l*5,l+.3*n)}}else{i(hi,s,6,r,4,13,4);for(let l=0;l<4;l++)e(["#143d42","#205458","#317169","#d3e6e4"][l],s,12+o*l*.31,r,27-l*6,o*.8-l*3,27-l*6,n)}}function vh(i,e,t,n,s=!1){if(t==="vale"){Yr(i,-17,0,-8,1.25),Yr(i,17,0,16,.68);for(let r=0;r<4;r++)i("#cfad77",4,r*3,36-r*8,49-r*4,6,8)}else if(t==="delta"){for(let r=0;r<5;r++)i(r%2?"#95734e":"#deb882",0,r*7+4,0,73-r*11,8,57-r*8,.35);for(let r of[-1,1])i("#bf925e",r*8,43,0,5,15,5);i("#409988",0,51,0,27,5,13)}else for(let r=-1;r<=1;r++){let o=r===0?47:24;i("#809494",r*24,o/2,0,17,o,19),e("#326579",r*24,o+8,0,34,21,32),i(kn,r*24,o-10,10,4,9,2)}if(s)for(let r of[-1,1])i(ui,10*r,12,23,9,23,3,r*.65);if(n%2)for(let r=0;r<5;r++)e("#527b43",-25+r*7,6,27,14,15+r%3*6,14)}var xh={scout:"#50bd9e",scholar:"#586bb3",engineer:"#f19e32",climber:"#df5446",naturalist:"#779c3b"},lo=Object.keys(xh);function Zc(i,e,t,n,s){let r=xh[t],o=t==="scholar"?12:9,a=t==="scout"?-.27:t==="naturalist"?.18:0;i(hi,n,1,s,13,1,10);for(let l of[-1,1])i("#392e34",n+l*2,5,s+l,3,8,4,0,l*.09);if(i(r,n,11,s,9,o,6,0,a),i(Vt,n,10,s-4,7,7,4),i(t==="engineer"?"#9f6243":"#f5b97c",n-a*6,18,s,7,7,7),i(t==="scholar"?Li:r,n-a*6,21,s,t==="naturalist"?14:9,3,9),i(r,n+5,13,s+3,3,7,4,0,-.5),t==="scout")for(let l of[-1,1])i(hi,n+2+l*2,18,s+6,3,4,7),i(ui,n+2+l*2,18,s+10,3,3,1);else if(t==="engineer"||t==="climber"){let l=t==="engineer"?16:24;i(Vt,n+7,l/2+3,s+5,2,l,2,0,-.16),i(t==="engineer"?kn:"#d6edf3",n+8,l+3,s+5,t==="engineer"?8:13,t==="engineer"?5:2,4,0,.19)}else if(t==="scholar")for(let l of[-1,1])i(Li,n+l*3,13,s+6,6,6,2,l*.3,l*.14);else{i(Vt,n+6,12,s+6,2,13,2);for(let l of[-1,1])e("#c7e86b",n+6+l*2,18,s+6,6,10,5,0,-l*.7)}}function bh(i,e,t,n,s,r){if(i(hi,0,1,-8,86,2,53),i(Vt,-34,34,-2,3,68,3),i(n,-22,62,-2,24,13,2),t===0){for(let o of[-1,1])i(o>0?r??"#df9250":"#ffda93",o*13,22,-9,37,4,49,0,-o*.79),i(Li,o*17,13,14,16,20,2,0,o*.4),i(Vt,o*25,8,-7,3,16,42);i(kn,0,36,-8,4,4,54),i("#d19b54",31,7,6,15,13,15),i(Vt,31,9,6,16,3,16),s.forEach((o,a)=>Zc(i,e,o,-38+a*18,31+a%2*6))}else if(t===1){for(let o of[-1,1])i(Vt,23*o,18,0,16,37,32),e(n,23*o,44,0,32,23,42);i(kn,0,27,0,39,10,22);for(let o=0;o<5;o++)i(Vt,o*9-18,34,0,5,7,24)}else{i(Li,2,17,-5,58,31,38);for(let o of[-1,1])e(n,3+14*o,44,-5,43,37,54);for(let o=0;o<4;o++)i(hi,o*13-18,19,15,6,18,3);i(kn,18,57,-2,3,30,3)}}function yh(i,e,t){let n=e==="bridge"||e==="pass"?85:55;i("#574439",0,1,0,n,2,44);for(let r of[-1,1])for(let o of[-1,1])i(Vt,r*n*.45,7,o*20,4,14,4),i(ui,r*n*.45,14,o*20,5,4,5);let s=Math.ceil(t*(e==="tower"?8:4));for(let r=0;r<s;r++)for(let o of[-1,1])i(r%2?Vt:"#d2ad70",0,6+r*5,19*o,n,4,5);if(t>.16){i(Vt,-n*.4,28,0,5,56,5),i(kn,-n*.18,53,0,n*.65,4,4,0,.16);let r=13+10*Math.cos(8*Math.PI*t);i(hi,0,55-r/2,0,2,r,2),i(kn,0,53-r,0,21,5,7,0,t*6)}}function _h(i,e,t,n,s,r="normal"){i.save(),i.translate(31,32);let o=(a,l,c,d,f)=>{i.fillStyle=f,i.beginPath(),i.ellipse(a,l,c,d,0,0,Math.PI*2),i.fill()};o(0,0,22,22,"#dfbd78"),i.beginPath(),i.arc(0,0,20,0,Math.PI*2),i.clip(),i.fillStyle="#28474c",i.fillRect(-21,-21,42,42),o(-3,-1,14,16,t),o(0,21,20,11,n),o(1,9,5,6,e),o(1,-1,11,13,e),o(-10,1,3,4,e);for(let a of[-3,6])o(a,-1,1.3,r==="happy"?.7:2,"#291d21"),i.fillStyle=t,i.fillRect(a-2,-5,5,1.6),(s==="glasses"||s==="bare")&&(i.strokeStyle="#ffdf9e",i.beginPath(),i.arc(a,-1,4,0,Math.PI*2),i.stroke());i.strokeStyle="#6e372b",i.beginPath(),r==="worried"?i.arc(2,8,3,3.3,6.1):i.arc(3,3,r==="happy"?5:3,.25,2.3),i.stroke(),o(-6,-11,10,4,t),s!=="bare"&&(o(0,-13,13,6,n),o(3,-9,s==="wide"?19:13,2,n),o(5,-13,2,2,"#ffe09a")),i.fillStyle="#ffe2a1",i.fillRect(-7,12,14,2),i.restore()}var Mh={scout:["Lia","Aprendeu a ler rastros levando cartas pela serra.","#ba7052","#39241e","#54b6a4"],scholar:["Elias","Restaurou a primeira carta náutica de Nacre.","#d9976e","#e9d4b3","#526497"],engineer:["Bento","Conhece cada rebite da velha travessia.","#854831","#321e22","#da8b37"],climber:["Rosa","Escalou as agulhas de basalto numa manhã de neblina.","#f0af7c","#9e4e29","#dd6355"],naturalist:["Jaci","Guarda sementes de cada bosque cartografado.","#a66343","#251c27","#689d66"],medic:["Tomás","Chegou ao vale no último dirigível de socorro.","#c67b58","#453436","#cc5654"],archivist:["Luz","Decifrou o alfabeto dos Cartógrafos.","#e6ae84","#473b59","#9a80cb"]};function co(i){return Mh[i]}function Kc(i,e){let[,,t,n,s]=Mh[e];_h(i,t,n,s,e==="scholar"?"glasses":e==="archivist"?"bare":e==="naturalist"?"wide":"cap")}var xm=["auto","low","medium","high"],qe={detail:"auto",finish:"brass",text:100,contrast:!1,motion:!1,music:65,effects:85,ambient:50,bindings:{}};try{let i=JSON.parse(localStorage.getItem("studio-desktop")||"{}");for(let e of["ambient","effects","music"])Number.isFinite(i[e])&&(qe[e]=Math.max(0,Math.min(100,i[e])));if(["brass","jade","silver"].includes(i.finish)&&(qe.finish=i.finish),xm.includes(i.detail)&&(qe.detail=i.detail),[100,115,130,150].includes(i.text)&&(qe.text=i.text),qe.contrast=i.contrast===!0,qe.motion=i.motion===!0,i.bindings&&typeof i.bindings=="object")for(let[e,t]of Object.entries(i.bindings))/^[a-z]$/.test(e)&&typeof t=="string"&&/^[a-z]?$/.test(t)&&(qe.bindings[e]=t)}catch{}function Qc(){for(let i of document.querySelectorAll("#game-canvas,#game-panels"))i.style.filter=qe.contrast?"contrast(1.35) brightness(1.12)":""}function Jr(){Qc();try{localStorage.setItem("studio-desktop",JSON.stringify(qe))}catch{}window.dispatchEvent(new Event("resize"))}function Ut(i){return qe.text===100?i:i.replace(/(\d+(?:\.\d+)?)px/,(e,t)=>Math.round(Number(t)*qe.text/100)+"px")}function uo(i){return Object.keys(qe.bindings).find(e=>qe.bindings[e]===i)??i}function kt(i){return uo(i).toUpperCase()}function Sh(i){let e=i.key.toLowerCase();return qe.bindings[e]??e}function wh(){let i=qe.detail==="low"||qe.detail==="auto"&&navigator.hardwareConcurrency<=4;return Math.min(devicePixelRatio,i?1:qe.detail==="medium"?1.5:2)}var ed=!1;function js(i,e="#f2c27a"){let t=document.createElement("dialog");t.dataset.studio="",t.ariaLabel=i,t.style.cssText="color-scheme:dark;margin:auto;width:min(630px,90vw);max-height:85vh;overflow:auto;border:1px solid "+e+";border-radius:18px;background:#14232b;color:#eff6ee;padding:26px;font:15px/1.45 system-ui;box-shadow:0 24px 150px #000b",t.style.fontSize=15*qe.text/100+"px";let n=document.createElement("style");n.textContent="dialog[data-studio]::backdrop{background:#030b10bb;backdrop-filter:blur(3px)}dialog[data-studio] :is(button,select,input){background:#233a42;color:#fff;border:1px solid #779096;border-radius:7px;padding:9px;margin:3px;cursor:pointer}dialog[data-studio] button:hover{background:#355a5c}dialog[data-studio] button:focus-visible{outline:3px solid "+e+"}dialog[data-studio] label{display:flex;justify-content:space-between;gap:8px;align-items:center;margin:6px 0}dialog[data-studio] input[type=range]{accent-color:"+e+"}",t.append(n);let s=(a,l=!1)=>{let c=document.createElement(l?"h3":"p");return c.textContent=a,c.style.cssText=l?"color:"+e+";font:700 20px Georgia;margin:18px 0 8px":"margin:8px 0 10px;white-space:pre-line;color:#c5d7df",t.append(c),c},r=(a,l)=>{let c=document.createElement("button");return c.textContent=a,c.onclick=l,t.append(c),c},o=()=>{t.close(),t.remove()};return r("Fechar  ×",o).style.float="right",s(i,!0).style.fontSize="27px",t.tabIndex=-1,t.onkeydown=a=>{a.stopPropagation(),a.key==="Escape"&&!t.oncancel&&(a.preventDefault(),o())},t.addEventListener("close",()=>{t.remove(),window.dispatchEvent(new Event("resize"))}),document.body.append(t),Vu(t,!0),t.showModal(),{text:s,button:r,close:o,dialog:t}}function Th(i,e,t,n,s,r,o,{bindings:a,sound:l,settings:c=[]}){let d=new AbortController;function f(){if(document.querySelector("dialog[open]"))return;let M=t(),{dialog:g,button:p,text:T,close:I}=js("Opções e progresso"),_=T(i.warning||"Preferências locais · F2 para abrir durante a partida.");_.role="status",p("Tela cheia",()=>{if(!document.fullscreenEnabled){_.textContent="Tela cheia indisponível.";return}(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>_.textContent="Tela cheia indisponível.")});function E(P=!1){return s()&&!M&&!oi("A partida está só nesta aba. Sair sem salvar?")?!1:P||!o.available||oi("Sair e descartar a gravação desta aba?")}if(p("Galeria",()=>{E()&&location.assign("../index.html")}),s()||o.available){let oe=function(){P.textContent=o.available?(o.running?"Gravando":o.full?"Limite atingido":"Gravação encerrada")+" · "+o.seconds.toFixed(1)+" s · "+o.count+" comandos. A gravação fica nesta aba.":"Registra a simulação e os comandos nesta aba. Use F2 para parar e baixar.",W.textContent=o.running?"Parar gravação":"Iniciar gravação",W.hidden=!s()&&!o.running,J.hidden=!o.available,K&&(K.hidden=!o.available)};var Z=oe;T("Gravação da partida",!0);let P=T("");P.role="status";let W=p("",()=>{try{if(o.running)o.stop();else{if(o.available&&!oi("Substituir a gravação desta aba?"))return;o.start()}oe()}catch($){P.textContent=String($)}}),J=p("Baixar sessão",()=>{let $=document.createElement("a");$.href=URL.createObjectURL(new Blob([JSON.stringify(o.read())],{type:"application/json"})),$.download=o.game+"-sessao.json",$.click(),setTimeout(()=>URL.revokeObjectURL($.href),3e4)}),K=!1;oe()}let R=r();if(R&&p("Copiar link da partida",async()=>{let P=new URL(location.href);P.search=new URLSearchParams(R).toString(),P.hash="";try{await navigator.clipboard.writeText(P.href),_.textContent="Link copiado."}catch{_.textContent=P.href}}),new URLSearchParams(location.search).has("profile")){let P=document.querySelector("#game-canvas"),W=P.dataset;T("Inspeção da cena",!0),T(P.width+" × "+P.height+" px · "+W.drawCalls+" chamadas · "+W.triangles+` triângulos
`+W.geometries+" geometrias · "+W.textures+" texturas · "+W.hudPaints+` pinturas de HUD
CPU p95 `+W.p95+" ms · simulação "+W.driverMs+" ms · entrada até desenho "+W.latency+" ms");let J=document.createElement("details"),K=document.createElement("summary");K.textContent="Alvos e limites visíveis",J.append(K);for(let oe of document.querySelectorAll("button,[role=meter],[role=progressbar]")){let $=oe.getBoundingClientRect();if(!$.width||!$.height||oe.closest("dialog")||$.bottom<=0||$.top>=innerHeight||$.left>=innerWidth||$.right<=0)continue;let le=document.createElement("div");le.textContent=[$.x,$.y,$.width,$.height].map(Math.round).join(" ")+" · "+(oe.ariaLabel||oe.title||oe.id||oe.textContent),J.append(le)}g.append(J)}let v=(P,W)=>{let J=document.createElement("label");W.ariaLabel=P,J.append(P,W),g.append(J)};function S(P,W,J,K){let oe=document.createElement("select");for(let[$,le]of J)oe.add(new Option(le,$));return oe.value=W,oe.onchange=()=>{K(oe.value),Jr()},v(P,oe),oe}let O=S("Idioma",ai?"en":"pt-BR",[["pt-BR","Português"],["en","English"]],P=>{if(!E()||s()&&M&&!oi("Mudar o idioma e voltar ao menu? A partida ficará salva.")){O.value=ai?"en":"pt-BR";return}Bu(P)});T("Imagem e movimento",!0),S("Resolução de renderização",qe.detail,[["auto","Automática"],["low","Baixa"],["medium","Média"],["high","Alta · sombras no atlas"]],P=>qe.detail=P),S("Texto dos painéis",String(qe.text),[100,115,130,150].map(P=>[String(P),P+"%"]),P=>{qe.text=Number(P),g.style.fontSize=15*qe.text/100+"px"});for(let[P,W]of[["motion","Reduzir movimento"],["contrast","Alto contraste"]]){let J=document.createElement("input");J.type="checkbox",J.checked=qe[P],J.onchange=()=>{qe[P]=J.checked,Jr()},v(W,J)}for(let{label:P,value:W,options:J,change:K}of c)S(P,W(),J,K);T("Som",!0);for(let[P,W]of[["effects","Efeitos"],["music","Música"],["ambient","Ambiente"]]){let J=document.createElement("input");J.type="range",J.value=String(qe[P]),J.oninput=()=>{qe[P]=Number(J.value),Jr()},v(W,J)}if(p("Testar som",()=>{e.enabled=!0,e.play(l)}),i.awards.length){T("Conquistas · "+i.awards.length,!0);for(let P of i.awards)T("★ "+P.title+" · "+P.detail)}T("Partidas neste navegador",!0),T("O desafio diário e a partida comum têm salvamentos separados. Carregar uma cópia substitui o automático do mesmo modo ao salvar.");let D=T("");D.role="status";for(let{name:P,label:W}of i.list()){let J=P==="-save"?"Automático":P==="-daily"?"Diário":"Cópia "+P.slice(1),K=T(J+" · "+(W??"Vazio")),oe=p("Carregar "+J,()=>{(s()||P.length===2)&&!oi("Retomar esta partida e substituir o salvamento automático desse modo?")||i.select(P)&&(I(),n(),t())});oe.disabled=!W,P.length===2&&(s()||i.label)&&p("Gravar "+J,()=>{if(!oe.disabled&&!oi("Substituir "+J+"?"))return;let $=i.manual(P);oe.disabled=!1,K.textContent=J+" · "+i.label,D.textContent=$?"Cópia gravada.":i.warning||"Cópia disponível somente nesta aba."})}p("Exportar progresso",()=>{let P=document.createElement("a"),W=URL.createObjectURL(new Blob([i.export()],{type:"application/json"}));P.href=W,P.download=location.pathname.split("/").pop().replace(".html","")+"-progresso.json",P.click(),setTimeout(()=>URL.revokeObjectURL(W),1e3)});let U=document.createElement("input");U.type="file",U.accept=".json",U.hidden=!0,U.onchange=async()=>{try{let P=U.files?.[0];if(!P||!E()||!oi("Importar o progresso e voltar ao menu?"))return;if(P.size>16e6)throw Error("Arquivo muito grande");i.import(await P.text()),ed=!0,location.reload()}catch{D.textContent="Não foi possível importar. Confira o jogo, o formato e o espaço disponível."}},g.append(U),p("Importar progresso",()=>U.click()),T("Teclado e controle",!0),T("Tab navega. Enter ativa. No controle, use o direcional para navegar, A para confirmar, B para voltar e Start para pausar. Os atalhos do manual indicam as teclas padrão.");let V=T("");for(let[P,W]of a){let J=()=>uo(P),K=S(W,J(),[..."abcdefghijklmnopqrstuvwxyz"].map(oe=>[oe,oe.toUpperCase()]),oe=>{let $=qe.bindings[oe]??oe;if($&&"prtqemcvglf".includes($)&&$!==P){V.textContent="Essa tecla já está em uso.",K.value=J();return}let le=J();qe.bindings[le]="",qe.bindings[oe]=P,V.textContent="Atalho salvo.",window.dispatchEvent(new Event("bindingschange"))})}p("Restaurar atalhos",()=>{qe.bindings={},window.dispatchEvent(new Event("bindingschange")),Jr(),I()}),p("Concluir",I)}document.addEventListener("keydown",M=>{M.key==="F2"&&!M.repeat&&(M.preventDefault(),f())},{signal:d.signal});let u=0,h=[];function m(){let M=Array.from(navigator.getGamepads()).find(Boolean);if(!M){u=0,h=[];return}let g=M.buttons.map(R=>R.pressed);if(document.hidden||!g.some((R,v)=>R&&!h[v])){h=g,u=requestAnimationFrame(m);return}let p=R=>g[R]&&!h[R],T=document.querySelector("dialog[open]")??document.querySelector("[data-engine-dialog]")??document.body,I=Array.from(T.querySelectorAll("button:enabled,select:enabled,input:enabled")).filter(R=>!R.closest("[inert]")&&R.getClientRects().length),_=document.activeElement,E=Number(p(15))-Number(p(14));if(E&&_ instanceof HTMLSelectElement)_.selectedIndex=Math.min(_.options.length-1,Math.max(0,_.selectedIndex+E)),_.dispatchEvent(new Event("change",{bubbles:!0}));else if(E&&_ instanceof HTMLInputElement&&_.type==="range")_.stepUp(E*5),_.dispatchEvent(new Event("input",{bubbles:!0}));else if(I.length&&[12,13,14,15].some(p)){let R=I.indexOf(document.activeElement),v=R<0?0:(R+(p(12)||p(14)?-1:1)+I.length)%I.length;I[v].focus()}p(0)&&document.activeElement?.click(),p(8)&&f(),p(1)&&T instanceof HTMLDialogElement&&!T.oncancel?T.close():(p(1)||p(9))&&!(T instanceof HTMLDialogElement)&&document.body.dispatchEvent(new KeyboardEvent("keydown",{key:p(1)?"Escape":uo("p"),bubbles:!0})),h=g,u=requestAnimationFrame(m)}window.addEventListener("gamepadconnected",()=>{u||m()},{signal:d.signal});try{m()}catch{}return{open:f,dispose(){d.abort(),cancelAnimationFrame(u)}}}function fo(i=new Date){return Number(i.toISOString().slice(0,10).replaceAll("-",""))}function Ah(i=new Date){let e=new Date(i);return e.setUTCDate(e.getUTCDate()-(e.getUTCDay()+6)%7),fo(e)}var td=["-save","-daily","-1","-2","-3"],ho=class{constructor(e,t){this.game=e;this.valid=t;this.key=e+"-journal-v1";try{this.storage=localStorage}catch{return}try{let s=this.storage.getItem(this.key);this.seen.set("",s);let r=JSON.parse(s??"null");this.validArchive(r)&&(this.archive=r)}catch{}for(let s of td)try{let r=this.storage.getItem(this.key+s);this.seen.set(s,r);let o=this.decode(r);if(o)this.slots.set(s,o);else if(r){let a=this.decode(this.storage.getItem(this.key+s+"-backup"));a&&this.slots.set(s,a),this.warning=a?"Recuperamos a cópia anterior.":"Gravação incompatível. Sua coleção continua disponível."}}catch{this.warning="O armazenamento local está indisponível."}let n=this.slots.get("-save");n&&this.daily(n.data)&&!this.slots.has("-daily")&&(this.slots.set("-daily",n),this.put("-daily",n)&&this.clear()),this.selected=this.slots.has("-save")?"-save":"-daily"}game;valid;key;archive={history:[],finds:{}};slots=new Map;selected="-save";seen=new Map;warning="";decode(e){if(e)try{let t=JSON.parse(e);if((t?.version===void 0||t.version===2)&&typeof t.label=="string"&&this.valid(t.data))return t}catch{}}storage;daily(e){let t=e;return!!(t.daily||t.game?.cfg?.daily)}confirmNew(e){let t=this.slots.get(e?"-daily":"-save");return!t||oi("Substituir o salvamento "+(e?"diário":"automático")+" ("+t.label+")? Para mantê-lo, cancele e grave uma cópia em F2.")}list(){return td.map(e=>({name:e,label:this.slots.get(e)?.label}))}select(e){return this.slots.get(e)?(this.selected=e,!0):!1}get slot(){return this.slots.get(this.selected)}manual(e){return!this.slot||!["-1","-2","-3"].includes(e)?!1:this.write(e,structuredClone(this.slot))}export(){return JSON.stringify({format:2,game:this.game,archive:this.archive,slots:Object.fromEntries(this.slots)})}import(e){let t=JSON.parse(e);if(t?.game!==this.game||t.format!==2||!t.slots||!this.validArchive(t.archive))throw Error("Arquivo incompatível");let n=new Map;for(let[r,o]of Object.entries(t.slots)){let a=this.decode(JSON.stringify(o));if(!a||!td.some(l=>l===r)||r==="-daily"&&!this.daily(a.data)||r==="-save"&&this.daily(a.data))throw Error("Partida inválida");n.set(r,a)}if(!this.storage)throw Error("Armazenamento indisponível");let s=new Map;for(let r of["",...n.keys()]){let o=this.storage.getItem(this.key+r);if(o!==this.seen.get(r))throw Error("Outra aba alterou os dados");s.set(r,o)}try{for(let[r,o]of[...n.entries(),["",t.archive]]){let a=s.get(r);a&&this.storage.setItem(this.key+r+"-backup",a),this.storage.setItem(this.key+r,JSON.stringify(o))}}catch(r){for(let[o,a]of s)a||this.storage.removeItem(this.key+o);for(let[o,a]of s)a&&this.storage.setItem(this.key+o,a);throw r}this.archive=t.archive,this.seen.set("",JSON.stringify(t.archive));for(let[r,o]of n)this.slots.set(r,o),this.seen.set(r,JSON.stringify(o));this.selected=this.slots.has("-save")?"-save":"-daily"}validArchive(e){let t=n=>typeof n?.title=="string"&&typeof n.detail=="string";return Array.isArray(e?.history)&&(e.decor===void 0||typeof e.decor=="string")&&(e.experiments===void 0||Array.isArray(e.experiments)&&e.experiments.length<=64&&e.experiments.every(n=>n&&Number.isFinite(n.value)&&[n.family,n.detail,n.recipe,n.variation].every(s=>typeof s=="string")))&&(e.awards===void 0||Array.isArray(e.awards)&&e.awards.every(t))&&(e.favorites===void 0||Array.isArray(e.favorites)&&e.favorites.length<=6&&e.favorites.every(n=>n===null||Array.isArray(n)&&n.length<=4&&n.every(s=>typeof s=="string"&&/^[a-z]+$/.test(s))))&&e.history.every(t)&&e.finds&&typeof e.finds=="object"&&!Array.isArray(e.finds)&&Object.values(e.finds).every(t)&&(!e.best||Number.isFinite(e.best.value)&&typeof e.best.detail=="string")}get favorites(){return structuredClone(this.archive.favorites)}saveFavorites(e){return this.archive.favorites=structuredClone(e),this.put("",this.archive)}get awards(){return this.archive.awards??[]}award(e,t){this.awards.some(n=>n.title===e)||((this.archive.awards??=[]).push({title:e,detail:t}),this.put("",this.archive))}get best(){return this.archive.best}get decor(){return this.archive.decor}chooseDecor(e){this.archive.decor=e,this.put("",this.archive)}get experiments(){return this.archive.experiments??[]}recordSale(e,t,n,s){let r=!1;if(e>(this.archive.best?.value??0)&&(this.archive.best={value:e,detail:t},r=!0),n&&s){let o=this.archive.experiments??=[],a=o.find(l=>l.family===n);!a&&o.length<64?(o.push({family:n,recipe:s,detail:t,value:e,variation:""}),r=!0):a&&e>a.value?(a.recipe!==s&&(a.variation=a.recipe),Object.assign(a,{recipe:s,value:e,detail:t}),r=!0):a&&a.recipe!==s&&!a.variation&&(a.variation=s,r=!0)}r&&this.put("",this.archive)}get label(){return this.slot?.label}get entries(){return this.archive.history}get finds(){return Object.values(this.archive.finds)}get current(){return this.slot&&structuredClone(this.slot.data)}put(e,t){try{if(!this.storage)return!1;let n=JSON.stringify(t);{let s=this.storage.getItem(this.key+e);if(s!==this.seen.get(e))return this.warning="Outra aba alterou esta partida. Exporte a cópia desta aba.",!1;if(n===s)return e&&!this.storage.getItem(this.key+e+"-backup")&&this.storage.setItem(this.key+e+"-backup",n),!0;e&&this.decode(s)&&this.storage.setItem(this.key+e+"-backup",s)}return this.storage.setItem(this.key+e,n),this.seen.set(e,n),!0}catch{return!1}}write(e,t){return this.slots.set(e,t),this.put(e,t)}save(e,t){return this.selected=this.daily(t)?"-daily":"-save",this.write(this.selected,{version:2,label:e,data:structuredClone(t)})}clear(){let e=this.selected;if(!(e!=="-save"&&e!=="-daily")){this.slots.delete(e);try{this.storage&&this.storage.getItem(this.key+e)===this.seen.get(e)&&(this.storage.removeItem(this.key+e),this.seen.set(e,null),this.storage.removeItem(this.key+e+"-backup"))}catch{}this.selected=this.slots.has("-save")?"-save":"-daily"}}remember(e,t,n){Object.hasOwn(this.archive.finds,e)||(this.archive.finds[e]={title:t,detail:n},this.put("",this.archive))}finish(e,t){this.clear(),this.archive.history.unshift({title:e,detail:t}),this.archive.history.length=Math.min(this.archive.history.length,12),this.put("",this.archive)}};var sf=0,Dd=1,rf=2;var Ta=1,af=2,Mr=3,ls=0,vn=1,yi=2,Ps=0,Sr=1,Nd=2,Od=3,Ud=4,of=5;var Is=100,lf=101,cf=102,df=103,uf=104,hf=200,ff=201,pf=202,mf=203,Fd=204,kd=205,gf=206,vf=207,xf=208,bf=209,yf=210,_f=211,Mf=212,Sf=213,wf=214,zo=0,Vo=1,Go=2,fr=3,Ho=4,Wo=5,qo=6,Xo=7,vl=0,Tf=1,Af=2,_i=0,Bd=1,zd=2,Vd=3,Gd=4,Hd=5,Wd=6,qd=7;var Xd=300,Ls=301,wr=302,xl=303,bl=304,jo=1e3,pi=1001,Yo=1002,rn=1003,Ef=1004;var Aa=1005;var cn=1006,yl=1007;var qi=1008;var wn=1009,jd=1010,Yd=1011,Tr=1012,_l=1013,Qn=1014,Vn=1015,ei=1016,Ml=1017,Sl=1018,Ds=1020,Jd=35902,$d=35899,Zd=1021,Kd=1022,ti=1023,zi=1026,Xi=1027,wl=1028,Tl=1029,cs=1030,Al=1031;var El=1033,Ea=33776,Ca=33777,Ra=33778,Pa=33779,Cl=35840,Rl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,Nl=37496,Ol=37488,Ul=37489,Ia=37490,Fl=37491,kl=37808,Bl=37809,zl=37810,Vl=37811,Gl=37812,Hl=37813,Wl=37814,ql=37815,Xl=37816,jl=37817,Yl=37818,Jl=37819,$l=37820,Zl=37821,Kl=36492,Ql=36494,ec=36495,tc=36283,nc=36284,La=36285,ic=36286;var aa=2300,Jo=2301,ko=2302,Td=2303,Ad=2400,Ed=2401,Cd=2402;var Cf=3200;var sc=0,Rf=1,ji="",ln="srgb",oa="srgb-linear",la="linear",Rt="srgb";var Bo=7680;var Pf=519,If=512,Lf=513,Df=514,Qd=515,Nf=516,Of=517,eu=518,tu=519,nu=35044,rc=35048;var iu="300 es",zn=2e3,pr=2001;function bm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ym(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=ca("canvas");return i.style.display="block",i}var Eh={},mr=null;function da(...i){let e="THREE."+i.shift();mr?mr("log",e,...i):console.log(e,...i)}function Ff(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Ff(i);let e="THREE."+i.shift();if(mr)mr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=Ff(i);let e="THREE."+i.shift();if(mr)mr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ra(...i){let e=i.join(" ");e in Eh||(Eh[e]=!0,nt(...i))}function kf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bf={[zo]:zo,[Go]:qo,[Ho]:Ho,[fr]:Wo,[Vo]:Vo,[qo]:Go,[Xo]:Xo,[Wo]:fr},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nd=Math.PI/180,$o=180/Math.PI;function Ns(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function _m(i,e){return(i%e+e)%e}function id(i,e,t){return(1-t)*i+t*e}function zf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vf(i,e){if(e.constructor===Float32Array)return i;let t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gf(i,e){if(e.constructor===Float32Array)return i;let t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ot=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],f=n[s+3],u=r[o+0],h=r[o+1],m=r[o+2],M=r[o+3];if(f!==M||l!==u||c!==h||d!==m){let g=l*u+c*h+d*m+f*M;g<0&&(u=-u,h=-h,m=-m,M=-M,g=-g);let p=1-a;if(g<.9995){let T=Math.acos(g),I=Math.sin(T);p=Math.sin(p*T)/I,a=Math.sin(a*T)/I,l=l*p+u*a,c=c*p+h*a,d=d*p+m*a,f=f*p+M*a}else{l=l*p+u*a,c=c*p+h*a,d=d*p+m*a,f=f*p+M*a;let T=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=T,c*=T,d*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],f=r[o],u=r[o+1],h=r[o+2],m=r[o+3];return e[t]=a*m+d*f+l*h-c*u,e[t+1]=l*m+d*u+c*f-a*h,e[t+2]=c*m+d*h+a*u-l*f,e[t+3]=d*m-a*f-l*u-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),f=a(r/2),u=l(n/2),h=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*d*f+c*h*m,this._y=c*h*f-u*d*m,this._z=c*d*m+u*h*f,this._w=c*d*f-u*h*m;break;case"YXZ":this._x=u*d*f+c*h*m,this._y=c*h*f-u*d*m,this._z=c*d*m-u*h*f,this._w=c*d*f+u*h*m;break;case"ZXY":this._x=u*d*f-c*h*m,this._y=c*h*f+u*d*m,this._z=c*d*m+u*h*f,this._w=c*d*f-u*h*m;break;case"ZYX":this._x=u*d*f-c*h*m,this._y=c*h*f+u*d*m,this._z=c*d*m-u*h*f,this._w=c*d*f+u*h*m;break;case"YZX":this._x=u*d*f+c*h*m,this._y=c*h*f+u*d*m,this._z=c*d*m-u*h*f,this._w=c*d*f-u*h*m;break;case"XZY":this._x=u*d*f-c*h*m,this._y=c*h*f-u*d*m,this._z=c*d*m+u*h*f,this._w=c*d*f+u*h*m;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],f=t[10],u=n+a+f;if(u>0){let h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(d-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(d-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+d)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),d=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*d,this.y=n+l*d+a*c-r*f,this.z=s+l*f+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sd.copy(this).projectOnVector(e),this.sub(sd)}reflect(e){return this.sub(sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sd=new Q,Ch=new gi,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],f=n[7],u=n[2],h=n[5],m=n[8],M=s[0],g=s[3],p=s[6],T=s[1],I=s[4],_=s[7],E=s[2],R=s[5],v=s[8];return r[0]=o*M+a*T+l*E,r[3]=o*g+a*I+l*R,r[6]=o*p+a*_+l*v,r[1]=c*M+d*T+f*E,r[4]=c*g+d*I+f*R,r[7]=c*p+d*_+f*v,r[2]=u*M+h*T+m*E,r[5]=u*g+h*I+m*R,r[8]=u*p+h*_+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=d*o-a*c,u=a*l-d*r,h=c*r-o*l,m=t*f+n*u+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return e[0]=f*M,e[1]=(s*c-d*n)*M,e[2]=(a*n-s*o)*M,e[3]=u*M,e[4]=(d*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=h*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rd.makeScale(e,t)),this}rotate(e){return ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rd.makeRotation(-e)),this}translate(e,t){return ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rd=new st,Rh=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mm(){let i={enabled:!0,workingColorSpace:oa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?la:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[oa]:{primaries:e,whitePoint:n,transfer:la,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Rh,fromXYZ:Ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var _t=Mm();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,Zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=ca("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ad(s[o].image)):r.push(ad(s[o]))}else r=ad(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ad(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var wm=0,od=new Q,gn=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pi,s=pi,r=cn,o=qi,a=ti,l=wn,c=i.DEFAULT_ANISOTROPY,d=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Ns(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(od).x}get height(){return this.source.getSize(od).y}get depth(){return this.source.getSize(od).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jo:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jo:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Xd;gn.DEFAULT_ANISOTROPY=1;var Ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],f=l[8],u=l[1],h=l[5],m=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+M)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,_=(h+1)/2,E=(p+1)/2,R=(d+u)/4,v=(f+M)/4,S=(m+g)/4;return I>_&&I>E?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=R/n,r=v/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=S/r),this.set(n,s,r,t),this}let T=Math.sqrt((g-m)*(g-m)+(f-M)*(f-M)+(u-d)*(u-d));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(f-M)/T,this.z=(u-d)/T,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ko=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ua=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,d,f,u,h,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,d,f,u,h,m,M,g)}set(e,t,n,s,r,o,a,l,c,d,f,u,h,m,M,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=f,p[14]=u,p[3]=h,p[7]=m,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Js.setFromMatrixColumn(e,0).length(),r=1/Js.setFromMatrixColumn(e,1).length(),o=1/Js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*d,h=o*f,m=a*d,M=a*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=h+m*c,t[5]=u-M*c,t[9]=-a*l,t[2]=M-u*c,t[6]=m+h*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*d,h=l*f,m=c*d,M=c*f;t[0]=u+M*a,t[4]=m*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*d,t[9]=-a,t[2]=h*a-m,t[6]=M+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*d,h=l*f,m=c*d,M=c*f;t[0]=u-M*a,t[4]=-o*f,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*d,t[9]=M-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*d,h=o*f,m=a*d,M=a*f;t[0]=l*d,t[4]=m*c-h,t[8]=u*c+M,t[1]=l*f,t[5]=M*c+u,t[9]=h*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,h=o*c,m=a*l,M=a*c;t[0]=l*d,t[4]=M-u*f,t[8]=m*f+h,t[1]=f,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=h*f+m,t[10]=u-M*f}else if(e.order==="XZY"){let u=o*l,h=o*c,m=a*l,M=a*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=u*f+M,t[5]=o*d,t[9]=h*f-m,t[2]=m*f-h,t[6]=a*d,t[10]=M*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tm,e,Am)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Ki.crossVectors(n,An),Ki.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ki.crossVectors(n,An)),Ki.normalize(),po.crossVectors(An,Ki),s[0]=Ki.x,s[4]=po.x,s[8]=An.x,s[1]=Ki.y,s[5]=po.y,s[9]=An.y,s[2]=Ki.z,s[6]=po.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],f=n[5],u=n[9],h=n[13],m=n[2],M=n[6],g=n[10],p=n[14],T=n[3],I=n[7],_=n[11],E=n[15],R=s[0],v=s[4],S=s[8],O=s[12],D=s[1],U=s[5],V=s[9],Z=s[13],P=s[2],W=s[6],J=s[10],K=s[14],oe=s[3],$=s[7],le=s[11],he=s[15];return r[0]=o*R+a*D+l*P+c*oe,r[4]=o*v+a*U+l*W+c*$,r[8]=o*S+a*V+l*J+c*le,r[12]=o*O+a*Z+l*K+c*he,r[1]=d*R+f*D+u*P+h*oe,r[5]=d*v+f*U+u*W+h*$,r[9]=d*S+f*V+u*J+h*le,r[13]=d*O+f*Z+u*K+h*he,r[2]=m*R+M*D+g*P+p*oe,r[6]=m*v+M*U+g*W+p*$,r[10]=m*S+M*V+g*J+p*le,r[14]=m*O+M*Z+g*K+p*he,r[3]=T*R+I*D+_*P+E*oe,r[7]=T*v+I*U+_*W+E*$,r[11]=T*S+I*V+_*J+E*le,r[15]=T*O+I*Z+_*K+E*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],f=e[6],u=e[10],h=e[14],m=e[3],M=e[7],g=e[11],p=e[15],T=l*h-c*u,I=a*h-c*f,_=a*u-l*f,E=o*h-c*d,R=o*u-l*d,v=o*f-a*d;return t*(M*T-g*I+p*_)-n*(m*T-g*E+p*R)+s*(m*I-M*E+p*v)-r*(m*_-M*R+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],d=e[10];return t*(o*d-a*c)-n*(r*d-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],f=e[9],u=e[10],h=e[11],m=e[12],M=e[13],g=e[14],p=e[15],T=t*a-n*o,I=t*l-s*o,_=t*c-r*o,E=n*l-s*a,R=n*c-r*a,v=s*c-r*l,S=d*M-f*m,O=d*g-u*m,D=d*p-h*m,U=f*g-u*M,V=f*p-h*M,Z=u*p-h*g,P=T*Z-I*V+_*U+E*D-R*O+v*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/P;return e[0]=(a*Z-l*V+c*U)*W,e[1]=(s*V-n*Z-r*U)*W,e[2]=(M*v-g*R+p*E)*W,e[3]=(u*R-f*v-h*E)*W,e[4]=(l*D-o*Z-c*O)*W,e[5]=(t*Z-s*D+r*O)*W,e[6]=(g*_-m*v-p*I)*W,e[7]=(d*v-u*_+h*I)*W,e[8]=(o*V-a*D+c*S)*W,e[9]=(n*D-t*V-r*S)*W,e[10]=(m*R-M*_+p*T)*W,e[11]=(f*_-d*R-h*T)*W,e[12]=(a*O-o*U-l*S)*W,e[13]=(t*U-n*O+s*S)*W,e[14]=(M*I-m*E-g*T)*W,e[15]=(d*E-f*I+u*T)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,f=a+a,u=r*c,h=r*d,m=r*f,M=o*d,g=o*f,p=a*f,T=l*c,I=l*d,_=l*f,E=n.x,R=n.y,v=n.z;return s[0]=(1-(M+p))*E,s[1]=(h+_)*E,s[2]=(m-I)*E,s[3]=0,s[4]=(h-_)*R,s[5]=(1-(u+p))*R,s[6]=(g+T)*R,s[7]=0,s[8]=(m+I)*v,s[9]=(g-T)*v,s[10]=(1-(u+M))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,d=1/a,f=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=d,jn.elements[5]*=d,jn.elements[6]*=d,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,t.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,d=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),h=(n+s)/(n-s),m,M;if(l)m=r/(o-r),M=o*r/(o-r);else if(a===zn)m=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===pr)m=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zn,l=!1){let c=this.elements,d=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),h=-(n+s)/(n-s),m,M;if(l)m=1/(o-r),M=o/(o-r);else if(a===zn)m=-2/(o-r),M=-(o+r)/(o-r);else if(a===pr)m=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Js=new Q,jn=new Pt,Tm=new Q(0,0,0),Am=new Q(1,1,1),Ki=new Q,po=new Q,An=new Q,Ih=new Pt,Lh=new gi,Vi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],f=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,h),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Em=0,Dh=new Q,$s=new gi,Di=new Pt,mo=new Q,$r=new Q,Cm=new Q,Rm=new gi,Nh=new Q(1,0,0),Oh=new Q(0,1,0),Uh=new Q(0,0,1),Fh={type:"added"},Pm={type:"removed"},Zs={type:"childadded",child:null},ld={type:"childremoved",child:null},an=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Q,t=new Vi,n=new gi,s=new Q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new st}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Nh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(Uh,e)}translateOnAxis(e,t){return Dh.copy(e).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(Uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mo.copy(e):mo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt($r,mo,this.up):Di.lookAt(mo,$r,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Di),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fh),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pm),ld.child=e,this.dispatchEvent(ld),ld.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fh),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,Cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),f=o(e.shapes),u=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};an.DEFAULT_UP=new Q(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Im={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let g=t.getJointPose(M,n),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=d.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&u>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Im)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},go={h:0,s:0,l:0};function cd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=_m(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=cd(o,r,e+1/3),this.g=cd(o,r,e),this.b=cd(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=Hf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return _t.workingToColorSpace(un.copy(this),e),Math.round(St(un.r*255,0,255))*65536+Math.round(St(un.g*255,0,255))*256+Math.round(St(un.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=ln){_t.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(go);let n=id(Qi.h,go.h,t),s=id(Qi.s,go.s,t),r=id(Qi.l,go.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new rt;rt.NAMES=Hf;var Zn=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new Q,Ni=new Q,dd=new Q,Oi=new Q,Ks=new Q,Qs=new Q,kh=new Q,ud=new Q,hd=new Q,fd=new Q,pd=new Ft,md=new Ft,gd=new Ft,ki=class i{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),Ni.subVectors(n,t),dd.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(Ni),l=Yn.dot(dd),c=Ni.dot(Ni),d=Ni.dot(dd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,h=(c*l-a*d)*u,m=(o*d-a*l)*u;return r.set(1-h-m,m,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return pd.setScalar(0),md.setScalar(0),gd.setScalar(0),pd.fromBufferAttribute(e,t),md.fromBufferAttribute(e,n),gd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pd,r.x),o.addScaledVector(md,r.y),o.addScaledVector(gd,r.z),o}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),Ni.subVectors(e,t),Yn.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),Yn.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ks.subVectors(s,n),Qs.subVectors(r,n),ud.subVectors(e,n);let l=Ks.dot(ud),c=Qs.dot(ud);if(l<=0&&c<=0)return t.copy(n);hd.subVectors(e,s);let d=Ks.dot(hd),f=Qs.dot(hd);if(d>=0&&f<=d)return t.copy(s);let u=l*f-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),t.copy(n).addScaledVector(Ks,o);fd.subVectors(e,r);let h=Ks.dot(fd),m=Qs.dot(fd);if(m>=0&&h<=m)return t.copy(r);let M=h*c-l*m;if(M<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Qs,a);let g=d*m-h*f;if(g<=0&&f-d>=0&&h-m>=0)return kh.subVectors(r,s),a=(f-d)/(f-d+(h-m)),t.copy(s).addScaledVector(kh,a);let p=1/(g+M+u);return o=M*p,a=u*p,t.copy(n).addScaledVector(Ks,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),xo.subVectors(this.max,Zr),er.subVectors(e.a,Zr),tr.subVectors(e.b,Zr),nr.subVectors(e.c,Zr),es.subVectors(tr,er),ts.subVectors(nr,tr),ys.subVectors(er,nr);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-ys.z,ys.y,es.z,0,-es.x,ts.z,0,-ts.x,ys.z,0,-ys.x,-es.y,es.x,0,-ts.y,ts.x,0,-ys.y,ys.x,0];return!vd(t,er,tr,nr,xo)||(t=[1,0,0,0,1,0,0,0,1],!vd(t,er,tr,nr,xo))?!1:(bo.crossVectors(es,ts),t=[bo.x,bo.y,bo.z],vd(t,er,tr,nr,xo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Jn=new Q,vo=new vi,er=new Q,tr=new Q,nr=new Q,es=new Q,ts=new Q,ys=new Q,Zr=new Q,xo=new Q,bo=new Q,_s=new Q;function vd(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),d=n.dot(_s);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Xt=new Q,yo=new ot,Lm=0,mn=class extends mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?ac(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yo.fromBufferAttribute(this,t),yo.applyMatrix3(e),this.setXY(t,yo.x,yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gf(e,this.array)}};var ha=class extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fa=class extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var jt=class extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dm=new vi,Kr=new Q,xd=new Q,is=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(xd)),this.expandByPoint(Kr.copy(e.center).sub(xd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nm=0,Bn=new Pt,bd=new an,ir=new Q,En=new vi,Qr=new vi,sn=new Q,In=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bm(e)?fa:ha)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return bd.lookAt(e),bd.updateMatrix(),this.applyMatrix4(bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(En.min,Qr.min),En.expandByPoint(sn),sn.addVectors(En.max,Qr.max),En.expandByPoint(sn)):(En.expandByPoint(Qr.min),En.expandByPoint(Qr.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)sn.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(e,c),sn.add(ir)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)a[O]=new Q,l[O]=new Q;let d=new Q,f=new Q,u=new Q,h=new ot,m=new ot,M=new ot,g=new Q,p=new Q;function T(O,D,U){c[O]=c[D]=c[U]=1,d.fromBufferAttribute(n,O),f.fromBufferAttribute(n,D),u.fromBufferAttribute(n,U),h.fromBufferAttribute(r,O),m.fromBufferAttribute(r,D),M.fromBufferAttribute(r,U),f.sub(d),u.sub(d),m.sub(h),M.sub(h);let V=1/(m.x*M.y-M.x*m.y);isFinite(V)&&(g.copy(f).multiplyScalar(M.y).addScaledVector(u,-m.y).multiplyScalar(V),p.copy(u).multiplyScalar(m.x).addScaledVector(f,-M.x).multiplyScalar(V),a[O].add(g),a[D].add(g),a[U].add(g),l[O].add(p),l[D].add(p),l[U].add(p))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let O=0,D=I.length;O<D;++O){let U=I[O],V=U.start,Z=U.count;for(let P=V,W=V+Z;P<W;P+=3)T(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let _=new Q,E=new Q,R=new Q,v=new Q;function S(O){R.fromBufferAttribute(s,O),v.copy(R);let D=a[O];_.copy(D),_.sub(R.multiplyScalar(R.dot(D))).normalize(),E.crossVectors(v,D);let V=E.dot(l[O])<0?-1:1;o.setXYZW(O,_.x,_.y,_.z,V)}for(let O=0,D=n.count;O<D;++O)c[O]&&S(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);let s=new Q,r=new Q,o=new Q,a=new Q,l=new Q,c=new Q,d=new Q,f=new Q;if(e)for(let u=0,h=e.count;u<h;u+=3){let m=e.getX(u+0),M=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),a.add(d),l.add(d),c.add(d),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,f=a.normalized,u=new c.constructor(l.length*d),h=0,m=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?h=l[M]*a.data.stride+a.offset:h=l[M]*d;for(let p=0;p<d;p++)u[m++]=c[h++]}return new mn(u,d,f)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,f=c.length;d<f;d++){let u=c[d],h=e(u,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let f=0,u=c.length;f<u;f++){let h=c[f];d.push(h.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],f=r[c];for(let u=0,h=f.length;u<h;u++)d.push(f[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},el=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=Ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ns()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new Q,pa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ac(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gf(e,this.data.array)}},yd=new Q,Om=new Q,Um=new st,$n=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yd.subVectors(n,t).cross(Om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Um.getNormalMatrix(e),s=this.coplanarPoint(yd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fm=0,Gi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Sr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fd,this.blendDst=kd,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},br=class extends Gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sr,ea=new Q,rr=new Q,ar=new Q,or=new ot,ta=new ot,Wf=new Pt,_o=new Q,na=new Q,Mo=new Q,zh=new ot,_d=new ot,Vh=new ot,ma=class extends an{constructor(e=new br){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new In;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new el(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new pa(n,3,0,!1)),sr.setAttribute("uv",new pa(n,2,3,!1))}this.geometry=sr,this.material=e,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),Wf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-ar.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;So(_o.set(-.5,-.5,0),ar,o,rr,s,r),So(na.set(.5,-.5,0),ar,o,rr,s,r),So(Mo.set(.5,.5,0),ar,o,rr,s,r),zh.set(0,0),_d.set(1,0),Vh.set(1,1);let a=e.ray.intersectTriangle(_o,na,Mo,!1,ea);if(a===null&&(So(na.set(-.5,.5,0),ar,o,rr,s,r),_d.set(0,1),a=e.ray.intersectTriangle(_o,Mo,na,!1,ea),a===null))return;let l=e.ray.origin.distanceTo(ea);l<e.near||l>e.far||t.push({distance:l,point:ea.clone(),uv:ki.getInterpolation(ea,_o,na,Mo,zh,_d,Vh,new ot),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function So(i,e,t,n,s,r){or.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ta.x=r*or.x-s*or.y,ta.y=s*or.x+r*or.y):ta.copy(or),i.copy(e),i.x+=ta.x,i.y+=ta.y,i.applyMatrix4(Wf)}var Fi=new Q,Md=new Q,wo=new Q,To=new Q,ga=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Md.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),To.copy(this.origin).sub(Md);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wo),a=To.dot(this.direction),l=-To.dot(wo),c=To.lengthSq(),d=Math.abs(1-o*o),f,u,h,m;if(d>0)if(f=o*l-a,u=o*a-l,m=r*d,f>=0)if(u>=-m)if(u<=m){let M=1/d;f*=M,u*=M,h=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),h=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),h=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),h=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),h=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Md).addScaledVector(wo,u),h}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,f=e.x-o.x,u=e.y-o.y,h=e.z-o.z,m=t.x-o.x,M=t.y-o.y,g=t.z-o.z,p=n.x-o.x,T=n.y-o.y,I=n.z-o.z,_=Math.abs(l),E=Math.abs(c),R=Math.abs(d),v,S,O,D,U,V,Z,P,W,J,K,oe;if(_>=E&&_>=R?(O=l,V=f,W=m,oe=p,l>=0?(v=c,S=d,D=u,U=h,Z=M,P=g,J=T,K=I):(v=d,S=c,D=h,U=u,Z=g,P=M,J=I,K=T)):E>=R?(O=c,V=u,W=M,oe=T,c>=0?(v=d,S=l,D=h,U=f,Z=g,P=m,J=I,K=p):(v=l,S=d,D=f,U=h,Z=m,P=g,J=p,K=I)):(O=d,V=h,W=g,oe=I,d>=0?(v=l,S=c,D=f,U=u,Z=m,P=M,J=p,K=T):(v=c,S=l,D=u,U=f,Z=M,P=m,J=T,K=p)),O===0)return null;let $=v/O,le=S/O,he=1/O,Ee=D-$*V,Fe=U-le*V,ae=Z-$*W,Ce=P-le*W,Ue=J-$*oe,je=K-le*oe,Pe=Ue*Ce-je*ae,Ge=Ee*je-Fe*Ue,bt=ae*Fe-Ce*Ee;if(s){if(Pe<0||Ge<0||bt<0)return null}else if((Pe<0||Ge<0||bt<0)&&(Pe>0||Ge>0||bt>0))return null;let Je=Pe+Ge+bt;if(Je===0)return null;let vt=he*(Pe*V+Ge*W+bt*oe);return(Je>0?vt<0:vt>0)?null:this.at(vt/Je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xi=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gh=new Pt,Ms=new ga,Ao=new is,Hh=new Q,Eo=new Q,Co=new Q,Ro=new Q,Sd=new Q,Po=new Q,Wh=new Q,Io=new Q,Ot=class extends an{constructor(e=new In,t=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=a[l],f=r[l];d!==0&&(Sd.fromBufferAttribute(f,e),o?Po.addScaledVector(Sd,d):Po.addScaledVector(Sd.sub(t),d))}t.add(Po)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(Ao.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(Ao,Hh)===null||Ms.origin.distanceToSquared(Hh)>(e.far-e.near)**2))&&(Gh.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,M=u.length;m<M;m++){let g=u[m],p=o[g.materialIndex],T=Math.max(g.start,h.start),I=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let _=T,E=I;_<E;_+=3){let R=a.getX(_),v=a.getX(_+1),S=a.getX(_+2);s=Lo(this,p,e,n,c,d,f,R,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,h.start),M=Math.min(a.count,h.start+h.count);for(let g=m,p=M;g<p;g+=3){let T=a.getX(g),I=a.getX(g+1),_=a.getX(g+2);s=Lo(this,o,e,n,c,d,f,T,I,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,M=u.length;m<M;m++){let g=u[m],p=o[g.materialIndex],T=Math.max(g.start,h.start),I=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let _=T,E=I;_<E;_+=3){let R=_,v=_+1,S=_+2;s=Lo(this,p,e,n,c,d,f,R,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,h.start),M=Math.min(l.count,h.start+h.count);for(let g=m,p=M;g<p;g+=3){let T=g,I=g+1,_=g+2;s=Lo(this,o,e,n,c,d,f,T,I,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function km(i,e,t,n,s,r,o,a){let l;if(e.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ls,a),l===null)return null;Io.copy(a),Io.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Io);return c<t.near||c>t.far?null:{distance:c,point:Io.clone(),object:i}}function Lo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Eo),i.getVertexPosition(l,Co),i.getVertexPosition(c,Ro);let d=km(i,e,t,n,Eo,Co,Ro,Wh);if(d){let f=new Q;ki.getBarycoord(Wh,Eo,Co,Ro,f),s&&(d.uv=ki.getInterpolatedAttribute(s,a,l,c,f,new ot)),r&&(d.uv1=ki.getInterpolatedAttribute(r,a,l,c,f,new ot)),o&&(d.normal=ki.getInterpolatedAttribute(o,a,l,c,f,new Q),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Q,materialIndex:0};ki.getNormal(Eo,Co,Ro,u.normal),d.face=u,d.barycoord=f}return d}var va=class extends gn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=rn,d=rn,f,u){super(null,o,a,l,c,d,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new Pt,qh=new Pt,Do=[],Xh=new vi,Bm=new Pt,ia=new Ot,sa=new is,Kn=class extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Xh.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(Xh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),sa.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),e.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),qh.multiplyMatrices(n,lr),ia.matrixWorld=qh,ia.raycast(e,Do);for(let o=0,a=Do.length;o<a;o++){let l=Do[o];l.instanceId=r,l.object=this,t.push(l)}Do.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new va(new Float32Array(s*this.count),s,this.count,wl,Vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ss=new is,zm=new ot(.5,.5),No=new Q,ss=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],f=r[5],u=r[6],h=r[7],m=r[8],M=r[9],g=r[10],p=r[11],T=r[12],I=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-o,h-d,p-m,E-T).normalize(),s[1].setComponents(c+o,h+d,p+m,E+T).normalize(),s[2].setComponents(c+a,h+f,p+M,E+I).normalize(),s[3].setComponents(c-a,h-f,p-M,E-I).normalize(),n)s[4].setComponents(l,u,g,_).normalize(),s[5].setComponents(c-l,h-u,p-g,E-_).normalize();else if(s[4].setComponents(c-l,h-u,p-g,E-_).normalize(),t===zn)s[5].setComponents(c+l,h+u,p+g,E+_).normalize();else if(t===pr)s[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let t=zm.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(No.x=s.normal.x>0?e.max.x:e.min.x,No.y=s.normal.y>0?e.max.y:e.min.y,No.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jh=new Pt,tl=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(jh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ss),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var xa=class extends gn{constructor(e=[],t=Ls,n,s,r,o,a,l,c,d){super(e,t,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ts=class extends gn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends gn{constructor(e,t,n=Qn,s,r,o,a=rn,l=rn,c,d=zi,f=1){if(d!==zi&&d!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ba=class extends Hi{constructor(e,t=Qn,n=Ls,s,r,o=rn,a=rn,l,c=zi){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ya=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mn=class i extends In{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],f=[],u=0,h=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function m(M,g,p,T,I,_,E,R,v,S,O){let D=_/v,U=E/S,V=_/2,Z=E/2,P=R/2,W=v+1,J=S+1,K=0,oe=0,$=new Q;for(let le=0;le<J;le++){let he=le*U-Z;for(let Ee=0;Ee<W;Ee++){let Fe=Ee*D-V;$[M]=Fe*T,$[g]=he*I,$[p]=P,c.push($.x,$.y,$.z),$[M]=0,$[g]=0,$[p]=R>0?1:-1,d.push($.x,$.y,$.z),f.push(Ee/v),f.push(1-le/S),K+=1}}for(let le=0;le<S;le++)for(let he=0;he<v;he++){let Ee=u+he+W*le,Fe=u+he+W*(le+1),ae=u+(he+1)+W*(le+1),Ce=u+(he+1)+W*le;l.push(Ee,Fe,Ce),l.push(Fe,ae,Ce),oe+=6}a.addGroup(h,oe,O),h+=oe,u+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yr=class i extends In{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],u=[],h=[],m=0,M=[],g=n/2,p=0;T(),o===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(d),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(h,2));function T(){let _=new Q,E=new Q,R=0,v=(t-e)/n;for(let S=0;S<=r;S++){let O=[],D=S/r,U=D*(t-e)+e;for(let V=0;V<=s;V++){let Z=V/s,P=Z*l+a,W=Math.sin(P),J=Math.cos(P);E.x=U*W,E.y=-D*n+g,E.z=U*J,f.push(E.x,E.y,E.z),_.set(W,v,J).normalize(),u.push(_.x,_.y,_.z),h.push(Z,1-D),O.push(m++)}M.push(O)}for(let S=0;S<s;S++)for(let O=0;O<r;O++){let D=M[O][S],U=M[O+1][S],V=M[O+1][S+1],Z=M[O][S+1];(e>0||O!==0)&&(d.push(D,U,Z),R+=3),(t>0||O!==r-1)&&(d.push(U,V,Z),R+=3)}c.addGroup(p,R,0),p+=R}function I(_){let E=m,R=new ot,v=new Q,S=0,O=_===!0?e:t,D=_===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,g*D,0),u.push(0,D,0),h.push(.5,.5),m++;let U=m;for(let V=0;V<=s;V++){let P=V/s*l+a,W=Math.cos(P),J=Math.sin(P);v.x=O*J,v.y=g*D,v.z=O*W,f.push(v.x,v.y,v.z),u.push(0,D,0),R.x=W*.5+.5,R.y=J*.5*D+.5,h.push(R.x,R.y),m++}for(let V=0;V<s;V++){let Z=E+V,P=U+V;_===!0?d.push(P,P+1,Z):d.push(P+1,P,Z),S+=3}c.addGroup(p,S,_===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},As=class i extends yr{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wi=class i extends In{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,f=e/a,u=t/l,h=[],m=[],M=[],g=[];for(let p=0;p<d;p++){let T=p*u-o;for(let I=0;I<c;I++){let _=I*f-r;m.push(_,-T,0),M.push(0,0,1),g.push(I/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let T=0;T<a;T++){let I=T+c*p,_=T+c*(p+1),E=T+1+c*(p+1),R=T+1+c*p;h.push(I,_,R),h.push(_,E,R)}this.setIndex(h),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(M,3)),this.setAttribute("uv",new jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Es=class i extends In{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],f=new Q,u=new Q,h=[],m=[],M=[],g=[];for(let p=0;p<=n;p++){let T=[],I=p/n,_=o+I*a,E=e*Math.cos(_),R=Math.sqrt(e*e-E*E),v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let O=S/t,D=s+O*r;f.x=-R*Math.cos(D),f.y=E,f.z=R*Math.sin(D),m.push(f.x,f.y,f.z),u.copy(f).normalize(),M.push(u.x,u.y,u.z),g.push(O+v,1-I),T.push(c++)}d.push(T)}for(let p=0;p<n;p++)for(let T=0;T<t;T++){let I=d[p][T+1],_=d[p][T],E=d[p+1][T],R=d[p+1][T+1];(p!==0||o>0)&&h.push(I,_,R),(p!==n-1||l<Math.PI)&&h.push(_,E,R)}this.setIndex(h),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(M,3)),this.setAttribute("uv",new jt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Yh(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Yh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function hn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function Yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var qf={clone:Os,merge:hn},Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=Vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nl=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Sn=class extends Gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=vl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},il=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ad,endingEnd:Ad}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ed:r=e,a=2*t-n;break;case Cd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ed:o=e,l=2*n-t;break;case Cd:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,h=this._weightNext,m=(n-t)/(s-t),M=m*m,g=M*m,p=-u*g+2*u*M-u*m,T=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*m+1,I=(-1-h)*g+(1.5+h)*M+.5*m,_=h*g-h*M;for(let E=0;E!==a;++E)r[E]=p*o[d+E]+T*o[c+E]+I*o[l+E]+_*o[f+E];return r}},al=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(s-t),f=1-d;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*d;return r}},ol=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ll=class extends rs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this.inTangents,f=this.outTangents;if(!d||!f){let m=(n-t)/(s-t),M=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*M+o[l+g]*m;return r}let u=a*2,h=e-1;for(let m=0;m!==a;++m){let M=o[c+m],g=o[l+m],p=h*u+m*2,T=f[p],I=f[p+1],_=e*u+m*2,E=d[_],R=d[_+1],v=qm(n,t,T,E,s);r[m]=Xf(v,M,I,R,g)}return r}};function Xf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Wm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function qm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Xf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Wm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oo(e.settings)&&(n.settings={inTangents:cr(e.settings.inTangents,Array),outTangents:cr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case aa:t=this.InterpolantFactoryMethodDiscrete;break;case Jo:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case Td:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return Td}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oo(this.settings)&&(Jh(this.settings.inTangents,e),Jh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oo(this.settings)&&($h(this.settings.inTangents,e),$h(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){tt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ym(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,h=f+n;for(let m=0;m!==n;++m){let M=t[f+m];if(M!==t[u+m]||M!==t[h+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let h=0;h!==n;++h)t[u+h]=t[f+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $h(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Jo;var as=class extends Ln{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=aa;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="color";var dl=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};dl.prototype.ValueTypeName="number";var ul=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let d=c+a;c!==d;c+=4)gi.slerpFlat(r,0,o,c-a,o,c,l);return r}},_a=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}};_a.prototype.ValueTypeName="quaternion";_a.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Ln{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=aa;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="vector";var fl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){let f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,u=c.length;f<u;f+=2){let h=c[f],m=c[f+1];if(h.global&&(h.lastIndex=0),h.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new fl,pl=class{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var wd=new Pt,Zh=new Q,Kh=new Q,ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),Kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){wd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===pr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(wd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Uo=new Q,Fo=new gi,fi=new Q,Sa=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uo,Fo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Uo,Fo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uo,Fo,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new Q,Qh=new ot,ef=new ot,Cn=class extends Sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(nd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Qh,ef),t.subVectors(ef,Qh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nd*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Dn=class extends Sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rd=class extends ml{constructor(){super(new Dn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Rd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Rs=class extends Ma{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var dr=-90,ur=1,_r=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(dr,ur,e,t);s.layers=this.layers,this.add(s);let r=new Cn(dr,ur,e,t);r.layers=this.layers,this.add(r);let o=new Cn(dr,ur,e,t);o.layers=this.layers,this.add(o);let a=new Cn(dr,ur,e,t);a.layers=this.layers,this.add(a);let l=new Cn(dr,ur,e,t);l.layers=this.layers,this.add(l);let c=new Cn(dr,ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,u,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},gl=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ru="\\[\\]\\.:\\/",Xm=new RegExp("["+ru+"]","g"),au="[^"+ru+"]",jm="[^"+ru.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",au),Jm=/(WCOD+)?/.source.replace("WCOD",jm),$m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),Zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),Km=new RegExp("^"+Ym+Jm+$m+Zm+"$"),Qm=["material","materials","bones","map"],Pd=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(e){let t=Km.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Pd;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a_=new Float32Array(1);var tf=new Pt,wa=class{constructor(e,t,n=0,s=1/0){this.ray=new ga(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tf),this}intersectObject(e,t=!0,n=[]){return Id(e,this,n,t),n.sort(nf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Id(e[s],this,n,t);return n.sort(nf),n}};function nf(i,e){return i.distance-e.distance}function Id(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Id(r[o],e,t,!0)}}var Ld=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ou(i,e,t,n){let s=eg(n);switch(t){case Zd:return i*e;case wl:return i*e/s.components*s.byteLength;case Tl:return i*e/s.components*s.byteLength;case cs:return i*e*2/s.components*s.byteLength;case Al:return i*e*2/s.components*s.byteLength;case Kd:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case El:return i*e*4/s.components*s.byteLength;case Ea:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Il:return Math.max(i,16)*Math.max(e,8)/4;case Cl:case Pl:return Math.max(i,8)*Math.max(e,8)/2;case Ll:case Dl:case Ol:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nl:case Ia:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kl:case Ql:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case La:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eg(i){switch(i){case wn:case jd:return{byteLength:1,components:1};case Tr:case Yd:case ei:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case Qn:case _l:case Vn:return{byteLength:4,components:1};case Jd:case $d:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ng(i){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let d=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,d);else{f.sort((h,m)=>h.start-m.start);let u=0;for(let h=1;h<f.length;h++){let m=f[u],M=f[h];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++u,f[u]=M)}f.length=u+1;for(let h=0,m=f.length;h<m;h++){let M=f[h];i.bufferSubData(c,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ig=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ag=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ug=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,vg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ag=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Eg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ng=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Yg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$g=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,e0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,t0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,h0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,A0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,V0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,G0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,dv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,uv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,_v=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Sv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ev=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Iv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ov=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mt={alphahash_fragment:ig,alphahash_pars_fragment:sg,alphamap_fragment:rg,alphamap_pars_fragment:ag,alphatest_fragment:og,alphatest_pars_fragment:lg,aomap_fragment:cg,aomap_pars_fragment:dg,batching_pars_vertex:ug,batching_vertex:hg,begin_vertex:fg,beginnormal_vertex:pg,bsdfs:mg,iridescence_fragment:gg,bumpmap_pars_fragment:vg,clipping_planes_fragment:xg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:yg,clipping_planes_vertex:_g,color_fragment:Mg,color_pars_fragment:Sg,color_pars_vertex:wg,color_vertex:Tg,common:Ag,defaultnormal_vertex:Eg,displacementmap_pars_vertex:Cg,displacementmap_vertex:Rg,emissivemap_fragment:Pg,emissivemap_pars_fragment:Ig,colorspace_fragment:Lg,colorspace_pars_fragment:Dg,envmap_fragment:Ng,envmap_common_pars_fragment:Og,envmap_pars_fragment:Ug,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Yg,envmap_vertex:kg,fog_vertex:Bg,fog_pars_vertex:zg,fog_fragment:Vg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Hg,lightmap_pars_fragment:Wg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Xg,lights_pars_begin:jg,lights_toon_fragment:Jg,lights_toon_pars_fragment:$g,lights_phong_fragment:Zg,lights_phong_pars_fragment:Kg,lights_physical_fragment:Qg,lights_physical_pars_fragment:e0,lights_fragment_begin:t0,lights_fragment_maps:n0,lights_fragment_end:i0,lightprobes_pars_fragment:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:a0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:d0,map_particle_fragment:u0,map_particle_pars_fragment:h0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:v0,morphtarget_pars_vertex:x0,morphtarget_vertex:b0,normal_fragment_begin:y0,normal_fragment_maps:_0,normal_pars_fragment:M0,normal_pars_vertex:S0,normal_vertex:w0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:A0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:C0,iridescence_pars_fragment:R0,opaque_fragment:P0,packing:I0,premultiplied_alpha_fragment:L0,project_vertex:D0,dithering_fragment:N0,dithering_pars_fragment:O0,roughnessmap_fragment:U0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:B0,shadowmap_vertex:z0,shadowmask_pars_fragment:V0,skinbase_vertex:G0,skinning_pars_vertex:H0,skinning_vertex:W0,skinnormal_vertex:q0,specularmap_fragment:X0,specularmap_pars_fragment:j0,tonemapping_fragment:Y0,tonemapping_pars_fragment:J0,transmission_fragment:$0,transmission_pars_fragment:Z0,uv_pars_fragment:K0,uv_pars_vertex:Q0,uv_vertex:ev,worldpos_vertex:tv,background_vert:nv,background_frag:iv,backgroundCube_vert:sv,backgroundCube_frag:rv,cube_vert:av,cube_frag:ov,depth_vert:lv,depth_frag:cv,distance_vert:dv,distance_frag:uv,equirect_vert:hv,equirect_frag:fv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:vv,meshlambert_vert:xv,meshlambert_frag:bv,meshmatcap_vert:yv,meshmatcap_frag:_v,meshnormal_vert:Mv,meshnormal_frag:Sv,meshphong_vert:wv,meshphong_frag:Tv,meshphysical_vert:Av,meshphysical_frag:Ev,meshtoon_vert:Cv,meshtoon_frag:Rv,points_vert:Pv,points_frag:Iv,shadow_vert:Lv,shadow_frag:Dv,sprite_vert:Nv,sprite_frag:Ov},Ne={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Si={basic:{uniforms:hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:hn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:hn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:hn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new rt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:hn([Ne.points,Ne.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:hn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:hn([Ne.common,Ne.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:hn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:hn([Ne.sprite,Ne.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:hn([Ne.common,Ne.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:hn([Ne.lights,Ne.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Si.physical={uniforms:hn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var oc={r:0,b:0,g:0},Uv=new Pt,gp=new st;gp.set(-1,0,0,0,1,0,0,0,1);function Fv(i,e,t,n,s,r){let o=new rt(0),a=s===!0?0:1,l,c,d=null,f=0,u=null;function h(T){let I=T.isScene===!0?T.background:null;if(I&&I.isTexture){let _=T.backgroundBlurriness>0;I=e.get(I,_)}return I}function m(T){let I=!1,_=h(T);_===null?g(o,a):_&&_.isColor&&(g(_,1),I=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,I){let _=h(I);_&&_.isCubeTexture?(c===void 0&&(c=new Ot(new Mn(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Os(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,R,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(I.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gp),c.material.toneMapped=_t.getTransfer(_.colorSpace)!==Rt,(d!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ot(new Wi(2,2),new bi({name:"BackgroundMaterial",uniforms:Os(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==Rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function g(T,I){T.getRGB(oc,su(i)),t.buffers.color.setClear(oc.r,oc.g,oc.b,I,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(T,I=1){o.set(T),a=I,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,g(o,a)},render:m,addToRenderList:M,dispose:p}}function kv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(U,V,Z,P,W){let J=!1,K=f(U,P,Z,V);r!==K&&(r=K,c(r.object)),J=h(U,P,Z,W),J&&m(U,P,Z,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,_(U,V,Z,P),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function d(U){return i.deleteVertexArray(U)}function f(U,V,Z,P){let W=P.wireframe===!0,J=n[V.id];J===void 0&&(J={},n[V.id]=J);let K=U.isInstancedMesh===!0?U.id:0,oe=J[K];oe===void 0&&(oe={},J[K]=oe);let $=oe[Z.id];$===void 0&&($={},oe[Z.id]=$);let le=$[W];return le===void 0&&(le=u(l()),$[W]=le),le}function u(U){let V=[],Z=[],P=[];for(let W=0;W<t;W++)V[W]=0,Z[W]=0,P[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Z,attributeDivisors:P,object:U,attributes:{},index:null}}function h(U,V,Z,P){let W=r.attributes,J=V.attributes,K=0,oe=Z.getAttributes();for(let $ in oe)if(oe[$].location>=0){let he=W[$],Ee=J[$];if(Ee===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(Ee=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(Ee=U.instanceColor)),he===void 0||he.attribute!==Ee||Ee&&he.data!==Ee.data)return!0;K++}return r.attributesNum!==K||r.index!==P}function m(U,V,Z,P){let W={},J=V.attributes,K=0,oe=Z.getAttributes();for(let $ in oe)if(oe[$].location>=0){let he=J[$];he===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(he=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(he=U.instanceColor));let Ee={};Ee.attribute=he,he&&he.data&&(Ee.data=he.data),W[$]=Ee,K++}r.attributes=W,r.attributesNum=K,r.index=P}function M(){let U=r.newAttributes;for(let V=0,Z=U.length;V<Z;V++)U[V]=0}function g(U){p(U,0)}function p(U,V){let Z=r.newAttributes,P=r.enabledAttributes,W=r.attributeDivisors;Z[U]=1,P[U]===0&&(i.enableVertexAttribArray(U),P[U]=1),W[U]!==V&&(i.vertexAttribDivisor(U,V),W[U]=V)}function T(){let U=r.newAttributes,V=r.enabledAttributes;for(let Z=0,P=V.length;Z<P;Z++)V[Z]!==U[Z]&&(i.disableVertexAttribArray(Z),V[Z]=0)}function I(U,V,Z,P,W,J,K){K===!0?i.vertexAttribIPointer(U,V,Z,W,J):i.vertexAttribPointer(U,V,Z,P,W,J)}function _(U,V,Z,P){M();let W=P.attributes,J=Z.getAttributes(),K=V.defaultAttributeValues;for(let oe in J){let $=J[oe];if($.location>=0){let le=W[oe];if(le===void 0&&(oe==="instanceMatrix"&&U.instanceMatrix&&(le=U.instanceMatrix),oe==="instanceColor"&&U.instanceColor&&(le=U.instanceColor)),le!==void 0){let he=le.normalized,Ee=le.itemSize,Fe=e.get(le);if(Fe===void 0)continue;let ae=Fe.buffer,Ce=Fe.type,Ue=Fe.bytesPerElement,je=Ce===i.INT||Ce===i.UNSIGNED_INT||le.gpuType===_l;if(le.isInterleavedBufferAttribute){let Pe=le.data,Ge=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,bt=le.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let Je=0;Je<$.locationSize;Je++)p($.location+Je,Pe.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Je=0;Je<$.locationSize;Je++)g($.location+Je);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Je=0;Je<$.locationSize;Je++)I($.location+Je,Ee/$.locationSize,Ce,he,Ge*Ue,(bt+Ee/$.locationSize*Je)*Ue,je)}else{if(le.isInstancedBufferAttribute){for(let Pe=0;Pe<$.locationSize;Pe++)p($.location+Pe,le.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Pe=0;Pe<$.locationSize;Pe++)g($.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Pe=0;Pe<$.locationSize;Pe++)I($.location+Pe,Ee/$.locationSize,Ce,he,Ee*Ue,Ee/$.locationSize*Pe*Ue,je)}}else if(K!==void 0){let he=K[oe];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv($.location,he);break;case 3:i.vertexAttrib3fv($.location,he);break;case 4:i.vertexAttrib4fv($.location,he);break;default:i.vertexAttrib1fv($.location,he)}}}}T()}function E(){O();for(let U in n){let V=n[U];for(let Z in V){let P=V[Z];for(let W in P){let J=P[W];for(let K in J)d(J[K].object),delete J[K];delete P[W]}}delete n[U]}}function R(U){if(n[U.id]===void 0)return;let V=n[U.id];for(let Z in V){let P=V[Z];for(let W in P){let J=P[W];for(let K in J)d(J[K].object),delete J[K];delete P[W]}}delete n[U.id]}function v(U){for(let V in n){let Z=n[V];for(let P in Z){let W=Z[P];if(W[U.id]===void 0)continue;let J=W[U.id];for(let K in J)d(J[K].object),delete J[K];delete W[U.id]}}}function S(U){for(let V in n){let Z=n[V],P=U.isInstancedMesh===!0?U.id:0,W=Z[P];if(W!==void 0){for(let J in W){let K=W[J];for(let oe in K)d(K[oe].object),delete K[oe];delete W[J]}delete Z[P],Object.keys(Z).length===0&&delete n[V]}}}function O(){D(),o=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:g,disableUnusedAttributes:T}}function Bv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function a(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let h=0;h<d;h++)u+=c[h];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ti&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==wn&&v!==Vn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(nt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:I,maxFragmentUniforms:_,maxSamples:E,samples:R}}function Vv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new $n,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let h=f.length!==0||u||n!==0||s;return s=u,n=f.length,h},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,h){let m=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?d(null):c();else{let T=r?0:n,I=T*4,_=p.clippingState||null;l.value=_,_=d(m,u,I,h);for(let E=0;E!==I;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(f,u,h,m){let M=f!==null?f.length:0,g=null;if(M!==0){if(g=l.value,m!==!0||g===null){let p=h+M*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let I=0,_=h;I!==M;++I,_+=4)o.copy(f[I]).applyMatrix4(T,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}var Oa=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Mn(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Ps});r.uniforms.tEquirect.value=t;let o=new Ot(s,r),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=cn),new _r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Yf=256,Gv=3,Hv=20,vp=256,xp=16,Wv=3,qv=new Q,Xv=new rt,cc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new Ot(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=qv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Xv));let g=new _r(n,s,d);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=h,l.autoClearStencil=m,e.background=M,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yf,zf(e))}_fromTexture(e,t){e.mapping===Ls||e.mapping===wr?this._setSize(e.image.length===0?Yf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Jf(e,!1,!1),n=Math.log2(e)-Gv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ls||e.mapping===wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$f()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jv(),this._integrationMaterial=Yv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Wv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(vp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Jv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Jf(i,e,t){return new Oa(i,{minFilter:qi,generateMipmaps:e,type:ei,colorSpace:oa,depthBuffer:t})}function Ua(i,e,t){return new bi({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:vn,blending:Ps,depthTest:!1,depthWrite:!1})}function jv(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Yv(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jv(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $f(){return Ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Zf(){return Ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $v(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,h=!1){return u==null?null:h?o(u):r(u)}function r(u){if(u&&u.isTexture){let h=u.mapping;if(h===xl||h===bl)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let M=new Oa(m.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let h=u.mapping,m=h===xl||h===bl,M=h===Ls||h===wr;if(m||M){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new cc(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let T=u.image;return m&&T&&T.height>0||M&&T&&l(T)?(n===null&&(n=new cc(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function a(u,h){return h===xl?u.mapping=Ls:h===bl&&(u.mapping=wr),u}function l(u){let h=0,m=6;for(let M=0;M<m;M++)u[M]!==void 0&&h++;return h===m}function c(u){let h=u.target;h.removeEventListener("dispose",c);let m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function d(u){let h=u.target;h.removeEventListener("dispose",d);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Zv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ra("WebGLRenderer: "+n+" extension not supported."),s}}}function Kv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let M=r.get(m);M&&(e.remove(M),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function d(m){let M=m.attributes;for(let g in M)e.update(M[g],i.ARRAY_BUFFER)}function f(m){let M=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let T=M!==null?M.array.length:g.array.length/3-1,I=g.count>=65535?fa:ha,_=new I(Math.ceil(T/3)*6,1),E=_.array;if(M!==null){let v=M.array;p=M.version;for(let S=0,O=0;S<T;S+=3){let D=v[S+0],U=v[S+1],V=v[S+2];E[O++]=D,E[O++]=U,E[O++]=U,E[O++]=V,E[O++]=V,E[O++]=D}}else{p=g.version;for(let v=0,S=0;v<T;v+=3){let O=v+0,D=v+1,U=v+2;E[S++]=O,E[S++]=D,E[S++]=D,E[S++]=U,E[S++]=U,E[S++]=O}}_.version=p;let R=r.get(m);R&&e.remove(R),r.set(m,_)}function u(m){let M=r.get(m);if(M){let g=m.index;g!==null&&M.version<g.version&&f(m)}else f(m);return r.get(m)}function h(){for(let m in s){let M=s[m].deref();M!==void 0&&l(M)}}return{get:c,update:d,getWireframeAttribute:u,dispose:h}}function Qv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,h){h!==0&&(i.drawElementsInstanced(n,u,r,f*o,h),t.update(u,n,h))}function d(f,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,h);let M=0;for(let g=0;g<h;g++)M+=u[g];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function ex(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function tx(i,e,t){let n=new WeakMap,s=new Ft;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,u=n.get(a);if(u===void 0||u.count!==f){let O=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],I=0;h===!0&&(I=1),m===!0&&(I=2),M===!0&&(I=3);let _=a.attributes.position.count*I,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let R=new Float32Array(_*E*4*f),v=new ua(R,_,E,f);v.type=Vn,v.needsUpdate=!0;let S=I*4;for(let D=0;D<f;D++){let U=g[D],V=p[D],Z=T[D],P=_*E*4*D;for(let W=0;W<U.count;W++){let J=W*S;h===!0&&(s.fromBufferAttribute(U,W),R[P+J+0]=s.x,R[P+J+1]=s.y,R[P+J+2]=s.z,R[P+J+3]=0),m===!0&&(s.fromBufferAttribute(V,W),R[P+J+4]=s.x,R[P+J+5]=s.y,R[P+J+6]=s.z,R[P+J+7]=0),M===!0&&(s.fromBufferAttribute(Z,W),R[P+J+8]=s.x,R[P+J+9]=s.y,R[P+J+10]=s.z,R[P+J+11]=Z.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new ot(_,E)},n.set(a,u),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let M=0;M<c.length;M++)h+=c[M];let m=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function nx(i,e,t,n,s){let r=new WeakMap;function o(c){let d=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==d&&(h.update(),r.set(h,d))}return u}function a(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}var ix={[Bd]:"LINEAR_TONE_MAPPING",[zd]:"REINHARD_TONE_MAPPING",[Vd]:"CINEON_TONE_MAPPING",[Gd]:"ACES_FILMIC_TONE_MAPPING",[Wd]:"AGX_TONE_MAPPING",[qd]:"NEUTRAL_TONE_MAPPING",[Hd]:"CUSTOM_TONE_MAPPING"};function sx(i,e,t,n,s,r){let o=new Pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,d=new In;d.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new jt([0,2,0,0,2,0],2));let f=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(d,f),h=new Dn(-1,1,1,-1,0,1),m=null,M=null,g=!1,p,T=null,I=[],_=!1;this.setSize=function(E,R){o.setSize(E,R),a!==null&&a.setSize(E,R),l!==null&&l.setSize(E,R);for(let v=0;v<I.length;v++){let S=I[v];S.setSize&&S.setSize(E,R)}},this.setEffects=function(E){I=E,_=I.length>0&&I[0].isRenderPass===!0;let R=o.width,v=o.height;I.length>0&&a===null&&(a=new Pn(R,v,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(R,v,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&I.some(O=>O.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Hi(R,v),r===!0&&(c.format=Xi,c.type=Ds)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let O=0;O<I.length;O++){let D=I[O];D.setSize&&D.setSize(R,v),S&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(E,R){if(g||E.toneMapping===_i&&I.length===0)return!1;if(T=R,R!==null){let v=R.width,S=R.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return _===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=_i,!0},this.hasRenderPass=function(){return _},this.end=function(E,R){E.toneMapping=p,g=!0;let v=o,S=a;for(let O=0;O<I.length;O++){let D=I[O];D.enabled!==!1&&(D.render(E,S,v,R),D.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(m!==E.outputColorSpace||M!==E.toneMapping){m=E.outputColorSpace,M=E.toneMapping,f.defines={},_t.getTransfer(m)===Rt&&(f.defines.SRGB_TRANSFER="");let O=ix[M];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(T),E.render(u,h),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var bp=new gn,yp=new Hi(1,1),_p=new ba(1),Mp=new ua,Sp=new Qo,wp=new xa,Kf=[],Qf=[],ep=new Float32Array(16),tp=new Float32Array(9),np=new Float32Array(4);function Er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uc(i,e){let t=Qf[e];t===void 0&&(t=new Int32Array(e),Qf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;np.set(n),i.uniformMatrix2fv(this.addr,!1,np),$t(t,n)}}function dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;tp.set(n),i.uniformMatrix3fv(this.addr,!1,tp),$t(t,n)}}function ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;ep.set(n),i.uniformMatrix4fv(this.addr,!1,ep),$t(t,n)}}function hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function hc(i){return i.version===0&&(i.compareFunction=tu,i.needsUpdate=!0),i}function yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hc(yp):r=bp,t.setTexture2D(e||r,s)}function _x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sp,s)}function Mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hc(_p):r=wp,t.setTextureCube(e||r,s)}function Sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Mp,s)}function wx(i){switch(i){case 5126:return rx;case 35664:return ax;case 35665:return ox;case 35666:return lx;case 35674:return cx;case 35675:return dx;case 35676:return ux;case 5124:case 35670:return hx;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return vx;case 36295:return xx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}function Tx(i,e){i.uniform1fv(this.addr,e)}function Ax(i,e){let t=Er(e,this.size,2);i.uniform2fv(this.addr,t)}function Ex(i,e){let t=Er(e,this.size,3);i.uniform3fv(this.addr,t)}function Cx(i,e){let t=Er(e,this.size,4);i.uniform4fv(this.addr,t)}function Rx(i,e){let t=Er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Px(i,e){let t=Er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ix(i,e){let t=Er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lx(i,e){i.uniform1iv(this.addr,e)}function Dx(i,e){i.uniform2iv(this.addr,e)}function Nx(i,e){i.uniform3iv(this.addr,e)}function Ox(i,e){i.uniform4iv(this.addr,e)}function Ux(i,e){i.uniform1uiv(this.addr,e)}function Fx(i,e){i.uniform2uiv(this.addr,e)}function kx(i,e){i.uniform3uiv(this.addr,e)}function Bx(i,e){i.uniform4uiv(this.addr,e)}function zx(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=hc(yp):o=bp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Vx(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Sp,r[o])}function Gx(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=hc(_p):o=wp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Hx(i,e,t){let n=this.cache,s=e.length,r=uc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Mp,r[o])}function Wx(i){switch(i){case 5126:return Tx;case 35664:return Ax;case 35665:return Ex;case 35666:return Cx;case 35674:return Rx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ox;case 5125:return Ux;case 36294:return Fx;case 36295:return kx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Hx}}var du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wx(t.type)}},uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wx(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},lu=/(\w+)(\])?(\[|\.)?/g;function ip(i,e){i.seq.push(e),i.map[e.id]=e}function qx(i,e,t){let n=i.name,s=n.length;for(lu.lastIndex=0;;){let r=lu.exec(n),o=lu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ip(t,c===void 0?new du(a,i,e):new uu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new hu(a),ip(t,f)),t=f}}}var Ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);qx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function sp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Xx=37297,jx=0;function Yx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rp=new st;function Jx(i){_t._getMatrix(rp,_t.workingColorSpace,i);let e=`mat3( ${rp.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case la:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ap(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Yx(i.getShaderSource(e),a)}else return r}function $x(i,e){let t=Jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zx={[Bd]:"Linear",[zd]:"Reinhard",[Vd]:"Cineon",[Gd]:"ACESFilmic",[Wd]:"AgX",[qd]:"Neutral",[Hd]:"Custom"};function Kx(i,e){let t=Zx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lc=new Q;function Qx(){_t.getLuminanceCoefficients(lc);let i=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function tb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function nb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Na(i){return i!==""}function op(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ib=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(ib,sb)}function sb(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fu(t)}var rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(i){return i.replace(rb,ab)}function ab(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var ob={[Ta]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function lb(i){return ob[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cb={[wr]:"ENVMAP_MODE_REFRACTION"};function db(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ub={[vl]:"ENVMAP_BLENDING_MULTIPLY",[Tf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function hb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ub[i.combine]||"ENVMAP_BLENDING_NONE"}function fb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=lb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=db(t),f=hb(t),u=eb(t),h=tb(r),m=s.createProgram(),M,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Na).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Na).join(`
`),g.length>0&&(g+=`
`)):(M=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),g=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?mt.tonemapping_pars_fragment:"",t.toneMapping!==_i?Kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,$x("linearToOutputTexel",t.outputColorSpace),Qx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),o=fu(o),o=op(o,t),o=lp(o,t),a=fu(a),a=op(a,t),a=lp(a,t),o=cp(o),a=cp(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=p+M+o,I=p+g+a,_=sp(s,s.VERTEX_SHADER,T),E=sp(s,s.FRAGMENT_SHADER,I);s.attachShader(m,_),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function R(D){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(_)||"",Z=s.getShaderInfoLog(E)||"",P=U.trim(),W=V.trim(),J=Z.trim(),K=!0,oe=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,E);else{let $=ap(s,_,"vertex"),le=ap(s,E,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+P+`
`+$+`
`+le)}else P!==""?nt("WebGLProgram: Program Info Log:",P):(W===""||J==="")&&(oe=!1);oe&&(D.diagnostics={runnable:K,programLog:P,vertexShader:{log:W,prefix:M},fragmentShader:{log:J,prefix:g}})}s.deleteShader(_),s.deleteShader(E),v=new Ar(s,m),S=nb(s,m)}let v;this.getUniforms=function(){return v===void 0&&R(this),v};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(m,Xx)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=E,this}var pb=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mu(e),t.set(e,n)),n}},mu=class{constructor(e){this.id=pb++,this.code=e,this.usedTimes=0}};function mb(i){return i===cs||i===Ia||i===La}function gb(i,e,t,n,s,r){let o=new vr,a=new pu,l=new Set,c=[],d=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,O,D,U,V){let Z=D.fog,P=U.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,K=e.get(v.envMap||W,J),oe=u[v.type],$=n.precision;v.precision!==null&&($=n.getMaxPrecision(v.precision),$!==v.precision&&nt("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let le=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,he=le!==void 0?le.length:0,Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let Fe,ae,Ce,Ue;if(oe){let Le=Si[oe];Fe=Le.vertexShader,ae=Le.fragmentShader}else{Fe=v.vertexShader,ae=v.fragmentShader;let Le=a.getVertexShaderStage(v),At=a.getFragmentShaderStage(v);a.update(v,Le,At),Ce=Le.id,Ue=At.id}let je=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Ge=U.isInstancedMesh===!0,bt=U.isBatchedMesh===!0,Je=!!v.map,vt=!!v.matcap,$e=!!K,Ke=$e&&K.isPMREMTexture===!0,Tt=!!v.aoMap,ie=!!v.lightMap,Ye=!!v.bumpMap&&v.wireframe===!1,Ze=!!v.normalMap,at=!!v.displacementMap,gt=!!v.emissiveMap,lt=!!v.metalnessMap,wt=!!v.roughnessMap,ut=v.anisotropy>0,F=v.clearcoat>0,_e=v.diffuseRoughness>0,ue=v.dispersion>0,we=v.retroreflectivity>0,te=v.iridescence>0,De=v.sheen>0,Me=v.transmission>0,z=ut&&!!v.anisotropyMap,w=F&&!!v.clearcoatMap,b=F&&!!v.clearcoatNormalMap,k=F&&!!v.clearcoatRoughnessMap,de=_e&&!!v.diffuseRoughnessMap,re=te&&!!v.iridescenceMap,me=te&&!!v.iridescenceThicknessMap,ge=De&&!!v.sheenColorMap,se=De&&!!v.sheenRoughnessMap,ce=!!v.specularMap,q=!!v.specularColorMap,L=!!v.specularIntensityMap,ne=Me&&!!v.transmissionMap,Y=Me&&!!v.thicknessMap,pe=!!v.gradientMap,ve=!!v.alphaMap,Se=v.alphaTest>0,Be=!!v.alphaHash,He=!!v.extensions,xe=_i;v.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(xe=i.toneMapping);let We=Ke?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,ct={shaderID:oe,shaderType:v.type,shaderName:v.name,vertexShader:Fe,fragmentShader:ae,defines:v.defines,customVertexShaderID:Ce,customFragmentShaderID:Ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:bt,batchingColor:bt&&U._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&U.instanceColor!==null,instancingMorph:Ge&&U.morphTexture!==null,outputColorSpace:je===null?i.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Je,matcap:vt,envMap:$e,envMapMode:$e&&K.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?We.length-1:null,envMapSize:Ke?We[0].width:null,aoMap:Tt,lightMap:ie,bumpMap:Ye,normalMap:Ze,displacementMap:at,emissiveMap:gt,normalMapObjectSpace:Ze&&v.normalMapType===Rf,normalMapTangentSpace:Ze&&v.normalMapType===sc,packedNormalMap:Ze&&v.normalMapType===sc&&mb(v.normalMap.format),metalnessMap:lt,roughnessMap:wt,anisotropy:ut,anisotropyMap:z,clearcoat:F,clearcoatMap:w,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:_e,diffuseRoughnessMap:de,dispersion:ue,retroreflection:we,iridescence:te,iridescenceMap:re,iridescenceThicknessMap:me,sheen:De,sheenColorMap:ge,sheenRoughnessMap:se,specularMap:ce,specularColorMap:q,specularIntensityMap:L,transmission:Me,transmissionMap:ne,thicknessMap:Y,gradientMap:pe,opaque:v.transparent===!1&&v.blending===Sr&&v.alphaToCoverage===!1,alphaMap:ve,alphaTest:Se,alphaHash:Be,combine:v.combine,mapUv:Je&&h(v.map.channel),aoMapUv:Tt&&h(v.aoMap.channel),lightMapUv:ie&&h(v.lightMap.channel),bumpMapUv:Ye&&h(v.bumpMap.channel),normalMapUv:Ze&&h(v.normalMap.channel),displacementMapUv:at&&h(v.displacementMap.channel),emissiveMapUv:gt&&h(v.emissiveMap.channel),metalnessMapUv:lt&&h(v.metalnessMap.channel),roughnessMapUv:wt&&h(v.roughnessMap.channel),anisotropyMapUv:z&&h(v.anisotropyMap.channel),clearcoatMapUv:w&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:re&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:se&&h(v.sheenRoughnessMap.channel),specularMapUv:ce&&h(v.specularMap.channel),specularColorMapUv:q&&h(v.specularColorMap.channel),specularIntensityMapUv:L&&h(v.specularIntensityMap.channel),transmissionMapUv:ne&&h(v.transmissionMap.channel),thicknessMapUv:Y&&h(v.thicknessMap.channel),alphaMapUv:ve&&h(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ze||ut),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Je||ve),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Ze===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Pe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:V.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Je&&v.map.isVideoTexture===!0&&_t.getTransfer(v.map.colorSpace)===Rt,decodeVideoTextureEmissive:gt&&v.emissiveMap.isVideoTexture===!0&&_t.getTransfer(v.emissiveMap.colorSpace)===Rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===yi,flipSided:v.side===vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:He&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&v.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function M(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)S.push(O),S.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(g(S,v),p(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function p(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function T(v){let S=u[v.type],O;if(S){let D=Si[S];O=qf.clone(D.uniforms)}else O=v.uniforms;return O}function I(v,S){let O=d.get(S);return O!==void 0?++O.usedTimes:(O=new fb(i,S,v,s),c.push(O),d.set(S,O)),O}function _(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function R(){a.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:T,acquireProgram:I,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:R}}function vb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function xb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function up(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function a(u,h,m,M,g,p){let T=i[e];return T===void 0?(T={id:u.id,object:u,geometry:h,material:m,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:p},i[e]=T):(T.id=u.id,T.object=u,T.geometry=h,T.material=m,T.materialVariant=o(u),T.groupOrder=M,T.renderOrder=u.renderOrder,T.z=g,T.group=p),e++,T}function l(u,h,m,M,g,p,T){T.reversedDepth===!0&&(g=-g);let I=a(u,h,m,M,g,p);m.transmission>0?n.push(I):m.transparent===!0?s.push(I):t.push(I)}function c(u,h,m,M,g,p){let T=a(u,h,m,M,g,p);m.transmission>0?n.unshift(T):m.transparent===!0?s.unshift(T):t.unshift(T)}function d(u,h){t.length>1&&t.sort(u||xb),n.length>1&&n.sort(h||up),s.length>1&&s.sort(h||up)}function f(){for(let u=e,h=i.length;u<h;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function bb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new hp,i.set(n,[o])):s>=r.length?(o=new hp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function yb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new rt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[e.id]=t,t}}}function _b(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Mb=0;function Sb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wb(i){let e=new yb,t=_b(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Q);let s=new Q,r=new Pt,o=new Pt;function a(c){let d=0,f=0,u=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let h=0,m=0,M=0,g=0,p=0,T=0,I=0,_=0,E=0,R=0,v=0,S=0,O=0,D=0;c.sort(Sb);for(let V=0,Z=c.length;V<Z;V++){let P=c[V],W=P.color,J=P.intensity,K=P.distance,oe=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===cs?oe=P.shadow.map.texture:oe=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=W.r*J,f+=W.g*J,u+=W.b*J;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],J);D++}else if(P.isSunLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let le=P.shadow,he=t.get(P);he.shadowIntensity=le.intensity,he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[m]=he,n.sunShadowMap[m]=oe;let Ee=le.getViewportCount();for(let Fe=0;Fe<Ee;Fe++)n.sunShadowMatrix[M+Fe]=le.getMatrix(Fe),n.sunShadowCascade[M+Fe]=le._cascadeData[Fe];M+=Ee,m++}n.sun[h]=$,h++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let le=P.shadow,he=t.get(P);he.shadowIntensity=le.intensity,he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,n.directionalShadow[g]=he,n.directionalShadowMap[g]=oe,n.directionalShadowMatrix[g]=P.shadow.matrix,E++}n.directional[g]=$,g++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(W).multiplyScalar(J),$.distance=K,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[T]=$;let le=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,le.updateMatrices(P),P.castShadow&&O++),n.spotLightMatrix[T]=le.matrix,P.castShadow){let he=t.get(P);he.shadowIntensity=le.intensity,he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,n.spotShadow[T]=he,n.spotShadowMap[T]=oe,v++}T++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(W).multiplyScalar(J),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[I]=$,I++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let le=P.shadow,he=t.get(P);he.shadowIntensity=le.intensity,he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,he.shadowCameraNear=le.camera.near,he.shadowCameraFar=le.camera.far,n.pointShadow[p]=he,n.pointShadowMap[p]=oe,n.pointShadowMatrix[p]=P.shadow.matrix,R++}n.point[p]=$,p++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(J),$.groundColor.copy(P.groundColor).multiplyScalar(J),n.hemi[_]=$,_++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.sunLength!==h||U.directionalLength!==g||U.pointLength!==p||U.spotLength!==T||U.rectAreaLength!==I||U.hemiLength!==_||U.numSunShadows!==m||U.numDirectionalShadows!==E||U.numPointShadows!==R||U.numSpotShadows!==v||U.numSpotMaps!==S||U.numLightProbes!==D)&&(n.sun.length=h,n.directional.length=g,n.spot.length=T,n.rectArea.length=I,n.point.length=p,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-O,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=D,U.sunLength=h,U.directionalLength=g,U.pointLength=p,U.spotLength=T,U.rectAreaLength=I,U.hemiLength=_,U.numSunShadows=m,U.numDirectionalShadows=E,U.numPointShadows=R,U.numSpotShadows=v,U.numSpotMaps=S,U.numLightProbes=D,n.version=Mb++)}function l(c,d){let f=0,u=0,h=0,m=0,M=0,g=0,p=d.matrixWorldInverse;for(let T=0,I=c.length;T<I;T++){let _=c[T];if(_.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),f++}else if(_.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(_.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let E=n.rectArea[M];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),M++}else if(_.isPointLight){let E=n.point[h];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),h++}else if(_.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function fp(i){let e=new wb(i),t=[],n=[],s=[];function r(f){d.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Tb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new fp(i),e.set(s,[a])):r>=o.length?(a=new fp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cb=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],Rb=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],pp=new Pt,Da=new Q,cu=new Q;function Pb(i,e,t){let n=new ss,s=new ot,r=new ot,o=new Ft,a=new il,l=new sl,c={},d=t.maxTextureSize,f={[ls]:vn,[vn]:ls,[yi]:yi},u=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Ab,fragmentShader:Eb}),h=u.clone();h.defines.HORIZONTAL_PASS=1;let m=new In;m.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ot(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let p=this.type;this.render=function(R,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;this.type===af&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ta);let O=i.getRenderTarget(),D=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ps),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let Z=p!==this.type;Z&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(W=>W.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,W=R.length;P<W;P++){let J=R[P],K=J.shadow;if(K===void 0){nt("WebGLShadowMap:",J,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let oe=K.getFrameExtents();s.multiply(oe),r.copy(K.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/oe.x),s.x=r.x*oe.x,K.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/oe.y),s.y=r.y*oe.y,K.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=$,K.map===null||Z===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Mr){if(J.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Pn(s.x,s.y,{format:cs,type:ei,minFilter:cn,magFilter:cn,generateMipmaps:!1}),K.map.texture.name=J.name+".shadowMap",K.map.depthTexture=new Hi(s.x,s.y,Vn),K.map.depthTexture.name=J.name+".shadowMapDepth",K.map.depthTexture.format=zi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=rn,K.map.depthTexture.magFilter=rn}else J.isPointLight?(K.map=new Oa(s.x),K.map.depthTexture=new ba(s.x,Qn)):(K.map=new Pn(s.x,s.y),K.map.depthTexture=new Hi(s.x,s.y,Qn)),K.map.depthTexture.name=J.name+".shadowMap",K.map.depthTexture.format=zi,this.type===Ta?(K.map.depthTexture.compareFunction=$?eu:Qd,K.map.depthTexture.minFilter=cn,K.map.depthTexture.magFilter=cn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=rn,K.map.depthTexture.magFilter=rn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let le=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();J.isPointLight!==!0&&K.updateMatrices(J,S);let he=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:S.layers;for(let Ee=0;Ee<le;Ee++){let Fe=K.getCamera(Ee);if(J.isPointLight){let ae=K.camera,Ce=K.matrix,Ue=J.distance||ae.far;Ue!==ae.far&&(ae.far=Ue,ae.updateProjectionMatrix()),Da.setFromMatrixPosition(J.matrixWorld),ae.position.copy(Da),cu.copy(ae.position),cu.add(Cb[Ee]),ae.up.copy(Rb[Ee]),ae.lookAt(cu),ae.updateMatrixWorld(),Ce.makeTranslation(-Da.x,-Da.y,-Da.z),pp.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),K._frustum.setFromProjectionMatrix(pp,ae.coordinateSystem,ae.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(K.map),i.clear());let ae=K.getViewport(Ee);o.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),V.viewport(o)}n=K.getFrustum(Ee),_(v,S,Fe,J,he,this.type)}K.isPointLightShadow!==!0&&this.type===Mr&&T(K,S),K.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(O,D,U)};function T(R,v){let S=e.update(M);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null?R.mapPass=new Pn(s.x,s.y,{format:cs,type:ei}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(v,null,S,u,M,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(v,null,S,h,M,null)}function I(R,v,S,O){let D=null,U=S.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)D=U;else if(D=S.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=D.uuid,Z=v.uuid,P=c[V];P===void 0&&(P={},c[V]=P);let W=P[Z];W===void 0&&(W=D.clone(),P[Z]=W,v.addEventListener("dispose",E)),D=W}if(D.visible=v.visible,D.wireframe=v.wireframe,O===Mr?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:f[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,S.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let V=i.properties.get(D);V.light=S}return D}function _(R,v,S,O,D,U){if(R.visible===!1)return;if(R.layers.test(D)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&U===Mr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,R.matrixWorld);let P=e.update(R),W=R.material;if(Array.isArray(W)){let J=P.groups;for(let K=0,oe=J.length;K<oe;K++){let $=J[K],le=W[$.materialIndex];if(le&&le.visible){let he=I(R,le,O,U);R.onBeforeShadow(i,R,v,S,P,he,$),i.renderBufferDirect(S,null,P,he,R,$),R.onAfterShadow(i,R,v,S,P,he,$)}}}else if(W.visible){let J=I(R,W,O,U);R.onBeforeShadow(i,R,v,S,P,J,null),i.renderBufferDirect(S,null,P,J,R,null),R.onAfterShadow(i,R,v,S,P,J,null)}}let Z=R.children;for(let P=0,W=Z.length;P<W;P++)_(Z[P],v,S,O,D,U)}function E(R){R.target.removeEventListener("dispose",E);for(let S in c){let O=c[S],D=R.target.uuid;D in O&&(O[D].dispose(),delete O[D])}}}function Ib(i,e){function t(){let L=!1,ne=new Ft,Y=null,pe=new Ft(0,0,0,0);return{setMask:function(ve){Y!==ve&&!L&&(i.colorMask(ve,ve,ve,ve),Y=ve)},setLocked:function(ve){L=ve},setClear:function(ve,Se,Be,He,xe){xe===!0&&(ve*=He,Se*=He,Be*=He),ne.set(ve,Se,Be,He),pe.equals(ne)===!1&&(i.clearColor(ve,Se,Be,He),pe.copy(ne))},reset:function(){L=!1,Y=null,pe.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,Y=null,pe=null,ve=null;return{setReversed:function(Se){if(ne!==Se){let Be=e.get("EXT_clip_control");Se?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ne=Se;let He=ve;ve=null,this.setClear(He)}},getReversed:function(){return ne},setTest:function(Se){Se?Pe(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(Se){Y!==Se&&!L&&(i.depthMask(Se),Y=Se)},setFunc:function(Se){if(ne&&(Se=Bf[Se]),pe!==Se){switch(Se){case zo:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Go:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Se}},setLocked:function(Se){L=Se},setClear:function(Se){ve!==Se&&(ve=Se,ne&&(Se=1-Se),i.clearDepth(Se))},reset:function(){L=!1,Y=null,pe=null,ve=null,ne=!1}}}function s(){let L=!1,ne=null,Y=null,pe=null,ve=null,Se=null,Be=null,He=null,xe=null;return{setTest:function(We){L||(We?Pe(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(We){ne!==We&&!L&&(i.stencilMask(We),ne=We)},setFunc:function(We,ct,Le){(Y!==We||pe!==ct||ve!==Le)&&(i.stencilFunc(We,ct,Le),Y=We,pe=ct,ve=Le)},setOp:function(We,ct,Le){(Se!==We||Be!==ct||He!==Le)&&(i.stencilOp(We,ct,Le),Se=We,Be=ct,He=Le)},setLocked:function(We){L=We},setClear:function(We){xe!==We&&(i.clearStencil(We),xe=We)},reset:function(){L=!1,ne=null,Y=null,pe=null,ve=null,Se=null,Be=null,He=null,xe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,d={},f={},u={},h=new WeakMap,m=[],M=null,g=!1,p=null,T=null,I=null,_=null,E=null,R=null,v=null,S=new rt(0,0,0),O=0,D=!1,U=null,V=null,Z=null,P=null,W=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,oe=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec($)[1]),K=oe>=1):$.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),K=oe>=2);let le=null,he={},Ee=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),ae=new Ft().fromArray(Ee),Ce=new Ft().fromArray(Fe);function Ue(L,ne,Y,pe){let ve=new Uint8Array(4),Se=i.createTexture();i.bindTexture(L,Se),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<Y;Be++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ne+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Se}let je={};je[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),je[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),je[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),je[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Pe(i.DEPTH_TEST),o.setFunc(fr),Ye(!1),Ze(Dd),Pe(i.CULL_FACE),Tt(Ps);function Pe(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function Ge(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function bt(L,ne){return u[L]!==ne?(i.bindFramebuffer(L,ne),u[L]=ne,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ne),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function Je(L,ne){let Y=m,pe=!1;if(L){Y=h.get(ne),Y===void 0&&(Y=[],h.set(ne,Y));let ve=L.textures;if(Y.length!==ve.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Be=ve.length;Se<Be;Se++)Y[Se]=i.COLOR_ATTACHMENT0+Se;Y.length=ve.length,pe=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,pe=!0);pe&&i.drawBuffers(Y)}function vt(L){return M!==L?(i.useProgram(L),M=L,!0):!1}let $e={[Is]:i.FUNC_ADD,[lf]:i.FUNC_SUBTRACT,[cf]:i.FUNC_REVERSE_SUBTRACT};$e[df]=i.MIN,$e[uf]=i.MAX;let Ke={[hf]:i.ZERO,[ff]:i.ONE,[pf]:i.SRC_COLOR,[Fd]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[xf]:i.DST_COLOR,[gf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[kd]:i.ONE_MINUS_SRC_ALPHA,[bf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[_f]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[wf]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(L,ne,Y,pe,ve,Se,Be,He,xe,We){if(L===Ps){g===!0&&(Ge(i.BLEND),g=!1);return}if(g===!1&&(Pe(i.BLEND),g=!0),L!==of){if(L!==p||We!==D){if((T!==Is||E!==Is)&&(i.blendEquation(i.FUNC_ADD),T=Is,E=Is),We)switch(L){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nd:i.blendFunc(i.ONE,i.ONE);break;case Od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ud:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",L);break}else switch(L){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Od:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ud:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",L);break}I=null,_=null,R=null,v=null,S.set(0,0,0),O=0,p=L,D=We}return}ve=ve||ne,Se=Se||Y,Be=Be||pe,(ne!==T||ve!==E)&&(i.blendEquationSeparate($e[ne],$e[ve]),T=ne,E=ve),(Y!==I||pe!==_||Se!==R||Be!==v)&&(i.blendFuncSeparate(Ke[Y],Ke[pe],Ke[Se],Ke[Be]),I=Y,_=pe,R=Se,v=Be),(He.equals(S)===!1||xe!==O)&&(i.blendColor(He.r,He.g,He.b,xe),S.copy(He),O=xe),p=L,D=!1}function ie(L,ne){L.side===yi?Ge(i.CULL_FACE):Pe(i.CULL_FACE);let Y=L.side===vn;ne&&(Y=!Y),Ye(Y),L.blending===Sr&&L.transparent===!1?Tt(Ps):Tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let pe=L.stencilWrite;a.setTest(pe),pe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),gt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(L){U!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),U=L)}function Ze(L){L!==sf?(Pe(i.CULL_FACE),L!==V&&(L===Dd?i.cullFace(i.BACK):L===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),V=L}function at(L){L!==Z&&(K&&i.lineWidth(L),Z=L)}function gt(L,ne,Y){L?(Pe(i.POLYGON_OFFSET_FILL),(P!==ne||W!==Y)&&(P=ne,W=Y,o.getReversed()&&(ne=-ne,Y=-Y),i.polygonOffset(ne,Y))):Ge(i.POLYGON_OFFSET_FILL)}function lt(L){L?Pe(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function wt(L){L===void 0&&(L=i.TEXTURE0+J-1),le!==L&&(i.activeTexture(L),le=L)}function ut(L,ne,Y){Y===void 0&&(le===null?Y=i.TEXTURE0+J-1:Y=le);let pe=he[Y];pe===void 0&&(pe={type:void 0,texture:void 0},he[Y]=pe),(pe.type!==L||pe.texture!==ne)&&(le!==Y&&(i.activeTexture(Y),le=Y),i.bindTexture(L,ne||je[L]),pe.type=L,pe.texture=ne)}function F(){let L=he[le];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function we(){try{i.texSubImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function te(){try{i.texSubImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function De(){try{i.compressedTexSubImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function z(){try{i.texStorage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function w(){try{i.texStorage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function b(){try{i.texImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function k(){try{i.texImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function de(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function re(L,ne){f[L]!==ne&&(i.pixelStorei(L,ne),f[L]=ne)}function me(L){ae.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),ae.copy(L))}function ge(L){Ce.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ce.copy(L))}function se(L,ne){let Y=c.get(ne);Y===void 0&&(Y=new WeakMap,c.set(ne,Y));let pe=Y.get(L);pe===void 0&&(pe=i.getUniformBlockIndex(ne,L.name),i.uniformBlockBinding(ne,pe,pe),Y.set(L,pe))}function ce(L,ne,Y){let ve=c.get(ne).get(L);l[ve]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,Y),l[ve]=Y)}function q(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},f={},le=null,he={},u={},l={},h=new WeakMap,m=[],M=null,g=!1,p=null,T=null,I=null,_=null,E=null,R=null,v=null,S=new rt(0,0,0),O=0,D=!1,U=null,V=null,Z=null,P=null,W=null,ae.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Pe,disable:Ge,bindFramebuffer:bt,drawBuffers:Je,useProgram:vt,setBlending:Tt,setMaterial:ie,setFlipSided:Ye,setCullFace:Ze,setLineWidth:at,setPolygonOffset:gt,setScissorTest:lt,activeTexture:wt,bindTexture:ut,unbindTexture:F,compressedTexImage2D:_e,compressedTexImage3D:ue,texImage2D:b,texImage3D:k,pixelStorei:re,getParameter:de,updateUBOMapping:se,uniformBlockBinding:ce,texStorage2D:z,texStorage3D:w,texSubImage2D:we,texSubImage3D:te,compressedTexSubImage2D:De,compressedTexSubImage3D:Me,scissor:me,viewport:ge,reset:q}}function Lb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,d=new WeakMap,f=new Set,u,h=new WeakMap,m=new Set,M=new FinalizationRegistry(w=>m.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,b){return g?new OffscreenCanvas(w,b):ca("canvas")}function T(w,b,k){let de=1,re=z(w);if((re.width>k||re.height>k)&&(de=k/Math.max(re.width,re.height)),de<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let me=Math.floor(de*re.width),ge=Math.floor(de*re.height);u===void 0&&(u=p(me,ge));let se=b?p(me,ge):u;return se.width=me,se.height=ge,se.getContext("2d").drawImage(w,0,0,me,ge),nt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+me+"x"+ge+")."),se}else return"data"in w&&nt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),w;return w}function I(w){return w.generateMipmaps}function _(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(w,b,k,de,re,me=!1){if(w!==null){if(i[w]!==void 0)return i[w];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ge;de&&(ge=e.get("EXT_texture_norm16"),ge||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=b;if(b===i.RED&&(k===i.FLOAT&&(se=i.R32F),k===i.HALF_FLOAT&&(se=i.R16F),k===i.UNSIGNED_BYTE&&(se=i.R8),k===i.UNSIGNED_SHORT&&ge&&(se=ge.R16_EXT),k===i.SHORT&&ge&&(se=ge.R16_SNORM_EXT)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(se=i.R8UI),k===i.UNSIGNED_SHORT&&(se=i.R16UI),k===i.UNSIGNED_INT&&(se=i.R32UI),k===i.BYTE&&(se=i.R8I),k===i.SHORT&&(se=i.R16I),k===i.INT&&(se=i.R32I)),b===i.RG&&(k===i.FLOAT&&(se=i.RG32F),k===i.HALF_FLOAT&&(se=i.RG16F),k===i.UNSIGNED_BYTE&&(se=i.RG8),k===i.UNSIGNED_SHORT&&ge&&(se=ge.RG16_EXT),k===i.SHORT&&ge&&(se=ge.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(se=i.RG8UI),k===i.UNSIGNED_SHORT&&(se=i.RG16UI),k===i.UNSIGNED_INT&&(se=i.RG32UI),k===i.BYTE&&(se=i.RG8I),k===i.SHORT&&(se=i.RG16I),k===i.INT&&(se=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(se=i.RGB8UI),k===i.UNSIGNED_SHORT&&(se=i.RGB16UI),k===i.UNSIGNED_INT&&(se=i.RGB32UI),k===i.BYTE&&(se=i.RGB8I),k===i.SHORT&&(se=i.RGB16I),k===i.INT&&(se=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),k===i.UNSIGNED_INT&&(se=i.RGBA32UI),k===i.BYTE&&(se=i.RGBA8I),k===i.SHORT&&(se=i.RGBA16I),k===i.INT&&(se=i.RGBA32I)),b===i.RGB&&(k===i.UNSIGNED_SHORT&&ge&&(se=ge.RGB16_EXT),k===i.SHORT&&ge&&(se=ge.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),b===i.RGBA){let ce=me?la:_t.getTransfer(re);k===i.FLOAT&&(se=i.RGBA32F),k===i.HALF_FLOAT&&(se=i.RGBA16F),k===i.UNSIGNED_BYTE&&(se=ce===Rt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ge&&(se=ge.RGBA16_EXT),k===i.SHORT&&ge&&(se=ge.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(w,b){let k;return w?b===null||b===Qn||b===Ds?k=i.DEPTH24_STENCIL8:b===Vn?k=i.DEPTH32F_STENCIL8:b===Tr&&(k=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Qn||b===Ds?k=i.DEPTH_COMPONENT24:b===Vn?k=i.DEPTH_COMPONENT32F:b===Tr&&(k=i.DEPTH_COMPONENT16),k}function S(w,b){return I(w)===!0||w.isFramebufferTexture&&w.minFilter!==rn&&w.minFilter!==cn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function O(w){let b=new WeakRef(w);n.get(w).__ref=b,m.add(b),M.register(w,b,b)}function D(w){let b=n.get(w).__ref;b!==void 0&&(m.delete(b),M.unregister(b))}function U(w){Z(w.target)}function V(w){P(w.target)}function Z(w){w.removeEventListener("dispose",U),D(w),J(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&f.delete(w)}function P(w){w.removeEventListener("dispose",V),D(w),oe(w)}function W(){for(let w of m){let b=w.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):Z(b))}m.clear(),f.clear()}function J(w){let b=n.get(w);if(b.__webglInit===void 0)return;let k=w.source,de=h.get(k);if(de){let re=de[b.__cacheKey];re.usedTimes--,re.usedTimes===0&&K(w),Object.keys(de).length===0&&h.delete(k)}n.remove(w)}function K(w){let b=n.get(w);i.deleteTexture(b.__webglTexture);let k=w.source,de=h.get(k);delete de[b.__cacheKey],o.memory.textures--}function oe(w){let b=n.get(w);b.__depthDisposeCallback&&b.__depthDisposeCallback();let k=w.depthTexture;if(k&&k.renderTarget===w&&Z(k),w.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(b.__webglFramebuffer[re]))for(let me=0;me<b.__webglFramebuffer[re].length;me++)i.deleteFramebuffer(b.__webglFramebuffer[re][me]);else i.deleteFramebuffer(b.__webglFramebuffer[re]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[re])}else{if(Array.isArray(b.__webglFramebuffer))for(let re=0;re<b.__webglFramebuffer.length;re++)i.deleteFramebuffer(b.__webglFramebuffer[re]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let re=0;re<b.__webglColorRenderbuffer.length;re++)b.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[re]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let de=w.textures;for(let re=0,me=de.length;re<me;re++){let ge=n.get(de[re]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(de[re])}n.remove(w)}let $=0;function le(){$=0}function he(){return $}function Ee(w){$=w}function Fe(){let w=$;return w>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,w}function ae(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.mipmapsAutoUpdate),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function Ce(w,b){let k=n.get(w);if(w.isVideoTexture&&De(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){let de=w.image;if(de===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(k,w,b);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function Ue(w,b){let k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){ie(k,w,b);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function je(w,b){let k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){ie(k,w,b);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function Pe(w,b){let k=n.get(w);if(w.version>0&&k.__version!==w.version){Ye(k,w,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let Ge={[jo]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Yo]:i.MIRRORED_REPEAT},bt={[rn]:i.NEAREST,[Ef]:i.NEAREST_MIPMAP_NEAREST,[Aa]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[yl]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},Je={[If]:i.NEVER,[tu]:i.ALWAYS,[Lf]:i.LESS,[Qd]:i.LEQUAL,[Df]:i.EQUAL,[eu]:i.GEQUAL,[Nf]:i.GREATER,[Of]:i.NOTEQUAL};function vt(w,b){if(b.type===Vn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===cn||b.magFilter===yl||b.magFilter===Aa||b.magFilter===qi||b.minFilter===cn||b.minFilter===yl||b.minFilter===Aa||b.minFilter===qi)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Ge[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ge[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ge[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,bt[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,bt[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Je[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==Aa&&b.minFilter!==qi||b.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $e(w,b){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",U),O(b));let de=b.source,re=h.get(de);re===void 0&&(re={},h.set(de,re));let me=ae(b);if(me!==w.__cacheKey){re[me]===void 0&&(re[me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),re[me].usedTimes++;let ge=re[w.__cacheKey];ge!==void 0&&(re[w.__cacheKey].usedTimes--,ge.usedTimes===0&&K(b)),w.__cacheKey=me,w.__webglTexture=re[me].texture}return k}function Ke(w,b,k){return Math.floor(Math.floor(w/k)/b)}function Tt(w,b,k,de){let me=w.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,k,de,b.data);else{me.sort((L,ne)=>L.start-ne.start);let ge=0;for(let L=1;L<me.length;L++){let ne=me[ge],Y=me[L],pe=ne.start+ne.count,ve=Ke(Y.start,b.width,4),Se=Ke(ne.start,b.width,4);Y.start<=pe+1&&ve===Se&&Ke(Y.start+Y.count-1,b.width,4)===ve?ne.count=Math.max(ne.count,Y.start+Y.count-ne.start):(++ge,me[ge]=Y)}me.length=ge+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),ce=t.getParameter(i.UNPACK_SKIP_PIXELS),q=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let L=0,ne=me.length;L<ne;L++){let Y=me[L],pe=Math.floor(Y.start/4),ve=Math.ceil(Y.count/4),Se=pe%b.width,Be=Math.floor(pe/b.width),He=ve,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,Se,Be,He,xe,k,de,b.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,q)}}function ie(w,b,k){let de=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(de=i.TEXTURE_3D);let re=$e(w,b),me=b.source;t.bindTexture(de,w.__webglTexture,i.TEXTURE0+k);let ge=n.get(me);if(me.version!==ge.__version||re===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let xe=_t.getPrimaries(_t.workingColorSpace),We=b.colorSpace===ji?null:_t.getPrimaries(b.colorSpace),ct=b.colorSpace===ji||xe===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let ce=T(b.image,!1,s.maxTextureSize);ce=Me(b,ce);let q=r.convert(b.format,b.colorSpace),L=r.convert(b.type),ne=R(b.internalFormat,q,L,b.normalized,b.colorSpace,b.isVideoTexture);vt(de,b);let Y,pe=b.mipmaps,ve=b.isVideoTexture!==!0,Se=ge.__version===void 0||re===!0,Be=me.dataReady,He=S(b,ce);if(b.isDepthTexture)ne=v(b.format===Xi,b.type),Se&&(ve?t.texStorage2D(i.TEXTURE_2D,1,ne,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,ne,ce.width,ce.height,0,q,L,null));else if(b.isDataTexture)if(pe.length>0){ve&&Se&&t.texStorage2D(i.TEXTURE_2D,He,ne,pe[0].width,pe[0].height);for(let xe=0,We=pe.length;xe<We;xe++)Y=pe[xe],ve?Be&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Y.width,Y.height,q,L,Y.data):t.texImage2D(i.TEXTURE_2D,xe,ne,Y.width,Y.height,0,q,L,Y.data);b.generateMipmaps=!1}else ve?(Se&&t.texStorage2D(i.TEXTURE_2D,He,ne,ce.width,ce.height),Be&&Tt(b,ce,q,L)):t.texImage2D(i.TEXTURE_2D,0,ne,ce.width,ce.height,0,q,L,ce.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ve&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,ne,pe[0].width,pe[0].height,ce.depth);for(let xe=0,We=pe.length;xe<We;xe++)if(Y=pe[xe],b.format!==ti)if(q!==null)if(ve){if(Be)if(b.layerUpdates.size>0){let ct=ou(Y.width,Y.height,b.format,b.type);for(let Le of b.layerUpdates){let At=Y.data.subarray(Le*ct/Y.data.BYTES_PER_ELEMENT,(Le+1)*ct/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Le,Y.width,Y.height,1,q,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Y.width,Y.height,ce.depth,q,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,ne,Y.width,Y.height,ce.depth,0,Y.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Y.width,Y.height,ce.depth,q,L,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,ne,Y.width,Y.height,ce.depth,0,q,L,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ve&&Se&&t.texStorage2D(i.TEXTURE_2D,He,ne,pe[0].width,pe[0].height);for(let xe=0,We=pe.length;xe<We;xe++)Y=pe[xe],b.format!==ti?q!==null?ve?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Y.width,Y.height,q,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,ne,Y.width,Y.height,0,Y.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Be&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Y.width,Y.height,q,L,Y.data):t.texImage2D(i.TEXTURE_2D,xe,ne,Y.width,Y.height,0,q,L,Y.data)}else if(b.isDataArrayTexture)if(ve){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,ne,ce.width,ce.height,ce.depth),Be)if(b.layerUpdates.size>0){let xe=ou(ce.width,ce.height,b.format,b.type);for(let We of b.layerUpdates){let ct=ce.data.subarray(We*xe/ce.data.BYTES_PER_ELEMENT,(We+1)*xe/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,ce.width,ce.height,1,q,L,ct)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,q,L,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,ce.width,ce.height,ce.depth,0,q,L,ce.data);else if(b.isData3DTexture)ve?(Se&&t.texStorage3D(i.TEXTURE_3D,He,ne,ce.width,ce.height,ce.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,q,L,ce.data)):t.texImage3D(i.TEXTURE_3D,0,ne,ce.width,ce.height,ce.depth,0,q,L,ce.data);else if(b.isFramebufferTexture){if(Se)if(ve)t.texStorage2D(i.TEXTURE_2D,He,ne,ce.width,ce.height);else{let xe=ce.width,We=ce.height;for(let ct=0;ct<He;ct++)t.texImage2D(i.TEXTURE_2D,ct,ne,xe,We,0,q,L,null),xe>>=1,We>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),ce.parentNode!==xe){xe.appendChild(ce),f.add(b),xe.onpaint=We=>{let ct=We.changedElements;for(let Le of f)ct.includes(Le.image)&&(Le.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ce);else{let ct=i.RGBA,Le=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,Le,At,ce)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(ve&&Se){let xe=z(pe[0]);t.texStorage2D(i.TEXTURE_2D,He,ne,xe.width,xe.height)}for(let xe=0,We=pe.length;xe<We;xe++)Y=pe[xe],ve?Be&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,q,L,Y):t.texImage2D(i.TEXTURE_2D,xe,ne,q,L,Y);b.generateMipmaps=!1}else if(ve){if(Se){let xe=z(ce);t.texStorage2D(i.TEXTURE_2D,He,ne,xe.width,xe.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,q,L,ce)}else t.texImage2D(i.TEXTURE_2D,0,ne,q,L,ce);I(b)&&b.mipmapsAutoUpdate===!0&&_(de),ge.__version=me.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function Ye(w,b,k){if(b.image.length!==6)return;let de=$e(w,b),re=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let me=n.get(re);if(re.version!==me.__version||de===!0){t.activeTexture(i.TEXTURE0+k);let ge=_t.getPrimaries(_t.workingColorSpace),se=b.colorSpace===ji?null:_t.getPrimaries(b.colorSpace),ce=b.colorSpace===ji||ge===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let q=b.isCompressedTexture||b.image[0].isCompressedTexture,L=b.image[0]&&b.image[0].isDataTexture,ne=[];for(let Le=0;Le<6;Le++)!q&&!L?ne[Le]=T(b.image[Le],!0,s.maxCubemapSize):ne[Le]=L?b.image[Le].image:b.image[Le],ne[Le]=Me(b,ne[Le]);let Y=ne[0],pe=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),Se=R(b.internalFormat,pe,ve,b.normalized,b.colorSpace),Be=b.isVideoTexture!==!0,He=me.__version===void 0||de===!0,xe=re.dataReady,We=S(b,Y);vt(i.TEXTURE_CUBE_MAP,b);let ct;if(b.isDepthTexture){if(Se=v(b.format===Xi,b.type),He)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,Y.width,Y.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,Y.width,Y.height,0,pe,ve,null)}else if(q){Be&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,Se,Y.width,Y.height);for(let Le=0;Le<6;Le++){ct=ne[Le].mipmaps;for(let At=0;At<ct.length;At++){let Gt=ct[At];b.format!==ti?pe!==null?Be?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At,0,0,Gt.width,Gt.height,pe,Gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At,Se,Gt.width,Gt.height,0,Gt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At,0,0,Gt.width,Gt.height,pe,ve,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At,Se,Gt.width,Gt.height,0,pe,ve,Gt.data)}}}else{if(ct=b.mipmaps,Be&&He){ct.length>0&&We++;let Le=z(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,Se,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(L){Be?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ne[Le].width,ne[Le].height,pe,ve,ne[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,ne[Le].width,ne[Le].height,0,pe,ve,ne[Le].data);for(let At=0;At<ct.length;At++){let si=ct[At].image[Le].image;Be?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At+1,0,0,si.width,si.height,pe,ve,si.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At+1,Se,si.width,si.height,0,pe,ve,si.data)}}else{Be?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,pe,ve,ne[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Se,pe,ve,ne[Le]);for(let At=0;At<ct.length;At++){let Gt=ct[At];Be?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At+1,0,0,pe,ve,Gt.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,At+1,Se,pe,ve,Gt.image[Le])}}}I(b)&&b.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),me.__version=re.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function Ze(w,b,k,de,re,me){let ge=r.convert(k.format,k.colorSpace),se=r.convert(k.type),ce=R(k.internalFormat,ge,se,k.normalized,k.colorSpace),q=n.get(b),L=n.get(k);if(L.__renderTarget=b,!q.__hasExternalTextures){let ne=Math.max(1,b.width>>me),Y=Math.max(1,b.height>>me);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,me,ce,ne,Y,b.depth,0,ge,se,null):t.texImage2D(re,me,ce,ne,Y,0,ge,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),te(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,re,L.__webglTexture,0,we(b)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,re,L.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(w,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){let de=b.depthTexture,re=de&&de.isDepthTexture?de.type:null,me=v(b.stencilBuffer,re),ge=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;te(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(b),me,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(b),me,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,me,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,w)}else{let de=b.textures;for(let re=0;re<de.length;re++){let me=de[re],ge=r.convert(me.format,me.colorSpace),se=r.convert(me.type),ce=R(me.internalFormat,ge,se,me.normalized,me.colorSpace);te(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(b),ce,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(b),ce,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ce,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(w,b,k){let de=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(b.depthTexture);re.__renderTarget=b;let me=de?b.depthTexture.image[0]:b.depthTexture.image;(!re.__webglTexture||me.width!==b.width||me.height!==b.height)&&(me.width=b.width,me.height=b.height,b.depthTexture.needsUpdate=!0),de?Pe(b.depthTexture,0):Ce(b.depthTexture,0);let ge=re.__webglTexture,se=we(b),ce=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,q=b.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===zi)te(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,ce,ge,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,q,ce,ge,0);else if(b.depthTexture.format===Xi)te(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,ce,ge,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,q,ce,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(w){let b=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let de=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),de){let re=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,de.removeEventListener("dispose",re)};de.addEventListener("dispose",re),b.__depthDisposeCallback=re}b.__boundDepthTexture=de}if(w.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let de=0;de<6;de++)gt(b.__webglFramebuffer[de],w,de);else w.texture.mipmaps.length>0?gt(b.__webglFramebuffer[0],w,0):gt(b.__webglFramebuffer,w,0);else if(k){b.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[de]),b.__webglDepthbuffer[de]===void 0)b.__webglDepthbuffer[de]=i.createRenderbuffer(),at(b.__webglDepthbuffer[de],w,!1);else{let re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,me)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),at(b.__webglDepthbuffer,w,!1);else{let re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(w,b,k){let de=n.get(w);b!==void 0&&Ze(de.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&lt(w)}function ut(w){let b=w.texture,k=n.get(w),de=n.get(b);w.addEventListener("dispose",V),O(w);let re=w.textures,me=w.isWebGLCubeRenderTarget===!0,ge=re.length>1;if(ge||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=b.version,o.memory.textures++),me){k.__webglFramebuffer=[];for(let se=0;se<6;se++)if(b.mipmaps.length>0){k.__webglFramebuffer[se]=[];for(let ce=0;ce<b.mipmaps.length;ce++)k.__webglFramebuffer[se][ce]=i.createFramebuffer()}else k.__webglFramebuffer[se]=i.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let se=0;se<b.mipmaps.length;se++)k.__webglFramebuffer[se]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ge)for(let se=0,ce=re.length;se<ce;se++){let q=n.get(re[se]);q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&te(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let se=0;se<re.length;se++){let ce=re[se];k.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[se]);let q=r.convert(ce.format,ce.colorSpace),L=r.convert(ce.type),ne=R(ce.internalFormat,q,L,ce.normalized,ce.colorSpace,w.isXRRenderTarget===!0),Y=we(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,ne,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,k.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),at(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),vt(i.TEXTURE_CUBE_MAP,b);for(let se=0;se<6;se++)if(b.mipmaps.length>0)for(let ce=0;ce<b.mipmaps.length;ce++)Ze(k.__webglFramebuffer[se][ce],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ce);else Ze(k.__webglFramebuffer[se],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);I(b)?_(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let se=0,ce=re.length;se<ce;se++){let q=re[se],L=n.get(q),ne=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ne=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,L.__webglTexture),vt(ne,q),Ze(k.__webglFramebuffer,w,q,i.COLOR_ATTACHMENT0+se,ne,0),I(q)&&_(ne)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(se=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,de.__webglTexture),vt(se,b),b.mipmaps.length>0)for(let ce=0;ce<b.mipmaps.length;ce++)Ze(k.__webglFramebuffer[ce],w,b,i.COLOR_ATTACHMENT0,se,ce);else Ze(k.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,se,0);I(b)?_(se):b.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&lt(w)}function F(w){let b=w.textures;for(let k=0,de=b.length;k<de;k++){let re=b[k];if(I(re)&&re.mipmapsAutoUpdate===!0){let me=E(w),ge=n.get(re).__webglTexture;t.bindTexture(me,ge),_(me),t.unbindTexture()}}}let _e=[];function ue(w){if(w.samples>0){if(te(w)===!1){let b=w.textures,k=w.width,de=w.height,re=i.COLOR_BUFFER_BIT,me=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(w),se=b.length>1;if(se)for(let q=0;q<b.length;q++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let q=0;q<b.length;q++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[q]);let L=n.get(b[q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,k,de,0,0,k,de,re,i.NEAREST),l===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+q),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&_e.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let q=0;q<b.length;q++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,ge.__webglColorRenderbuffer[q]);let L=n.get(b[q]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function we(w){return Math.min(s.maxSamples,w.samples)}function te(w){let b=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function De(w){let b=o.render.frame;d.get(w)!==b&&(d.set(w,b),w.update())}function Me(w,b){let k=w.colorSpace,de=w.format,re=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==oa&&k!==ji&&(_t.getTransfer(k)===Rt?(de!==ti||re!==wn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",k)),b}function z(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=le,this.getTextureUnits=he,this.setTextureUnits=Ee,this.setTexture2D=Ce,this.setTexture2DArray=Ue,this.setTexture3D=je,this.setTextureCube=Pe,this.rebindTextures=wt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=te,this.dispose=W}function Db(i,e){function t(n,s=ji){let r,o=_t.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$d)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jd)return i.BYTE;if(n===Yd)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Zd)return i.ALPHA;if(n===Kd)return i.RGB;if(n===ti)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===wl)return i.RED;if(n===Tl)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===Al)return i.RG_INTEGER;if(n===El)return i.RGBA_INTEGER;if(n===Ea||n===Ca||n===Ra||n===Pa)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Rl||n===Pl||n===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Nl||n===Ol||n===Ul||n===Ia||n===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ol)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Bl||n===zl||n===Vl||n===Gl||n===Hl||n===Wl||n===ql||n===Xl||n===jl||n===Yl||n===Jl||n===$l||n===Zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===Ql||n===ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===nc||n===La||n===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Nb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ob=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bi({vertexShader:Nb,fragmentShader:Ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,u=null,h=null,m=null,M=typeof XRWebGLBinding<"u",g=new gu,p={},T=t.getContextAttributes(),I=null,_=null,E=[],R=[],v=new ot,S=null,O=null,D=new Cn;D.viewport=new Ft;let U=new Cn;U.viewport=new Ft;let V=[D,U],Z=new gl,P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Ce=E[ae];return Ce===void 0&&(Ce=new xr,E[ae]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(ae){let Ce=E[ae];return Ce===void 0&&(Ce=new xr,E[ae]=Ce),Ce.getGripSpace()},this.getHand=function(ae){let Ce=E[ae];return Ce===void 0&&(Ce=new xr,E[ae]=Ce),Ce.getHandSpace()};function J(ae){let Ce=R.indexOf(ae.inputSource);if(Ce===-1)return;let Ue=E[Ce];Ue!==void 0&&(Ue.update(ae.inputSource,ae.frame,c||o),Ue.dispatchEvent({type:ae.type,data:ae.inputSource}))}function K(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",oe);for(let ae=0;ae<E.length;ae++){let Ce=R[ae];Ce!==null&&(R[ae]=null,E[ae].disconnect(Ce))}P=null,W=null,g.reset();for(let ae in p)delete p[ae];if(e.setRenderTarget(I),h=null,u=null,f=null,s=null,_=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),O!==null){let ae=O.camera;ae.fov=O.fov,ae.zoom=O.zoom,ae.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",K),s.addEventListener("inputsourceschange",oe),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,je=null,Pe=null;T.depth&&(Pe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=T.stencil?Xi:zi,je=T.stencil?Ds:Qn);let Ge={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Pn(u.textureWidth,u.textureHeight,{format:ti,type:wn,depthTexture:new Hi(u.textureWidth,u.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ue={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new Pn(h.framebufferWidth,h.framebufferHeight,{format:ti,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(ae){for(let Ce=0;Ce<ae.removed.length;Ce++){let Ue=ae.removed[Ce],je=R.indexOf(Ue);je>=0&&(R[je]=null,E[je].disconnect(Ue))}for(let Ce=0;Ce<ae.added.length;Ce++){let Ue=ae.added[Ce],je=R.indexOf(Ue);if(je===-1){for(let Ge=0;Ge<E.length;Ge++)if(Ge>=R.length){R.push(Ue),je=Ge;break}else if(R[Ge]===null){R[Ge]=Ue,je=Ge;break}if(je===-1)break}let Pe=E[je];Pe&&Pe.connect(Ue)}}function $(ae,Ce){Ce===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Ce.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let Ce=ae.near,Ue=ae.far;g.texture!==null&&(g.depthNear>0&&(Ce=g.depthNear),g.depthFar>0&&(Ue=g.depthFar)),Z.near=U.near=D.near=Ce,Z.far=U.far=D.far=Ue,(P!==Z.near||W!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),P=Z.near,W=Z.far),Z.layers.mask=ae.layers.mask|6,D.layers.mask=Z.layers.mask&-5,U.layers.mask=Z.layers.mask&-3;let je=ae.parent,Pe=Z.cameras;$(Z,je);for(let Ge=0;Ge<Pe.length;Ge++)$(Pe[Ge],je);Z.projectionMatrix.copy(D.projectionMatrix),Z.projectionMatrixInverse.copy(D.projectionMatrixInverse),O===null&&ae.isPerspectiveCamera&&(O={camera:ae,fov:ae.fov,zoom:ae.zoom}),le(ae,Z,je)};function le(ae,Ce,Ue){Ue===null?ae.matrix.copy(Ce.matrixWorld):(ae.matrix.copy(Ue.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Ce.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Ce.projectionMatrix),ae.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=$o*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(u===null&&h===null))return l},this.setFoveation=function(ae){l=ae,u!==null&&(u.fixedFoveation=ae),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ae)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(Z)},this.getCameraTexture=function(ae){return p[ae]};let he=null;function Ee(ae,Ce){if(d=Ce.getViewerPose(c||o),m=Ce,d!==null){let Ue=d.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let je=!1;Ue.length!==Z.cameras.length&&(Z.cameras.length=0,je=!0);for(let Je=0;Je<Ue.length;Je++){let vt=Ue[Je],$e=null;if(h!==null)$e=h.getViewport(vt);else{let Tt=f.getViewSubImage(u,vt);$e=Tt.viewport,Je===0&&(e.setRenderTargetTextures(_,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(_))}let Ke=V[Je];Ke===void 0&&(Ke=new Cn,Ke.layers.enable(Je),Ke.viewport=new Ft,V[Je]=Ke),Ke.matrix.fromArray(vt.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(vt.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set($e.x,$e.y,$e.width,$e.height),Je===0&&(Z.matrix.copy(Ke.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),je===!0&&Z.cameras.push(Ke)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Je=f.getDepthInformation(Ue[0]);Je&&Je.isValid&&Je.texture&&g.init(Je,s.renderState)}if(Pe&&Pe.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Je=0;Je<Ue.length;Je++){let vt=Ue[Je].camera;if(vt){let $e=p[vt];$e||($e=new ya,p[vt]=$e);let Ke=f.getCameraImage(vt);$e.sourceTexture=Ke}}}}for(let Ue=0;Ue<E.length;Ue++){let je=R[Ue],Pe=E[Ue];je!==null&&Pe!==void 0&&Pe.update(je,Ce,c||o)}he&&he(ae,Ce),Ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ce}),m=null}let Fe=new mp;Fe.setAnimationLoop(Ee),this.setAnimationLoop=function(ae){he=ae},this.dispose=function(){}}},Ub=new Pt,Tp=new st;Tp.set(-1,0,0,0,1,0,0,0,1);function Fb(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,su(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,T,I,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&h(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,T,I):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let T=e.get(p),I=T.envMap,_=T.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(_)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Tp),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,T,I){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=I*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,T){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){let T=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kb(i,e,t,n){let s={},r={};function o(T,I){let _=I.program;n.uniformBlockBinding(T,_,s[T.id])}function a(T,I){let _=s[T.id];_===void 0&&(m(T),_=l(T),s[T.id]=_,T.addEventListener("dispose",g));let E=I.program;n.updateUBOMapping(T,E);let R=e.render.frame;r[T.id]!==R&&(c(T),r[T.id]=R)}function l(T){let I=i.createBuffer(),_=T.__size,E=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function c(T){let I=s[T.id],_=T.uniforms,E=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let R=0,v=_.length;R<v;R++){let S=_[R];if(Array.isArray(S))for(let O=0,D=S.length;O<D;O++)d(S[O],R,O,E);else d(S,R,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,I,_,E){if(u(T,I,_,E)===!0){let R=T.__offset,v=T.value;if(Array.isArray(v)){let S=0;for(let O=0;O<v.length;O++){let D=v[O],U=M(D,!0);f(D,T.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,T.__data)}}function f(T,I,_){typeof T=="number"||typeof T=="boolean"?I[_]=T:T.isMatrix3?(I[_]=T.elements[0],I[_+1]=T.elements[1],I[_+2]=T.elements[2],I[_+3]=0,I[_+4]=T.elements[3],I[_+5]=T.elements[4],I[_+6]=T.elements[5],I[_+7]=0,I[_+8]=T.elements[6],I[_+9]=T.elements[7],I[_+10]=T.elements[8],I[_+11]=0):ArrayBuffer.isView(T)?I.set(T.subarray(0,I.length-_),_):T.toArray(I,_)}function u(T,I,_,E){let R=T.value,v=I+"_"+_;if(Array.isArray(R)){E[v]===void 0&&(E[v]=[]);let S=E[v],O=!1;for(let D=0;D<R.length;D++)h(R[D],S,D)===!0&&(O=!0);return O}return h(R,E,v)}function h(T,I,_){if(I[_]===void 0)return typeof T=="number"||typeof T=="boolean"?I[_]=T:ArrayBuffer.isView(T)?I[_]=T.slice():I[_]=T.clone(),!0;{let E=I[_];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return I[_]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(E.equals(T)===!1)return E.copy(T),!0}}return!1}function m(T){let I=T.uniforms,_=0,E=16;for(let v=0,S=I.length;v<S;v++){let O=Array.isArray(I[v])?I[v]:[I[v]];for(let D=0,U=O.length;D<U;D++){let V=O[D],Z=Array.isArray(V.value)?V.value:[V.value],P=Array.isArray(I[v])||Array.isArray(V.value),W=_;for(let K=0,oe=Z.length;K<oe;K++){let $=Z[K],le=M($,P),he=_%E,Ee=he%le.boundary,Fe=he+Ee;_+=Ee,Fe!==0&&E-Fe<le.storage&&(_+=E-Fe),K===0&&(W=_),_+=le.storage}let J=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new J((_-W)/Float32Array.BYTES_PER_ELEMENT),V.__offset=W}}let R=_%E;return R>0&&(_+=E-R),T.__size=_,T.__cache={},this}function M(T,I){let _={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(_.boundary=4,_.storage=4):T.isVector2?(_.boundary=8,_.storage=8):T.isVector3||T.isColor?(_.boundary=16,_.storage=12):T.isVector4?(_.boundary=16,_.storage=16):T.isMatrix3?(_.boundary=16,_.storage=48):T.isMatrix4?(_.boundary=16,_.storage=64):T.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(_.boundary=16,_.storage=T.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",T),I===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(T){let I=T.target;I.removeEventListener("dispose",g),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:o,update:a,dispose:p}}var Bb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function zb(){return Mi===null&&(Mi=new va(Bb,16,16,cs,ei),Mi.name="DFG_LUT",Mi.minFilter=cn,Mi.magFilter=cn,Mi.wrapS=pi,Mi.wrapT=pi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var dc=class{constructor(e={}){let{canvas:t=Uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:h=wn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let M=h,g=new Set([El,Al,Tl]),p=new Set([wn,Qn,Tr,Ds,Ml,Sl]),T=new Uint32Array(4),I=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},E=null,R=null,v=[],S=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,U=!1,V=null,Z=null,P=null,W=null;this._outputColorSpace=ln;let J=0,K=0,oe=null,$=-1,le=null,he=new Ft,Ee=new Ft,Fe=null,ae=new rt(0),Ce=0,Ue=t.width,je=t.height,Pe=1,Ge=null,bt=null,Je=new Ft(0,0,Ue,je),vt=new Ft(0,0,Ue,je),$e=!1,Ke=new ss,Tt=new tl,ie=!1,Ye=!1,Ze=new Pt,at=new Q,gt=new Ft,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function ut(){return oe===null?Pe:1}let F=n;function _e(x,N){return t.getContext(x,N)}let ue,we,te,De,Me,z,w,b,k,de,re,me,ge,se,ce,q,L,ne,Y,pe,ve,Se,Be;try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Le,!1),F===null){let N="webgl2";if(F=_e(N,x),F===null)throw _e(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(x){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),tt("WebGLRenderer: "+x.message),x}function He(){ue=new Zv(F),ue.init(),ve=new Db(F,ue),we=new zv(F,ue,e,ve),te=new Ib(F,ue),we.reversedDepthBuffer&&u&&te.buffers.depth.setReversed(!0),Z=F.createFramebuffer(),P=F.createFramebuffer(),W=F.createFramebuffer(),De=new ex(F),Me=new vb,z=new Lb(F,ue,te,Me,we,ve,De),w=new $v(D),b=new ng(F),Se=new kv(F,b),k=new Kv(F,b,De,Se),de=new nx(F,k,b,Se,De),ne=new tx(F,we,z),ce=new Vv(Me),re=new gb(D,w,ue,we,Se,ce),me=new Fb(D,Me),ge=new bb,se=new Tb(ue),L=new Fv(D,w,te,de,m,l),q=new Pb(D,de,we),Be=new kb(F,De,we,te),Y=new Bv(F,ue,De),pe=new Qv(F,ue,De),De.programs=re.programs,D.capabilities=we,D.extensions=ue,D.properties=Me,D.renderLists=ge,D.shadowMap=q,D.state=te,D.info=De}M!==wn&&(O=new sx(M,t.width,t.height,a,s,r));let xe=new vu(D,F);this.xr=xe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let x=ue.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ue.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(x){x!==void 0&&(Pe=x,this.setSize(Ue,je,!1))},this.getSize=function(x){return x.set(Ue,je)},this.setSize=function(x,N,j=!0){if(xe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=x,je=N,t.width=Math.floor(x*Pe),t.height=Math.floor(N*Pe),j===!0&&(t.style.width=x+"px",t.style.height=N+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,x,N)},this.getDrawingBufferSize=function(x){return x.set(Ue*Pe,je*Pe).floor()},this.setDrawingBufferSize=function(x,N,j){Ue=x,je=N,Pe=j,t.width=Math.floor(x*j),t.height=Math.floor(N*j),this.setViewport(0,0,x,N)},this.setEffects=function(x){if(M===wn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let N=0;N<x.length;N++)if(x[N].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(he)},this.getViewport=function(x){return x.copy(Je)},this.setViewport=function(x,N,j,X){x.isVector4?Je.set(x.x,x.y,x.z,x.w):Je.set(x,N,j,X),te.viewport(he.copy(Je).multiplyScalar(ut()).round())},this.getScissor=function(x){return x.copy(vt)},this.setScissor=function(x,N,j,X){x.isVector4?vt.set(x.x,x.y,x.z,x.w):vt.set(x,N,j,X),te.scissor(Ee.copy(vt).multiplyScalar(ut()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(x){te.setScissorTest($e=x)},this.setOpaqueSort=function(x){Ge=x},this.setTransparentSort=function(x){bt=x},this.getClearColor=function(x){return x.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(x=!0,N=!0,j=!0){let X=0;if(x){let H=!1;if(oe!==null){let ye=oe.texture.format;H=g.has(ye)}if(H){let ye=oe.texture.type,Re=p.has(ye),Ae=L.getClearColor(),Te=L.getClearAlpha(),ze=Ae.r,Qe=Ae.g,pt=Ae.b;Re?(T[0]=ze,T[1]=Qe,T[2]=pt,T[3]=Te,F.clearBufferuiv(F.COLOR,0,T)):(I[0]=ze,I[1]=Qe,I[2]=pt,I[3]=Te,F.clearBufferiv(F.COLOR,0,I))}else X|=F.COLOR_BUFFER_BIT}N&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),V=x},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),L.dispose(),ge.dispose(),se.dispose(),z.dispose(),Me.dispose(),w.dispose(),de.dispose(),k.dispose(),Se.dispose(),Be.dispose(),re.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Fr),xe.removeEventListener("sessionend",Kt),Ei.stop()};function We(x){x.preventDefault(),da("WebGLRenderer: Context Lost."),U=!0}function ct(){da("WebGLRenderer: Context Restored."),U=!1;let x=De.autoReset,N=q.enabled,j=q.autoUpdate,X=q.needsUpdate,H=q.type;He(),De.autoReset=x,q.enabled=N,q.autoUpdate=j,q.needsUpdate=X,q.type=H}function Le(x){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function At(x){let N=x.target;N.removeEventListener("dispose",At),Gt(N)}function Gt(x){si(x),Me.remove(x)}function si(x){let N=Me.get(x).programs;N!==void 0&&(N.forEach(function(j){re.releaseProgram(j)}),x.isShaderMaterial&&re.releaseShaderCache(x))}this.renderBufferDirect=function(x,N,j,X,H,ye){N===null&&(N=lt);let Re=H.isMesh&&H.matrixWorld.determinantAffine()<0,Ae=ee(x,N,j,X,H);te.setMaterial(X,Re);let Te=j.index,ze=1;if(X.wireframe===!0){if(Te=k.getWireframeAttribute(j),Te===void 0)return;ze=2}let Qe=j.drawRange,pt=j.attributes.position,ke=Qe.start*ze,ht=(Qe.start+Qe.count)*ze;ye!==null&&(ke=Math.max(ke,ye.start*ze),ht=Math.min(ht,(ye.start+ye.count)*ze)),Te!==null?(ke=Math.max(ke,0),ht=Math.min(ht,Te.count)):pt!=null&&(ke=Math.max(ke,0),ht=Math.min(ht,pt.count));let zt=ht-ke;if(zt<0||zt===1/0)return;Se.setup(H,X,Ae,j,Te);let Ct,Mt=Y;if(Te!==null&&(Ct=b.get(Te),Mt=pe,Mt.setIndex(Ct)),H.isMesh)X.wireframe===!0?(te.setLineWidth(X.wireframeLinewidth*ut()),Mt.setMode(F.LINES)):Mt.setMode(F.TRIANGLES);else if(H.isLine){let Yt=X.linewidth;Yt===void 0&&(Yt=1),te.setLineWidth(Yt*ut()),H.isLineSegments?Mt.setMode(F.LINES):H.isLineLoop?Mt.setMode(F.LINE_LOOP):Mt.setMode(F.LINE_STRIP)}else H.isPoints?Mt.setMode(F.POINTS):H.isSprite&&Mt.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Mt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Yt=H._multiDrawStarts,Ve=H._multiDrawCounts,Qt=H._multiDrawCount,Oe=Te?b.get(Te).bytesPerElement:1,Dt=Me.get(X).currentProgram.getUniforms();for(let Ht=0;Ht<Qt;Ht++)Dt.setValue(F,"_gl_DrawID",Ht),Mt.render(Yt[Ht]/Oe,Ve[Ht])}else if(H.isInstancedMesh)Mt.renderInstances(ke,zt,H.count);else if(j.isInstancedBufferGeometry){let Yt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ve=Math.min(j.instanceCount,Yt);Mt.renderInstances(ke,zt,Ve)}else Mt.render(ke,zt)};function ja(x,N,j,X){V!==null&&x.isNodeMaterial&&V.setObject(X,x),ie===!0&&ce.setState(x,j,!1),x.transparent===!0&&x.side===yi&&x.forceSinglePass===!1?(x.side=vn,x.needsUpdate=!0,on(x,N,X),x.side=ls,x.needsUpdate=!0,on(x,N,X),x.side=yi):on(x,N,X)}this.compile=function(x,N,j=null){j===null&&(j=x),V!==null&&V.renderStart(x,N,j),R=se.get(j),R.init(N),S.push(R),j.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(R.pushLight(H),H.castShadow&&R.pushShadow(H))}),x!==j&&x.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(R.pushLight(H),H.castShadow&&R.pushShadow(H))}),R.setupLights(),V!==null&&V.updateLights(R.state.lightsArray),Ye=this.localClippingEnabled,ie=ce.init(this.clippingPlanes,Ye),ie===!0&&ce.setGlobalState(this.clippingPlanes,N),V!==null&&q.render(R.state.shadowsArray,j,N);let X=new Set;return x.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ye=H.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){let Ae=ye[Re];ja(Ae,j,N,H),X.add(Ae)}else ja(ye,j,N,H),X.add(ye)}),R=S.pop(),V!==null&&V.renderEnd(),X},this.compileAsync=function(x,N,j=null){let X=this.compile(x,N,j);return new Promise(H=>{function ye(){if(X.forEach(function(Re){let Te=Me.get(Re).currentProgram;(Te===void 0||Te.isReady())&&X.delete(Re)}),X.size===0){H(x);return}setTimeout(ye,10)}ue.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Ur=null;function Pc(x){Ur&&Ur(x)}function Fr(){Ei.stop()}function Kt(){Ei.start()}let Ei=new mp;Ei.setAnimationLoop(Pc),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(x){Ur=x,xe.setAnimationLoop(x),x===null?Ei.stop():Ei.start()},xe.addEventListener("sessionstart",Fr),xe.addEventListener("sessionend",Kt),this.render=function(x,N){if(N!==void 0&&N.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;V!==null&&V.renderStart(x,N);let j=xe.enabled===!0&&xe.isPresenting===!0,X=O!==null&&(oe===null||j)&&O.begin(D,oe);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(N),N=xe.getCamera()),x.isScene===!0&&x.onBeforeRender(D,x,N,oe),R=se.get(x,S.length),R.init(N),R.state.textureUnits=z.getTextureUnits(),S.push(R),Ze.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Tt.setFromArrayCamera(N):Ke.setFromProjectionMatrix(Ze,zn,N.reversedDepth),Ye=this.localClippingEnabled,ie=ce.init(this.clippingPlanes,Ye),E=ge.get(x,v.length),E.init(),v.push(E),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Re=D.xr.getDepthSensingMesh();Re!==null&&Vs(Re,N,-1/0,D.sortObjects)}Vs(x,N,0,D.sortObjects),E.finish(),V!==null&&V.updateLights(R.state.lightsArray),D.sortObjects===!0&&E.sort(Ge,bt),wt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,wt&&L.addToRenderList(E,x),this.info.autoReset===!0&&this.info.reset(),ie===!0&&ce.beginShadows();let H=R.state.shadowsArray;if(q.render(H,x,N),ie===!0&&ce.endShadows(),(X&&O.hasRenderPass())===!1){let Re=E.opaque,Ae=E.transmissive;if(R.setupLights(),N.isArrayCamera){let Te=N.cameras;if(Ae.length>0)for(let ze=0,Qe=Te.length;ze<Qe;ze++){let pt=Te[ze];Ja(Re,Ae,x,pt)}wt&&L.render(x);for(let ze=0,Qe=Te.length;ze<Qe;ze++){let pt=Te[ze];Ya(E,x,pt,pt.viewport)}}else Ae.length>0&&Ja(Re,Ae,x,N),wt&&L.render(x),Ya(E,x,N)}oe!==null&&K===0&&(z.updateMultisampleRenderTarget(oe),z.updateRenderTargetMipmap(oe)),X&&O.end(D),x.isScene===!0&&x.onAfterRender(D,x,N),Se.resetDefaultState(),$=-1,le=null,S.pop(),S.length>0?(R=S[S.length-1],z.setTextureUnits(R.state.textureUnits),ie===!0&&ce.setGlobalState(D.clippingPlanes,R.state.camera)):R=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,V!==null&&V.renderEnd()};function Vs(x,N,j,X){if(x.visible===!1)return;if(x.layers.test(N.layers)){if(x.isGroup)j=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(N);else if(x.isLight)R.pushLight(x),x.castShadow&&R.pushShadow(x);else if(x.isSprite){let Re=N.isArrayCamera?Tt:Ke;if(!x.frustumCulled||x.intersectsFrustum(Re)){X&&gt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ze);let Ae=de.update(x),Te=x.material;Te.visible&&E.push(x,Ae,Te,j,gt.z,null,N)}}else if(x.isMesh||x.isLine||x.isPoints){let Re=N.isArrayCamera?Tt:Ke;if(!x.frustumCulled||x.intersectsFrustum(Re)){let Ae=de.update(x),Te=x.material;if(X&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),gt.copy(x.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),gt.copy(Ae.boundingSphere.center)),gt.applyMatrix4(x.matrixWorld).applyMatrix4(Ze)),Array.isArray(Te)){let ze=Ae.groups;for(let Qe=0,pt=ze.length;Qe<pt;Qe++){let ke=ze[Qe],ht=Te[ke.materialIndex];ht&&ht.visible&&E.push(x,Ae,ht,j,gt.z,ke,N)}}else Te.visible&&E.push(x,Ae,Te,j,gt.z,null,N)}}}let ye=x.children;for(let Re=0,Ae=ye.length;Re<Ae;Re++)Vs(ye[Re],N,j,X)}function Ya(x,N,j,X){let{opaque:H,transmissive:ye,transparent:Re}=x;R.setupLightsView(j),ie===!0&&ce.setGlobalState(D.clippingPlanes,j),X&&te.viewport(he.copy(X)),H.length>0&&hs(H,N,j),ye.length>0&&hs(ye,N,j),Re.length>0&&hs(Re,N,j),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Ja(x,N,j,X){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[X.id]===void 0){let ke=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[X.id]=new Pn(1,1,{generateMipmaps:!0,type:ke?ei:wn,minFilter:qi,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let ye=R.state.transmissionRenderTarget[X.id],Re=X.viewport||he;ye.setSize(Re.z*D.transmissionResolutionScale,Re.w*D.transmissionResolutionScale);let Ae=D.getRenderTarget(),Te=D.getActiveCubeFace(),ze=D.getActiveMipmapLevel();D.setRenderTarget(ye),D.getClearColor(ae),Ce=D.getClearAlpha(),Ce<1&&D.setClearColor(16777215,.5),D.clear(),wt&&L.render(j);let Qe=D.toneMapping;D.toneMapping=_i;let pt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),R.setupLightsView(X),ie===!0&&ce.setGlobalState(D.clippingPlanes,X),hs(x,j,X),z.updateMultisampleRenderTarget(ye),z.updateRenderTargetMipmap(ye),ue.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ht=0,zt=N.length;ht<zt;ht++){let Ct=N[ht],{object:Mt,geometry:Yt,material:Ve,group:Qt}=Ct;if(Ve.side===yi&&Mt.layers.test(X.layers)){let Oe=Ve.side;Ve.side=vn,Ve.needsUpdate=!0,$a(Mt,j,X,Yt,Ve,Qt),Ve.side=Oe,Ve.needsUpdate=!0,ke=!0}}ke===!0&&(z.updateMultisampleRenderTarget(ye),z.updateRenderTargetMipmap(ye))}D.setRenderTarget(Ae,Te,ze),D.setClearColor(ae,Ce),pt!==void 0&&(X.viewport=pt),D.toneMapping=Qe}function hs(x,N,j){let X=N.isScene===!0?N.overrideMaterial:null;for(let H=0,ye=x.length;H<ye;H++){let Re=x[H],{object:Ae,geometry:Te,group:ze}=Re,Qe=Re.material;Qe.allowOverride===!0&&X!==null&&(Qe=X),Ae.layers.test(j.layers)&&$a(Ae,N,j,Te,Qe,ze)}}function $a(x,N,j,X,H,ye){V!==null&&H.isNodeMaterial&&V.setObject(x,H),x.onBeforeRender(D,N,j,X,H,ye),x.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),H.onBeforeRender(D,N,j,X,x,ye),H.transparent===!0&&H.side===yi&&H.forceSinglePass===!1?(H.side=vn,H.needsUpdate=!0,D.renderBufferDirect(j,N,X,H,x,ye),H.side=ls,H.needsUpdate=!0,D.renderBufferDirect(j,N,X,H,x,ye),H.side=yi):D.renderBufferDirect(j,N,X,H,x,ye),x.onAfterRender(D,N,j,X,H,ye)}function kr(x){let N=0;for(let j of x)j.texture!==null&&N++;return N}function on(x,N,j){N.isScene!==!0&&(N=lt);let X=Me.get(x),H=R.state.lights,ye=R.state.shadowsArray,Re=H.state.version,Ae=re.getParameters(x,H.state,ye,N,j,R.state.lightProbeGridArray),Te=re.getProgramCacheKey(Ae),ze=X.programs;X.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,X.fog=N.fog;let Qe=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;X.envMap=w.get(x.envMap||X.environment,Qe),X.envMapRotation=X.environment!==null&&x.envMap===null?N.environmentRotation:x.envMapRotation,ze===void 0&&(x.addEventListener("dispose",At),ze=new Map,X.programs=ze,X.programVariants=new Map);let pt=ze.get(Te);if(pt!==void 0){if(X.currentProgram===pt&&X.lightsStateVersion===Re)return B(x,Ae),pt}else Ae.uniforms=re.getUniforms(x),V!==null&&x.isNodeMaterial&&V.build(x,j,Ae),x.onBeforeCompile(Ae,D),pt=re.acquireProgram(Ae,Te),ze.set(Te,pt),X.uniforms=Ae.uniforms;let ke=X.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(ke.clippingPlanes=ce.uniform),B(x,Ae),X.needsLights=fe(x),X.lightsStateVersion=Re,X.needsLights&&(ke.ambientLightColor.value=H.state.ambient,ke.lightProbe.value=H.state.probe,ke.sunLights.value=H.state.sun,ke.sunLightShadows.value=H.state.sunShadow,ke.directionalLights.value=H.state.directional,ke.directionalLightShadows.value=H.state.directionalShadow,ke.spotLights.value=H.state.spot,ke.spotLightShadows.value=H.state.spotShadow,ke.rectAreaLights.value=H.state.rectArea,ke.ltc_1.value=H.state.rectAreaLTC1,ke.ltc_2.value=H.state.rectAreaLTC2,ke.pointLights.value=H.state.point,ke.pointLightShadows.value=H.state.pointShadow,ke.hemisphereLights.value=H.state.hemi,ke.sunShadowMatrix.value=H.state.sunShadowMatrix,ke.sunShadowCascade.value=H.state.sunShadowCascade,ke.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ke.spotLightMatrix.value=H.state.spotLightMatrix,ke.spotLightMap.value=H.state.spotLightMap,ke.pointShadowMatrix.value=H.state.pointShadowMatrix),X.numLightProbeGrids=kr(R.state.lightProbeGridArray),X.currentProgram=pt,X.uniformsList=null,pt}function y(x,N,j,X,H){let ye=Me.get(x),Re=ye.currentProgram.id+","+X+","+H,Ae=ye.programVariants.get(Re);return Ae===void 0?(Ae=on(x,N,j),ye.programVariants.set(Re,Ae)):(ye.currentProgram=Ae,ye.uniformsList=null,ye.outputColorSpace=X,ye.toneMapping=H),Ae}function C(x){if(x.uniformsList===null){let N=x.currentProgram.getUniforms();x.uniformsList=Ar.seqWithValue(N.seq,x.uniforms)}return x.uniformsList}function B(x,N){let j=Me.get(x);j.outputColorSpace=N.outputColorSpace,j.batching=N.batching,j.batchingColor=N.batchingColor,j.instancing=N.instancing,j.instancingColor=N.instancingColor,j.instancingMorph=N.instancingMorph,j.skinning=N.skinning,j.morphTargets=N.morphTargets,j.morphNormals=N.morphNormals,j.morphColors=N.morphColors,j.morphTargetsCount=N.morphTargetsCount,j.numClippingPlanes=N.numClippingPlanes,j.numIntersection=N.numClipIntersection,j.vertexAlphas=N.vertexAlphas,j.vertexTangents=N.vertexTangents,j.toneMapping=N.toneMapping}function ee(x,N,j,X,H){N.isScene!==!0&&(N=lt),z.resetTextureUnits();let ye=N.fog,Re=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?N.environment:null,Ae=oe===null?D.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:_t.workingColorSpace,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,ze=w.get(X.envMap||Re,Te),Qe=X.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pt=!!j.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ke=!!j.morphAttributes.position,ht=!!j.morphAttributes.normal,zt=!!j.morphAttributes.color,Ct=_i;X.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ct=D.toneMapping);let Mt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Yt=Mt!==void 0?Mt.length:0,Ve=Me.get(X),Qt=R.state.lights;if(ie===!0&&(Ye===!0||x!==le)){let It=x===le&&X.id===$;ce.setState(X,x,It)}let Oe=!1,Dt=!1;X.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==Qt.state.version||H.isBatchedMesh&&Ve.batching===!1||!H.isBatchedMesh&&Ve.batching===!0||H.isBatchedMesh&&Ve.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ve.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ve.instancing===!1||!H.isInstancedMesh&&Ve.instancing===!0||H.isSkinnedMesh&&Ve.skinning===!1||!H.isSkinnedMesh&&Ve.skinning===!0||H.isInstancedMesh&&Ve.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ve.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ve.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ve.instancingMorph===!1&&H.morphTexture!==null||Ve.envMap!==ze||X.fog===!0&&Ve.fog!==ye||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ce.numPlanes||Ve.numIntersection!==ce.numIntersection)||Ve.vertexAlphas!==Qe||Ve.vertexTangents!==pt||Ve.morphTargets!==ke||Ve.morphNormals!==ht||Ve.morphColors!==zt||Ve.morphTargetsCount!==Yt||Ve.numLightProbeGrids!==kr(R.state.lightProbeGridArray)?Oe=!0:(Ve.outputColorSpace!==Ae||Ve.toneMapping!==Ct)&&(Dt=!0):(Oe=!0,Ve.__version=X.version);let Ht=Ve.currentProgram;(Oe===!0||Dt===!0)&&(Ht=Dt===!0?y(X,N,H,Ae,Ct):on(X,N,H),V&&X.isNodeMaterial&&V.onUpdateProgram(X,Ht,Ve));let fs=!1,ri=!1,Un=!1,xt=Ht.getUniforms(),Wt=Ve.uniforms;if(te.useProgram(Ht.program)&&(fs=!0,ri=!0,Un=!0),X.id!==$&&($=X.id,ri=!0),fs||le!==x){te.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),xt.setValue(F,"projectionMatrix",x.projectionMatrix),xt.setValue(F,"viewMatrix",x.matrixWorldInverse);let en=xt.map.cameraPosition;en!==void 0&&en.setValue(F,at.setFromMatrixPosition(x.matrixWorld)),we.logarithmicDepthBuffer&&xt.setValue(F,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xt.setValue(F,"isOrthographic",x.isOrthographicCamera===!0),le!==x&&(le=x,ri=!0,Un=!0)}if(Ve.needsLights&&(Qt.state.sunShadowMap.length>0&&xt.setValue(F,"sunShadowMap",Qt.state.sunShadowMap,z),Qt.state.directionalShadowMap.length>0&&xt.setValue(F,"directionalShadowMap",Qt.state.directionalShadowMap,z),Qt.state.spotShadowMap.length>0&&xt.setValue(F,"spotShadowMap",Qt.state.spotShadowMap,z),Qt.state.pointShadowMap.length>0&&xt.setValue(F,"pointShadowMap",Qt.state.pointShadowMap,z)),H.isSkinnedMesh){xt.setOptional(F,H,"bindMatrix"),xt.setOptional(F,H,"bindMatrixInverse");let It=H.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),xt.setValue(F,"boneTexture",It.boneTexture,z))}H.isBatchedMesh&&(xt.setOptional(F,H,"batchingTexture"),xt.setValue(F,"batchingTexture",H._matricesTexture,z),xt.setOptional(F,H,"batchingIdTexture"),xt.setValue(F,"batchingIdTexture",H._indirectTexture,z),xt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&xt.setValue(F,"batchingColorTexture",H._colorsTexture,z));let bn=j.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&ne.update(H,j,Ht),(ri||Ve.receiveShadow!==H.receiveShadow)&&(Ve.receiveShadow=H.receiveShadow,xt.setValue(F,"receiveShadow",H.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&N.environment!==null&&(Wt.envMapIntensity.value=N.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=zb()),ri){if(xt.setValue(F,"toneMappingExposure",D.toneMappingExposure),Ve.needsLights&&G(Wt,Un),ye&&X.fog===!0&&me.refreshFogUniforms(Wt,ye),me.refreshMaterialUniforms(Wt,X,Pe,je,R.state.transmissionRenderTarget[x.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let It=_,en=0;for(let Ci of R.state.lightProbeGridArray)Ci.texture!==null&&(It.textures[en]=Ci.texture,It.min[en]=Ci.boundingBox.min,It.max[en]=Ci.boundingBox.max,It.resolution[en]=Ci.resolution,en++);for(let Ci in It)It[Ci].length=en;Wt.probesSH.value=It.textures,Wt.probesMin.value=It.min,Wt.probesMax.value=It.max,Wt.probesResolution.value=It.resolution}Ar.upload(F,C(Ve),Wt,z)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ar.upload(F,C(Ve),Wt,z),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xt.setValue(F,"center",H.center),xt.setValue(F,"modelViewMatrix",H.modelViewMatrix),xt.setValue(F,"normalMatrix",H.normalMatrix),xt.setValue(F,"modelMatrix",H.matrixWorld),X.uniformsGroups!==void 0){let It=X.uniformsGroups;for(let en=0,Ci=It.length;en<Ci;en++){let Fu=It[en];Be.update(Fu,Ht),Be.bind(Fu,Ht)}}return Ht}function G(x,N){x.ambientLightColor.needsUpdate=N,x.lightProbe.needsUpdate=N,x.sunLights.needsUpdate=N,x.sunLightShadows.needsUpdate=N,x.directionalLights.needsUpdate=N,x.directionalLightShadows.needsUpdate=N,x.pointLights.needsUpdate=N,x.pointLightShadows.needsUpdate=N,x.spotLights.needsUpdate=N,x.spotLightShadows.needsUpdate=N,x.rectAreaLights.needsUpdate=N,x.hemisphereLights.needsUpdate=N}function fe(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(x,N,j){let X=Me.get(x);X.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Me.get(x.texture).__webglTexture=N,Me.get(x.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:j,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,N){let j=Me.get(x);j.__webglFramebuffer=N,j.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(x,N=0,j=0){oe=x,J=N,K=j;let X=null,H=!1,ye=!1;if(x){let Ae=Me.get(x);if(Ae.__useDefaultFramebuffer!==void 0){te.bindFramebuffer(F.FRAMEBUFFER,Ae.__webglFramebuffer),he.copy(x.viewport),Ee.copy(x.scissor),Fe=x.scissorTest,te.viewport(he),te.scissor(Ee),te.setScissorTest(Fe),$=-1;return}else if(Ae.__webglFramebuffer===void 0)z.setupRenderTarget(x);else if(Ae.__hasExternalTextures)z.rebindTextures(x,Me.get(x.texture).__webglTexture,Me.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Qe=x.depthTexture;if(Ae.__boundDepthTexture!==Qe){if(Qe!==null&&Me.has(Qe)&&(x.width!==Qe.image.width||x.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(x)}}let Te=x.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);let ze=Me.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(ze[N])?X=ze[N][j]:X=ze[N],H=!0):x.samples>0&&z.useMultisampledRTT(x)===!1?X=Me.get(x).__webglMultisampledFramebuffer:Array.isArray(ze)?X=ze[j]:X=ze,he.copy(x.viewport),Ee.copy(x.scissor),Fe=x.scissorTest}else he.copy(Je).multiplyScalar(Pe).floor(),Ee.copy(vt).multiplyScalar(Pe).floor(),Fe=$e;if(j!==0&&(X=Z),te.bindFramebuffer(F.FRAMEBUFFER,X)&&te.drawBuffers(x,X),te.viewport(he),te.scissor(Ee),te.setScissorTest(Fe),H){let Ae=Me.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ae.__webglTexture,j)}else if(ye){let Ae=N;for(let Te=0;Te<x.textures.length;Te++){let ze=Me.get(x.textures[Te]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Te,ze.__webglTexture,j,Ae)}}else if(x!==null&&j!==0){let Ae=Me.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,j)}$=-1};function be(x){let N=Me.get(x);return(N.__readFormat!==x.format||N.__readType!==x.type)&&(N.__readFormat=x.format,N.__readType=x.type,N.__formatReadable=we.textureFormatReadable(x.format),N.__typeReadable=we.textureTypeReadable(x.type)),N}this.readRenderTargetPixels=function(x,N,j,X,H,ye,Re,Ae=0){if(!(x&&x.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Me.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re],Array.isArray(Te)&&(Te=Te[0])),Te){te.bindFramebuffer(F.FRAMEBUFFER,Te);try{let ze=x.textures[Ae],Qe=ze.format,pt=ze.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ae);let ke=be(ze);if(ke.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=x.width-X&&j>=0&&j<=x.height-H&&F.readPixels(N,j,X,H,ve.convert(Qe),ve.convert(pt),ye)}finally{let ze=oe!==null?Me.get(oe).__webglFramebuffer:null;te.bindFramebuffer(F.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(x,N,j,X,H,ye,Re,Ae=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Me.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re],Array.isArray(Te)&&(Te=Te[0])),Te)if(N>=0&&N<=x.width-X&&j>=0&&j<=x.height-H){te.bindFramebuffer(F.FRAMEBUFFER,Te);let ze=x.textures[Ae],Qe=ze.format,pt=ze.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ae);let ke=be(ze);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),F.readPixels(N,j,X,H,ve.convert(Qe),ve.convert(pt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let zt=oe!==null?Me.get(oe).__webglFramebuffer:null;te.bindFramebuffer(F.FRAMEBUFFER,zt);let Ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await kf(F,Ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ht),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ht),F.deleteSync(Ct),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,N=null,j=0){let X=Math.pow(2,-j),H=Math.floor(x.image.width*X),ye=Math.floor(x.image.height*X),Re=N!==null?N.x:0,Ae=N!==null?N.y:0;z.setTexture2D(x,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,Re,Ae,H,ye),te.unbindTexture()},this.copyTextureToTexture=function(x,N,j=null,X=null,H=0,ye=0){let Re,Ae,Te,ze,Qe,pt,ke,ht,zt,Ct=x.isCompressedTexture?x.mipmaps[ye]:x.image;if(j!==null)Re=j.max.x-j.min.x,Ae=j.max.y-j.min.y,Te=j.isBox3?j.max.z-j.min.z:1,ze=j.min.x,Qe=j.min.y,pt=j.isBox3?j.min.z:0;else{let xt=Math.pow(2,-H);Re=Math.floor(Ct.width*xt),Ae=Math.floor(Ct.height*xt),x.isDataArrayTexture?Te=Ct.depth:x.isData3DTexture?Te=Math.floor(Ct.depth*xt):Te=1,ze=0,Qe=0,pt=0}X!==null?(ke=X.x,ht=X.y,zt=X.z):(ke=0,ht=0,zt=0);let Mt=ve.convert(N.format),Yt=ve.convert(N.type),Ve;N.isData3DTexture?(z.setTexture3D(N,0),Ve=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(z.setTexture2DArray(N,0),Ve=F.TEXTURE_2D_ARRAY):(z.setTexture2D(N,0),Ve=F.TEXTURE_2D),te.activeTexture(F.TEXTURE0),te.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),te.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),te.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let Qt=te.getParameter(F.UNPACK_ROW_LENGTH),Oe=te.getParameter(F.UNPACK_IMAGE_HEIGHT),Dt=te.getParameter(F.UNPACK_SKIP_PIXELS),Ht=te.getParameter(F.UNPACK_SKIP_ROWS),fs=te.getParameter(F.UNPACK_SKIP_IMAGES);te.pixelStorei(F.UNPACK_ROW_LENGTH,Ct.width),te.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct.height),te.pixelStorei(F.UNPACK_SKIP_PIXELS,ze),te.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),te.pixelStorei(F.UNPACK_SKIP_IMAGES,pt);let ri=x.isDataArrayTexture||x.isData3DTexture,Un=N.isDataArrayTexture||N.isData3DTexture;if(x.isDepthTexture){let xt=Me.get(x),Wt=Me.get(N),bn=Me.get(xt.__renderTarget),It=Me.get(Wt.__renderTarget);te.bindFramebuffer(F.READ_FRAMEBUFFER,bn.__webglFramebuffer),te.bindFramebuffer(F.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let en=0;en<Te;en++)ri&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.get(x).__webglTexture,H,pt+en),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.get(N).__webglTexture,ye,zt+en)),F.blitFramebuffer(ze,Qe,ze+Re,Qe+Ae,ke,ht,ke+Re,ht+Ae,F.DEPTH_BUFFER_BIT,F.NEAREST);te.bindFramebuffer(F.READ_FRAMEBUFFER,null),te.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||x.isRenderTargetTexture||Me.has(x)){let xt=Me.get(x),Wt=Me.get(N);te.bindFramebuffer(F.READ_FRAMEBUFFER,P),te.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let bn=0;bn<Te;bn++)ri?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.__webglTexture,H,pt+bn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xt.__webglTexture,H),Un?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.__webglTexture,ye,zt+bn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Wt.__webglTexture,ye),H!==0?F.blitFramebuffer(ze,Qe,ze+Re,Qe+Ae,ke,ht,ke+Re,ht+Ae,F.COLOR_BUFFER_BIT,F.NEAREST):Un?F.copyTexSubImage3D(Ve,ye,ke,ht,zt+bn,ze,Qe,Re,Ae):F.copyTexSubImage2D(Ve,ye,ke,ht,ze,Qe,Re,Ae);te.bindFramebuffer(F.READ_FRAMEBUFFER,null),te.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Un?x.isDataTexture||x.isData3DTexture?F.texSubImage3D(Ve,ye,ke,ht,zt,Re,Ae,Te,Mt,Yt,Ct.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(Ve,ye,ke,ht,zt,Re,Ae,Te,Mt,Ct.data):F.texSubImage3D(Ve,ye,ke,ht,zt,Re,Ae,Te,Mt,Yt,Ct):x.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ye,ke,ht,Re,Ae,Mt,Yt,Ct.data):x.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ye,ke,ht,Ct.width,Ct.height,Mt,Ct.data):F.texSubImage2D(F.TEXTURE_2D,ye,ke,ht,Re,Ae,Mt,Yt,Ct);te.pixelStorei(F.UNPACK_ROW_LENGTH,Qt),te.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Oe),te.pixelStorei(F.UNPACK_SKIP_PIXELS,Dt),te.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),te.pixelStorei(F.UNPACK_SKIP_IMAGES,fs),ye===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(Ve),te.unbindTexture()},this.initRenderTarget=function(x){Me.get(x).__webglFramebuffer===void 0&&z.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?z.setTextureCube(x,0):x.isData3DTexture?z.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?z.setTexture2DArray(x,0):z.setTexture2D(x,0),te.unbindTexture()},this.resetState=function(){J=0,K=0,oe=null,te.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};function ni(i,e,t){let n=[];for(let s of e.split(`
`)){let r="";for(let o of s.split(/\s+/)){let a=r?r+" "+o:o;r&&i.measureText(a).width>t?(n.push(r),r=o):r=a}n.push(r)}return n}function Ep(i,e,t,n){if(t.width<=0||t.height<=0)return;let s=(i.clientX-t.x)/t.width,r=(i.clientY-t.y)/t.height;if(s<0||s>1||r<0||r>1)return;let o=new wa;return o.layers.mask=e.layers.mask,o.setFromCamera(new ot(2*s-1,1-2*r),e),o.intersectObjects(n,!0).find(({object:a,point:l})=>{for(let c=a;c;c=c.parent)if(!c.visible)return!1;return Fa(l,e,t).inDepth})}function Fa(i,e,t){let n=i.clone().project(e);return{inDepth:n.z>=-1&&n.z<=1&&Number.isFinite(n.x)&&Number.isFinite(n.y),x:t.x+(n.x+1)*t.width/2,y:t.y+(1-n.y)*t.height/2}}function Zt(i,e,t,n=0){e.width<=0||e.height<=0||(i.fillStyle=t,i.beginPath(),i.roundRect(e.x,e.y,e.width,e.height,Math.min(n,e.width/2,e.height/2)),i.fill())}function Ap(i,e,t,n,s,r){i.fillStyle=r,i.font=s,i.fillText(e,t,n)}function wi(i,e,t,n){if(t.width<=0||t.height<=0)return;switch(e.kind){case"gauge":{i.save(),i.translate(t.x+t.width/2,t.y+t.height*50/72);let f=Math.min(t.width/100,t.height/72);i.scale(f,f);let u=M=>(-200+220*Math.max(0,Math.min(1,M)))*Math.PI/180;i.lineCap="round";let h=(M,g,p,T,I)=>{i.beginPath(),i.arc(0,0,p,u(Math.min(M,g)),u(Math.max(M,g))),i.strokeStyle=T,i.lineWidth=I,i.stroke()},m=(M,g,p,T,I)=>{i.save(),i.rotate(u(M)),i.beginPath(),i.moveTo(g,0),i.lineTo(p,0),i.lineWidth=I,i.strokeStyle=T,i.stroke(),i.restore()};h(0,1,36,"#242a36",8),e.fraction!==e.zero&&h(e.zero,e.fraction,36,e.color,8),e.zero>0&&m(e.zero,32,40,"#101215",2);for(let M of e.targets){let g=M.met?"#4ade80":"#f5b942";m(M.fraction,41,48,g,2.6),h(M.fraction,M.fraction+(M.minimum?.09:-.09),48,g,2)}m(e.fraction,0,30,"#edf0f5",3),i.beginPath(),i.arc(0,0,4.5,0,2*Math.PI),i.fillStyle="#e3b278",i.fill(),i.restore();return}case"actionCard":{let f=e.theme;i.save(),i.translate(t.x,t.y);let u=qe.text/100;i.scale(u,u);let h=t.width/u,m=t.height/u;Zt(i,{x:0,y:0,width:h,height:m},e.selected?f.primary:f.card,10),i.strokeStyle=e.selected?f.accent:f.line,i.stroke();let M=i.globalAlpha;e.dim&&(i.globalAlpha*=.62);let g=m<110;e.icon&&i.drawImage(e.icon,8,g?6:12,22,22),i.textBaseline="top",i.font="bold 12px system-ui",i.fillStyle=f.title;let p=h-36-(e.trailingWidth??18);i.fillText(e.title,35,g?4:9,p),i.font="10px system-ui",i.fillStyle=f.text,i.fillText(e.subtitle,35,g?19:25,e.trailingWidth?p:h-42),i.textAlign="center",e.attributes.forEach((T,I)=>{let _=6+(h-12)*(I+.5)/e.attributes.length;T.icon&&i.drawImage(T.icon,_-(g?12:6),g?39:43,12,12),Ap(i,T.value,_+(g?6:0),g?39:57,"bold 12px system-ui",f.text)}),i.textAlign="left",i.font="11px system-ui",i.fillStyle=f.accent,i.fillText(e.note,8,g?54:74,h-16),i.globalAlpha=M,i.textAlign="right",i.fillStyle=e.color,i.fillText(e.status,h-8,m-19,h*.65),wi(i,{kind:"progress",fraction:e.progress,color:e.color},{x:8,y:m-14,width:Math.max(h*.22,h-24-i.measureText(e.status).width),height:5}),i.restore();return}case"slot":case"counter":case"card":case"tooltip":{let f=e.theme;if(i.save(),Zt(i,t,f.card,8),i.strokeStyle=e.kind==="slot"&&e.active?f.accent:f.line,i.stroke(),i.clip(),i.textBaseline="top",i.font=Ut("bold 13px system-ui"),i.fillStyle=f.accent,e.kind==="slot"||e.kind==="counter")i.textAlign="center",e.kind==="counter"&&(i.font=Ut("bold 10px system-ui")),i.fillText(e.label,t.x+t.width/2,t.y+(e.kind==="slot"?t.height/2-7:t.height*.14),t.width-8),e.kind==="counter"&&(i.font=Ut("bold "+Math.min(18,t.height*.36)+"px system-ui"),i.fillStyle=f.title,i.fillText(e.value,t.x+t.width/2,t.y+t.height*.47,t.width-8));else{let u=e.scale??1;i.font="bold "+Math.round(13*u)+"px system-ui",i.fillText(e.title,t.x+12,t.y+10,t.width-24),wi(i,{kind:"text",value:e.description,lineHeight:Math.ceil(18*u),font:Math.round(13*u)+"px system-ui",color:f.text},{x:t.x+12,y:t.y+32*u,width:t.width-24,height:t.height-32*u})}i.restore();return}case"deadline":e.plate&&Zt(i,t,e.plate,t.height/2),i.save(),i.textAlign="center",i.textBaseline="middle",Ap(i,e.value,t.x+t.width/2,t.y+t.height/2,Ut(e.font),e.color),i.restore();return;case"text":{i.save(),i.beginPath(),i.rect(t.x,t.y,t.width,t.height),i.clip(),i.font=e.font??"14px system-ui",i.fillStyle=e.color??"#eeeadd",i.textAlign=e.align??"left",i.textBaseline="top";let f=t.x+(i.textAlign==="center"?t.width/2:i.textAlign==="right"?t.width:0),u=t.y,h=e.lineHeight??18;for(let m of ni(i,e.value,t.width))i.fillText(m,f,u,t.width),u+=h;i.restore();return}case"icon":i.drawImage(e.image,t.x,t.y,t.width,t.height);return;case"progress":Zt(i,t,"#192c32",3),Zt(i,{x:t.x,y:t.y,height:t.height,width:t.width*Math.min(1,Math.max(0,e.fraction))},e.color,3);return;case"button":i.save(),e.disabled&&(i.globalAlpha*=.5);let d=e.theme;if(Zt(i,t,e.color??(e.hovered&&!e.disabled?d?.hover:e.selected?d?.primary:d?.card)??(e.selected?"#427563":"#30434a"),7),d&&(i.lineWidth=e.focused?2:1,i.strokeStyle=e.focused?d.title:e.selected?d.accent:d.line,i.stroke()),e.icon){let f=Math.min(1,Math.min(t.width,t.height)/32);i.translate(t.x+t.width/2-12*f,t.y+t.height/2-12*f),i.scale(f,f),i.strokeStyle=e.iconColor??d?.title??"#fff",i.lineWidth=1.9,i.lineJoin=i.lineCap="round",i.stroke(e.icon)}else i.textAlign="center",i.textBaseline="middle",i.font=Ut(e.font??"bold 14px system-ui"),i.fillStyle="#fff",i.fillText(e.label,t.x+t.width/2,t.y+t.height/2,Math.max(1,t.width-8));i.restore(),n?.(t,e);return}e.color&&Zt(i,t,e.color,5);let s=e.children.length;if(!s)return;let r=e.kind==="row"?s:e.kind==="grid"?Math.max(1,e.columns??2):1,o=Math.ceil(s/r),a=e.gap??0,l=(t.width-(r-1)*a)/r,c=(t.height-(o-1)*a)/o;e.children.forEach((d,f)=>wi(i,d,{x:t.x+f%r*(l+a),y:t.y+Math.floor(f/r)*(c+a),width:l,height:c},n))}var Vb=0,fc=12,xu=10,Cr=class{constructor(e,t){this.host=e;this.spec=t;let n=this.target;this.horizontal=!!t.horizontal,e.id||(e.id="scrollport-"+ ++Vb),e.style.scrollbarWidth="none",n.style.cssText="position:fixed;z-index:1;touch-action:none;cursor:pointer;user-select:none;opacity:0",n.hidden=!0,n.tabIndex=0,n.role="scrollbar",n.ariaLabel=Xe(t.label),n.setAttribute("aria-controls",e.id),n.ariaOrientation=this.horizontal?"horizontal":"vertical",n.ariaValueMin="0",n.ariaValueMax="100",e.append(n),n.onkeydown=s=>{if(s.metaKey||s.ctrlKey||s.altKey)return;if(s.key==="Tab"){s.stopPropagation();return}let{start:r,size:o,max:a}=this.metrics(),l=Math.max(1,Math.floor(o*.85)),c;switch(s.key){case"Home":c=0;break;case"End":c=a;break;case"ArrowLeft":case"ArrowUp":c=r-40;break;case"ArrowRight":case"ArrowDown":c=r+40;break;case" ":c=r+(s.shiftKey?-l:l);break;case"PageUp":c=r-l;break;case"PageDown":c=r+l;break;default:return}s.stopPropagation(),s.preventDefault(),this.move(c)},n.onpointerdown=s=>{if(s.button!==0||!s.isPrimary)return;s.preventDefault(),n.focus({preventScroll:!0}),n.setPointerCapture(s.pointerId);let{position:r,thumb:o}=this.metrics(),a=this.local(s)-r;this.drag={pointer:s.pointerId,offset:a>=0&&a<=o?a:o/2},this.seek(s)},n.onpointermove=s=>this.seek(s),n.onlostpointercapture=()=>this.drag=void 0,this.horizontal&&e.addEventListener("wheel",this.wheel,{passive:!1})}host;spec;target=document.createElement("div");drag;horizontal;wheel=e=>{if(this.host.scrollHeight>this.host.clientHeight+1||e.defaultPrevented||e.ctrlKey||e.shiftKey||e.deltaX||!e.deltaY)return;let{max:t,start:n,size:s}=this.metrics();t<=0||(e.deltaY<0?n<=0:n>=t)||(e.preventDefault(),this.move(n+e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?s:1)))};metrics(){let e=this.host,[t,n,s]=this.horizontal?[e.scrollLeft,e.clientWidth,e.scrollWidth]:[e.scrollTop,e.clientHeight,e.scrollHeight],r=s-n,o=Math.max(0,n-2*xu),a=Math.min(o*.9,Math.max(28,o*n/Math.max(1,s))),l=o-a,c=r>0?Math.max(0,Math.min(1,t/r)):0;return{start:t,size:n,max:r,length:o,thumb:a,travel:l,fraction:c,position:l*c}}move(e){this.horizontal?this.host.scrollLeft=e:this.host.scrollTop=e}local(e){let t=this.target.getBoundingClientRect();return this.horizontal?e.clientX-t.left:e.clientY-t.top}seek(e){if(this.drag?.pointer!==e.pointerId)return;let{travel:t,max:n}=this.metrics();t>0&&this.move((this.local(e)-this.drag.offset)*n/t)}draw(e,t){let{length:n,thumb:s,position:r,max:o,fraction:a}=this.metrics(),l=this.target,c=o<=1||n<12;if(l.hidden!==c&&(l.hidden=c),c)return;let d=this.horizontal,f=t.x+this.host.clientLeft+(d?xu:this.host.clientWidth-fc),u=t.y+this.host.clientTop+(d?this.host.clientHeight-fc:xu),h=(T,I,_)=>{let E=(fc-_)/2;return d?{x:f+T,y:u+E,width:I,height:_}:{x:f+E,y:u+T,width:_,height:I}},m=h(0,n,fc),M=String(Math.round(a*100));l.ariaValueNow!==M&&(l.ariaValueNow=M);let g=l.style;g.left=m.x+"px",g.top=m.y+"px",g.width=m.width+"px",g.height=m.height+"px";let p=l.matches(":hover,:focus-visible");e.save(),Zt(e,h(0,n,6),"#070e15cf",3),Zt(e,h(r,s,p?6:4),p?"#fff1c2":this.spec.color,3),e.restore()}hide(){this.target.hidden=!0,this.drag=void 0}dispose(){this.host.removeEventListener("wheel",this.wheel),this.target.remove()}};var Cp=new WeakMap;function Rr(i,e){Cp.set(i,e)}var bu=new WeakMap,pc=new WeakMap;function Gn(i,e){bu.set(i,e);for(let t of pc.get(i)??[])t.dispose();e.scroll?pc.set(i,[e.scroll].flat().map(t=>new Cr(i,t))):pc.delete(i),i.style.zIndex=i.dataset.uiRaised??String(e.layer??""),e.pin&&(i.style.position="sticky",i.style[e.pin]="0"),e.border&&(i.style.border=(e.thickness??1)+"px solid transparent"),e.radius&&(i.style.borderRadius=e.radius+"px")}var mc=class{animation;canvas=document.createElement("canvas");context;constructor(e=!1){this.context=this.canvas.getContext("2d",e?{willReadFrequently:!0}:void 0)}dialog;raised=new Set;drawnRails=new Set;paint(e,t,n,s){this.animation=void 0,this.dialog=s;let r=Math.round(innerWidth*n),o=Math.round(innerHeight*n);(this.canvas.width!==r||this.canvas.height!==o)&&(this.canvas.width=r,this.canvas.height=o);let a=this.context;a.setTransform(n,0,0,n,0,0),a.clearRect(0,0,innerWidth,innerHeight);let l=this.drawnRails;this.drawnRails=new Set,e&&(this.raised=new Set(e.querySelectorAll("[data-ui-raised]")),this.element(e,t,!0));for(let c of l)this.drawnRails.has(c)||c.hide()}element(e,t,n=!1){if(e.role==="scrollbar"||e===this.dialog||e.id==="game-panels"||e.id==="game-canvas"||e.id==="engine-input"||["STYLE","TEMPLATE","SCRIPT","LINK"].includes(e.tagName))return;let s=e.getBoundingClientRect();if(!s.width||!s.height||s.top>=innerHeight||s.bottom<=0)return;let r=this.context,o=Cp.get(e),a=bu.get(e);if(r.save(),a||o){r.beginPath(),r.roundRect(s.x,s.y,s.width,s.height,a?.radius??0);let l=a?.fill;if(l&&!t.has(e)){if(typeof l=="string")r.fillStyle=l;else{let c=r.createLinearGradient(0,s.top,0,s.bottom);c.addColorStop(0,l[0]),c.addColorStop(1,l[1]),r.fillStyle=c}r.fill()}a?.border&&(r.lineWidth=a.thickness??1,r.strokeStyle=a.border,r.stroke()),(o||a?.clip||a?.scroll)&&r.clip()}if(t.has(e)&&r.clearRect(s.x,s.y,s.width,s.height),o)o(r,s,()=>this.animation?!1:(this.animation={area:s,paint:o},!0));else if(!t.has(e)){let l=Array.from(e.children).filter(c=>!this.raised.has(c));n&&l.push(...this.raised),l.length>1&&l.sort((c,d)=>this.layer(c)-this.layer(d));for(let c of l)this.element(c,t)}for(let l of pc.get(e)??[])l.draw(r,s),this.drawnRails.add(l);(this.raised.has(e)||e.matches(":focus-visible,.tut-target"))&&(r.strokeStyle="#edc879",r.lineWidth=2,r.strokeRect(s.x+1,s.y+1,s.width-2,s.height-2)),r.restore()}layer(e){return this.raised.has(e)?Number(e.getAttribute("data-ui-raised")):bu.get(e)?.layer??0}};var Pr=i=>1-(1-i)**3,yu=i=>i*i*(3-2*i),gc=class{tracks=new Map;get active(){return this.tracks.size>0}canAdvance(e){if(!e)return this.active;for(let t of this.tracks.values())if(t.clock==="ui")return!0;return!1}play(e,t,n="ui",s){if(this.cancel(e),!t.length){s?.();return}this.tracks.set(e,{steps:t,index:0,elapsed:0,clock:n,cleanup:s}),t[0].apply(0)}cancel(e){let t=this.tracks.get(e);this.tracks.delete(e),t?.cleanup?.()}advance(e,t,n=!1){let s=!1;for(let[r,o]of[...this.tracks])if(!(!n&&t&&o.clock==="game"))for(o.elapsed+=Math.max(0,e);this.tracks.get(r)===o;){let a=o.steps[o.index],l=n||a.ms<=0?1:Math.min(1,o.elapsed/a.ms);if(a.apply(a.ease?a.ease(l):l),l<1){s=!0;break}if(this.tracks.get(r)!==o)break;if(o.elapsed-=Math.max(0,a.ms),++o.index===o.steps.length){this.cancel(r);break}}return s}clear(){for(let e of[...this.tracks.keys()])this.cancel(e)}};var Rp="600 12px system-ui",Gb=0,ka=class{constructor(e,t,n,s=3,r){this.host=e;this.timeline=t;this.invalidate=n;this.max=s;Rr(e,(o,a,l)=>{if(l&&(this.layered=this.messages.some(d=>d.reveal<1)&&!!r?.(a)&&l(),this.layered))return;let c=a.y;for(let d of this.messages){let f=14+d.lines.length*Math.ceil(16*this.scale),u=d.width,h=a.x+(a.width-u)/2;o.save(),o.translate(0,-6*(1-d.reveal)),o.globalAlpha*=d.reveal,Zt(o,new DOMRect(h+1,c+1,u-2,f-2),"#111b21f5",8),o.strokeStyle=d.color+"99",o.lineWidth=1,o.stroke(),o.fillStyle=d.color,o.fillRect(h+7,c+7,3,f-14),o.fillStyle="#f6f1e5",o.font=Ut(Rp),d.lines.forEach((m,M)=>o.fillText(m,h+16,c+7+Math.round(12*this.scale)+M*Math.ceil(16*this.scale),u-26)),o.restore(),c+=f+4}}),this.resize=new ResizeObserver(()=>{e.clientWidth===this.width||this.pendingFrame!==void 0||(this.pendingFrame=requestAnimationFrame(()=>{this.pendingFrame=void 0,this.reflow()}))}),this.resize.observe(e)}host;timeline;invalidate;max;messages=[];measure=document.createElement("canvas").getContext("2d");resize;width=-1;scale=1;layered=!1;paused=!1;pendingFrame;reflow(){(this.host.clientWidth!==this.width||this.scale!==qe.text/100)&&this.layout()}layout(){this.width=this.host.clientWidth,this.scale=qe.text/100,this.measure.font=Ut(Rp);let e=0;for(let t of this.messages)t.lines=ni(this.measure,t.text,Math.max(1,this.width-30)),t.width=Math.min(this.width,Math.ceil(Math.max(...t.lines.map(n=>this.measure.measureText(n).width)))+30),e+=18+t.lines.length*Math.ceil(16*this.scale);this.host.style.height=Math.max(0,e-4)+"px",this.invalidate()}remove(e){e.key&&this.timeline.cancel(e.key),clearTimeout(e.timer),e.label.remove(),this.messages=this.messages.filter(t=>t!==e)}push(e,t,n){e=Xe(e),this.messages.length>=this.max&&this.remove(this.messages[0]);let s=document.createElement("span");s.textContent=e,this.host.append(s);let r={key:"notice-"+Gb++,text:e,color:t,label:s,reveal:1,lines:[],width:0};this.messages.push(r),this.layout(),this.timeline.play(r.key,[{ms:170,ease:Pr,apply:o=>{r.reveal=o,(!this.layered||o===1)&&this.invalidate()}}]),r.remaining=n,this.schedule(r)}schedule(e){this.paused||e.remaining===void 0||(e.started=performance.now(),e.timer=window.setTimeout(()=>{this.remove(e),this.layout()},e.remaining))}pauseExpiry(e){if(this.paused!==e){this.paused=e;for(let t of this.messages)e?t.remaining!==void 0&&t.started!==void 0&&(clearTimeout(t.timer),t.remaining=Math.max(0,t.remaining-(performance.now()-t.started))):this.schedule(t)}}status(e,t){e=Xe(e);let n=this.messages[0];if(!e){n&&this.clear();return}if(!(n?.text===e&&n.color===t)){if(n)n.text=e,n.color=t,n.label.textContent=e;else{let s=document.createElement("span");s.textContent=e,this.host.append(s),this.messages.push({key:"",text:e,color:t,label:s,reveal:1,lines:[],width:0})}this.layout()}}clear(){this.paused=!1;for(let e of this.messages)this.remove(e);this.layout()}dispose(){this.resize.disconnect(),this.pendingFrame!==void 0&&cancelAnimationFrame(this.pendingFrame),this.clear()}};var Ir=class extends Rn{source=new Rn;batches=new Map;paint;constructor({alloy:e,...t}={}){super(),this.paint=new Sn(t),e&&(this.paint.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
       float rim=pow(1.-abs(normal.z),2.);
       float windowLight=pow(max(0.,dot(normal,normalize(vec3(-.47,.35,.81)))),12.);
       float stripe=pow(max(0.,dot(normal,normalize(vec3(.79,.1,.63)))),28.);
       outgoingLight=outgoingLight*(.84+.22*normal.y)+
         vec3(.34,.49,.62)*rim*.34+(diffuseColor.rgb+.17)*(.72*windowLight+.45*stripe);
       #include <opaque_fragment>
      `)})}dispose(){for(let e of this.batches.values())e.dispose();this.batches.clear(),this.paint.dispose(),this.source.clear(),this.clear()}sync(){this.source.updateMatrixWorld(!0);for(let e of this.batches.values())e.count=0;this.source.traverseVisible(e=>{if(!(e instanceof Ot))return;if(!(e.material instanceof Sn)||e.material.map||e.material.transparent)throw new Error("SolidInstances requer peças Lambert opacas de cor sólida.");let t=e.geometry,n=this.batches.get(t);if(!n||n.count===n.instanceMatrix.count){let s=new Kn(t,this.paint,n?n.count*2:16);s.count=n?.count??0,s.frustumCulled=!1,n&&(s.instanceMatrix.array.set(n.instanceMatrix.array),s.setColorAt(0,e.material.color),s.instanceColor.array.set(n.instanceColor.array),this.remove(n),n.dispose()),this.add(s),this.batches.set(t,s),n=s}n.setMatrixAt(n.count,e.matrixWorld),n.setColorAt(n.count++,e.material.color)});for(let e of this.batches.values())e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}};var vc=class{scene=new Zn;camera=new Dn(-12,12,3,-3,.1,80);parts=new Ir;backdrop;shapes={box:new Mn,cone:new As(.5,1,6),cylinder:new yr(.5,.5,1,24),sphere:new Es(.5,16,12)};paint=new Map;constructor(e,t){let n=new Wi(32,9),s=new rt(e).toArray(),r=new rt(t).toArray();n.setAttribute("color",new jt([...s,...s,...r,...r],3)),this.backdrop=new Ot(n,new xi({vertexColors:!0})),this.backdrop.position.set(0,-2,-11),this.camera.position.set(0,3,20),this.camera.lookAt(0,0,0);let o=new Cs(16770747,2.45);o.position.set(-6,9,5),this.scene.add(this.backdrop,this.parts,o,new Rs(13953023,1.6))}part(e,t,n,s,r,o,a,l){this.paint.has(t)||this.paint.set(t,new Sn({color:t,flatShading:!0}));let c=new Ot(this.shapes[e],this.paint.get(t));return c.position.set(n,s,r),c.scale.set(o,a,l),this.parts.source.add(c),c}build(){return this.parts.sync(),this.parts.source.clear(),this.paint.forEach(e=>e.dispose()),this.paint.clear(),this}fit(e){this.camera.top=12/e,this.camera.bottom=-this.camera.top,this.camera.updateProjectionMatrix()}dispose(){this.parts.dispose();for(let e of Object.values(this.shapes))e.dispose();this.paint.forEach(e=>e.dispose()),this.paint.clear(),this.backdrop.geometry.dispose(),this.backdrop.material.dispose(),this.scene.clear()}};function Pp(){let i=new vc("#163e55","#f7d19a"),e=i.part.bind(i);e("sphere","#ffda86",5.3,.4,-8,1.94,1.94,.28);for(let s=0;s<9;s++){let r=s*3.3-13,o=[4,5,6,4.8,3.6,4.2,3.3,5.4,4.6][s],a=-5.15,l=-5,c=s%2?"#456271":"#3a505b";e("cone",c,r,a+o/2,l,8.5,o,5).rotation.y=.4,e("cone","#dce7d8",r,a+o*.88,l,2.12,o*.25,1.25).rotation.y=.4}e("box","#488597",0,-1.6,-1,26,.24,14);for(let s=0;s<18;s++)e("box","#a0d4cd",Math.sin(s*44)*7,-1.47,s*7%11-5,1+s%3,.02,.1);for(let s of[-1,1])e("sphere","#294c43",10*s,-2,-1,13,4,8),e("sphere","#173c37",11*s,-2,2,13,3,8);e("sphere","#5e704c",1,-2.25,3,14,3,5);function t(s,r,o,a,l){e("box","#372c24",s,r+.32*a,o,.13*a,.9*a,.13*a);for(let c=0;c<3;c++){let d=a*(1.1-c*.2);e("cone",l,s,r+(1+c*.52)*a,o,d,a*1.42,d).rotation.y=.4}}for(let s=0;s<30;s++){let r=s%2?1:-1;t(r*(4.2+s*7%23*.38),-1.15,-1+s*17%19*.12,.52+s%4*.11,s%4<2?"#225045":"#2e6150")}for(let s=0;s<10;s++)t((s%2?1:-1)*(6.3+s%5*1.42),-1.66,4.25,1+s*5%9*.14,"#11342f");let n=e("cone","#eda94a",1,-.03,3,3.4,2.05,2.65);n.rotation.y=Math.PI/6,e("cone","#683e2c",1,-.43,4,1.45,1.36,.8),e("box","#623922",2.74,.38,3,.075,2.65,.075),e("box","#f19a3b",3.28,1.44,3,1,.49,.08);for(let s=0;s<9;s++)e("sphere","#c1a877",1-s*.27,-.86-s*.065,4+s*.13,.54,.09,.25);for(let s=0;s<3;s++)for(let r of[-1,1]){let o=e("box","#153243",-.6+s*1.27+r*.14,1.12+s%2*.38,-2,.33,.055,.12);o.rotation.z=r*.45}return i.build()}var Nn=class{constructor(e,t){this.host=e;this.theme=t;e.style.cssText="position:relative;display:block;flex:none;min-width:0",e.dataset.board="",Rr(e,(n,s)=>{n.translate(s.x,s.y);for(let r of this.commands)r(n)})}host;theme;commands=[];narration=[];controls=new Map;seen=new Set;measure=document.createElement("canvas").getContext("2d");width=0;begin(){this.commands=[],this.narration=[],this.seen.clear(),this.width=this.host.clientWidth}finish(e){if(this.host.getAttribute("role")==="group"&&this.host.hasAttribute("aria-label")){let n=this.narration.join(" · ");this.host.getAttribute("aria-description")!==n&&this.host.setAttribute("aria-description",n)}let t=Math.ceil(e)+"px";this.host.style.height!==t&&(this.host.style.height=t);for(let[n,s]of this.controls)this.seen.has(n)||(s.remove(),this.controls.delete(n))}draw(e){this.commands.push(e)}frame(e,t=this.theme.card,n=this.theme.line,s=9){this.draw(r=>{Zt(r,e,t,s),r.strokeStyle=n,r.lineWidth=1,r.stroke()})}widget(e,t){t.kind==="button"&&(t={...t,label:Xe(t.label)}),t.kind==="actionCard"&&(t={...t,title:Xe(t.title),subtitle:Xe(t.subtitle),note:Xe(t.note),status:Xe(t.status)}),this.draw(n=>wi(n,t,e))}text(e,t,n,s,r=this.theme.text,o="12px system-ui",a="left",l=!0){l&&(e=Xe(e)),e&&l&&this.narration.push(e),this.draw(c=>{c.font=Ut(o),c.fillStyle=r,c.textAlign=a,c.fillText(e,t,n,Math.max(1,s)),c.textAlign="left"})}paragraph(e,t,n,s,r=this.theme.text,o="12px system-ui",a=16){e=Xe(e),e&&this.narration.push(e),this.measure.font=Ut(o),a=Math.ceil(a*qe.text/100);for(let l of ni(this.measure,e,s))this.text(l,t,n+a-3,s,r,o,"left",!1),n+=a;return n}window(e,t=0){this.draw(n=>{n.save(),n.beginPath(),n.roundRect(e.x,e.y,e.width,e.height,t),n.clip(),n.clearRect(e.x,e.y,e.width,e.height),n.restore()})}control(e,t,n,s,r={}){n=Xe(n);let o=this.controls.get(e);o||(o=document.createElement(s?"button":"div"),o.style.cssText="position:absolute;opacity:0;padding:0;margin:0;border:none;min-height:0;min-width:0;overflow:hidden;box-sizing:border-box",this.controls.set(e,o));let a=r.parent??this.host;o.parentNode!==a&&a.append(o),this.seen.add(e);let l={left:t.x+"px",top:t.y+"px",width:t.width+"px",height:t.height+"px"};for(let[c,d]of Object.entries(l))o.style.getPropertyValue(c)!==d&&o.style.setProperty(c,d);r.id&&o.id!==r.id&&(o.id=r.id),r.cls&&!o.classList.contains(r.cls.split(" ")[0])&&(o.className=r.cls),n&&o.ariaLabel!==n&&(o.ariaLabel=n),s&&o.style.cursor!=="pointer"&&(o.style.cursor="pointer");for(let[c,d]of Object.entries(r.data??{}))o.dataset[c]!==d&&(o.dataset[c]=d);if(o instanceof HTMLButtonElement){o.disabled!==!!r.disabled&&(o.disabled=!!r.disabled),r.pressed!=null&&o.ariaPressed!==String(r.pressed)&&(o.ariaPressed=String(r.pressed)),o.onclick=s;let c=o;this.draw(d=>{c.matches(":focus-visible,.tut-target,:enabled:hover")&&(d.lineWidth=2,d.strokeStyle=this.theme.accent,d.beginPath(),d.roundRect(t.x+1,t.y+1,t.width-2,t.height-2,6),d.stroke())})}return o}progress(e,t,n,s,r,o){let a=Math.max(0,Math.min(1,s));o&&this.widget(t,{kind:"progress",fraction:a,color:o});let l=Math.round(100*a),c=this.range("progressbar",e,t,n,l,0,100,l+"% · "+r,"");return c.style.pointerEvents="none",c}meter(e,t,n,s,r,o,a,l){return this.range("meter",e,t,n,s,r,o,a,l)}range(e,t,n,s,r,o,a,l,c){let d=this.control(t,n,s,null),f={role:e,"aria-valuemin":String(o),"aria-valuemax":String(a),"aria-valuenow":String(Math.max(o,Math.min(r,a))),"aria-valuetext":Xe(l),"aria-description":Xe(c)};for(let[u,h]of Object.entries(f))d.getAttribute(u)!==h&&d.setAttribute(u,h);return d}iconButton(e,t,n,s,r,o={}){let a=this.control(e,t,n,r,o);a.title!==Xe(n)&&(a.title=Xe(n));let l=o.inset??2,c=new DOMRect(t.x+l,t.y+l,t.width-2*l,t.height-2*l);return this.widget(c,{kind:"button",id:e,label:n,icon:s,iconColor:o.iconColor,disabled:o.disabled,theme:this.theme,action:()=>{}}),a}button(e,t,n,s,r=!1,o=!1,a=""){return this.widget(t,{kind:"button",label:n,action:()=>{},id:e,disabled:r,selected:o,theme:this.theme,font:"bold 12px system-ui"}),this.control(e,t,n,s,{cls:a,disabled:r})}};function Ip(i,e,t=!1){let n=i.theme;i.begin();let s=i.width,r=t&&s>=460;i.text(e.step,1,20,r?96:s-117,n.accent,"bold 11px system-ui"),i.button("skip",new DOMRect(s-110,0,109,30),e.skip,e.onSkip),i.widget(new DOMRect(0,t?33:37,s,3),{kind:"progress",fraction:e.progress,color:n.accent}),r?i.text(e.title,102,21,s-220,n.title,"bold 16px Georgia"):i.text(e.title,1,t?55:63,s-3,n.title,"bold 17px Georgia");let o=r?41:t?60:72,a=()=>{if(e.hint&&(o=i.paragraph(e.hint,1,o+4,s-3,n.accent,"bold 12px system-ui",17)),e.next){let c=i.button("next",new DOMRect(0,o+4,s,37),e.next,e.onNext,!1,!0);c.id||(c.id="tut-next-btn"),o+=46}};t&&a(),e.body&&(o=i.paragraph(e.body,1,t?o+5:o,s-3,n.text,"13px system-ui",t?17:18)),t||a();let l=Xe([e.step,e.title,e.body,e.hint].join(" "));i.host.ariaLabel!==l&&(i.host.ariaLabel=l),i.finish(o+2)}var xc=class{constructor(e,t,n){this.key=e;this.cues=t;this.tune=n;try{this.on=localStorage.getItem(e)!=="off"}catch{}}key;cues;tune;context;output;on=!0;get enabled(){return this.on}set enabled(e){this.on=e,this.output&&(this.output.gain.value=Number(e));try{localStorage.setItem(this.key,e?"on":"off")}catch{}}init(){if(this.enabled)try{this.context||(this.context=new AudioContext,this.output=this.context.createGain(),this.output.connect(this.context.destination)),this.context.state==="suspended"&&this.context.resume().catch(()=>{})}catch{}}play(e){let t=this.cues[e];if(this.enabled&&["great","disc","burst"].includes(e)&&navigator.userActivation?.hasBeenActive&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&navigator.vibrate?.(25),!t||!this.enabled||(this.init(),!this.context||!this.output))return;let n=this.context.currentTime;if(!(!qe.effects||document.hidden))if(Array.isArray(t))for(let[s,r]of t)this.voice(n+r,"triangle",.05,.22,[[s,0]]);else this.voice(n,t.wave,t.volume,t.duration,t.notes)}suspend(e){this.context&&(e?this.context.suspend().catch(()=>{}):this.enabled&&this.context.resume().catch(()=>{}))}beat=0;next=0;score(e){if(!this.tune||!this.enabled||!this.context||!this.output||document.hidden)return;let t=this.context.currentTime;if(t<this.next)return;let{phrase:n,base:s,wave:r,ambient:o}=this.tune,a=this.beat++%n.length,l=e?.29:this.tune.length;this.next=t+l,a%4===0&&this.voice(t,"sine",.027,l*3,[[s*(a===8?2/3:.5),0]],"music"),(e||a%4!==3)&&this.voice(t,r,.014,l*1.4,[[s*2**(n[a]/12),0]],"music"),e&&a%2===0&&this.voice(t,"triangle",.018,.12,[[s*3,0]],"music"),o?.beats.includes(a)&&this.voice(t,o.wave,o.volume,o.duration,o.notes,"ambient")}voice(e,t,n,s,r,o="effects"){if(n*=qe[o]/100,!n)return;let a=this.context,l=a.createOscillator(),c=a.createGain();l.type=t;for(let[d,f,u]of r)u?l.frequency.exponentialRampToValueAtTime(d,e+f):l.frequency.setValueAtTime(d,e+f);c.gain.setValueAtTime(n,e),c.gain.exponentialRampToValueAtTime(.001,e+s),l.connect(c).connect(this.output),l.start(e),l.stop(e+s+.01)}dispose(){this.context?.close().catch(()=>{}),this.context=void 0,this.output=void 0}};function Lp(){let i=new Mn,e=new ws(new Float32Array(54),1);i.setAttribute("biome",e);let t=new Sn({flatShading:!0}),n={value:0},s={plain:1,forest:2,mountain:3,water:4,ruin:5};return t.onBeforeCompile=r=>{r.uniforms.tide=n,r.vertexShader=r.vertexShader.replace("#include <common>",`
   #include <common>
   attribute float biome;
   varying vec4 site;
   varying vec3 localPoint;
  `).replace("#include <begin_vertex>",`
   #include <begin_vertex>
   site=vec4((instanceMatrix*vec4(position,1.)).xyz,biome);
   localPoint=position;
  `),r.fragmentShader=r.fragmentShader.replace("#include <common>",`
   #include <common>
   uniform float tide;
   varying vec4 site;
   varying vec3 localPoint;
   float grain(vec2 p){
     vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
     q+=dot(q,q.yzx+19.19);
     return fract((q.x+q.y)*q.z);
   }
   float relief(vec2 p){
     vec2 cell=floor(p),v=fract(p);
     v=v*v*(3.-2.*v);
     return mix(mix(grain(cell),grain(cell+vec2(1,0)),v.x),
        mix(grain(cell+vec2(0,1)),grain(cell+vec2(1)),v.x),v.y);
   }
  `).replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=site.xz;
   float ridge=relief(p*.018)*.76+relief(p*.044)*.24;
   float corner=max(abs(localPoint.x),abs(localPoint.z));
   if(localPoint.y<.499){
     // Strata of dark slate and a thin brass rim on the cut edge of the model.
     float bed=localPoint.y+.5;
     vec3 rock=mix(vec3(.025,.038,.046),vec3(.083,.115,.118),floor(5.*(bed+.13*ridge))/5.);
     diffuseColor.rgb=bed>.92?diffuseColor.rgb*.66:rock;
     if(bed>.18&&bed<.26)diffuseColor.rgb=vec3(.48,.265,.095);
   }else if(site.w<.5){
     float contour=abs(fract(ridge*6.)-.5);
     diffuseColor.rgb=mix(vec3(.009,.026,.038),vec3(.044,.109,.126),ridge);
     diffuseColor.rgb+=vec3(.009,.017,.016)*(1.-smoothstep(.0,.085,contour));
     diffuseColor.rgb*=1.-smoothstep(.48,.5,corner)*.18;
   }else if(abs(site.w-4.)<.5){
     float ripples=relief(p*vec2(.027,.17)+vec2(tide*.24,-tide*.42));
     diffuseColor.rgb=mix(vec3(.009,.102,.181),vec3(.065,.5,.52),ridge);
     diffuseColor.rgb+=vec3(.38,.5,.44)*smoothstep(.74,.96,ripples);
   }else{
     float fleck=grain(floor(p/3.));
     diffuseColor.rgb*=.69+.13*fleck+.59*ridge;
     if(site.w<2.5)diffuseColor.rgb+=vec3(.065,.045,.005)*smoothstep(.55,.88,ridge);
     diffuseColor.rgb*=1.-smoothstep(.47,.5,corner)*.12;
   }
  `)},{geometry:i,surface:t,clock:n,write(r){e.setX(r.id,r.known?s[r.terrain]:0)},flush(){e.needsUpdate=!0}}}function Dp(i,e,t,n){i.rotation.set(-n.elevation,n.bearing,0,"YXZ"),i.position.set(0,0,n.distance).applyQuaternion(i.quaternion),i.updateMatrixWorld();let s=i.matrixWorldInverse.elements,r=a=>Math.abs(s[a])*t.x+Math.abs(s[a+4])*t.y+Math.abs(s[a+8])*t.z,o=Math.min(e.width/Math.max(n.width,r(0)+12),e.height/Math.max(n.height,r(1)+12));return i.right=e.width/(2*o),i.left=-i.right,i.top=e.height/(2*o),i.bottom=-i.top,i.updateProjectionMatrix(),o}function Hb(i){let e=i<.08?"boarding":i<.19?"launch":i<.46?"flight":i<.55?"landing":i<.8?"work":"return",t=Math.min(1,Math.max(0,i<.8?(i-.08)/.47:(1-i)/.2));return{phase:e,distance:t*t*(3-2*t)}}var bc=class extends Ir{hull=new Es(.5,10,8);block=new Mn;colors=new Map;teams=new Map;active=new Set;constructor(){super({flatShading:!0})}begin(){this.active.clear()}build(e){let t=new Rn,n=(d,f,u,h,m,M,g,p)=>{this.colors.has(f)||this.colors.set(f,new Sn({color:f,flatShading:!0}));let T=new Ot(d,this.colors.get(f));return T.position.set(u,h,m),T.scale.set(M,g,p),t.add(T),T},s="#d39242",r="#fff2c5";n(this.hull,e,0,0,0,18,18,36),n(this.hull,r,0,0,14,10,10,9);for(let d of[-6,6])n(this.hull,s,0,0,d,17.7,17.7,4),n(this.block,s,0,-10,d,1.3,7,1.3);n(this.block,"#6d472e",0,-14,0,8,5,15),n(this.block,r,0,-12,0,9,1.6,16),n(this.block,e,0,4,-15,2,11,9),n(this.block,s,0,0,-15,20,2,7);let o=n(this.block,r,0,-10,-12,2,15,1);o.name="rotor";for(let d of[-1,1])n(this.block,s,d*5,-10,0,.8,8,1).rotation.z=-d*.3,n(this.block,"#395365",d*4,-14,3,1,2,3),n(this.block,r,d*4,-14,-2,1,2,3);let a=new Rn;for(let d of[-1,1]){let f=n(this.block,e,d*5,-16,0,6,10,5),u=n(this.hull,"#ffcf92",d*5,-9,0,6,6,6),h=n(this.block,s,d*5,-6,0,8,2,6);a.add(f,u,h)}let l=n(this.block,"#462e27",9,-11,3,2,15,2),c=n(this.block,s,9,-4,3,10,2,2);return a.add(l,c),a.name="crew",t.add(a),this.source.add(t),t}positionTeam(e,t,n,s,r,o,a=!1){this.active.add(e);let l=this.teams.get(e);l?.color!==t&&(l?.model.removeFromParent(),l={model:this.build(t),color:t},this.teams.set(e,l));let{model:c}=l,d=r,f=Hb(d);a&&(r=f.distance),c.position.lerpVectors(n,s,r);let u=o?0:Math.max(0,(r-.8)*5);c.position.y+=32+(o?17:38*Math.sin(Math.PI*r)-u*10);let h=c.getObjectByName("crew");if(h.visible=u>.25,h.position.z=u*23,h.position.y=-Math.max(0,c.position.y-s.y-22)*u,c.rotation.y=Math.atan2(s.x-n.x,s.z-n.z),c.getObjectByName("rotor").rotation.z=o?0:d*120,a){let m=f.phase==="boarding";f.phase==="return"&&(c.rotation.y+=Math.PI),c.rotation.x=o?0:f.phase==="launch"?-.17:f.phase==="landing"?.14:0,h.visible=m||f.phase==="work",h.position.z=m?o?14:21*(1-d/.08):22,h.position.y=22-(c.position.y-(m?n.y:s.y)),h.rotation.x=o||m?0:.19*Math.sin(d*94)}return c}finish(){for(let[e,t]of this.teams)this.active.has(e)||(t.model.removeFromParent(),this.teams.delete(e));this.sync()}dispose(){super.dispose(),this.teams.clear(),this.hull.dispose(),this.block.dispose();for(let e of this.colors.values())e.dispose();this.colors.clear()}};var ii=i=>new Q((i.x-4)*118,i.known?{mountain:12,water:-5,ruin:6}[i.terrain]??2:0,(i.y-2.5)*103),On="#ffda8b",_u=Math.PI*2;function Np(i,e,t,n,s){let r=1,o=0,a=new Zn;a.background=new rt("#162b30");let l=new Dn(-550,550,320,-320,1,5e3),c=document.getElementById("map"),d=document.getElementById("world"),f=new AbortController;c.addEventListener("wheel",ie=>{if(ie.ctrlKey||ie.shiftKey||!A||!ie.deltaY)return;ie.preventDefault();let Ye=d.getBoundingClientRect(),Ze=(ie.clientX-Ye.x)/Ye.width,at=(ie.clientY-Ye.y)/Ye.height;r=Math.max(1,Math.min(2.6,r*Math.exp(-ie.deltaY*.0014))),d.style.width=d.style.height=r*100+"%",c.scrollLeft+=Ze*(d.offsetWidth-Ye.width),c.scrollTop+=at*(d.offsetHeight-Ye.height),Ce(),window.dispatchEvent(new Event("scroll"))},{passive:!1,signal:f.signal});function u(){o=(o+1)%4,window.dispatchEvent(new Event("scroll"))}let h=new Cs(16772036,2.25);h.position.set(-400,900,450),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-650,right:650,top:650,bottom:-650,near:100,far:2100}),h.shadow.camera.updateProjectionMatrix(),h.shadow.normalBias=1,h.shadow.bias=-2e-4,a.add(new Rs(14742527,1.8),h);let m=new Sn({flatShading:!0}),M=Lp(),g=new Kn(M.geometry,M.surface,54),p=new Kn(new Mn,m,4480),T=new Kn(new As(.5,1,5),m,1636);for(let ie of[g,p,T])ie.castShadow=ie!==g,ie.receiveShadow=!0,ie.frustumCulled=!1,a.add(ie);let I=new an;function _(ie,Ye,Ze,at,gt,lt,wt,ut,F=0,_e=0,ue=0){I.position.set(Ze,at,gt),I.scale.set(lt,wt,ut),I.rotation.set(ue,F,_e,"YXZ"),I.updateMatrix(),ie.setMatrixAt(ie.count,I.matrix),ie.setColorAt(ie.count++,new rt(Ye))}let E=new Map,R=new Set,v="",S;function O(){let ie=A.cfg.landscape??"vale",Ye={vale:["#192f32","#ffebc4"],delta:["#103640","#ffe1a9"],serra:["#202e43","#ffe9e3"]}[ie],Ze=ps(ie,A.t),at=A.journey?A.missions.filter(_e=>_e.project&&!_e.closed&&A.nodes[_e.node].known):[],gt=A.journey?.fields.some(_e=>_e.choice!==null&&!_e.complete)||at.some(_e=>_e.jobs.length),lt=A.journey&&r>1.18?lo.filter(_e=>A.pool.some(ue=>ue.id===_e&&ue.status==="free")):[],wt=[s(),Ze.open,gt&&!Tt.effects?.reduced?Math.floor(A.t*3):0,qe.detail,lt.join(),at.map(_e=>_e.id+"-"+_e.jobs.length).join()].join("/")+"/"+A.mapVer+"/"+A.factions.map(_e=>_e.camp).join(",");if(S!==A.nodes&&(E.clear(),R.clear()),S===A.nodes&&v===wt&&!E.size)return;v=wt,A.journey?(a.background.set(Ye[0]),h.color.set(Ye[1])):(a.background.set("#162b30"),h.color.set("#ffebc4"));let ut=Ii(),F=S===A.nodes;S=A.nodes,g.count=p.count=T.count=0;for(let _e of A.nodes){let{x:ue,z:we,y:te}=ii(_e);_e.known&&!R.has(_e.id)&&(F&&!Tt.effects?.reduced&&E.set(_e.id,A.t),R.add(_e.id));let De=E.get(_e.id),Me=De===void 0||Tt.effects?.reduced?1:Math.min(1,(A.t-De)/.6);Me===1&&E.delete(_e.id);let z=te-(1-yu(Me))*24,w=_e.known?ci[_e.terrain].f:"#1e3942",b=new rt(w).multiplyScalar(_e.known?.91+_e.id*29%18/100:.84+_e.id*17%9/100);if(M.write(_e),_(g,"#"+b.getHexString(),ue,z-13,we,118,26,103),!_e.known){for(let q=0;q<3;q++)_(p,"#23434b",ue-27+q*18,z+.3,we+(_e.id*51+q*29)%58-29,16+q*7,.45,1.8,-.35);continue}let k=_e.terrain==="water";for(let q=0;q<9;q++){let L=ue+(q*73+_e.id*41)%104-52,ne=we+(q*43+_e.id*31)%89-44;_(p,k?"#83caca":_e.terrain==="ruin"?"#c1ab7c":_e.terrain==="mountain"?"#a6aea6":q%2?"#7da864":"#9dac67",L,z+.6,ne,k?12+q:3+q%3,k?.4:2+q%4,k?1.5:3,q*.17)}if(k)for(let[q,L]of[[-1,0],[1,0],[0,-1],[0,1]]){let ne=A.nodes.find(Y=>Y.x===_e.x+q&&Y.y===_e.y+L);!ne?.known||ne.terrain==="water"||(_(p,"#dfce90",ue+q*56,z+2,we+L*49,q?6:118,4,L?5:103),_(p,"#9be1d7",ue+q*51,z+.6,we+L*44,q?3:106,1,L?3:88))}if(!_e.known)continue;let de=A.factions.findIndex(q=>q.camp===_e.id),re=(q,L,ne,Y,...pe)=>_(p,q,ue+L,z+ne,we+Y,...pe),me=(q,L,ne,Y,...pe)=>_(T,q,ue+L,z+ne,we+Y,...pe),ge=A.control[_e.id];ge!==void 0&&(_(p,"#e7ce9f",ue-44,z+13,we+36,2,28,2),_(p,qt[ge],ue-36,z+23,we+36,16,9,3));let se=at.find(q=>q.node===_e.id);if(se?.project){let q=se.jobs[0];yh(re,se.project,q?Tt.effects?.reduced?1:Pi(q,A.t):0);continue}if(A.works.station===_e.id||A.works.port===_e.id||A.works.pass===_e.id){if(A.works.pass===_e.id){for(let q of[-1,1])_(T,"#879898",ue+q*33,z+26,we,45,65,72);for(let q=-3;q<=3;q++)_(p,"#daa868",ue,z+5,we+q*13,25,4,11)}else if(A.works.port===_e.id){for(let q=0;q<8;q++)_(p,"#c38547",ue,z+7,we+q*9-32,60,6,8);_(p,"#dbb789",ue,z+37,we,5,72,5),_(p,"#fae0b0",ue+15,z+53,we,28,27,3)}else{_(p,"#d7c7a4",ue,z+16,we,57,32,43),_(T,"#2d8290",ue,z+45,we,72,30,72);for(let q of[-1,1])_(p,"#ffdd92",ue+q*15,z+16,we+22,10,16,2)}continue}if(A.works.bridge===_e.id){_(p,"#3e8291",ue,z+.6,we,60,1,100);for(let q=-4;q<=4;q++)_(p,"#d79958",ue+q*12,z+14-Math.abs(q)*2,we,11.5,5,38);for(let q of[-17,17]){for(let L of[-42,0,42])_(p,"#724737",ue+L,z+12,we+q,5,28,5);_(p,"#efd097",ue,z+24,we+q,100,4,4)}continue}if(A.works.tower===_e.id){for(let q=0;q<4;q++)_(p,q%2?"#407b88":"#ded2af",ue,z+8+q*15,we,48-q*6,15,48-q*6),_(p,"#e6bb6b",ue,z+14+q*15,we,54-q*6,3,54-q*6);_(T,"#389394",ue,z+70,we,51,30,51),_(p,"#ffe79d",ue+12,z+72,we+10,40,8,8,.65);continue}let ce=ut.find(q=>q.site===_e.id);if(ce&&de<0){oo(re,me,ie,ce,Tt.effects?.reduced?ce.end:A.t);continue}if(A.outposts.includes(_e.id)&&de<0){_(p,"#947459",ue,z+11,we,42,22,38),_(T,"#55aa91",ue,z+31,we,65,22,64),_(p,"#e9b16b",ue+24,z+19,we,5,45,5),_(p,"#a5f4c8",ue+32,z+40,we,18,10,3);continue}if(de>=0&&A.journey){bh(re,me,de,qt[de],lt,s());continue}if(de>=0){for(let q=0;q<3;q++)_(T,["#bd723c","#db9750","#ffe4a0"][q],ue+16+q*4,z+8+q*4,we-24,14,16,14,q),_(p,"#573929",ue+38,z+4+q*7,we+3,12,7,12);_(p,"#63553d",ue-22,z+1,we+18,43,2,37),_(T,"#efac52",ue-24,z+21,we+17,52,40,46,Math.PI/6),_(T,"#683e2c",ue-16,z+10,we+28,17,19,17),_(p,"#b6874c",ue+30,z+6,we+18,14,12,14),_(p,"#644324",ue+30,z+8,we+18,15,2,15),_(p,"#ffe294",ue+25,z+4,we+34,8,8,8),_(p,"#76563b",ue-24,z+30,we+17,3,60,3),_(p,qt[de],ue-14,z+54,we+17,20,11,2)}if(A.journey&&de<0&&_e.terrain==="ruin"){vh(re,me,ie,_e.id,_e.visits>0);continue}for(let q=0;q<(qe.detail==="low"?3:5);q++){let L=ue+(_e.id*31+q*41)%86-43,ne=we+(_e.id*17+q*29)%74-37,Y=24+(q*17+_e.id)%23;if(!(de>=0&&ne>we-7))switch(_e.terrain){case"forest":if(!A.cfg.classic&&!A.scripted&&_e.visits>=2&&q>0){_(p,"#b88a5d",L,z+3,ne,7,6,7);break}if(A.journey){gh(re,me,ie,q,L-ue,ne-we,Y);break}_(p,"#563f27",L,z+6,ne,4,13,4),_(p,"#294638",L+4,z+.45,ne-3,18,.7,14,q);for(let pe=0;pe<3;pe++){let ve=28-pe*5,Se=q%2?["#1d473c","#29614d","#4b8056"]:["#304d3b","#4c7754","#709869"];_(T,Se[pe],L,z+5+Y*(.28+pe*.23),ne,ve,Y*.58,ve,q+pe*.21)}break;case"mountain":if(q>2)break;_(T,"#586e6c",L-9,z+Y*.41,ne+6,58,Y*.82,60,q+.3),_(T,"#838c82",L,z+Y*.7,ne,53,Y*1.4,50,q),_(T,"#e7eddb",L,z+Y*1.22,ne,15,Y*.4,14,q);break;case"water":_(p,"#71b4ba",L,z+1,ne,16+q,1,2),_(p,"#4c939e",L+5,z+.7,ne-5,11,.8,2),q===0&&_(T,"#41656a",L-12,z+2,ne,12,8,9);break;case"ruin":if(q===0)_(p,"#dfca96",ue-19,z+34,we-19,49,6,14);else{let pe=ue-36+(q-1)%2*33,ve=we+(q<3?-19:16),Se=q<3?32:14;_(p,"#bfa77c",pe,z+Se/2,ve,11,Se,11),_(p,"#958062",pe,z+2,ve,17,4,17),_(p,"#ecd89e",pe,z+Se-2,ve,15,4,15)}break;default:_(T,"#aabc7d",L,z+4,ne,6,8,5),_(T,"#96a66a",L-5,z+3,ne+1,4,6,5),q===2&&_(p,"#c8c6aa",L+8,z+2,ne-4,9,5,6,.5)}}}M.flush();for(let _e of[g,p,T])_e.instanceMatrix.needsUpdate=!0,_e.instanceColor&&(_e.instanceColor.needsUpdate=!0),_e.boundingSphere=null}let D=new bc;a.add(D);let U=-1;function V(){U=A.t,D.begin();for(let ie of A.jobs){let Ye=A.missions.find(at=>at.id===ie.m),Ze=A.nodes[ie.from];!Ye||!A.nodes[Ye.node].known||ie.f&&!Ze.known||D.positionTeam(ie.id,qt[ie.f],ii(Ze),ii(A.nodes[Ye.node]),Pi(ie,A.t),!!Tt.effects?.reduced,!!A.journey)}D.finish()}let Z=new Q(1062,50,618),P,W=!1,J=-1,K=!0,oe=0,$=new DOMRect,le=1,he=new Map,Ee;function Fe(ie){c.scrollTo(ie.offsetLeft+ie.offsetWidth/2-c.clientWidth/2,ie.offsetTop+ie.offsetHeight/2-c.clientHeight/2),$=d.getBoundingClientRect()}let ae=ie=>Fa(ie,l,$);function Ce(ie=!0){if(!A)return;let Ye=d.getBoundingClientRect(),Ze=J===oe&&$.width===Ye.width&&$.height===Ye.height;if($=Ye,!ie&&Ze||!$.width||!$.height)return;J=oe,le=Dp(l,$,Z,{bearing:(1-oe)*Math.PI/4,elevation:(1-oe)*Math.atan(1/Math.sqrt(2))+oe*Math.PI/2,distance:(1-oe)*950*Math.sqrt(3)+oe*1500,width:1210-120*oe,height:745-90*oe});let at=[],gt=bs(),lt=Ii();for(let F of A.nodes){let{x:_e,y:ue}=ae(ii(F)),we=gt.find(w=>w.node===F.id),te=A.claims.find(w=>w.node===F.id),De=A.factions.findIndex(w=>w.camp===F.id&&(F.known||!w)),Me=lt.find(w=>w.site===F.id),z=Ie.moving&&qs(F)?"Acampar em "+ci[F.terrain].n:we&&F.known?we.n+", "+Fn[we.c]+", "+we.points+" de prestígio":De>=0?"Acampamento "+A.factions[De].n:we?"Sinal distante":F.known?Me?.title??ci[F.terrain].n:"Região desconhecida";at.push({id:F.id,label:z,x:_e,y:ue,size:Math.max(32,le*50),focusable:Ie.moving?qs(F):De===0||!!Me||!!we&&F.known}),te&&at.push({id:F.id,focusable:!0,claim:te.id,label:te.title,x:_e+(we?24:0),y:ue-(we?24:0),size:32})}let wt=new Set,ut;for(let F of at){let{id:_e,label:ue,x:we,y:te,size:De,claim:Me}=F,z=Me==null?"n"+_e:"c"+Me;wt.add(z);let w=he.get(z);w||(w=document.createElement("button"),w.type="button",Me==null?(w.dataset.node=String(_e),w.className="mapnode"):(w.dataset.claim=String(Me),w.className="claim"),he.set(z,w),d.append(w));let b=Me!=null?Ie.claim===Me:gt.some(re=>re.id===Ie.mission&&re.node===_e);b&&(ut=w),w.classList.contains("sel")!==b&&w.classList.toggle("sel",b),w.ariaLabel!==Xe(ue)&&(w.ariaLabel=Xe(ue));let k=F.focusable?0:-1;w.tabIndex!==k&&(w.tabIndex=k);let de="left:"+(we-$.x-De/2)+"px;top:"+(te-$.y-De/2)+"px;width:"+De+"px;height:"+De+"px";w.dataset.box!==de&&(w.dataset.box=de,w.style.cssText=de)}for(let[F,_e]of he)wt.has(F)||(_e.remove(),he.delete(F));ut&&ut!==Ee&&Fe(ut),Ee=ut}function Ue(){if(Ce(!1),!A)return;let ie=d.querySelector(".tut-target")??Ee??he.get("n"+A.factions[0].camp);ie&&Fe(ie)}d.dataset.surfaceInput="",c.dataset.view="iso";function je(ie,Ye){K=!K,c.dataset.view=K?"iso":"front";let Ze=oe,at=K?0:1,gt=Tt.effects;P={left:c.scrollLeft,top:c.scrollTop},gt.timeline.play("atlas-camera",[{ms:420*Math.abs(at-Ze),ease:yu,apply(lt){W=lt<1,oe=lt===1?at:Ze+(at-Ze)*lt,P&&(c.scrollLeft!==P.left||c.scrollTop!==P.top)&&(P=void 0),W?ie():Ye()}}])}let Pe=0,Ge=0,bt=!1,Je=0,vt=0,$e=-1;d.addEventListener("pointerdown",ie=>{!ie.isPrimary||ie.button!==0||($e=ie.pointerId,Je=c.scrollLeft,vt=c.scrollTop,Pe=ie.clientX,Ge=ie.clientY,bt=!1)}),d.addEventListener("pointermove",ie=>{if(ie.pointerId!==$e||!(ie.buttons&1))return;let Ye=ie.clientX-Pe,Ze=ie.clientY-Ge;!bt&&Math.hypot(Ye,Ze)<=7||(!bt&&ie.pointerType==="mouse"&&d.setPointerCapture($e),bt=!0,ie.pointerType==="mouse"&&c.scrollTo(Je-Ye,vt-Ze))}),d.addEventListener("pointerup",()=>$e=-1),d.addEventListener("pointercancel",()=>{$e=-1,bt=!1}),d.addEventListener("click",ie=>{if(bt&&ie.detail){ie.stopPropagation();return}if(ie.target.closest("button"))return;let Ye=Ep(ie,l,d.getBoundingClientRect(),[g]);Ye?.instanceId!=null&&n(A.nodes[Ye.instanceId].id)},!0);function Ke(ie,Ye){if(!A)return;$=Ye;let Ze=z=>ae(ii(A.nodes[z])),at=bs(),gt=Ii();if(o){ie.save(),ie.font=Ut("bold 14px system-ui"),ie.fillStyle="#fce2a2",ie.fillText(Xe(["","Influência · V","Riqueza · V","Alcance · V"][o]),Ye.x+18,Ye.y+29);for(let z of A.nodes){if(!z.known)continue;let w=A.control[z.id],b=o===1?qt[w]??["#6ceaa0","#5cdbff","#e0a8ff"][Math.floor(z.x/3)]:o===2?z.rich>=1.1?"#ffda74":"#789496":(at.find(k=>k.node===z.id)?Xs(at.find(k=>k.node===z.id),0,!0):Math.hypot(z.x-A.nodes[A.factions[0].camp].x,z.y-A.nodes[A.factions[0].camp].y)<=et.reach[0]||A.outposts.some(k=>Math.hypot(z.x-A.nodes[k].x,z.y-A.nodes[k].y)<=1.5))?"#81e8af":"#f19088";ie.beginPath();for(let[k,de]of[[-57,-50],[57,-50],[57,50],[-57,50]]){let re=ae(ii(z).add(new Q(k,1,de)));ie.lineTo(re.x,re.y)}ie.closePath(),ie.fillStyle=b+"39",ie.strokeStyle=b,ie.lineWidth=1.4,ie.fill(),ie.stroke()}ie.restore()}let lt=(z,w,b,k=On)=>{ie.font=Ut("bold 11px system-ui");let de=qe.text/100;ie.textAlign="center",b=Xe(b);let re=ie.measureText(b).width+10;Zt(ie,{x:z-re/2,y:w-8*de,width:re,height:16*de},"#0d1c21ef",6),ie.fillStyle=k,ie.fillText(b,z,w+4*de)};function wt(z,w,b,k){let de=Ze(z),re=Ze(w);ie.strokeStyle=b,ie.lineWidth=k,ie.setLineDash([4,5]),ie.beginPath(),ie.moveTo(de.x,de.y),ie.lineTo(re.x,re.y),ie.stroke(),ie.setLineDash([])}function ut(z,w,b){let k=ii(A.nodes[z]);ie.beginPath();for(let de=0;de<=72;de++){let re=_u*de/72,me=ae(k.clone().add(new Q(118*w*Math.cos(re),0,103*w*Math.sin(re))));ie.lineTo(me.x,me.y)}ie.setLineDash([6,5]),ie.strokeStyle=b,ie.lineWidth=1.5,ie.stroke(),ie.setLineDash([])}let F=A.factions[0].camp,_e=A.herald??at.find(z=>z.boss);if(ut(F,et.reach[0],A.campMove?"#a7edbd55":"#a7edbdbb"),A.oldCamp&&A.oldCamp.until>A.t&&ut(A.oldCamp.id,et.reach[0],"#e7cc8b88"),Ie.moving&&_e&&ut(_e.node,et.bossReach,On),A.works.port!=null&&ut(A.works.port,2.6,"#69f7cd"),A.works.bridge!==null&&ut(A.works.bridge,2.05,"#ffbf6599"),Ie.moving)for(let z of A.outposts)ut(z,1.5,"#64cdcd99");let ue=at.find(z=>z.id===Ie.mission);ue?.project==="bridge"&&ut(ue.node,2.05,"#ffbf65"),ue?.project&&wt(F,ue.node,On,2);for(let z of A.nodes)if(z.known){if(!A.cfg.classic&&!A.scripted&&[2,5].includes(z.x)){let w=ae(ii(z).add(new Q(59,0,-52))),b=ae(ii(z).add(new Q(59,0,52)));ie.strokeStyle="#ffce7780",ie.lineWidth=2,ie.beginPath(),ie.moveTo(w.x,w.y),ie.lineTo(b.x,b.y),ie.stroke()}for(let w of[1,9]){let b=A.nodes[z.id+w];b?.known&&(w===9||b.y===z.y)&&z.terrain!=="water"&&b.terrain!=="water"&&wt(z.id,b.id,"#e4dbb54d",1)}for(let w=0;w<so(z)*2;w++){let b=ae(ii(z).add(new Q(w===0||w===3?-41:41,1,w===1||w===3?31:-31)));ie.fillStyle=On,ie.font="12px system-ui",ie.fillText("✦",b.x,b.y)}}for(let z of A.jobs){let w=at.find(b=>b.id===z.m);w&&A.nodes[w.node].known&&(!z.f||A.nodes[z.from].known)&&wt(z.from,w.node,qt[z.f],2)}A.campMove&&wt(F,A.campMove.id,On,2);let we=Math.min(22,Math.max(13,le*21));function te(z,w,b,k,de=1,re=2,me=!1){ie.beginPath(),ie.arc(z,w,b,-Math.PI/2,_u*de-Math.PI/2),me&&(ie.fillStyle="#10232bf5",ie.fill()),ie.lineWidth=re,ie.strokeStyle=k,ie.stroke()}function De(z,w,b,k,de){te(z,w,b,de,1,2,!0);let re=i(k);re&&ie.drawImage(re,z-b*.62,w-b*.62,b*1.24,b*1.24)}for(let z of A.nodes){let{x:w,y:b}=Ze(z.id),k=at.find(se=>se.node===z.id),de=A.claims.find(se=>se.node===z.id),re=he.get("n"+z.id),me=Ie.moving&&qs(z);if(me||re?.matches(".tut-target,.sel,:focus-visible,:hover")){ie.beginPath();for(let[se,ce]of[[-56,-49],[56,-49],[56,49],[-56,49]]){let q=ae(ii(z).add(new Q(se,0,ce)));ie.lineTo(q.x,q.y)}ie.closePath(),ie.fillStyle="#ffdb9130",ie.fill(),ie.strokeStyle=re?.matches(".sel")?"white":On,ie.lineWidth=2,ie.stroke()}let ge=A.factions.findIndex(se=>se.camp===z.id);if(A.hazards[z.id]>A.t&&z.known&&(ie.fillStyle="#b989d840",ie.beginPath(),ie.ellipse(w,b,37,19,0,0,_u),ie.fill(),k||lt(w,b+21,"Névoa "+Et(A.hazards[z.id]-A.t),"#e1bdff")),k&&z.known){let se=k.jobs.find(ne=>!ne.f),ce=Math.max(0,Math.ceil((se?.end??k.expires)-A.t)),q=se?qt[0]:!k.jobs.length&&ce<=10?"#ff9896":On,L=we+(k.boss?2:0);De(w,b,L,k.boss?"star":Gr[k.c],Xs(k,0,!0)?"#806748":"#59666a"),te(w,b,L,q,Math.min(1,Math.max(0,(k.expires-A.t)/(k.expires-k.created)))),k.project&&lt(w,b-L-9,{bridge:"Ponte",tower:"Observatório",port:"Porto",station:"Estação",pass:"Passagem"}[k.project],"#92f8e5"),k.jobs.forEach((ne,Y)=>te(w,b,L+4+Y*4,qt[ne.f],Pi(ne,A.t),3)),lt(w,b+L+10+k.jobs.length*3,se?"você "+ce+"s":(k.follow?"↳ ":"")+k.points+" "+(k.jobs.length?"rival":ce+"s"),q)}else if(k)te(w,b,7,"#e3cf9888"),te(w,b,1,On);else if(A.herald?.node===z.id)De(w,b,we,"star",On),lt(w,b+we+10,"surge em "+Et(A.herald.at-A.ot));else if(ge>=0&&(z.known||!ge))De(w,b,we,"camp",qt[ge]),lt(w,b+we+10,A.factions[ge].n,qt[ge]);else if(A.works.bridge===z.id||A.works.tower===z.id||A.outposts.includes(z.id))lt(w,b+20,A.works.bridge===z.id?"Ponte":A.works.tower===z.id?"Observatório":"Posto",qt[0]);else if(z.known&&gt.some(se=>se.site===z.id)){let se=gt.find(ce=>ce.site===z.id);lt(w,b+10,se.active?"["+kt("b")+"]":se.complete?"✓":se.selected?Et(se.end-A.t):"·",se.complete?qt[0]:On)}else z.known&&(z.visits||z.depletedUntil>A.t)&&De(w,b,9,z.depletedUntil>A.t?"hourglass":"check","#8da193");de&&De(w+(k?24:0),b-(k?24:0),15,"gift",On),me&&lt(w,b-21,Et(io(z))),A.campMove?.id===z.id&&De(w,b,14,"camp",On)}let Me=new Map;for(let z of e()){let{x:w,y:b}=Ze(z.node),k=(Me.get(z.node)??0)+1;Me.set(z.node,k),lt(w,b-19-k*18,z.text,z.type==="rose"?"#ffa4a2":On)}}Rr(d,(ie,Ye)=>{W||Ke(ie,Ye)});let Tt={compositeHud:!0,layout:document.body,modalSelector:"#overlay:not([hidden])",surfaces:()=>[{scene:a,camera:l,viewport:()=>$,paintLabels:W?Ke:void 0}],holes:()=>new Set([d]),update(){A&&(P?(Ue(),P=oe===(K?0:1)?void 0:{left:c.scrollLeft,top:c.scrollTop}):Ce(!1),O(),V())},animate(){return!A||!t()||Tt.effects?.reduced?!1:(M.clock.value=A.t,E.size&&O(),D.source.children.length?(A.t!==U&&V(),!0):E.size>0||qe.detail!=="low"&&A.nodes.some(ie=>ie.known&&ie.terrain==="water"))},dispose(){f.abort(),D.dispose(),h.shadow.dispose()}};return Object.assign(Tt,{select:n,sync:Ce,center:Ue,layers:u,switchView:je,isometric:()=>K})}function Op(i){let e=new Ts(i);return e.colorSpace=ln,e.minFilter=cn,e.generateMipmaps=!1,e}var Us=class extends Ot{constructor(t=document.createElement("canvas")){super(new Wi(2,2),new xi({map:Op(t),transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));this.canvas=t;this.width=t.width,this.height=t.height}canvas;width;height;upload(){let{canvas:t,material:n}=this;this.width!==t.width||this.height!==t.height?(this.width=t.width,this.height=t.height,n.map.dispose(),n.map=Op(t)):n.map.needsUpdate=!0}paint(t,n,s){let{canvas:r}=this,o=Math.max(1,Math.round(t.width*n)),a=Math.max(1,Math.round(t.height*n));r.width!==o&&(r.width=o),r.height!==a&&(r.height=a);let l=r.getContext("2d");l.clearRect(0,0,o,a),l.save(),l.scale(o/t.width,a/t.height),l.translate(-t.x,-t.y),s(l,t),l.restore(),this.upload()}dispose(){this.geometry.dispose(),this.material.map.dispose(),this.material.dispose()}};var yc=class{constructor(e,t,n){this.root=e;this.sheet=t;this.theme=n;ai&&(this.sheet=t={...t,eyebrow:Xe(t.eyebrow),title:Xe(t.title),description:Xe(t.description),footer:t.footer&&Xe(t.footer),cards:t.cards?.map(l=>({...l,title:Xe(l.title),description:Xe(l.description)})),actions:t.actions.map(l=>({...l,label:Xe(l.label)})),fields:t.fields?.map(l=>({...l,label:Xe(l.label),options:l.options?.map(([c,d])=>[c,Xe(d)])})),choices:t.choices?.map(l=>({...l,title:Xe(l.title),description:Xe(l.description),group:l.group&&Xe(l.group)}))});let s=this.viewport;s.dataset.engineDialog=t.title,s.setAttribute("role","dialog"),s.tabIndex=-1,s.setAttribute("aria-modal","true"),s.setAttribute("aria-label",t.title),s.style.cssText="position:fixed;opacity:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none;z-index:10",this.content.style.cssText="position:relative;width:100%;overflow:hidden",s.append(this.content);let r=document.createElement("span");r.style.cssText="position:absolute;width:1px;height:1px;overflow:hidden",r.textContent=[t.eyebrow,t.description,...(t.cards??[]).map(l=>l.title+". "+l.description),t.footer].join(" "),this.content.append(r),t.fields?.length&&(e.style.zIndex="2147483601",e.style.background="transparent",e.style.backdropFilter="none",s.style.opacity="1",r.style.opacity="0");for(let l of t.fields??[]){let c=document.createElement(l.options?"select":l.multiline?"textarea":"input");if(c instanceof HTMLSelectElement)for(let[d,f]of l.options)c.add(new Option(f,d));c instanceof HTMLInputElement&&(c.type="number",c.min="1",c.max="4294967295"),c.value=l.value,c instanceof HTMLSelectElement&&c.selectedIndex<0&&(c.selectedIndex=0),c.id=l.id,c.ariaLabel=l.label,c.style.cssText="position:absolute;box-sizing:border-box;opacity:0;margin:0;font:14px system-ui;background:"+n.card+";color:"+n.text+";padding:6px;border:1px solid "+n.accent,c.onfocus=()=>{c.style.opacity="1"},c.onblur=()=>{c.style.opacity="0"},c.oninput=()=>l.change?.(c.value),this.content.append(c),this.fields.push(c)}for(let l of t.choices??[]){let c=document.createElement("button");c.style.cssText="position:absolute;opacity:0;cursor:pointer;margin:0;min-width:0",c.disabled=!!l.disabled,c.dataset.choice=l.id,c.ariaPressed=String(!!l.selected),c.textContent=l.title+". "+l.description,c.onclick=d=>{d.stopPropagation(),this.choices.forEach((f,u)=>{t.choices[u].group===l.group&&(f.ariaPressed=String(f===c))}),l.action()},this.choices.push(c),this.content.append(c)}for(let l of t.actions){let c=document.createElement("button");c.style.cssText="position:absolute;opacity:0;box-sizing:border-box;min-width:0;margin:0;cursor:pointer",c.disabled=!!l.disabled,c.textContent=l.label,c.dataset.act=l.id,c.onclick=d=>{d.stopPropagation(),l.action()},this.content.append(c),this.buttons.push(c)}this.rail=new Cr(s,{label:t.title,color:n.accent}),e.append(s),this.art=t.preview?.(),this.layout();let o=this.buttons.find(l=>!l.disabled)??this.choices.find(l=>!l.disabled);(o&&o.offsetTop+o.offsetHeight<=s.clientHeight?o:s).focus({preventScroll:!0})}root;sheet;theme;rail;viewport=document.createElement("div");content=document.createElement("div");choices=[];fields=[];buttons=[];entries=[];box;ctx=document.createElement("canvas").getContext("2d");art;area;size="";layout(){let{ctx:e,sheet:t,theme:n}=this,s=innerWidth+"x"+innerHeight+"@"+qe.text,r=qe.text/100;if(this.size===s)return;this.size=s,this.entries=[];let o=Math.min(innerWidth-20,(t.width??560)*r),a=o<460?16:28,l=o-a*2,c=a;if(this.art){let v=Math.round(l/4.9);this.area={x:a,y:c,width:l,height:v},this.art.fit(l/v),c+=v+16}let d=(v,S,O=a,D=l,U=c)=>this.entries.push({widget:v,box:{x:O,y:U,width:D,height:S}}),f=(v,S,O,D)=>{S=Ut(S),O=Math.ceil(O*r),e.font=S;let U=ni(e,v,l).length*O;d({kind:"text",value:v,font:S,lineHeight:O,color:D},U),c+=U+10};f(t.eyebrow.toUpperCase(),"bold 12px system-ui",17,n.accent),f(t.title,o<460?"bold 25px Georgia":"bold 32px Georgia",o<460?30:37,n.title),f(t.description,"14px system-ui",21,n.text);let u=t.cards??[],h=Math.max(1,Math.min(u.length,Math.floor((l+10)/(200*r)))),m=(l-10*(h-1))/h;for(let v=0;v<u.length;v+=h){let S=u.slice(v,v+h);e.font=Ut("13px system-ui");let O=Math.ceil(48*r)+Math.ceil(18*r)*Math.max(...S.map(D=>ni(e,D.description,m-24).length));S.forEach((D,U)=>d({kind:"card",...D,theme:n,scale:r},O,a+U*(m+10),m)),c+=O+10}let M=(v,S,O,D)=>Object.assign(v.style,{left:S+"px",top:c+"px",width:O+"px",height:D+"px"}),g=t.fields??[],p=l>=530*r?2:1;for(let v=0;v<g.length;){let S=g[v].multiline||g[v+1]?.multiline?1:Math.min(p,g.length-v),O=(l-12*(S-1))/S,D=Math.ceil((g[v].multiline?74:36)*r),U=Math.ceil(24*r);for(let V=0;V<S;V++){let Z=a+V*(O+12),P=g[v+V];d({kind:"deadline",value:P.label,font:"bold 12px system-ui",color:n.accent},U-5,Z,O),c+=U,this.fields[v+V].style.fontSize=Math.round(14*r)+"px",M(this.fields[v+V],Z,O,D),c-=U,d({kind:"panel",children:[],color:n.card},D,Z,O,c+U)}v+=S,c+=D+U+10}let T=t.choices??[];for(let v=0;v<T.length;){let S=T[v].group;S&&(v===0||T[v-1].group!==S)&&f(S,"bold 15px system-ui",20,n.accent);let O=[T[v]],D=Math.max(1,Math.min(3,Math.floor((l+10)/(220*r))));for(;O.length<D&&v+O.length<T.length&&T[v+O.length].group===S;)O.push(T[v+O.length]);let U=(l-10*(O.length-1))/O.length;e.font=Ut("13px system-ui");let V=Math.ceil(48*r)+Math.ceil(18*r)*Math.max(...O.map(Z=>ni(e,Z.description,U-24).length));O.forEach((Z,P)=>{let W=a+P*(U+10);M(this.choices[v+P],W,U,V),d({kind:"card",scale:r,title:Z.title,description:Z.description,theme:n},V,W,U)}),c+=V+10,v+=O.length}t.footer&&f(t.footer,"bold 12px system-ui",18,n.accent),c+=6;let I=Math.max(1,Math.min(t.actions.length,Math.floor(l/(200*r)))),_=(l-10*(I-1))/I,E=Math.ceil(44*r);t.actions.forEach((v,S)=>{let O=a+S%I*(_+10);d({kind:"button",...v,selected:S===0,theme:n},E,O,_),Object.assign(this.buttons[S].style,{left:O+"px",top:c+"px",width:_+"px",height:E+"px"}),((S+1)%I===0||S===t.actions.length-1)&&(c+=E+10)}),c+=a-10;let R=Math.min(c,innerHeight-24);this.box={x:Math.floor((innerWidth-o)/2),y:Math.floor((innerHeight-R)/2),width:o,height:R},Object.assign(this.viewport.style,{left:this.box.x+"px",top:this.box.y+"px",width:o+"px",height:R+"px"}),this.content.style.height=c+"px"}paint(e){this.layout();let{box:t,theme:n}=this;e.save(),e.fillStyle=n.scrim,e.fillRect(0,0,innerWidth,innerHeight),e.shadowColor="#000a",e.shadowBlur=32,Zt(e,t,n.panel,15),e.shadowBlur=0,e.strokeStyle=this.viewport.matches(":focus-visible")?n.accent:n.line,e.stroke(),e.clip(),e.translate(t.x,t.y-this.viewport.scrollTop);let s=0;for(let{widget:r,box:o}of this.entries){if(r.kind==="button"){let a=this.buttons[s++];r.focused=a.matches(":focus-visible"),r.hovered=a.matches(":hover")}wi(e,r,o)}for(let r of[...this.choices,...this.fields]){let o=parseFloat(r.style.left),a=parseFloat(r.style.top),l=parseFloat(r.style.width),c=parseFloat(r.style.height);if(r instanceof HTMLButtonElement)r.disabled&&Zt(e,{x:o,y:a,width:l,height:c},"#10121490",8),(r.ariaPressed==="true"||r.matches(":enabled:hover,:focus-visible"))&&(e.beginPath(),e.roundRect(o+1,a+1,l-2,c-2,8),e.strokeStyle=r.matches(":focus-visible")?n.title:n.accent,e.lineWidth=r.ariaPressed==="true"?3:1.5,e.stroke());else if(!r.matches(":focus")){let d=r instanceof HTMLSelectElement?(r.selectedOptions[0]?.text??"")+"  ▾":r.value;wi(e,{kind:"text",value:d,color:n.text,font:Ut("14px system-ui"),lineHeight:Math.ceil(18*qe.text/100)},{x:o+8,y:a+8,width:l-16,height:c-12})}}e.restore(),this.rail.draw(e,t)}preview(e){if(!this.art||!this.area)return;let{x:t,y:n,width:s,height:r}=this.area,o=this.box.y+n-this.scroll+e,a=Math.max(this.box.y+e,o),l=Math.min(this.box.y+this.box.height+e,o+r);if(!(l<=a))return{view:this.art,viewport:new DOMRect(this.box.x+t,o,s,r),clip:new DOMRect(this.box.x+t,a,s,l-a)}}get scroll(){return this.viewport.scrollTop}restore(e,t){this.viewport.scrollTop=e,t&&this.choices.find(n=>n.dataset.choice===t&&!n.disabled)?.focus({preventScroll:!0})}dispose(){this.art?.dispose(),this.fields.length&&(this.root.style.removeProperty("z-index"),this.root.style.removeProperty("background"),this.root.style.removeProperty("backdrop-filter")),this.rail.dispose(),this.viewport.remove()}};function Wb(i){if("screen"in i)return i.screen;let{width:e,height:t}=i,{x:n,y:s,inDepth:r}=Fa(i.point,i.camera,i.viewport);if(r)return{x:n-e/2+(i.offsetX??0),y:s-t/2+(i.offsetY??0),width:e,height:t}}function Mu(i,e){let t=Math.max(i.x,e.x),n=Math.max(i.y,e.y),s=Math.min(i.x+i.width,e.x+e.width)-t,r=Math.min(i.y+i.height,e.y+e.height)-n;if(s>0&&r>0)return{x:t,y:n,width:s,height:r}}var _c=class{constructor(e){this.invalidate=e;this.host.id="engine-input",this.host.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:2147483599",document.body.append(this.host)}invalidate;host=document.createElement("div");buttons=new Map;draw(e,t){let n=new Set,s={x:0,y:0,width:innerWidth,height:innerHeight};for(let r of t){let o="viewport"in r.placement?Mu(r.placement.viewport,s):s,a=Wb(r.placement);!o||!a||!Mu(a,o)||(e.save(),e.beginPath(),e.rect(o.x,o.y,o.width,o.height),e.clip(),wi(e,r.widget,a,(l,c)=>{let d=Mu(l,o);if(!d)return;let f=r.id+"/"+c.id;n.add(f);let u=this.buttons.get(f);u||(u=document.createElement("button"),u.style.cssText="position:fixed;cursor:pointer;pointer-events:auto;opacity:0;margin:0;padding:0;border:0",this.buttons.set(f,u),this.host.append(u)),u.textContent!==c.label&&(u.textContent=c.label),u.disabled!==!!c.disabled&&(u.disabled=!!c.disabled);let h=c.selected===void 0?null:String(c.selected);u.getAttribute("aria-pressed")!==h&&(h===null?u.removeAttribute("aria-pressed"):u.setAttribute("aria-pressed",h));let m={left:d.x+"px",top:d.y+"px",width:d.width+"px",height:d.height+"px"};for(let[M,g]of Object.entries(m))u.style.getPropertyValue(M)!==g&&u.style.setProperty(M,g);u.onclick=()=>{c.action(),this.invalidate()},!u.disabled&&u.matches(":hover")&&(e.fillStyle="#ffffff15",e.fillRect(d.x,d.y,d.width,d.height)),u.matches(":focus-visible")&&(e.strokeStyle="#efd08d",e.lineWidth=2,e.strokeRect(d.x,d.y,d.width,d.height))}),e.restore())}for(let[r,o]of this.buttons)n.has(r)||(o.remove(),this.buttons.delete(r))}clear(){this.buttons.size&&(this.host.replaceChildren(),this.buttons.clear())}dispose(){this.clear(),this.host.remove()}},Mc=class{constructor(e,t){this.theme=e;this.invalidate=t}theme;invalidate;measure=document.createElement("canvas").getContext("2d");visible;items(){return this.visible?[this.visible]:[]}hide(){this.visible&&(this.visible=void 0,this.invalidate())}show(e,t,n,s){e=Xe(e),t=Xe(t);let r=qe.text/100,o=Math.min(280*r,innerWidth-16);this.measure.font=Ut("13px system-ui");let a=46*r+Math.ceil(18*r)*ni(this.measure,t,o-24).length,l=Math.max(8,Math.min(n+12,innerWidth-o-8)),c=s+a+18<innerHeight?s+14:Math.max(8,s-a-12);this.visible={id:"tip",widget:{kind:"tooltip",scale:r,title:e,description:t,theme:this.theme},placement:{screen:{x:l,y:c,width:o,height:a}}},this.invalidate()}};function Fp(i,e){Gu();let t;try{t=new dc({antialias:qe.detail!=="low",alpha:!0})}catch{Up("A aceleração 3D está indisponível. Ative-a no navegador e recarregue o jogo.");return}let n=t.domElement;n.setAttribute("aria-hidden","true"),n.id="game-canvas",n.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483600",document.body.append(n),Qc(),t.autoClear=!1,t.info.autoReset=!1;let s=new URLSearchParams(location.search).has("profile"),r={frames:0,hudPaints:0,labelPaints:0,animationPaints:0,drawCalls:0,triangles:0,cpuMs:0,driverMs:0,p95:0,latency:0,textures:0,geometries:0},o=!1,a=!0,l=0,c=!0,d=0,f=0,u=0,h=!1,m=()=>{h=!0},M=!0,g=()=>{M=!0},p=()=>{a=!0},T=[],I=0,_=()=>!!document.querySelector("dialog[data-studio][open]"),E=0;function R(){if(!(!e||!("tick"in e)))return E=performance.now(),window.setInterval(()=>{if(E=performance.now(),_()){e.resetClock?.();return}let te=performance.now();e.tick(),r.driverMs=performance.now()-te},e.interval)}let v=R(),S=new AbortController;if(s)for(let te of["pointerdown","keydown"])window.addEventListener(te,()=>{I=performance.now()},{capture:!0,signal:S.signal});let O=!1;window.addEventListener("bindingschange",()=>{O=!0},{signal:S.signal});let D=new mc(i.cpuHud),U=!!i.layout||!!i.paintEffects,V=U&&i.compositeHud,Z=!1,P=V?document.createElement("div"):void 0;P&&(P.id="game-panels",P.setAttribute("aria-hidden","true"),P.style.cssText=n.style.cssText,P.style.overflow="hidden",D.canvas.id="game-hud",D.canvas.style.cssText="position:absolute;inset:0;width:100%;height:100%",P.append(D.canvas),n.after(P));function W(te,De,Me){te.isConnected||(te.id=Me,te.style.position="absolute",Me==="game-labels"?D.canvas.before(te):D.canvas.after(te));let z=te.style;z.left=De.x+"px",z.top=De.y+"px",z.width=De.width+"px",z.height=De.height+"px"}let J=i.widgets?new _c(p):void 0,K=[],oe=new Zn,$=new Dn(-1,1,1,-1,.1,10);$.position.z=1;let le=new Us(D.canvas);le.visible=U,oe.add(le);let he,Ee=i.effects;function Fe(){if(Ee?.prepare(t),!V)return;let te=le.visible;le.visible=!0,le.geometry.setDrawRange(0,0);try{t.render(le,$)}finally{le.geometry.setDrawRange(0,1/0),le.visible=te}}Fe();let ae=new Us,Ce=ae.material;ae.renderOrder=2,ae.visible=!1,oe.add(ae);function Ue(){let te=$e?[]:i.widgets?.()??[];if(ae.visible=!!Ge||te.length>0,!ae.visible){J?.clear();return}ae.paint(new DOMRect(0,0,d,f),u,De=>{$e||J?.draw(De,te),Ge?.paint(De)})}let je=new Set;function Pe(){for(let te of je)te.inert=!1;je.clear()}let Ge,bt=null,Je="",vt="",$e=null,Ke;function Tt(){Ke&&(Ke.root.remove(),Ke=void 0,Ze(),p())}function ie(te,De){Ke?.root.remove();let Me=document.createElement("div");Me.style.cssText="position:fixed;inset:0;z-index:2147483598",document.body.append(Me),Ke={root:Me,spec:te,theme:De},Ze(),p()}function Ye(te){let De=te.getAttribute("tabindex");te.tabIndex=-1,te.focus({preventScroll:!0}),te.blur(),De===null?te.removeAttribute("tabindex"):te.setAttribute("tabindex",De)}function Ze(){let te=i.layout??document.body,De=i.modalSelector?te.querySelectorAll(i.modalSelector):void 0,Me=Ke?.root??De?.item(De.length-1)??null,z=Me?.dataset.screen??Me?.id??"",w=Me===$e&&z===Je,b=Me?.dataset.revision??"";if(w&&vt===b)return;vt=b;let k=w?Ge?.scroll:void 0,de=document.activeElement?.dataset.choice;if(Me&&!$e&&document.activeElement instanceof HTMLElement&&!Me.contains(document.activeElement)&&(bt=document.activeElement),Ee?.timeline.cancel("dialog"),Ge?.dispose(),Ge=void 0,Je=z,Pe(),$e=Me,J&&(J.host.hidden=!!$e),Ce.opacity=1,ae.position.y=0,!$e){bt?.isConnected&&bt!==document.body?bt.focus({preventScroll:!0}):Ye(te),bt=null;return}for(let ge of[...te.children,...J?[J.host]:[]])ge instanceof HTMLElement&&ge!==n&&!ge.contains($e)&&!ge.inert&&(ge.inert=!0,je.add(ge));let re=Ke?.spec??i.dialogs?.read(z),me=Ke?.theme??i.dialogs?.theme;re&&me&&(Ge=new yc($e,re,me)),k!=null&&Ge?.restore(k,de),Ge&&!w&&Ee?.timeline.play("dialog",[{ms:200,ease:Pr,apply:ge=>{Ce.opacity=.45+.55*ge,ae.position.y=(ge-1)*.025}}]),$e.contains(document.activeElement)||$e.querySelector('button:not(:disabled),[tabindex="0"]')?.focus({preventScroll:!0})}Ze();let at=new MutationObserver(te=>{te.some(De=>De.target!==n&&!P?.contains(De.target)&&!(De.target instanceof Element&&De.target.closest("#engine-input,[data-board],[data-surface-input],[role=scrollbar]")))&&(Ze(),p())});i.layout&&at.observe(i.layout,{subtree:!0,childList:!0,attributes:!0,characterData:!0});for(let te of["input","change","focusin","focusout","scroll","pointerover","pointerout","resize"])window.addEventListener(te,De=>{let Me=De.target;Me instanceof Element&&Me.closest("#engine-input,[data-engine-dialog]")?g():p()},{capture:!0,signal:S.signal});document.fonts.ready.then(p);let gt=performance.now();function lt(te){if(!c)return;if(l=requestAnimationFrame(lt),_()){gt=te,e?.resetClock?.();return}if(e&&"onFrame"in e){let Y=performance.now();e.onFrame(te),r.driverMs=performance.now()-Y}t.shadowMap.enabled=qe.detail==="high";let De=wh();(d!==innerWidth||f!==innerHeight||u!==De)&&(d=innerWidth,f=innerHeight,u=De,t.setPixelRatio(De),t.setSize(d,f,!1),O=!0),O&&(O=!1,i.resize?.(d,f,u),a=!0);let Me=Math.min(100,Math.max(0,te-gt));gt=te;let z=i.paused?.()??!1;if(!a&&!h&&!M&&!o&&!Ee?.timeline.canAdvance(z))return;let w=Ee?.timeline.advance(Me,z,Ee.reduced)??!1,b=performance.now();t.info.reset();let k=a,de=h||k;h=a=!1,de&&i.update?.(te);let re=e&&"tick"in e&&!z&&!Ee?.reduced?Math.max(0,Math.min(e.interval,te-E)):0;o=(i.animate?.(te,re)??!1)||w;let me=i.surfaces();t.setScissorTest(!1),t.setClearColor(1318951,1),t.clear(),t.setScissorTest(!0);let ge=0;for(let{element:Y,scene:pe,camera:ve,viewport:Se,paintLabels:Be}of me){let He=Se?.()??Y.getBoundingClientRect();if(!(!He.width||!He.height||He.bottom<0||He.top>f)&&(t.setViewport(He.x,f-He.bottom,He.width,He.height),t.setScissor(He.x,f-He.bottom,He.width,He.height),t.clearDepth(),t.render(pe,ve),Be)){let xe=K[ge],We=xe?.layer??new Us;!xe&&i.cpuHud&&We.canvas.getContext("2d",{willReadFrequently:!0}),(de||!xe||xe.scene!==pe||xe.camera!==ve||xe.draw!==Be||xe.area.x!==He.x||xe.area.y!==He.y||xe.area.width!==He.width||xe.area.height!==He.height)&&(We.paint(He,De,Be),K[ge]={layer:We,scene:pe,camera:ve,draw:Be,area:DOMRect.fromRect(He)},r.labelPaints++),(!V||me.length!==1)&&t.render(We,$),ge++}}for(;K.length>ge;){let{layer:Y}=K.pop();Y.canvas.remove(),Y.dispose()}let se=s?performance.now():0;k&&U&&(r.hudPaints++,D.paint(i.layout,i.holes?.()??new Set(me.flatMap(Y=>Y.element?[Y.element]:[])),De,Ge?.root),i.paintEffects?.(D.context,te)&&(a=!0),Z=!0);let ce=s?performance.now():0;if(D.animation){he||(he=new Us,he.renderOrder=1,oe.add(he));let{area:Y,paint:pe}=D.animation;he.paint(Y,De,pe),he.scale.set(Y.width/d,Y.height/f,1),he.position.set((Y.x*2+Y.width)/d-1,1-(Y.y*2+Y.height)/f,0),r.animationPaints++}else he&&(he.canvas.remove(),he.removeFromParent(),he.dispose(),he=void 0);(k||M||!Ge&&J)&&(M=!1,Ue()),t.setViewport(0,0,d,f),t.setScissorTest(!1);let q=i.foreground?.()??[],L=!!P&&!ae.visible&&!q.length&&!Ee?.scene.children.length;if(P&&P.hidden===L&&(P.hidden=!L),he&&D.animation&&(he.visible=!L,L&&W(he.canvas,D.animation.area,"game-notice")),V&&ge){let{layer:Y,area:pe}=K[0];L&&me.length===1?W(Y.canvas,pe,"game-labels"):(Y.canvas.remove(),me.length===1&&(t.setViewport(pe.x,f-pe.bottom,pe.width,pe.height),t.render(Y,$),t.setViewport(0,0,d,f)))}le.visible=U&&!L,le.visible&&Z&&(le.upload(),Z=!1),t.render(oe,$);let ne=Ge?.preview(-ae.position.y*f/2);if(ne){let{view:Y,viewport:pe,clip:ve}=ne;t.setViewport(pe.x,f-pe.bottom,pe.width,pe.height),t.setScissor(ve.x,f-ve.bottom,ve.width,ve.height),t.setScissorTest(!0),t.clearDepth(),t.render(Y.scene,Y.camera),t.setScissorTest(!1),t.setViewport(0,0,d,f)}for(let Y of q)t.clearDepth(),t.render(Y.scene,Y.camera);Ee&&Ee.scene.children.length&&!$e&&(Ee.resize(),t.render(Ee.scene,Ee.camera)),r.frames++,r.cpuMs=performance.now()-b,r.drawCalls=t.info.render.calls,r.triangles=t.info.render.triangles,r.textures=t.info.memory.textures,r.geometries=t.info.memory.geometries,n.dataset.frames=String(r.frames),n.dataset.hudPaints=String(r.hudPaints),s&&(I&&(r.latency=Math.max(0,performance.now()-I),I=0),T.push(r.cpuMs+r.driverMs),T.length>180&&T.shift(),r.frames%10===0&&(r.p95=[...T].sort((Y,pe)=>Y-pe)[Math.ceil(T.length*.95)-1]),n.dataset.p95=r.p95.toFixed(2),n.dataset.driverMs=r.driverMs.toFixed(2),n.dataset.latency=r.latency.toFixed(2),n.dataset.animationPaints=String(r.animationPaints),n.dataset.labelPaints=String(r.labelPaints),n.dataset.drawCalls=String(r.drawCalls),n.dataset.cpuMs=r.cpuMs.toFixed(2),n.dataset.sceneMs=(se-b).toFixed(2),n.dataset.hudMs=(ce-se).toFixed(2),n.dataset.triangles=String(r.triangles),n.dataset.textures=String(r.textures),n.dataset.geometries=String(r.geometries))}let wt,ut=!1,F=!1,_e={signal:S.signal};function ue(){let te=!ut&&!document.hidden&&!F;if(!(te===c||S.signal.aborted)){if(c=te,e?.suspended?.(!te),!te){cancelAnimationFrame(l),clearInterval(v);return}gt=performance.now(),e?.resetClock?.(),a=M=!0,v=R(),l=requestAnimationFrame(lt)}}document.addEventListener("visibilitychange",ue,_e),window.addEventListener("pageshow",()=>{F=!1,ue()},_e),n.addEventListener("webglcontextlost",te=>{te.preventDefault(),!ut&&(ut=!0,ue(),wt=Up("O navegador interrompeu os gráficos. A partida está pausada enquanto a imagem é recuperada."))},_e),n.addEventListener("webglcontextrestored",()=>{ut&&(wt?.close(),wt?.remove(),wt=void 0,ut=!1,Fe(),ue())},_e);function we(){if(S.signal.aborted)return;c=!1,clearInterval(v),cancelAnimationFrame(l),S.abort(),at.disconnect(),Pe(),Ge?.dispose(),Ke?.root.remove(),J?.dispose(),wt?.remove();let te=[...i.surfaces(),...i.foreground?.()??[]];Ee?.dispose(),i.dispose?.();let De=new Set;for(let Me of te)Me.scene.traverse(z=>{if(z instanceof Kn&&De.add(z),z instanceof Ot){De.add(z.geometry);for(let w of[z.material].flat())De.add(w)}});for(let Me of De)Me.dispose();for(let{layer:Me}of K)Me.canvas.remove(),Me.dispose();he?.dispose(),le.dispose(),ae.dispose(),t.dispose(),P?.remove(),n.remove()}return window.addEventListener("pagehide",te=>{te.persisted?(F=!0,ue()):we()},{signal:S.signal}),l=requestAnimationFrame(lt),ue(),{invalidate:p,invalidateScene:m,invalidateUI:g,showDialog:ie,closeDialog:Tt,dispose:we,metrics:r}}function Up(i){let e=document.createElement("dialog"),t=document.createElement("p");t.textContent=Xe(i),t.tabIndex=-1,t.autofocus=!0,e.setAttribute("aria-label",Xe("Gráficos 3D indisponíveis")),e.style.cssText="margin:auto;max-width:min(400px,90vw);padding:20px;border:1px solid #bf9c61;border-radius:12px;background:#16242a;color:#fff1cf;font:16px/1.5 system-ui",e.addEventListener("cancel",s=>s.preventDefault()),e.addEventListener("keydown",s=>s.stopPropagation());let n=document.createElement("button");return n.textContent=Xe("Recarregar e reiniciar"),n.style.cssText="margin-top:14px;padding:10px 16px;border:1px solid #bf9c61;border-radius:7px;color:#fff1cf;background:#26483f;font:inherit;cursor:pointer",n.onclick=()=>location.reload(),e.append(t,n),document.body.append(e),e.showModal(),e}function qb(i){return Math.max(0,Math.min(.25,i/1e3))}function kp(i,e,t){for(let n=qb(i)*e;n>0;n-=.2)t(Math.min(.2,n))}function Su(i,e,t=5){let n=(i.width-t*(e.length-1))/e.reduce((r,o)=>r+o,0),s=i.x;return e.map(r=>{let o=new DOMRect(s,i.y,n*r,i.height);return s+=o.width+t,o})}var Sc=class extends Nn{constructor(t,n,s){super(t,n);this.icon=s}icon;background(t){let n=this.theme;this.draw(s=>{let r=s.createLinearGradient(0,0,0,t);r.addColorStop(0,n.panel),r.addColorStop(1,n.card),s.fillStyle=r,s.fillRect(0,0,this.width,t),s.fillStyle=n.line,s.fillRect(0,t-1,this.width,1)})}brand(t,n,s,r){let o=this.theme;this.draw(l=>{let c=this.icon(n);c&&l.drawImage(c,t.x+3,t.y+t.height/2-16,32,32)}),this.text(s,t.x+44,t.y+20,t.width-48,o.title,"bold 17px Georgia"),this.text(r,t.x+44,t.y+35,t.width-48,o.accent,"10px system-ui");let a=this.control("brand",t,s,null);a.role="heading",a.setAttribute("aria-level","1"),a.ariaDescription=Xe(r)}metric(t,n,s,r,o={}){let a=this.theme;this.frame(n,"#00000036",o.accent??a.line,7);let l=n.x+n.width/2;this.text(s,l,n.y+14,n.width-9,o.accent??a.text,"bold 10px system-ui","center"),this.text(r,l,n.y+32,n.width-10,o.color??a.title,"bold 15px monospace","center"),o.progress!==void 0&&this.widget(new DOMRect(n.x+5,n.bottom-6,n.width-10,3),{kind:"progress",fraction:o.progress,color:o.color??a.accent});let c=this.control(t,n,o.timer??s,null);return c.role!==(o.timer?"timer":"group")&&(c.role=o.timer?"timer":"group"),r=Xe(r),c.textContent!==r&&(c.textContent=r),o.tip&&(c.title!==Xe(o.tip)&&(c.title=Xe(o.tip)),c.ariaDescription!==Xe(o.tip)&&(c.ariaDescription=Xe(o.tip))),c}action(t,n,s,r,o={}){let a=this.theme,l=this.control(t,n,s,r,o);s=Xe(s),l.title!==s&&(l.title=s);let c=Xe(o.text??"");return l.textContent!==c&&(l.textContent=c),this.draw(d=>{d.save(),o.disabled&&(d.globalAlpha*=.45);let f=o.pressed||l.matches(":focus-visible,:hover"),u=c&&o.icon?9:Math.min(n.width,n.height)/2;d.beginPath(),d.roundRect(n.x+2,n.y+2,n.width-4,n.height-4,u),d.fillStyle=o.pressed?a.primary:f?a.hover:a.card,d.fill(),d.lineWidth=l.matches(":focus-visible")?2:1,d.strokeStyle=f?a.accent:a.line,d.stroke();let h=n.y+n.height/2;if(o.icon){let m=this.icon(o.icon);m&&d.drawImage(m,n.x+(c?9:n.width/2-9),h-9,18,18)}if(c){let m=o.icon?28:2;d.font=Ut("bold 12px system-ui"),d.fillStyle=a.title,d.textAlign="center",d.fillText(c,n.x+m+(n.width-m-3)/2,h+4*qe.text/100,Math.max(1,n.width-m-9))}d.restore()}),l}};function Bp(i,e){let t=new Map;return n=>{let s=t.get(n);if(s)return s.naturalWidth?s:void 0;let r=new Image;t.set(n,r),r.onload=e;let o='<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" color="#ece4c9" stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+(i[n]??"")+"</svg>";r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(o)}}var Gp=12,Ba=12,Hn=8,wu=Gp*Ba*(Hn+1),zp=Array.from({length:Hn},(i,e)=>[Math.cos(e*2*Math.PI/Hn),Math.sin(e*2*Math.PI/Hn)]),Vp=Array.from({length:Ba},(i,e)=>[Math.cos(e*2.4),Math.sin(e*2.4)]);function Xb(){let i=new In,e=[];for(let n=0;n<wu;n+=Hn+1)for(let s=0;s<Hn;s++)e.push(n,n+1+s,n+1+(s+1)%Hn);i.setIndex(e),i.setAttribute("position",new mn(new Float32Array(wu*3),3).setUsage(rc)),i.setAttribute("color",new mn(new Float32Array(wu*4),4).setUsage(rc));let t=new Ot(i,new xi({vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1}));return t.frustumCulled=!1,t}var wc=class{scene=new Zn;camera=new Dn(0,1,1,0,.1,200);timeline=new gc;sparks=Xb();live=0;sequence=0;motion=matchMedia("(prefers-reduced-motion: reduce)");get reduced(){return qe.motion||this.motion.matches}constructor(){this.camera.position.z=100}prepare(e){if(this.reduced||this.live)return;let t=this.sparks.geometry;t.setDrawRange(0,0);try{e.render(this.sparks,this.camera)}finally{t.setDrawRange(0,1/0)}}resize(){this.sparks.position.y=innerHeight,this.camera.right=innerWidth,this.camera.top=innerHeight,this.camera.updateProjectionMatrix()}burst(e,t,n,s){if(this.reduced)return;let r=this.sequence++%Gp,o="burst-"+r;this.timeline.cancel(o);let a=new rt(n),l=this.sparks.geometry,c=l.getAttribute("position"),d=l.getAttribute("color"),f=r*Ba*(Hn+1);this.live++,this.live===1&&this.scene.add(this.sparks);let u;if(s){let h=document.createElement("canvas");h.width=384,h.height=72;let m=h.getContext("2d");m.font="bold 36px system-ui",m.textAlign="center",m.lineWidth=9,m.strokeStyle="#111a1b",m.strokeText(s,192,50,370),m.fillStyle=n,m.fillText(s,192,50,370);let M=new Ts(h);M.colorSpace=ln,u=new ma(new br({map:M,depthTest:!1})),u.scale.set(192,36,1),u.renderOrder=1,this.sparks.add(u)}this.timeline.play(o,[{ms:s?850:440,apply:h=>{let m=Pr(h);for(let M=0;M<Ba;M++){let g=(22+M*3)*m,p=e+g*Vp[M][0],T=-t+g*Vp[M][1]+m*18-25*h*h,I=(M%3+1)*(1-h),_=f+M*(Hn+1);c.setXYZ(_,p,T,0);for(let E=0;E<Hn;E++)c.setXYZ(_+1+E,p+zp[E][0]*I,T+zp[E][1]*I,0);for(let E=0;E<=Hn;E++)d.setXYZW(_+E,a.r,a.g,a.b,1-h*h)}c.needsUpdate=!0,d.needsUpdate=!0,u&&(u.position.set(e,-t+18+m*42,1),u.material.opacity=Math.min(1,(1-h)*4))}}],"ui",()=>{for(let h=f;h<f+Ba*(Hn+1);h++)c.setXYZ(h,0,0,0);c.needsUpdate=!0,this.live--,this.live===0&&this.sparks.removeFromParent(),u?.removeFromParent(),u?.material.map?.dispose(),u?.material.dispose()})}at(e,t,n){if(!e)return;let s=e.getBoundingClientRect();this.burst(s.left+s.width/2,s.top+s.height/2,t,n)}dispose(){this.timeline.clear(),this.sparks.geometry.dispose(),this.sparks.material.dispose()}};var Bs=new wc,dt=i=>document.getElementById(i),Wn=new xc("expedition-sound",{send:[[440,0]],win:[[660,0],[880,.09]],great:[[660,0],[880,.08],[1175,.16]],lose:[[330,0],[247,.12]],hurt:[[196,0]],warn:[[520,0],[520,.2]],boss:[[392,0],[523,.12],[659,.24]]},{phrase:[0,7,12,14,16,12,7,4,5,12,16,19,14,12,7,2],base:146.83,length:.61,wave:"sine",ambient:{beats:[4,13],wave:"sine",volume:.009,duration:.32,notes:[[1250,0],[1720,.09,!0],[1140,.24,!0]]}});function Xp(i){if(Wn.play(i),["win","great","boss","send","hurt"].includes(i)){let e=document.querySelector("#world .sel")??document.querySelector('#world [data-node="'+A?.factions[0].camp+'"]');Bs.at(e,i==="hurt"?"#fa8282":i==="send"?"#8be3bd":"#f7d189")}}function jb(){xn.sync();let i=Wr(),e=Ie.moving?"Escolha um destino · o número é o tempo sem novos envios"+(A.herald||bs().some(t=>t.boss)?" · contorno dourado: alcance do grande objetivo":""):A.campMove?`Acampamento em mudança · ${Et(A.campMove.end-A.t)} · equipes em campo continuam`:nn?"Pausado · Monte a equipe e retome para despachar":A.bossEnd!==null&&A.phase==="play"?`Fase final · a operação encerra em ${Et(i-A.ot)}`:"";Rc.status(e,Ie.moving||A.bossEnd!==null?ft.gold:ft.sky)}function Xa(){xn.center()}var Ac=()=>innerHeight<=560&&innerWidth>=560;function jp(){let i=Wr(),e=i-A.ot,t=A.bossEnd!==null,n=Sy;n.begin();let s=n.width,r=Ac(),o=s<870&&!r,a=innerWidth<1100,l=o||r?4:10,c=o?96:60,d=r&&a?Math.min(418,Math.max(302,s*.49)):o?Math.min(s-l*2,580):a?418:536,f=o?(s-d)/2:s-d-l,u=o?Math.min(s-l*2,510):Math.min(513,f-l-12),h=(o?s-l:f-10)-u-l,m=h>165;n.background(c),m&&n.brand(new DOMRect(l,o?4:8,h,44),"compass","EXPEDITION","ATLAS VIVO");let M=m?l+h:o?(s-u)/2:l,[g,p,...T]=Su(new DOMRect(M,o?4:8,u,44),[1,1.55,1,1,1],o?3:5);n.metric("operation",g,"OPERAÇÃO",yt?"Prólogo":A.op+"/"+A.cfg.ops,{color:it.accent});let I=!yt&&e<=et.endWarning;n.metric("clock",p,t?"FASE FINAL":p.width<112?"TEMPO":"TEMPO DA OPERAÇÃO",yt?"—":Ri(e),{timer:t?"Tempo da fase final":"Tempo da operação",progress:yn(e/i,0,1),color:I?ft.rose:ft.mint,accent:t?ft.gold:void 0}),A.factions.forEach((U,V)=>{let Z=$i(V)===1&&Tn(U)>0,P=U.full+" · "+U.points.map((J,K)=>Fn[K]+" "+J).join(" · "),W=n.metric("score"+V,T[V],U.n,String(Tn(U)),{color:Z?ft.gold:ft[ms[V]],accent:ft[ms[V]],tip:P});W.dataset.tip!==P&&(W.dataset.tip=P)});let _=d>520,E=[_?3:1,_?3:1,1,1,1,...a?[1]:[],1,1,1],R=Su(new DOMRect(f,o?50:8,d,44),E,o?1:2),v=xn.isometric(),S=v?"Vista frontal":"Vista isométrica";n.action("camera",R[0],"Alternar câmera: "+S,()=>{xn.switchView(()=>ds?.invalidateScene(),()=>ds?.invalidate()),jp(),ds?.invalidate()},{id:"camera-toggle",icon:v?"frontal":"iso",text:_?S:""});let O=1;function D(U,V,Z,P,W,J=!1){n.action(U,R[O++],Z,()=>{},{icon:V,text:P,pressed:W,disabled:J||!!yt&&U!=="sound",data:{act:U}})}D("move","camp",Ie.moving?"Cancelar mudança ("+kt("m")+")":"Mudar acampamento ("+kt("m")+")",_?Ie.moving?"Cancelar":"Acampamento":"",Ie.moving,!!A.campMove||A.phase!=="play"||nn),D("pause",nn?"play":"pause",nn?"Retomar ("+kt("p")+")":"Pausar ("+kt("p")+")",void 0,nn),D("speed",void 0,"Velocidade de teste",vs+"×"),D("sound",Wn.enabled?"sound":"mute",Wn.enabled?"Desligar som":"Ligar som",void 0,Wn.enabled),a&&D("panel","panel","Painel da expedição",void 0,Ie.panel),D("help","help","Manual de campo"),D("report","data","Dados do teste"),D("restart","restart","Reiniciar campanha"),n.finish(c)}var Yb={free:["Livre","mint"],busy:["Em missão","sky"],rest:["Descansa","sand"],hurt:["Ferido","rose"]};function Ec(i){return A.journey?.fields.some(e=>e.worker===i.uid&&!e.complete)?["Em campo","mint"]:Yb[i.status]}function Jb(i){if(i.status==="busy"){let e=A.jobs.find(t=>t.id===i.job);return e?Pi(e,A.t):0}return i.status==="rest"||i.status==="hurt"?i.phaseTotal?yn(1-(i.until-A.t)/i.phaseTotal,0,1):0:1}var Va=Bp({...$u,frontal:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 14h18M9 4v10"/>',iso:'<path d="M12 2 22 7.5V17L12 22 2 17V7.5zM2 7.5l10 5.5 10-5.5M12 13v9"/>'},()=>{A&&(Jp(),ds?.invalidate())}),$b=new Path2D("M12 11v6 M10 11h2 M10 17h4 M12 7v.4 M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0"),Yp=new Path2D("M6 6l12 12M18 6 6 18");function Jp(){let i=Ac(),e=qe.text/100,t=Math.ceil(e*(i?164:Math.max(150,Math.min(248,Math.floor((dt("cards").clientWidth-4)/A.pool.length))))),n=Math.ceil((i?88:116)*e),s=wy;s.host.style.width=A.pool.length*t+"px",s.begin();let r=di(Ie.mission),o=r?[...r.jobs.find(l=>!l.f)?.rs??[],...Ie.chosen].map(Zi).filter(l=>!!l):[],a=r?no(r,o):null;A.pool.forEach((l,c)=>{let d=Ie.chosen.includes(l.uid),f=c*t,u=new DOMRect(f+1,1,t-7,n),h=l.k;if(r&&!d&&l.status==="free"&&o.length<r.slots){let m=no(r,[...o,l]),M=m.results.map((g,p)=>({k:g.k,gain:Math.min(1,g.ratio)-Math.min(1,a.results[p].ratio)})).sort((g,p)=>p.gain-g.gain)[0];M?.gain>0?h="+"+Math.round(M.gain*100)+"% "+li[M.k].text:o.length&&(h=(m.points>=a.points?"+":"")+(m.points-a.points)+" pts · "+Gs(m.hurt)+" risco")}s.widget(u,{kind:"actionCard",trailingWidth:40/e,theme:it,selected:d,dim:l.status!=="free",title:l.n+(l.rank>1?" ★":""),subtitle:(c<9?c+1+" · ":"")+gs[l.s].g+" "+l.tag,icon:t>=183&&co(l.id)?void 0:Va(l.id),attributes:l.a.map((m,M)=>({icon:Va(Uc[M]),value:Hs(ao(l,M))})),note:h,status:d?"Na equipe":Ec(l)[0]+(l.status==="free"?"":" "+Et(l.until-A.t)),color:{free:"#8fe3b9",hurt:"#fa9099",rest:"#efc28a",busy:"#8fc9ec"}[l.status],progress:Jb(l)}),t>=183&&co(l.id)&&s.draw(m=>{m.save(),m.translate(f-3,-1),m.scale(.69*e,.69*e),Kc(m,l.id),m.restore()}),s.control("unit"+l.uid,u,l.n+", "+Ec(l)[0]+". "+l.d+" "+h,()=>{},{pressed:d,data:{unit:String(l.uid),widget:"actionCard",status:l.status}}),s.iconButton("info"+l.uid,new DOMRect(u.right-40,u.y,40,40),"Ficha de "+l.n,$b,()=>{},{data:{info:String(l.uid)},inset:5,iconColor:it.text})}),s.finish(n+2)}function Zb(){Jp()}function Kb(i){let e=Ec(i);return{title:i.n+(i.rank>1?" ★"+i.rank:""),body:[e[0]+(i.status==="free"?"":" · "+Et(i.until-A.t)),i.d,i.tag+" · sigilo "+gs[i.s].n+(Vr.includes(i.tag)?" · não sofre ferimentos":"")].join(`
`)}}var ft={mint:"#8fe3b9",amber:"#f6bb7c",indigo:"#b6adff",rose:"#fa9099",sky:"#8fc9ec",sand:"#efc28a",gold:"#f0ce86"};function Lr(i,e,t,n,s){i.draw(r=>{let o=Va(e);o&&r.drawImage(o,t,n,s,s)})}function Qb(){let i=dt("profile"),e=Ie.profile===null?void 0:Zi(Ie.profile);if(i.toggleAttribute("hidden",!e),!e){Ie.profile=null;return}let t=Ec(e),n=A.jobs.find(h=>h.id===e.job),s=n&&di(n.m),r=ro()[e.s]||0,o=Math.max(5,...e.a.map((h,m)=>ao(e,m))),a=Ty;a.begin();let l=a.width,c=co(e.id);c?a.draw(h=>Kc(h,e.id)):Lr(a,e.id,12,13,38);let d=gs[e.s];a.text(e.tag+" · "+d.g+" "+d.n+(e.rank>1?" · ★ "+e.rank:""),60,21,l-116,it.accent),a.text(c?c[0]+" · "+e.n:e.n,60,46,l-116,it.title,"bold 20px Georgia"),a.iconButton("close",new DOMRect(l-51,5,44,44),"Fechar ficha",Yp,()=>{},{data:{act:"closeProfile"}});let f=t[0]+(e.status==="free"?"":" · "+Et(e.until-A.t))+(s?" · "+s.n:""),u=a.paragraph(f,12,58,l-24,ft[t[1]])+10;if(e.technique&&(u=a.paragraph(Xn[e.id].label,12,u,l-24,ft.mint)+5),e.specialist&&(u=a.paragraph(qn[e.id],12,u,l-24,ft.mint)+5),e.discoveries&&(u=a.paragraph("Descobertas · "+e.discoveries+(e.trained?" · Treinamento concluído":e.discoveries>=2?" · Pode treinar no intervalo":" · Treine após duas descobertas"),12,u,l-24,it.accent)+8),Ji.forEach((h,m)=>{let M=ao(e,m);Lr(a,Uc[m],12,u,15),a.text(h,34,u+12,96),a.widget(new DOMRect(134,u+6,l-190,5),{kind:"progress",fraction:M/o,color:it.accent}),a.text(Hs(M),l-14,u+12,36,it.title,"bold 12px monospace","right"),u+=22}),a.text("HABILIDADE",12,u+15,l-24,it.accent,"bold 11px system-ui"),u=a.paragraph(e.d,12,u+21,l-24,it.title),u=a.paragraph(d.g+" Sigilo "+d.n+" · "+r+" na expedição"+(Vr.includes(e.tag)?" · equipamento imune a ferimentos":""),12,u+9,l-24),c&&lo.includes(e.id)){let h=u;a.draw(m=>{let M=(g,p,T,I,_,E,R,v=0,S=0)=>{m.save(),m.translate(35+1.95*p+I*.44,h+59-T*1.95+I*.32),m.rotate(-S),m.fillStyle="#162e36",m.fillRect(-_,-E,_*2+1,E*2+1.8),m.fillStyle=g,m.fillRect(-_,-E,_*2,E*2),m.fillStyle="#fff3",m.fillRect(-_,-E,_*2,Math.min(2,R)),m.restore()};Zc(M,M,e.id,0,0)}),u=Math.max(h+69,a.paragraph(c[1],67,u+12,l-79,ft.mint))}else c&&(u=a.paragraph(c[1],12,u+10,l-24,ft.mint));u=a.paragraph(Zu[e.id]||"",12,u+12,l-24,"#d6d7bf","italic 13px Georgia",18),a.finish(u+13)}var ey=i=>i>=1.2?"Excepcional":i>=.85?"Boa":i>=.48?"Regular":"Insuficiente",ty=i=>i<.03?"Mínimo":i<.15?"Baixo":i<.35?"Moderado":"Alto";function ny(i){let e=xs(i.node),t=i.jobs.find(R=>R.f===0),n=Xs(i,0,!0),s=i.jobs.filter(R=>R.f!==0).sort((R,v)=>R.end-v.end)[0],r=t?t.rs.map(Zi).filter(R=>R!==void 0):[],o=Ie.chosen.map(Zi).filter(R=>!!R&&R.status==="free"),a=[...r,...o],l=a.length?no(i,a):null,c=i.slots-r.length,d=l?t?o.length?(1-Pi(t,A.t))*l.duration:t.end-A.t:l.duration:0,f=i.boss?"Grande objetivo":i.follow?"Desdobramento":i.first?"Local inédito":"Revisita",u=Or,h=u.width,m=it.accent,M=it.text,g=(R,v,S=h-6)=>u.text(R.toUpperCase(),2,v,S,m,"bold 11px system-ui");g(Fn[i.c]+" · "+ci[e.terrain].n,13,h-50),u.text(i.n,1,41,h-50,it.title,"bold 21px Georgia"),$p("Fechar missão");let p=u.paragraph(i.desc,2,51,h-6)+5;u.text(i.points+" de prestígio  ·  "+f+"  ·  "+(i.jobs.length?"validade congelada":"expira em "+Et(i.expires-A.t))+(i.exclusive===0?" · exclusivo seu":""),2,p+13,h-6,m,"bold 12px system-ui"),g("Obstáculos",p+=37),p+=7,i.o.forEach((R,v)=>{let S=li[R.k],O=l?.results[v],D=O?O.skip?"ignorado":O.ratio>=.78?"✓":O.ratio>=.45?"parcial":"fraco":"",U=O?O.skip||O.ratio>=.78?"#94edc3":O.ratio>=.45?m:"#ffa79d":M,V=new DOMRect(2,p,h-4,26);u.frame(V,"#112228"),u.text(S.text+"   "+R.req,10,p+17,h*.48,U,"bold 12px system-ui"),u.text((et.showObstacleAttr?Ji[S.a]:"")+(D?"  ·  "+D:""),h-10,p+17,h*.43,U,"12px system-ui","right");let Z="Pede "+Ji[S.a]+" "+R.req+". "+Ji[S.alt]+" ajuda em parte."+(S.skip?" Algumas habilidades ignoram este obstáculo.":"");u.control("obstacle"+v,V,S.text+" · "+Z,null,{data:{tip:Z}}),p+=31}),g("Equipe   "+a.length+"/"+i.slots+" vagas",p+=15),p+=8;let T=(h-4)/i.slots;for(let R=0;R<i.slots;R++){let v=a[R],S=v&&R>=r.length,O=new DOMRect(2+R*T,p,T-4,34);u.frame(O,S?it.primary:it.card),u.text(v?v.n+(S?" ×":""):"+",O.x+O.width/2,p+21,O.width-9,it.title,"bold 12px system-ui","center"),S&&u.control("unpick"+v.uid,O,"Remover "+v.n,()=>{},{data:{unpick:String(v.uid)}})}p+=42;let I=(R,v=M)=>{p=u.paragraph(R,2,p,h-5,v)+5};if(l?([[t&&!o.length?"Conclui em":"Duração",Et(d),""],["Qualidade",Gs(l.q),ey(l.q)],["Ferimento",Gs(l.hurt),ty(l.hurt)],["Prestígio","~"+l.points,l.ok?"":"parcial"]].forEach(([v,S,O],D)=>{let U=(D+.5)*h/4;u.text(v,U,p+12,h/4-6,M,"11px system-ui","center"),u.text(S,U,p+31,h/4-6,D===2&&l.hurt>=.35?"#ff9595":m,"bold 15px monospace","center"),u.text(O,U,p+45,h/4-6,M,"10px system-ui","center")}),p+=51,l.ok||I("Resultado parcial. O local continuará aberto.","#ff9995"),l.sy.length&&I("✦ "+l.sy.join(" · "),m)):I("Selecione recursos na barra inferior. Os números indicam quanto cada obstáculo exige."),s){let R=s.end-A.t,v=l?.ok&&d<R;I(A.factions[s.f].n+" conclui em ~"+Et(R)+(l?v?" · você chega antes":l.ok?" · rival à frente":" · resultado parcial não vence a corrida":""),v?"#90e7ba":"#ffaaa5")}else l&&!t&&I("Nenhum rival no local por enquanto.");if(!A.cfg.classic&&!A.scripted){let R=A.control[i.node],{from:v,to:S,prize:O}=Yc(i.node);l&&d>=Wr()-A.ot?I(A.op===A.cfg.ops?"Chegada após o fim da campanha":"Chegada na próxima operação",ft.rose):v!==S&&(!l||l.ok)&&I(S===0?"Se vencer e mantiver a maioria · +"+O+" no intervalo":S>0?"Se vencer, "+A.factions[S].n+" assume a maioria · +"+O+" no intervalo":"Se vencer, "+A.factions[v].n+" perde a maioria · "+O+" em disputa",S>0?ft.rose:ft.gold),I(qr[jc(e)]+" · "+(R===void 0?"livre":R===0?"sob seu controle":"domínio de "+A.factions[R].n),qt[R]??ft.gold)}!t&&n&&!A.cfg.classic&&!A.scripted&&(u.button("recommend",new DOMRect(2,p,h-4,34),"Sugerir equipe  ["+kt("t")+"]",Zp),p+=40),ks.begin();let _=!!i.project&&A.jobs.some(R=>R.m!==i.id&&di(R.m)?.project),E=l||_?30:4;if(_)ks.text("Obra em curso · recolha a outra equipe",4,18,h-8,ft.gold);else if(l){let R=s?Math.round(s.end-A.t-d):null,v=R===null?"":R>0?" · "+R+"s à frente":R===0?" · empate":" · atraso "+-R+"s";ks.text((l.ok?"":"PARCIAL · ")+Math.ceil(d)+"s · risco "+Gs(l.hurt)+" · "+l.points+" pts"+v,5,18,h-10,!l.ok||R!==null&&R<=0?ft.rose:ft.mint,"bold 12px system-ui")}if(!n)I("Fora do alcance do acampamento"+(i.boss?" · alcance do objetivo "+Hs(et.bossReach)+" casas.":".")),Tu("move",new DOMRect(2,E,h-4,40),"Mudar acampamento",!!A.campMove);else{let R=t?h*.46:h*.3;Tu(t?"recall":"clear",new DOMRect(2,E,R-5,40),t?"Recolher equipe":"Limpar",!t&&!o.length);let v=t?c>0?"Reforçar"+(o.length?" +"+o.length:""):"Equipe completa":A.campMove?"Em mudança":nn?"Pausado":"Despachar  [Espaço]";Tu("send",new DOMRect(R+3,E,h-R-6,40),v,_||!o.length||!zc()||c<=0)}u.finish(p),ks.finish(E+44)}function $p(i){Or.iconButton("closeSide",new DOMRect(Or.width-45,1,44,44),i,Yp,()=>{},{data:{act:"closeSide"}})}function Tu(i,e,t,n=!1){let s=ks.button(i,e,t,()=>{},n,i==="send");s.dataset.act!==i&&(s.dataset.act=i)}function iy(i){let e=Or,t=e.width;e.text(i.title,2,16,t-50,it.accent),e.text(i.from,2,40,t-50,it.title,"bold 20px Georgia"),$p("Fechar recompensa");let n=e.paragraph("Escolha uma recompensa. O relógio continua correndo.",2,51,t-6)+10;i.options.forEach((s,r)=>{let o=new DOMRect(2,n,t-4,84);e.widget(o,{kind:"card",title:s.n,description:s.d,theme:it}),e.control("option"+r,o,s.n+". "+s.d,()=>{},{data:{opt:String(r),claimid:String(i.id)}}),n+=92}),e.finish(n)}function Zp(){let i=di(Ie.mission);if(!i||yt||A.cfg.classic)return;let e=$c(i);if(!e){Ai.push("Sem dupla livre a tempo. Tente outro sinal ou reforce uma equipe.",ft.gold,3200);return}Ai.clear(),Ie.chosen=e.members.map(t=>t.uid),Ai.push(e.members.map(t=>t.n).join(" + ")+" · "+e.forecast.results.filter(t=>t.ratio>=.78).map(t=>li[t.k].text).join(" e "),ft.mint,4100),Bt()}function Kp(){if(yt||A.cfg.classic||A.phase!=="play")return;let{text:i,button:e,close:t}=js("Mesa de cartografia","#a7dfcc");i("Tempo suspenso · Compare o retorno, a disputa e o risco antes de escolher. "+kt("t")+" monta a equipe sugerida. Você confirma o despacho.");let n=Ii()[0];n?.complete&&n.selected?.benefit==="cross"&&(i("Travessia pública · "+A.factions.map(r=>r.n).join(" / "),!0),i(n.weather.title+" · "+(n.weather.open?"Viagem −65% em até 2,6 casas":"Rota segura")+(A.cfg.landscape==="vale"?"":" · "+n.weather.seconds+"s")));let s=to().flatMap(r=>{let o=$c(r);return o?[{m:r,...o}]:[]}).sort((r,o)=>o.score-r.score).slice(0,3);s.length||i("Nenhuma dupla livre pode chegar a tempo. Aguarde o retorno de uma equipe ou mova o acampamento.");for(let{m:r,members:o,forecast:a}of s){let l=Yc(r.node),c=Math.min(...r.jobs.map(d=>d.end-A.t))-a.duration;i(r.n+" · "+qr[jc(xs(r.node))],!0),eh(xs(r.node),0)<1&&i("Travessia pública · −65%"),r.archive&&i("Pesquisa exclusiva"),i(o.map(d=>d.n).join(" + ")+"   /   "+a.points+" pts em "+Et(a.duration)+"   /   risco "+Gs(a.hurt)+(Number.isFinite(c)?" · vantagem "+Et(c):" · sem rival")),l.from!==l.to&&i(l.to===0?"Assumir maioria · +"+l.prize:l.to>0?A.factions[l.to].n+" assume a maioria · +"+l.prize+" no intervalo":"Quebrar maioria rival · "+l.prize+" em disputa"),e("Selecionar "+r.n,()=>{t(),Xr(r.id)})}}function Qp(){if(A.cfg.classic||A.scripted||A.phase!=="play"||yt||tn)return;let i=dh();if(!i){Ai.push("Sem rota viável para uma dupla livre. Confira o alcance e o tempo.",ft.gold,3800);return}Xr(i.m.id),Ai.push(i.m.n+" · "+i.reason,ft.mint,3200)}var Au={vale:"#e9bd51",serra:"#8385c7",delta:"#40b7a5"};function em(){let{dialog:i,text:e,button:t}=js("Diário ilustrado","#a6e0bc");e("Descubra os dois caminhos de cada lugar. As cores alteram apenas a lona do acampamento.");let n=e(""),s=r=>{Lt.chooseDecor(r),n.textContent="Lona escolhida · "+(r||"Original"),A&&Bt()};t("Lona original",()=>s(""));for(let r of Object.keys(Yi)){let o=!1;for(let[a,l]of Yi[r].entries()){let c=document.createElement("section");c.style.cssText="border-top:1px solid #496367;display:flow-root;margin-top:12px";let d=document.createElement("canvas");d.width=300,d.height=240,d.style.cssText="width:144px;max-width:45%;float:left;margin:8px 15px 4px 0",d.ariaLabel=Xe(l.place),i.append(c),c.append(d,e(l.title,!0));let f=d.getContext("2d");f.translate(146,173);let u=(M,g,p,T,I,_,E,R=0,v=0)=>{f.save(),f.translate(g*1.94-T*.91,T*.74+g*.26-p*1.8),f.rotate(-v),f.fillStyle="#192e35",f.fillRect(-I,-_,2*I+2,2*_+E*.48+2),f.fillStyle=M,f.fillRect(-I,-_,2*I,2*_+E*.48),f.fillStyle="#fff3",f.fillRect(-I,-_,2*I,E*.48),f.restore()},h=l.branches.map(M=>Lt.finds.some(g=>g.title===M.title)),m=h[0]?0:h[1]?1:null;oo(u,u,r,{choice:m,index:a,complete:m!==null,start:0,end:1,weather:ps(r,16),selected:m===null?null:l.branches[m]},2),l.branches.forEach((M,g)=>{h[g]&&(o=!0),c.append(e(h[g]?"✓ "+M.title+" · "+M.effect:"? "+l.place+" · "+M.roles.map(p=>_n[p].n).join(" / ")))})}o&&(t("Lona · "+r,()=>s(r)).style.borderColor=Au[r])}}var sy=new Map(Object.values(Yi).flatMap(i=>i.flatMap(e=>e.branches.map(t=>[t.title,t.completed]))));function Eu(i){return A.landmarks.map(e=>sy.get(e)??e).join(i)}function Pu(){if(!A.journey||A.phase!=="play")return;Lu();let{button:i,text:e,close:t}=js("Caderno de campo","#97ddc9");e("Projetos opcionais · uma escolha por operação. As obras principais continuam disponíveis.");let n=Ii();for(let s of[...n].reverse())if(e(s.title,!0),e(s.place+" · "+(s.site+1)+" · "+s.weather.title+(A.cfg.landscape==="vale"?"":" · "+s.weather.seconds+"s")),e("Viagem até o local · "+s.travel.toFixed(1)+"s"),s.active){(nn||A.campMove)&&e("Retome a partida e conclua o deslocamento antes de escolher.");for(let[r,o]of s.options.entries()){e(o.effect);let a=i(o.title+" · "+(o.worker?.n??o.roles)+" · "+o.seconds+"s",()=>{Qu(r)&&(t(),Ti())});a.disabled=!o.worker||!zc()||A.cfg.ops===A.op&&A.ot+o.seconds>Wr(),o.worker||e("Aguarde um integrante livre.")}}else s.selected?(e(s.complete?"✓ "+s.selected.completed:s.selected.title+" · "+Et(s.end-A.t)),e(s.selected.effect),s.selected.benefit==="cross"&&e("Tempo poupado · "+Math.round(s.saved)+"s · Travessias rivais · "+s.rivals)):e("Oportunidade encerrada.");i("Diário ilustrado",()=>{t(),em()}),e(Ka[A.cfg.landscape??"vale"].hint),e("Segundo projeto concluído · −14% em campo no objetivo final.")}function ry(){let i=ro(),e=A.jobs.filter(l=>l.f===0).sort((l,c)=>l.end-c.end),t=A.factions.map((l,c)=>c).sort((l,c)=>Tn(A.factions[c])-Tn(A.factions[l])),n=Ay;n.begin();let s=n.width;if(!s)return;let r=0,o=l=>{n.text(l,2,r+13,s-4,it.accent,"bold 11px system-ui"),r+=22};o("PLACAR");for(let l of t){let c=A.factions[l],d=ft[ms[l]];n.frame(new DOMRect(1,r+1,s-2,47),"#0f1b20",d+"70"),n.text($i(l)+"º",10,r+28,22,d,"bold 14px Georgia"),n.text(c.n,35,r+18,s-82,it.title,"bold 13px system-ui"),n.text(String(Tn(c)),s-10,r+30,40,d,"bold 18px monospace","right");let f=(s-82)/c.points.length;c.points.forEach((u,h)=>{let m=35+h*f;Lr(n,Gr[h],m,r+25,14),n.text(String(u),m+17,r+37,f-18),n.control("points"+l+"-"+h,new DOMRect(m,r+22,f,21),Fn[h]+" "+u,null,{data:{tip:Fn[h]}})}),r+=53}if(r+=7,!A.cfg.classic&&!A.scripted){if(o("INFLUÊNCIA · +"+Xc+" POR MAIORIA"),ch().forEach(({name:c,owner:d,count:f},u)=>{let h=(s-4)/3,m=2+u*h;n.frame(new DOMRect(m,r,h-4,48),"#112528",qt[d]??"#42565c"),n.text(c+(A.cfg.daily&&A.initialSeed%3===u?" ×2":""),m+6,r+17,h-15,qt[d]??it.title,"bold 12px Georgia"),f.forEach((M,g)=>n.text(String(M),m+7+g*(h-14)/3,r+36,21,qt[g],"bold 13px monospace"))}),r+=57,n.button("scout",new DOMRect(2,r,s-4,36),"Sugerir destino  ["+kt("r")+"]",Qp,!!A.campMove),r+=44,n.button("compare",new DOMRect(2,r,s*.56,36),"Comparar rotas  ["+kt("c")+"]",Kp),n.button("overlay",new DOMRect(s*.56+7,r,s*.44-9,36),"Camadas  ["+kt("v")+"]",()=>xn.layers()),r+=45,A.journey){let c=Ii(),d=c.at(-1);d&&(n.button("fieldbook",new DOMRect(2,r,s-4,36),(d.active?d.title:d.complete&&d.selected?"✓ "+d.selected.completed:d.selected?.title??"Caderno de campo")+"  ["+kt("b")+"]",Pu),r+=41,n.text(d.weather.title+(A.cfg.landscape==="vale"?"":" · "+d.weather.seconds+"s")+(d.selected&&!d.complete?" · "+Et(d.end-A.t):""),6,r+12,s-12,ft.mint,"bold 12px system-ui"),r+=24)}o("ROTAS E INTENÇÕES");let l=A.landmarks.length?Eu(" · "):A.op===1?"Escolha uma obra · "+to().filter(c=>c.project).map(c=>c.n).join(" ou "):"Sem obras no vale";r=n.paragraph(l,2,r,s-4,ft.gold)+6;for(let c of[1,2]){let d=A.jobs.find(f=>f.f===c&&xs(di(f.m).node).known);r=n.paragraph(A.factions[c].n+" · "+(d?"disputa "+di(d.m).n:c===1?"procura travessias e descobertas":"busca ruínas e conhecimento"),2,r,s-4,qt[c])+4}}o("EM CAMPO · "+e.length),e.length||(r=n.paragraph("Nenhuma equipe em campo. Clique em um sinal do atlas.",2,r,s-4));for(let l of e){let c=di(l.m),d=c.jobs.filter(M=>M.f!==0).sort((M,g)=>M.end-g.end)[0],f=l.rs.map(M=>Zi(M)?.n||"—").join(" + "),u=Et(l.end-A.t),h=d?A.factions[d.f].n+" ~"+Et(d.end-A.t):"",m=new DOMRect(1,r+1,s-2,0);n.frame(m),n.text(c.n,10,r+18,s-75,it.title,"bold 13px system-ui"),n.text(u,s-10,r+18,52,ft.mint,"bold 12px monospace","right"),r=n.paragraph(f,10,r+23,s-20),d&&(r=n.paragraph(h,10,r,s-20,d.end<l.end?ft.rose:ft.mint)),n.progress("travel"+l.id,new DOMRect(10,r+6,s-20,4),c.n+" · "+f,Pi(l,A.t),u+" restantes",ft.mint),m.height=r+18-m.y,n.control("job"+l.id,m,[c.n,u,f,h].join(" "),()=>{},{data:{mission:String(c.id)}}),r+=24}if(A.claims.length){r+=8,o("ACHADOS PENDENTES");for(let l of A.claims){let c=new DOMRect(1,r+1,s-2,50);n.frame(c,it.card,ft.gold),Lr(n,"gift",10,r+14,21),n.text(l.title,40,r+21,s-51,ft.gold,"bold 13px system-ui"),n.text(l.from,40,r+39,s-51),n.control("claim"+l.id,c,l.title+" · "+l.from,()=>{},{data:{claim:String(l.id)}}),r+=56}}r+=12,o("COLEÇÃO");for(let[l,c]of Object.entries(gs)){let d=i[l]||0,f=new DOMRect(1,r+1,s-2,0);n.frame(f,"#0f1b20",c.fx.some(([u])=>d>=u)?ft.gold:it.line),n.text(c.g+"  "+c.n+"  ×"+d,10,r+20,s-20,ft.gold,"bold 13px system-ui"),r+=25;for(let[u,h]of c.fx)n.text(d>=u?"✓":String(u),11,r+13,16,d>=u?ft.mint:it.text),r=n.paragraph(h,31,r,s-41,d>=u?ft.mint:it.text);f.height=r+9-f.y,r+=15}let a=(l,c)=>{Lr(n,l,4,r+1,16),r=n.paragraph(c,28,r,s-32)+6};for(let l of A.treas){let c=eo.find(d=>d.id===l);a(Ju[l],c.n+" · "+c.d)}for(let l of new Set(A.pass))a(Yu[l],Fc[l]+(Gc(l)>1?" ×"+Gc(l):""));!A.treas.length&&!A.pass.length&&(r=n.paragraph("Tesouros e passivos escolhidos nos intervalos aparecem aqui.",2,r,s-4)),r+=14,o("DIÁRIO");for(let l of A.logs.slice(0,40))n.text(Ri(l.t),2,r+13,44,ft[l.type]??it.text,"bold 11px monospace"),r=n.paragraph(l.msg,50,r,s-53)+6;n.finish(r)}function ay(){let i=A.claims.find(s=>s.id===Ie.claim),e=di(Ie.mission),t=dt("side");Ie.claim&&!i&&(Ie.claim=null),Ie.mission&&(!e||e.closed)&&(Ie.mission=null,Ie.chosen=[]),Ie.chosen=Ie.chosen.filter(s=>{let r=Zi(s);return r&&r.status==="free"});let n=i?"claim":Ie.mission?"mission":"overview";t.dataset.view!==n&&(t.dataset.view=n,t.scrollTop=0),t.classList.toggle("open",n!=="overview"||Ie.panel),document.body.classList.toggle("side-open",n!=="overview"||Ie.panel),dt("overview").hidden=n!=="overview",Or.host.hidden=n==="overview",ks.host.hidden=n!=="mission",n==="overview"?ry():(Or.begin(),i?iy(i):e&&ny(e))}var Iu=1/0,Dr=[];function oy(){let i=performance.now();Dr=Dr.filter(e=>e.until>i),Iu=Math.min(1/0,...Dr.map(e=>e.until))}function ly(){dt("legend").toggleAttribute("hidden",!Ie.legend);let e=My;e.begin();let t=e.button("legend",new DOMRect(1,1,e.width-2,38),"Legenda",()=>{},!1,Ie.legend);if(t.dataset.act="legend",t.ariaExpanded=String(Ie.legend),t.setAttribute("aria-controls","legend"),e.finish(40),!Ie.legend)return;let n=_y;n.begin();let s=2,r=(o,a)=>{Lr(n,o,1,s+1,18),s=n.paragraph(a,27,s,n.width-28)+9};r(Gr[0],"O número dourado indica prestígio. Ao lado fica o prazo. O anel fica rosa nos últimos 10 segundos."),n.text("Dirigíveis e arcos de progresso",1,s+13,n.width-2,it.accent,"bold 12px system-ui"),A.factions.forEach((o,a)=>{let l=a*n.width/3;n.text("●  "+o.n,l+1,s+32,n.width/3-3,ft[ms[a]],"bold 12px system-ui")}),s+=43,r("compass","Brilhos dourados indicam uma região rica em sinais valiosos. Cada exploração reduz a riqueza."),r("camp","Um ponto na névoa indica um sinal distante. Aproxime o acampamento ou explore a vizinhança."),r("star","Estrela · grande objetivo."),r("gift","Presente · escolha uma recompensa."),r("check","Marca de verificação · região explorada."),r("hourglass","Ampulheta · região temporariamente esgotada."),n.finish(s)}function Bt(){A&&(ds?.invalidate(),jp(),ay(),jb(),Zb(),Qb(),oy(),document.body.classList.toggle("moving",Ie.moving),ly(),yt&&(xy(),Nu=yt.i))}function cy(i){if(Ie.moving)return qs(i)?{title:"Acampar em "+ci[i.terrain].n,body:Et(io(i))+" sem novos envios. Equipes em campo continuam."}:void 0;let e=bs().find(t=>t.node===i.id);if(e&&!i.known)return{title:"Sinal distante",body:"Há algo além da área cartografada. Explore por perto ou mude o acampamento para revelar."};if(e){let t=e.jobs.find(r=>r.f===0),n=e.jobs.filter(r=>r.f!==0).sort((r,o)=>r.end-o.end)[0],s=[Fn[e.c]+" · "+e.points+" de prestígio · "+(e.jobs.length?"validade congelada":"expira em "+Et(e.expires-A.t)),e.o.map(r=>li[r.k].text).join(" · ")];return n&&s.push(A.factions[n.f].n+" conclui em ~"+Et(n.end-A.t)),s.push(t?"Sua equipe conclui em "+Et(t.end-A.t)+" · clique para reforçar ou recolher":Xs(e,0,!0)?"Clique para montar a equipe":"Fora de alcance · mude o acampamento"),{title:e.n,body:s.join(`
`)}}if(A.herald?.node===i.id)return{title:"Grande objetivo a caminho",body:"Surge em "+Et(A.herald.at-A.ot)+". Só pode ser disputado a até "+Hs(et.bossReach)+" casas do acampamento."};if(i.known)return{title:ci[i.terrain].n,body:i.depletedUntil>A.t?"Região esgotada por "+Et(i.depletedUntil-A.t)+".":so(i)?"Região rica, com sinais mais frequentes e valiosos.":i.visits?"Já explorada. Rende um pouco menos a cada visita.":"Sem sinais ativos."}}function tm(i,e,t){Ou.show(i.title,i.body,e,t)}function zs(){Ou?.hide()}var Ga=performance.now(),Hp=0,Cc=!1,Cu,dy=0;function us(i,e){Hc(i),Cu=e,dt("overlay").dataset.screen=i,dt("overlay").dataset.revision=String(++dy),dt("overlay").hidden=!1,zs()}function Ha(){Hc(null),dt("overlay").hidden=!0,Ga=performance.now()}var uy=()=>{try{return localStorage.getItem("expedition-tutorial-v2")==="done"}catch{return!1}},Lt=new ho("expedition",mh),nm=0,Nr=!1,Wp=!1;function Lu(){for(let i of A.landmarks)Lt.remember(i,i,"Operação "+A.op+" · semente "+A.initialSeed);for(let i of A.discoveries)Lt.remember("map:"+i,i,"Descoberta · semente "+A.initialSeed)}function Ti(){if(ed||!A||A.scripted||Nr||!["play","checkpoint"].includes(A.phase)||tn==="intro")return;Lu();for(let e of A.treas){let t=eo.find(n=>n.id===e);t&&Lt.remember(e,t.n,t.d)}let i=Lt.save("Op. "+A.op+" · "+Tn(A.factions[0])+" pts",uh());return!i&&!Wp&&(Wp=!0,Ai.push(Lt.warning||"Salvamento disponível só nesta aba.",ft.gold,5e3)),nm=performance.now(),i}function im(){let i=Lt.current;i&&(Wn.init(),hh(i),Nr=!1,Ha(),A.phase==="checkpoint"?qa():qc(!0),Bt(),Xa())}window.addEventListener("pagehide",Ti);document.addEventListener("visibilitychange",()=>{document.hidden&&Ti()});function hy(){let i=n=>dt(n)?.value??"normal",e=i("route");if(e==="weekly"){let n=Ah();return{seed:n,ops:4,duration:120,pace:"normal",ai:"hard",landscape:["vale","delta","serra"][n%3]}}if(e==="daily")return{seed:fo(),pace:"normal",ai:"normal",duration:120,ops:4,daily:!0};let t={quick:[4,120],standard:[5,300],long:[6,600],stress:[4,900]}[i("cfg")];return{classic:e==="classic",landscape:e==="classic"||i("geography")==="normal"?"vale":i("geography"),focus:e==="classic"||i("focus")==="normal"?void 0:i("focus"),leader:Object.hasOwn(Ws,e)?e:"league",ops:t[0],duration:t[1],pace:i("pace"),ai:i("ai"),seed:Math.abs(Number(i("seed")))>>>0||1}}var Fs=new URLSearchParams(location.search);function Wa(i=Fs.has("geography"),e=Xu(location.search)??Date.now()%1e6,t=Fs.get("route")??"league",n=Fs.get("cfg")??"quick"){Bc.stop(),Wc(null),document.body.classList.remove("tutorial"),dt("coach").hidden=!0;let s=uy(),r={id:"startTut",label:s?"Rejogar prólogo":"Jogar prólogo →",action:()=>fn("startTut")},o={id:"start",label:s?"Iniciar campanha →":"Ir direto à campanha",action:()=>fn("start")};us("intro",{width:760,preview:Pp,eyebrow:"Liga do Horizonte   /   Atlas Vivo",title:"EXPEDITION",description:"Restaure a ponte ou o observatório. Escolha uma equipe, vença a corrida por descobertas e deixe sua marca no vale.",fields:[{id:"route",label:"Comando",value:t,options:[["league","Iara · Liga do Horizonte"],["daily","Diária · "+qr[fo()%3]+" ×2"],["weekly","Semanal · rivais veteranos"],["classic","Clássica · regras originais"],...Object.entries(Ws).slice(1).filter((a,l)=>Lt.finds.filter(c=>!c.detail.startsWith("Descoberta")).length>l).map(([a,[l]])=>[a,l])]},{id:"cfg",label:"Campanha",value:n,options:[["quick","Rápida · 4 operações de 2 min"],["standard","Base · 5 operações de 5 min"],["long","Longa · 6 operações de 10 min"],["stress","Intensa · 4 operações de 15 min"]]},...i?[{id:"geography",label:"Geografia",value:Fs.get("geography")??"vale",options:[["vale","Vale de Nacre"],["delta","Delta das Águas"],["serra","Serra das Agulhas"]]},{id:"focus",label:"Especialização",value:Fs.get("focus")??"normal",options:[["normal","Livre"],["survey","Exploração · mapa ampliado e inéditos +6%"],["science","Ciência · pistas por instrumentos e saber +8%"],["logistics","Logística · recolha imediata e trabalho −4%"]]},{id:"pace",label:"Ritmo dos sinais",value:Fs.get("pace")??"normal",options:[["normal","Normal"],["slow","Mais espaçado"],["fast","Frenético"]]},{id:"ai",label:"Rivais",value:Fs.get("ai")??"normal",options:[["normal","Estrategista · normais"],["relaxed","Explorador · mais lentos"],["hard","Veterano · mais rápidos"]]}]:[],{id:"seed",label:"Semente",value:String(e)}],footer:Lt.warning||"O desafio diário usa campanha rápida e rivais normais. Restaure obras ou colecione tesouros para liberar guias.",actions:[...Lt.label?[{id:"resumeAtlas",label:"Retomar · "+Lt.label,action:im}]:[],...s?[o]:[r],{id:"advanced",label:i?"Menos opções":"Ritmo e rivais",action:()=>Wa(!i,Number(dt("seed").value),dt("route").value,dt("cfg").value)},...Lt.entries.length||Lt.finds.length?[{id:"archive",label:"Atlas da Liga",action:()=>us("archive",{title:"Atlas da Liga",eyebrow:"Acervo",description:"Obras, tesouros e últimas campanhas",cards:[...Lt.finds,...Lt.entries].map(a=>({title:a.title,description:a.detail})),actions:[{id:"illustrated",label:"Diário ilustrado",action:em},{id:"back",label:"Voltar",action:()=>Wa()}]})}]:[],...s?[r]:[o],{id:"options",label:"Opções e partidas · F2",action:Uu.open}]})}function sm(){us("ready")}function fy(){us("help")}function py(){us("confirm")}function qa(){Ti();let i=kc,e=ro(),t=A.metrics.opStats.at(-1),n=[...new Set(A.pool.filter(r=>r.rank===1&&r.status==="free").map(r=>r.id))].filter(r=>A.pool.filter(o=>o.id===r&&o.rank===1&&o.status==="free").length>=2),s=i.pack===null?"Escolha um pacote":i.treasures.length&&i.treasure===null?"Escolha um tesouro":"";us("draft",{width:920,eyebrow:"Intervalo · operação "+A.op+" de "+A.cfg.ops+" encerrada",title:"Reorganizar a expedição",description:(A.cfg.classic?"":"Influência · "+(A.districtResults.at(-1)??"")+`
`)+`Mapa, pontos e missões em curso continuam na próxima operação. O tempo está parado.
Prestígio +`+t.points+" · Equipes enviadas "+t.sent+" · Placar "+A.factions.map(Tn).join(" / ")+`
Sigilos   `+Object.entries(gs).map(([r,o])=>o.g+" "+(e[r]||0)).join("   "),choices:[...i.packs.map((r,o)=>({group:"Escolha um pacote",id:"pack-"+o,title:r.n,description:[r.d,...r.units.map(a=>{let l=_n[a],c=e[l.s]||0;return l.n+" · "+l.tag+" · "+gs[l.s].g+" "+c+" → "+(c+1)+`
`+l.a.map((d,f)=>Ji[f]+" "+d).join(" · ")+`
`+l.d+(A.pool.some(d=>d.id===a&&d.rank===1)?" Duplicata para fusão.":"")}),Fc[r.p],...A.missions.filter(a=>a.o.some(l=>r.units.some(c=>_n[c].a[li[l.k].a]>=l.req-1))).slice(-1).map(a=>"Aplicação · "+a.n)].join(`
`),selected:i.pack===o,action:()=>{i.pack=o,qa()}})),...i.treasures.map((r,o)=>({group:"Escolha um tesouro",id:"treasure-"+o,title:r.n,description:r.d,selected:i.treasure===o,action:()=>{i.treasure=o,qa()}})),...!A.cfg.classic&&!i.fused?[...A.pool.filter(r=>r.status==="free"&&!r.trained&&(r.discoveries??0)>=2).flatMap(r=>[{id:"train-"+r.uid,group:"Uma ação opcional · treinar, trocar mapas ou fundir",title:"Treinar "+r.n,description:r.discoveries+" descobertas · +1 em "+Ji[r.a.indexOf(Math.max(...r.a))]+" até o fim da campanha. Usa a ação de intervalo.",action:()=>Hr("train",r.uid)},...A.journey&&qn[r.id]?[{id:"mentor-"+r.uid,group:"Uma ação opcional · treinar, trocar mapas ou fundir",title:"Treino de campo · "+r.n,description:qn[r.id],action:()=>Hr("mentor",r.uid)},{id:"practice-"+r.uid,group:"Uma ação opcional · treinar, trocar mapas ou fundir",title:"Técnica alternativa · "+r.n,description:Xn[r.id].label,action:()=>Hr("practice",r.uid)}]:[]]),...[1,2].flatMap(r=>{let o=A.factions[r],a=xs(o.camp),l=A.nodes.filter(c=>!c.known&&Math.hypot(c.x-a.x,c.y-a.y)<=2.5).length;return l?[{id:"exchange-"+r,group:"Uma ação opcional · treinar, trocar mapas ou fundir",title:"Trocar mapas com "+o.n,description:"Revele "+l+" locais perto do acampamento de "+o.n+". A liga parceira ganha 60 pontos. Usa a ação de intervalo.",action:()=>Hr("exchange",r)}]:[]})]:[],...i.fused?[]:n.map(r=>({id:"fuse-"+r,group:"Fusão opcional",title:"Fundir "+_n[r].n,description:"Dois recursos livres viram um com atributos ×1,8. Você perde uma vaga na reserva e um sigilo.",action:()=>nh(r)}))],footer:[i.decision,s].filter(Boolean).join(" · "),actions:[{id:"continue",label:"Iniciar operação "+(A.op+1)+" →",disabled:!!s,action:()=>fn("continue")}]})}function rm(){Nr||(Nr=!0,Lu(),$i(0)===1&&Lt.award("Líder da Liga","Termine uma campanha em primeiro."),A.stats.racesWon>=3&&Lt.award("Na frente","Vença três corridas na mesma campanha."),A.metrics.won>=10&&!A.metrics.injured&&Lt.award("Regresso seguro","Faça dez descobertas e termine sem feridos."),A.cfg.daily&&$i(0)===1&&Lt.award("Cartógrafo do dia","Vença uma campanha diária."),Lt.finish((A.cfg.daily?"Diária · ":"")+$i(0)+"º · "+Tn(A.factions[0])+" pts","Semente "+A.initialSeed+" · "+(Eu(", ")||"Sem obras")+" · "+A.metrics.won+" descobertas"));let i=A.factions.map((o,a)=>a).sort((o,a)=>Tn(A.factions[a])-Tn(A.factions[o])),e=$i(0),t=A.metrics,n=A.stats,s=Object.entries(n.uses).sort((o,a)=>a[1]-o[1])[0],r=[...Ii().map(o=>[o.title,(o.complete&&o.selected?o.selected.completed:o.selected?.title??"Oportunidade encerrada.")+(o.complete&&o.selected?.benefit==="cross"?" · "+Math.round(o.saved)+"s · Travessias rivais · "+o.rivals:"")]),...A.districtResults.map((o,a)=>["Operação "+(a+1)+" · influência",o]),["Legado no vale",(Eu(" · ")||"Sem obras")+" · "+A.innovations+" arquivos"],["Melhor descoberta",n.best?`${n.best.n} · +${n.best.points}`:"—"],["Corridas",`${n.racesWon} vencidas · ${n.racesLost} perdidas`],["Recurso mais enviado",s?`${_n[s[0]].n} · ${s[1]} envio${s[1]>1?"s":""}`:"—"],["Missões concluídas",`${t.won} de ${t.sent} envios`],["Atlas cartografado",`${A.nodes.filter(o=>o.known).length} de ${A.nodes.length} regiões`],["Mudanças de acampamento",t.relocations]];us("end",{width:870,eyebrow:"Campanha encerrada · "+Ri(A.t)+" de expedição",title:e===1?"A Liga do Horizonte venceu!":"Expedição concluída em "+e+"º lugar",description:e===1?"O atlas de Nacre leva o seu nome.":A.factions[i[0]].full+" somou mais prestígio.",cards:[...i.map(o=>{let a=A.factions[o];return{title:$i(o)+"º "+a.full+" · "+Tn(a),description:a.points.map((l,c)=>Fn[c]+" "+l).join(" · ")}}),...r.map(([o,a])=>({title:String(o),description:String(a)}))],actions:[{id:"newgame",label:"Nova campanha",action:()=>Wa()},{id:"repeat",label:"Repetir semente",action:()=>Du({...A.cfg})},...A.metrics.samples.some(o=>o.amber!=null)?[{id:"timeline",label:"Rever a campanha",action:my}]:[],{id:"report",label:"Dados da campanha",action:am}]})}function my(){let{text:i,dialog:e,button:t}=js("Diário de bordo","#92ebcc"),n=A.metrics.samples.filter(h=>h.amber!=null);if(!n.length){i("Esta campanha não possui amostras de todas as ligas.");return}let s=i("",!0),r=A.factions.map((h,m)=>{let M=i(h.full),g=document.createElement("div");return g.style.cssText="background:"+qt[m]+";height:9px;border-radius:6px;transition:width "+(Bs.reduced?"0s":"180ms"),e.append(g),{label:M,bar:g}}),o=i(""),a=document.createElement("input");a.type="range",a.min="0",a.max=String(n.length-1),a.value="0",a.style.width="95%",a.ariaLabel="Momento da viagem",e.append(a);let l=Math.max(1,...n.flatMap(h=>[h.score,h.amber,h.indigo]));function c(){let h=n[Number(a.value)];s.textContent="Operação "+h.op+" · "+Ri(h.t)+" · acampamento "+(h.camp+1),[h.score,h.amber,h.indigo].forEach((m,M)=>{r[M].bar.style.width=100*m/l+"%",r[M].label.textContent=A.factions[M].n+" · "+m+" pts"}),o.textContent=A.metrics.history.filter(m=>m.t<=h.t).slice(-3).map(m=>Ri(m.t)+"   "+m.event).join("\\n")}let d,f=()=>{clearInterval(d),d=void 0};function u(){d||(a.value===a.max&&(a.value="0"),d=window.setInterval(()=>{a.stepUp(),c(),a.value===a.max&&f()},240))}t("Reproduzir",u),t("Pausar",f),a.oninput=()=>{f(),c()},e.onclose=f,c(),Bs.reduced||u()}function am(){let i=A.metrics,e=(r,o)=>o?(r/o).toFixed(1):"—",t=r=>i.active?Math.round(r/i.active*100)+"%":"—",n=[["Equipes enviadas",i.sent],["Concluídas",i.won],["Corridas perdidas",i.loss],["Resultados parciais",i.partial],["Vagas por equipe",e(i.slots,i.sent)],["Equipes com sinergia",i.sent?Math.round(i.synergies/i.sent*100)+"%":"—"],["Tempo sem recurso livre",t(i.idle)],["Tempo com decisão possível",t(i.attention)],["Latência média até o envio",e(i.decisionTimes.reduce((r,o)=>r+o,0),i.sent)+"s"],["Sinais expirados no alcance",i.expired],["Desdobramentos gerados",i.followups],["Mudanças de acampamento",i.relocations],["Envios em local disputado",i.competition],["Reforços · recolhas",`${i.reinforced} · ${i.recalled}`],["Ferimentos",i.injured],["Recursos na expedição",A.pool.length]],s=[["pressure","Pressão sem virar corrida de cliques"],["idle","Pouca espera passiva"],["matching","Montar equipes é intuitivo"],["build","Sinergias mudam decisões"],["map","A geografia importa"],["rival","Os rivais geram urgência"]];us("report",{width:880,eyebrow:"Telemetria do teste",title:"Dados da sessão",description:A.factions.map(r=>r.n+" "+Tn(r)).join(" · ")+`
`+Ri(A.t)+" de atividade · semente "+A.initialSeed,cards:[...n.map(([r,o])=>({title:String(r),description:String(o)})),...i.opStats.map(r=>({title:"Operação "+r.op,description:Ri(r.seconds)+" · "+r.sent+" envios · +"+r.points+" · "+r.pool+" recursos"}))],fields:[...s.map(([r,o])=>({id:"survey-"+r,label:o,value:A.survey[r]??"",options:[["","Não avaliado"],["1","1 · discordo"],["2","2"],["3","3"],["4","4"],["5","5 · concordo"]],change:a=>{A.survey[r]=a}})),{id:"feedback",multiline:!0,label:"Observações",value:A.feedback??"",change:r=>{A.feedback=r}}],footer:"Tempo sem recurso livre aproxima a espera forçada. Nenhum dado é enviado ao servidor.",actions:[{id:"closeModal",label:A.phase==="end"?"Voltar ao resumo":"Voltar ao jogo",action:()=>fn("closeModal")},{id:"export",label:"Exportar JSON",action:om}]})}function om(){let i={version:"0.8",cfg:A.cfg,seed:A.initialSeed,elapsed:A.t,balance:et,score:A.factions.map(n=>({name:n.n,points:n.points})),pool:A.pool.map(n=>({name:n.n,rank:n.rank,sigil:n.s})),treasures:A.treas,passives:A.pass,stats:A.stats,metrics:A.metrics,survey:A.survey||{},feedback:A.feedback||""},e=URL.createObjectURL(new Blob([JSON.stringify(i,null,2)],{type:"application/json"})),t=document.createElement("a");t.href=e,t.download=`expedition-teste-${A.initialSeed}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(e),1e3)}var za=i=>`#world [data-node="${i}"]`,qp=i=>{let e=A.pool.find(t=>t.id===i);return e?`#cards [data-unit="${e.uid}"]`:""},Tc=[{title:"O Vale de Nacre",text:"Você lidera a Liga do Horizonte. O vale abandonado pelos Cartógrafos de Nacre voltou a emitir sinais. Este é o seu acampamento: o círculo tracejado mostra até onde as equipes alcançam.",hint:"Clique no seu acampamento.",target:()=>za(A.factions[0].camp)},{title:"Um sinal nas ruínas",text:"Cada sinal mostra o prestígio que vale e os segundos até expirar; o anel se esvazia junto com o prazo.",hint:"Abra a Torre dos Ventos.",target:()=>za(yt.m1.node)},{title:"Leia os obstáculos",text:"O painel lista o que a missão pede: cada obstáculo indica um atributo e um número. “Acesso vertical” pede Mobilidade, mas a Alpinista simplesmente o ignora. A linha dourada de cada cartão é a habilidade do recurso.",hint:"Selecione a Alpinista.",target:()=>qp("climber")},{title:"Complete a equipe",text:"Faltam as inscrições antigas, que pedem Conhecimento. O Erudito tem 5 e ainda aumenta o prestígio de missões dessa categoria. Repare na previsão mudando a cada escolha.",hint:"Selecione o Erudito.",target:()=>qp("scholar")},{title:"Partir!",text:"Dois recursos bastam: cada vaga ocupada é um recurso a menos para o próximo sinal. A previsão mostra duração, qualidade, chance de ferimento e prestígio esperado.",hint:"Clique em Despachar.",target:()=>'[data-act="send"]'},{title:"Não estamos sozinhos",text:"A Companhia Âmbar começou a explorar o Farol de Nacre. Quem concluir primeiro leva a descoberta. Agora é com você: abra o farol e monte a equipe que preferir. O painel avisa se você chega antes.",hint:()=>Ie.mission!==yt.m2.id?"Abra o Farol de Nacre.":Ie.chosen.length?"Despache quando estiver satisfeito.":"Escolha de 1 a 3 recursos livres.",target:()=>Ie.mission!==yt.m2.id?za(yt.m2.node):Ie.chosen.length?'[data-act="send"]':'#cards [data-unit][data-status="free"]',allow:()=>[za(yt.m2.node),"#cards [data-unit]",'[data-act="send"]','[data-act="clear"]',"[data-unpick]"]},{title:"Duas missões, uma expedição",text:"Os arcos em volta de cada sinal mostram o avanço de cada equipe, na cor da facção. Os resultados aparecem sobre o mapa e no diário. Ao voltar, os recursos descansam alguns segundos sozinhos.",hint:"Acompanhe os resultados.",allow:()=>["[data-claim]","[data-opt]","#world [data-node]","#cards [data-unit]","[data-mission]"]},{title:"Um fragmento do atlas",text:()=>(yt.m2.winner===0?"Você venceu a corrida pelo farol. ":"Âmbar levou o farol desta vez: corridas perdidas rendem só um reconhecimento. ")+"Algumas descobertas trazem um achado: o marcador dourado guarda uma recompensa à sua escolha.",hint:()=>Ie.claim?"Escolha uma recompensa.":"Clique no marcador dourado.",target:()=>Ie.claim?"[data-opt]":"#world [data-claim]",allow:()=>["[data-claim]","[data-opt]"]},{title:"O vale é seu",button:!0,text:"Na campanha o tempo não espera. Regiões se esgotam; mude o acampamento para alcançar sinais distantes e o grande objetivo de cada operação. Nos intervalos você escolhe novos recursos e tesouros. Vence quem somar mais prestígio."}];function Du(i){Nr=!1,ih(i),Bt(),Xa(),sm()}function gy(i){ph(i),document.body.classList.add("tutorial"),Ha(),Bt(),Xa()}function vy(){let i=yt.cfg;try{localStorage.setItem("expedition-tutorial-v2","done")}catch{}Wc(null),document.body.classList.remove("tutorial"),dt("coach").hidden=!0,Du(i)}function lm(i){let e=Tc[yt.i];return['[data-act="tutSkip"]','[data-act="tutEnd"]',"[data-info]",'[data-act="closeProfile"]','[data-act="legend"]','[data-act="sound"]',...e.allow?e.allow():e.target?[e.target()]:[]].some(n=>n&&i.closest(n))}var Ru;function xy(){let i=Tc[yt.i],e=dt("coach"),t=o=>typeof o=="function"?o():o;e.hidden=!1,Nu!==yt.i&&(e.scrollTop=0),Ip(yy,{title:i.title,step:"PRÓLOGO · "+(yt.i+1)+"/"+Tc.length,body:t(i.text),progress:(yt.i+1)/Tc.length,hint:i.hint?t(i.hint):void 0,skip:"Pular prólogo",onSkip:()=>fn("tutSkip"),next:i.button?"Iniciar campanha →":void 0,onNext:()=>fn("tutEnd")},Ac()||innerWidth<=720),document.querySelectorAll(".tut-target").forEach(o=>o.classList.remove("tut-target"));let n=i.target&&i.target(),s=n?[...document.querySelectorAll(n)]:[];s.forEach(o=>o.classList.add("tut-target"));let r=s[0];if(r&&r!==Ru&&(r.closest("#mission-actions")?dt("side").scrollTop=dt("side").scrollHeight:r.scrollIntoView({block:r.closest("#world")?"center":"nearest",inline:"center"})),Ru=r,e.classList.remove("coach-top"),!Ac()&&r?.closest("#world")){let o=r.getBoundingClientRect(),a=e.getBoundingClientRect();o.bottom>a.top-6&&o.right>a.left-6&&o.left<a.right+6&&e.classList.add("coach-top")}}function fn(i){switch(i){case"start":case"startTut":{let e=hy();Lt.confirmNew(!!e.daily)&&(i==="start"?Du(e):gy(e));break}case"begin":A&&A.phase==="ready"&&(Wn.init(),A.phase="play",Ha(),Ti(),Bt());break;case"continue":th();break;case"closeModal":A&&A.phase==="end"?rm():A&&A.phase==="checkpoint"?qa():A&&A.phase==="ready"?sm():Ha();break;case"export":om();break;case"newgame":case"restartYes":Ti(),Wa();break;case"restart":py();break;case"help":fy();break;case"report":am();break;case"pause":A&&A.phase==="play"&&!tn&&(qc(!nn),nn&&(Ie.moving=!1,Ti()),Ga=performance.now(),Bt());break;case"speed":lh(vs===1?2:vs===2?4:vs===4&&!A.cfg.classic&&!A.cfg.daily?.5:1),Bt();break;case"sound":Wn.enabled=!Wn.enabled,Xp("send"),Bt();break;case"panel":Ie.panel=!Ie.panel,Bt();break;case"legend":Ie.legend=!Ie.legend,Bt();break;case"move":A&&A.phase==="play"&&!nn&&!A.campMove&&(Ie.moving=!Ie.moving,Ie.moving&&Object.assign(Ie,{mission:null,claim:null,chosen:[],profile:null,panel:!1}),Bt());break;case"send":Vc();break;case"clear":Ie.chosen=[],Bt();break;case"recall":sh();break;case"closeSide":Object.assign(Ie,{mission:null,claim:null,chosen:[],panel:!1}),Bt();break;case"closeProfile":{let e=Ie.profile;Ie.profile=null,Bt(),document.querySelector('[data-info="'+e+'"]')?.focus({preventScroll:!0});break}case"tutSkip":case"tutEnd":yt&&vy();break}}document.addEventListener("click",i=>{let e=i.target.closest("[data-act],[data-opt],[data-unpick],[data-info],[data-unit],[data-claim],[data-mission],[data-node]");if(!e||e.matches(":disabled"))return;if(yt&&!lm(e)){i.preventDefault();return}let t=e.dataset;if(t.act!==void 0)return fn(t.act);if(A&&!(tn||A.phase!=="play")){if(t.opt!==void 0)return rh(Number(t.claimid),+t.opt);if(t.unpick!==void 0)return Ie.chosen=Ie.chosen.filter(n=>n!==Number(t.unpick)),Bt();if(t.info!==void 0){if(Ie.profile===+t.info)return fn("closeProfile");Ie.profile=+t.info,Bt(),dt("profile").scrollTop=0,dt("profile").querySelector("[data-act=closeProfile]")?.focus({preventScroll:!0});return}if(t.unit!==void 0){Jc(+t.unit),Ie.chosen.includes(+t.unit)&&Bs.at(e,"#96e7bd");return}if(t.claim!==void 0)return Object.assign(Ie,{claim:+t.claim,mission:null,chosen:[],moving:!1}),Bt();if(t.mission!==void 0)return Xr(+t.mission);t.node!==void 0&&xn.select(+t.node)}});document.addEventListener("keydown",i=>{if(["INPUT","SELECT","TEXTAREA"].includes(i.target.tagName))return;if(tn){i.key==="Escape"&&["help","report","confirm"].includes(tn)&&fn("closeModal");return}if(!A||i.target.matches("button:focus-visible")&&["Enter"," "].includes(i.key))return;if(i.key==="Escape"&&Ie.profile!==null)return fn("closeProfile");if(yt||i.ctrlKey||i.metaKey||i.altKey)return;let e=Sh(i);if(!(i.repeat&&e!=="q"&&e!=="e")){if(e==="p")return fn("pause");if(A.phase==="play")if(i.code==="Space")Ie.mission&&Ie.chosen.length&&(i.preventDefault(),Vc());else if(e==="t")Zp();else if(e==="b")Pu();else if(e==="c")Kp();else if(e==="v")xn.layers();else if(e==="r"&&!i.repeat)Qp();else if(e==="q"||e==="e"){let t=to().sort((s,r)=>s.id-r.id);if(!t.length)return;let n=t.findIndex(s=>s.id===Ie.mission);Xr(t[n<0?0:(n+(e==="q"?-1:1)+t.length)%t.length].id)}else if(/^[1-9]$/.test(i.key)){let t=A.pool[+i.key-1];t&&Jc(t.uid)}else e==="m"?fn("move"):i.key==="Escape"&&(Ie.moving?Ie.moving=!1:Ie.chosen.length?Ie.chosen=[]:Object.assign(Ie,{mission:null,claim:null,panel:!1,legend:!1}),Bt())}});document.addEventListener("pointermove",i=>{if(i.pointerType!=="mouse"||tn||!A)return zs();let e=i.target.closest&&i.target.closest("[data-tip],#world [data-claim],#world [data-node],#cards [data-unit]"),t=e&&cm(e);t?tm(t,i.clientX,i.clientY):zs()});function cm(i){let e=i.dataset;if(e.tip)return{title:"Atlas Vivo",body:e.tip};if(e.claim){let t=A.claims.find(n=>n.id===Number(e.claim));if(t)return{title:t.title,body:t.from+`
Clique para escolher a recompensa`}}if(e.node!==void 0)return cy(xs(+e.node));if(e.unit){let t=Zi(+e.unit);if(t)return Kb(t)}}document.addEventListener("pointerdown",()=>{Cc=!0,zs()});for(let i of["pointerup","pointercancel"])document.addEventListener(i,()=>{Cc=!1});window.addEventListener("blur",()=>{Cc=!1});var Nu;function by(i){let e=i-Ga;A&&!tn&&!nn&&A.phase==="play"&&Wn.score(A.jobs.some(n=>n.f===0&&di(n.m).jobs.length>1)||!!A.herald),Ga=i,A&&!tn&&!nn&&A.phase==="play"&&kp(e,vs,ah),A&&!tn&&!nn&&!yt&&i-nm>=1e4&&Ti();let t=!nn&&(!yt||yt.i===6||Nu!==yt.i);A&&!tn&&!Cc&&(i>=Iu||t&&i-Hp>250)&&(Hp=i,Bt())}oh({notice(i){!yt&&/^(Concluída|Ferimento|Desdobramento|Equipe enviada|Âmbar iniciou|Índigo iniciou|Âmbar concluiu|Índigo concluiu)/.test(i.msg)||Ai.push(i.msg,ft[i.type]??it.text,4400)},reward(i){Dr.push({...i,until:performance.now()+2600})},clearFeedback(){Ai.clear(),Rc.clear(),Dr=[],Iu=1/0},beep:Xp,render:Bt,centerMap:Xa,showEnd:rm,showDraft:qa,hideModal:Ha});var xn=Np(Va,()=>Dr,()=>!nn&&!tn&&A.phase==="play"&&(!yt||yt.i===6),i=>{let e=document.querySelector(za(i));if(!tn&&A.phase==="play"&&(!yt||e&&lm(e))){if(!Ie.moving&&A.journey?.fields.some(t=>t.site===i)&&!bs().some(t=>t.node===i)&&!A.claims.some(t=>t.node===i))return Pu();fh(i),yt&&Bt()}},()=>Lt.decor&&Object.hasOwn(Au,Lt.decor)?Au[Lt.decor]:void 0),it={panel:"#1d3238",card:"#14282d",line:"#426561",title:"#fff1cf",text:"#cfdfdb",accent:"#f0ce86",primary:"#326651",hover:"#477f6b",scrim:"#080f15dc"},yy=new Nn(dt("lesson"),it),_y=new Nn(dt("legend-content"),it),My=new Nn(dt("legend-action"),it);Gn(document.body,{fill:"#0b1418"});Gn(dt("mapwrap"),{fill:"#112026",border:"#f1d58d29",radius:16,clip:!0});Gn(dt("map"),{scroll:[{label:"Atlas de exploração · horizontal",color:it.accent,horizontal:!0},{label:"Atlas de exploração · vertical",color:it.accent}]});Gn(dt("legendBtn"),{layer:2});Gn(dt("messages"),{layer:3});Gn(dt("legend"),{fill:"#0d181dfa",border:"#40585f",radius:12,scroll:{label:"Legenda do atlas",color:it.accent},layer:4});Gn(dt("profile"),{fill:["#213a3e","#122227"],border:"#8c998080",radius:14,scroll:{label:"Ficha individual",color:it.accent},layer:8});Gn(dt("coach"),{fill:["#253b3af7","#101e23fa"],border:"#b69d64",radius:14,scroll:{label:"Instruções do prólogo",color:it.accent},layer:6});Gn(dt("side"),{fill:["#18292f","#111e24"],border:"#2f444c",radius:16,scroll:{label:"Painel da expedição",color:it.accent},layer:7});Gn(dt("cards"),{scroll:{label:"Recursos da expedição",color:it.accent,horizontal:!0}});var Sy=new Sc(dt("top"),it,Va),wy=new Nn(dt("team"),it),Ty=new Nn(dt("unit-sheet"),it),Ay=new Nn(dt("overview"),it),Or=new Nn(dt("mission-panel"),it),ks=new Nn(dt("mission-actions"),it);Gn(ks.host,{pin:"bottom",fill:"#122329",layer:1});xn.resize=()=>{Ai.reflow(),Rc.reflow(),zs(),Ru=void 0,A&&(Bt(),Xa())};xn.dialogs={theme:it,read(i){if(Cu)return Cu;if(i==="help")return{width:840,eyebrow:"Liga do Horizonte",title:"Manual de campo",description:"A partida fica pausada enquanto você consulta o manual.",cards:[{title:"Despacho",description:"Clique em um sinal do atlas, escolha de 1 a 3 recursos na barra inferior (4 em grandes objetivos) e despache. Cada obstáculo pede um atributo e mostra quanto: a soma da equipe nesse atributo, mais uma parte do atributo alternativo, é comparada ao número. O painel mostra, para a equipe montada, duração, qualidade, chance real de ferimento e prestígio esperado."},{title:"Recursos",description:"Os cinco números do cartão são Mobilidade, Conhecimento, Técnica, Percepção e Resistência. A linha dourada é a habilidade; passe o mouse ou toque no “i” para a ficha completa. Depois de uma missão o recurso descansa sozinho; feridos demoram mais. Mecânicos, ferramentas e artefatos não se ferem."},{title:"O vale vivo",description:"No primeiro intervalo, cada maioria vale 180 pontos. O controle persiste e pontua de novo nos intervalos seguintes. Locais sob seu domínio rendem 40% menos em missões comuns. Mudar o acampamento mantém um posto de alcance curto onde você estava. Âmbar e Índigo recebem bônus por especialidade e grandes objetivos. As regras territoriais se aplicam à campanha viva."},{title:"Em campo",description:"Clique em um sinal onde você já tem equipe para reforçá-la com recursos livres ou recolhê-la. A validade de um sinal fica congelada enquanto houver alguém trabalhando nele. Resultados aparecem sobre o mapa e no diário; só achados com recompensa pedem um clique."},{title:"Rivais",description:"Âmbar e Índigo disputam os mesmos sinais. Quem concluir primeiro leva a descoberta; o outro recebe só um reconhecimento. Os arcos coloridos em volta do sinal mostram o avanço de cada equipe."},{title:"Geografia",description:`Os sinais nascem onde a região é rica (brilhos dourados), não ao redor do acampamento, e cada exploração empobrece um pouco o local. Mudar o acampamento revela a nova vizinhança, mas suspende envios pelo tempo indicado em cada casa. O grande objetivo de cada operação é anunciado antes de surgir e só pode ser disputado a até ${Hs(et.bossReach)} casas; resolvê-lo inicia a fase final de ${et.finalPhase}s.`},{title:"Intervalos",description:"Entre operações o mundo congela: escolha um pacote (recursos e um passivo) e, em algumas etapas, um tesouro. Duplicatas livres podem ser fundidas. Sigilos contam pela coleção inteira; os efeitos ativos ficam em “Coleção”, no painel."},{title:"Atalhos",description:`1–9 recursos · ${kt("q")}/${kt("e")} sinal anterior/próximo · ${kt("r")} destino · ${kt("t")} equipe · ${kt("c")} comparar · ${kt("v")} camadas · roda do mouse aproxima · F2 opções · Espaço despachar · ${kt("m")} acampamento · ${kt("p")} pausa · Esc fecha/limpa`}],actions:[{id:"closeModal",label:"Voltar",action:()=>fn("closeModal")},{id:"preferences",label:"Opções · F2",action:Uu.open}]};if(i==="ready")return{eyebrow:"Operação 1 de "+A.cfg.ops+"   /   "+Ri(A.cfg.duration)+" cada",title:A.cfg.classic?"Pronto, comandante?":A.cfg.landscape==="serra"?"Conquiste a serra":A.cfg.landscape==="delta"?"Conquiste o delta":"Conquiste o vale",description:"Some mais prestígio que Âmbar e Índigo até o fim da última operação. O relógio só começa quando você confirmar.",cards:A.cfg.classic?[]:[{title:"Sua primeira equipe",description:"Compare três destinos com "+kt("c")+". Selecione um sinal, use "+kt("t")+" e experimente trocar alguém. Um resultado parcial mantém o local aberto. Só uma obra será concluída. Confira quem se beneficia antes de enviá-los."},{title:"Influência · +"+Xc+" pontos por região",description:"Domine pelo menos dois locais e supere cada rival na região até o intervalo. Escolha uma obra e prepare a mudança de acampamento para alcançar o grande objetivo."}],footer:A.cfg.daily?"Expedição diária · influência em "+qr[A.initialSeed%3]+" vale o dobro.":Ws[A.cfg.leader??"league"][1],actions:[{id:"begin",label:"Começar a operação",action:()=>fn("begin")}]};if(i==="confirm")return{eyebrow:"Liga do Horizonte",title:"Reiniciar a campanha?",description:A.scripted?"Voltar ao menu encerra o prólogo.":"Sua campanha ficará salva neste navegador. Uma nova campanha substituirá esse salvamento.",actions:[{id:"closeModal",label:"Continuar jogando",action:()=>fn("closeModal")},{id:"restartYes",label:"Reiniciar",action:()=>fn("restartYes")}]}}};xn.effects=Bs;xn.paused=()=>nn||!!tn;var Ai=new ka(dt("toasts"),Bs.timeline,()=>ds?.invalidate(),3,i=>{if(yt||Ie.legend||Ie.profile!==null||dt("side").classList.contains("open"))return!1;let e=dt("mapwrap").getBoundingClientRect();return i.top>=e.top+8&&i.bottom<=e.bottom-16}),Rc=new ka(dt("notice"),Bs.timeline,()=>ds?.invalidate(),1),Ey=xn.dispose;xn.dispose=()=>{Ey?.(),Ai.dispose(),Rc.dispose(),Uu.dispose(),Wn.dispose()};var Ou=new Mc(it,()=>ds?.invalidateUI());xn.widgets=()=>Ou.items();window.addEventListener("scroll",zs,!0);document.addEventListener("focusin",i=>{if(tn||!A||!(i.target instanceof HTMLElement)||!i.target.matches(":focus-visible"))return;let e=cm(i.target);if(e){let t=i.target.getBoundingClientRect();tm(e,t.left,t.bottom)}});document.addEventListener("focusout",zs);var Uu=Th(Lt,Wn,Ti,()=>{document.body.classList.remove("tutorial"),dt("coach").hidden=!0,im()},()=>!!A&&!A.scripted&&!Nr&&["play","checkpoint"].includes(A.phase)&&tn!=="intro",()=>{if(!A||A.scripted)return;let i=A.cfg;return{seed:String(A.initialSeed),route:i.daily?"daily":i.classic?"classic":i.leader??"league",cfg:{300:"standard",600:"long",900:"stress"}[i.duration]??"quick",geography:i.landscape??"vale",focus:i.focus??"normal",pace:i.pace,ai:i.ai}},Bc,{bindings:[["p","Pausa"],["r","Destino"],["b","Caderno de campo"],["t","Equipe"],["q","Anterior"],["e","Próximo"],["m","Acampar"],["c","Comparar"],["v","Camadas"]],sound:"send"});Wa();var ds=Fp(xn,{onFrame:by,suspended(i){Wn.suspend(i),i&&Ti()},resetClock:()=>{Ga=performance.now()}});
