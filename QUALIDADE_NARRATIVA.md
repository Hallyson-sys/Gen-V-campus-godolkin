# Diretrizes da V1.3.2

A revisão atualiza o tratamento de romance do capítulo VI. As referências a resumos afetivos nas versões anteriores ficam como histórico.

- O compromisso firmado na gala abre a possibilidade de um encontro. Pontos de afinidade e interesse sozinhos nunca estabelecem reciprocidade.
- Dar voz aos dois personagens. Um convite, um gesto, uma resposta e o que os dois fazem depois precisam formar uma cena completa. O beijo pode ser aceito ou recusado sem mudar a recompensa do encontro.
- Respeitar a persuasão tátil de Maya, as luvas, o limite estabelecido no jardim e as consequências do uso da mutação nas duas reuniões.
- O protagonista e os colegas só podem agir com base no que presenciaram, no que ouviram ou no que leram. O jogador viu os pós-créditos. O grupo ainda precisa encontrar a própria prova.
- Uma lembrança recuperada, um relato e um documento têm pesos distintos. Conferir os três históricos de investigação no fim do VI e manter as opções de observar de fora ou participar dos Ecos.
- Uma amizade ferida pode coexistir com carinho. Nenhuma resposta do protagonista resolve automaticamente as divergências entre os colegas.

---

# Bíblia de qualidade — Temporada I

## Escrita e continuidade
- Narrar em segunda pessoa. Nunca explicar a mecânica ou a condição de uma escolha dentro da história. Feedback numérico pertence à interface.
- Separar falas de ações: `speech` deve ser uma frase natural que a personagem jogável realmente diz; `label` identifica a escolha. Não transformar rótulos de ação em fala. A fala deve aparecer no contexto em que foi proferida, antes da resposta de quem ouviu.
- Toda sequência relevante precisa de abertura, desenvolvimento, reação e encerramento; mudanças de dia, horário e lugar precisam ser preparadas. Não reutilizar falas de inscrição em competição, ou comentários da avaliação de terça na apresentação de sexta.
- Dormitórios: reservar espaço para assuntos cotidianos, projetos, família e inseguranças, com aproximadamente cinco escolhas por rota quando a abertura pedir convivência. Manter alternativa para dormitório individual.
- Investigação: descoberta, debate, decisão, deslocamento, conversa e consequência. Registrar fatos e hipóteses separadamente; evitar que apenas Maya entregue pistas nos encerramentos.
- Personagens possuem objetivos, limites, humor e opiniões próprias. Não atribuir a um NPC conhecimentos que não recebeu. Atividades sociais e romances opcionais não são a mesma coisa: preservar separação das escolhas, amizade e autonomia, sem obrigar reciprocidade.

## Elenco e arcos de longo prazo
Matteo e Zoe acreditam inicialmente nas oportunidades da Vought, sem que isso os torne automaticamente antagonistas. Zoe valoriza sua autonomia e seu trabalho; Matteo valoriza ambição e reconhecimento, mas ambos têm limites. Clara mantém ressalvas por seu histórico com Matteo; Luka questiona as posições dele. Maya e Otávio têm opiniões e objetivos próprios. As aproximações são graduais e não apagam conflitos. Capítulos III–V devem criar situações compartilhadas e contradições institucionais; o Capítulo VI, com lacunas de memória, deve aprofundar a cooperação necessária. A eventual posição de Matteo e Zoe ao lado de Maya em questões do final da temporada permanece planejada, não implementada. Preservar a responsabilidade de Sloane, a influência de Caldwell, a história de Nicolas e o segredo de Otávio, sem revelar prematuramente.

## Mecânicas e interface
- Onze mutações, cinco níveis, descrição e categoria por habilidade. Níveis III–V são planejamento, não habilidades já jogáveis. A evolução depende de XP, domínio e acontecimentos. Treinamento complementar tem exercícios próprios, ganhos reais e alternativa acessível; respeitar limite de atividades.
- Afinidade gradual. Selecionar equipe concede +1 por colega na entrada; evitar duplicar a mesma recompensa no diálogo subsequente. Respostas específicas do celular podem conceder +1 uma única vez por ID de mensagem. Respostas antigas não recebem bônus retroativo.
- Grupo: uma mensagem por remetente; IDs únicos, preservar respostas e leitura de saves antigos. Avisos institucionais separados. Não repetir mensagens em renderizações.
- Interface compacta, legível, preto/dourado/vermelho, sem trilha sonora. Dossiês paginados e por abas. Notificações fora da narração.
- Reações em Cadeia: descrever a escolha real, ocultar consequências futuras e preservar cadeias em aberto entre capítulos.

## Checklist de lançamento
1. Conferir IDs e destinos, arquivos story.js e story.json equivalentes, metadados e cache.
2. Simular as rotas de alojamento, mutação e equipe; verificar recursos, treino, ranking reservado #6, resultados, cadeias e retorno dos hubs.
3. Verificar saves antigos, IDs de mensagens, recompensas únicas e continuidade da retrospectiva. Não alterar decisões já registradas.
4. Revisar falas e narrações no contexto de origem e destino, sem duplicar texto entre etapas. Testar escolhas de amizade e rotas opcionais sem forçar interesse.
5. Testar no navegador móvel e cronometrar jogatinas; não declarar duração nem ausência de bugs sem validação real.


## Continuidade dentro de uma conversa (V0.20.1)

- Uma mudança de assunto deve nascer da fala anterior ou de um acontecimento visível; não reiniciar o cenário a cada escolha.
- Em grupo, os NPCs presentes participam uns dos outros, com reações específicas à resposta do jogador. Não fazer uma fila de monólogos individuais.
- As duas ramificações devem preparar a mesma próxima cena de forma coerente, inclusive em saves retomados no meio da conversa.
- Nos dormitórios individuais, apresentar cada chegada e manter a presença dos colegas que já entraram na conversa.
- Antes de publicar, ler caminhos completos em sequência, incluindo falas do jogador, respostas e transições; não apenas revisar cenas isoladas.


## Continuidade semântica (V0.20.2)

- Se um personagem mostra ou menciona um objeto (cartaz, livro, mensagem, roteiro), a cena seguinte precisa mostrar seu conteúdo ou reagir a ele antes de mudar de assunto.
- Cada escolha de conversa deve receber resposta sobre o assunto específico, seguida de participação natural dos colegas. Evitar repetir a chegada, a pergunta ou o acontecimento que já ocorreu na ramificação anterior.
- Em convergências, verificar as duas entradas: o objeto, pergunta e situação que chegam precisam ser compatíveis com o texto compartilhado; não depender de um detalhe exclusivo de outra escolha.
- Ler cada sequência como uma única conversa, incluindo a fala escolhida, a reação, a cena seguinte e o fechamento.

## Respostas contextualizadas (V0.20.3)

- Responder diretamente ao que foi perguntado antes de introduzir nomes ou informações novas. Construir as perguntas seguintes a partir da resposta, sem presumir conhecimento que ainda não foi apresentado.
- Em momentos de vulnerabilidade, respeitar a voz e as emoções dos personagens; a preocupação dos amigos deve aparecer de forma natural, sem falas meramente expositivas.

## Aproximações e conversas individuais (V0.20.4)

- Toda escolha de conversa precisa de fala contextualizada do jogador e reação falada do NPC, não apenas resumo de intenção ou reação.
- Diferenciar elogios e convites de convivência; respeitar os limites do personagem e desenvolver o assunto antes do encerramento.


## Competições — V0.20.5
Cada rodada deve apresentar o contexto, mostrar o resultado da ação escolhida, reações dos colegas e participação das outras equipes antes de avançar. Separar a avaliação de um incidente real dentro da ficção. Consequências pessoais e institucionais devem continuar após a prova; não reduzir a cena a um aviso ou placar.

## Encerramento e continuidade entre capítulos
- Congelar as retrospectivas no final de cada capítulo, incluindo ranking, vínculos, progressão, decisões e resultados da competição. Não recalcular notas históricas usando o ranking atual.
- Mostrar repercussões de acontecimentos importantes por meio de conversas contextualizadas, notícias e mensagens individuais. Preservar divergências entre os seis colegas, sem impor amizade.
- Saves concluídos não voltam a cenas novas automaticamente; nunca conceder escolhas ou pontos retroativamente.


## V1.0.0 — Capítulo III e continuidade

- Aplicar escolhas de Potência, Controle, Intelecto, Carisma e Vigor, os sete arquétipos e características/histórico sem impedir a conclusão por uma combinação diferente.
- Augusto Valença (Inferno), pai de Matteo, é um super veterano da Vought que nunca integrou os Sete. O vínculo deve mostrar admiração, ambição e pressão, não uma caricatura. A aparição promocional do Profundo antecede participações futuras dos heróis.
- Os doze arcos atravessam a temporada; não resolver Clara/Matteo, Maya/Caldwell, Otávio/Sloane ou Nicolas no capítulo III. A fotografia e as escolhas já vividas podem retornar no arco das memórias.
- Conquistas não concedem XP/afinidade e são separadas das cadeias. Ocultar nome e critério de conquistas secretas até desbloqueio, e informações de capítulos não publicados. Exportação inclui coleção, migração usa evidências existentes.
- Congelar a retrospectiva antes de avançar; não recalcular resultados históricos. O ponto de atributo de III deve ser gasto apenas uma vez. Preservar os saves anteriores e testar escolhas condicionais, hubs e mensagens.

### V1.0.1 — Vínculos afetivos e convivência
- Afinidade e Romance são variáveis independentes. Romance registra somente o interesse optativo do protagonista; reciprocidade, convites e status são distintos. Um gesto amistoso não cria interesse automaticamente, e nenhuma pontuação representa consentimento.
- Opções de interesse em conversas cotidianas devem ser claramente identificadas, ter uma alternativa de amizade e responder ao assunto em curso, com diálogo específico e encerramento contextualizado. Não transformar cenas inteiras em simples notificações de pontos.
- Convites possuem resposta própria e alternativas respeitosas de atividade em grupo ou recusa; evitar o mesmo texto para todos os estudantes. Preservar o histórico, não premiar repetição, não inventar retroativamente acontecimentos.
- Continuidade a partir do capítulo IV: manter as métricas, expandir as escolhas contextuais e respeitar a autonomia dos personagens, sem converter pontos em relacionamento automático.

### V1.0.2 — Continuidade das interações
- Cada diálogo em atividade, festival, convite e desfecho precisa responder ao contexto concreto, sem reaproveitar respostas de outro local. Quando houver convite anterior, retomar o compromisso e avançar a conversa.
- Interesse optativo e afinidade seguem independentes; uma confirmação explícita pode conceder um ponto único, sem converter uma amizade ou um convite em compromisso. Respostas respeitam a abertura e a preferência registradas.
- Usar segunda pessoa para o personagem jogável; manter referências a protagonistas de contos ou filmes quando pertinentes.


### V1.1.0 — Continuidade de IV
- Retomar convites e compromissos anteriores conforme o histórico; não pressupor convite aceito ou presença em evento não visitado. Registrar interesse optativo separado da afinidade e da reciprocidade; não converter números em consentimento. Preservar caminhos de amizade e escolhas de recusa.
- Vínculos entre NPCs devem existir independentemente do personagem jogável: Matteo e Zoe demonstram companheirismo, carinho e divergências sem transformar cada interação em conflito.
- Beatriz: acidente em II, recuperação em III, queda na Zona de Corte, convocação, ausência e transferência informada em IV. Zoe continua preocupada. Não confirmar paradeiro ou ligação clandestina antes das revelações planejadas. Distinguir evidência, depoimento e hipótese.
- As aparições dos Sete têm função narrativa e não resolvem a investigação. Gala em etapas, conversas específicas por mesa e escolhas comerciais com efeitos persistentes.
- Preservar as 1.256 cenas anteriores; congelar resultados por capítulo, não reconstruir valores ausentes, impedir ganhos duplicados e ocultar conquistas futuras. Usar os cinco atributos, sete arquétipos e demais características em oportunidades distintas sem impedir a conclusão do capítulo.

## Identificação de atividades (V1.1.1)
- Nos menus de tempo livre, identificar os participantes principais de cada atividade no formato `Título · Personagem(ns)`, sem antecipar acontecimentos. Atividades de descanso e encerramento não precisam de nomes. Ao renomear escolhas existentes, preservar `legacyLabels` para compatibilidade do histórico.

## V1.1.2 — Linhas do tempo e reinício de capítulo
- Registrar uma cópia completa e independente ao entrar em cada capítulo publicado; não substituir a cópia inicial durante o capítulo. Não reconstruir estados ausentes a partir de estimativas.
- Reiniciar restaura ficha, recursos, vínculos, histórico, cadeias, ranking, agenda, mensagens, evidências e resultados anteriores; descarta decisões e checkpoints posteriores. A coleção de conquistas e a galeria de finais continuam compartilhadas. Exigir confirmação e oferecer backup em slot vazio ou exportação.
- Verificar integridade do checkpoint e continuidade do histórico, preservar checkpoints anteriores, não sobrescrever slots ocupados. Testar reinício, repetição de escolhas, reentrada, importação legada e falha de armazenamento.

## V1.1.3 — Respostas em cena
- Quando uma escolha inicia uma conversa, o resultado deve incluir a fala concreta do NPC, com conteúdo específico que responde ao assunto. Não resumir a conversa como substituição do diálogo.
- Nos períodos livres e na gala, introduções, ramificações e despedidas devem manter a participação dos personagens presentes. Descanso individual e menus podem permanecer narrativos.
- Preservar identificadores, rótulos históricos, requisitos, efeitos e destinos nas correções de texto.


### Distribuição das atividades (V1.1.4)
Revisar a distribuição de encontros por personagem e por dia; oferecer alternativas distintas sem reutilizar diálogos nem atribuir conclusão a compromissos diferentes. Manter identificação “atividade · personagem”.


### Consequências pessoais (V1.1.5)
Após cenas de NPCs sozinhos, considerar conversas contextualizadas com o jogador; desenvolver as preocupações dos personagens, preservar a incerteza e evitar antecipar revelações.


### Conflitos entre amigos (V1.1.6)
Discordâncias entre NPCs devem possuir motivos reconhecíveis, falas individuais e reações dos demais presentes. Uma interrupção ou mudança de assunto não equivale a reconciliação. Preservar a continuidade do conflito em cenas seguintes sem transformar todos os participantes em antagonistas.


### V1.1.7 — Definição de vínculos
Contextualizar a decisão com uma conversa de amizade, separar interesse de reciprocidade e preservar caminhos de amizade e adiamento. Apresentar mudanças afetivas como desfechos narrativos não imersivos, sem trocar pontos ou consentimento por recompensas automáticas.


## V1.1.8 — Voz narrativa
Separar linguagem de interface da fala dos personagens. Uma hipótese deve ser discutida com perguntas e observações concretas, não com rótulos de classificação. Nas conversas, mostrar as respostas em vez de resumir o que foi dito. Encerrar capítulos com ações e consequências observáveis. Revisar exercícios opcionais e obrigatórios separadamente; manter a fala do jogador distinta do rótulo histórico. A triagem automática não substitui a leitura de percursos completos.


## V1.1.9 — Vínculos e memória
- Afinidades entre NPCs: acontecimentos visitados no prólogo e capítulos I–IV produzem deltas de afinidade nas duas direções; preservar alterações direcionais anteriores. Calcular uma vez por cena visitada, sem acumular por abrir fichas; reiniciar capítulo restaura as visitas anteriores.
- Confiança, respeito, rivalidade e proximidade variam conforme escolhas contextualizadas. Registrar deltas no histórico e exibir a última alteração registrada; não reatribuir pontos do jogador retroativamente. Afinidade e Romance mantêm o balanceamento anterior.
- Memórias descrevem acontecimentos vividos, não rótulos de botões. Recuperar registros antigos por identificador e rótulo histórico; não inferir reciprocidade, segredos ou cenas não vividas. Descobertas mostram atividades visitadas e fatos conhecidos, sem prometer desbloqueios não implementados.
- Menu abre sem renderizar novamente a tela atual; cadeias expansíveis no próprio cartão. Status da ficha acompanha compromisso confirmado.
- Revisar o contexto das primeiras escolhas de interesse sem acelerar o vínculo; manter consequências, alternativas de amizade e autonomia.

## V1.2.0 — Família, autonomia e consequências
- Dar ao personagem jogável história própria conforme sua origem, sem contradizer as lembranças já estabelecidas; reconhecer ranking, evolução da mutação e oportunidades profissionais anteriores.
- Não esconder a revelação central do passado de Otávio em atividade opcional. Reservar detalhes adicionais para conversas condicionadas à confiança.
- Preservar a mutação sobrenatural tátil de Maya e o papel das luvas. A interferência sem consentimento gera conflitos, sem apresentar a atitude como solução recomendada; as consequências da revelação dependem das pessoas informadas.
- NPCs podem discordar de amigos próximos e escolher a própria companhia. Registrar variações de vínculo de acordo com acontecimentos e escolhas efetivas; não presumir reconciliação após pedidos de desculpas.
- Variar assuntos e combinações de NPCs nos períodos livres. Fazer perguntas receberem respostas específicas; usar falas contextualizadas em vez de substituir conversas por resumos de sistema.
- Registrar fotos e lembranças apenas quando sustentadas pelo histórico; distinguir participantes de uma festa de pessoas que posaram para o registro. Não antecipar o destino dos desaparecidos ou o conteúdo de capítulos ainda bloqueados.
- Vínculos afetivos: registrar reciprocidade, preservar amizade, recusa e autonomia; usar desfechos não imersivos. Não transformar pontuação em consentimento automático.
- Encerrar a festa com compromissos concretos e pós-créditos com o nome escolhido pelo jogador. Preservar os resultados históricos dos capítulos anteriores.
- Validação por grafo, simulações do motor e revisão direcionada não substitui leitura manual integral nem teste no Safari/Render.

## V1.2.1 — Reencontros familiares
- Nomes fictícios de mãe, pai e, quando a origem exigir, responsável: personalização no início do Capítulo V; usar os nomes nos cabeçalhos de fala e preservar no save e na restauração. Não exigir informação pessoal real.
- Uma visita familiar começa pelo reencontro e pela convivência: saudade, perguntas espontâneas, humor e gestos familiares. Ranking, contratos e divergências surgem depois, quando houver contexto, e não como leitura de uma ficha.
- Diferenciar as seis origens inclusive nas respostas, passeios e despedidas; preservar a visita do responsável na origem confidencial.

## V1.2.2 — Turnos familiares
- Comentários dinâmicos de ranking e propostas não devem se acumular após uma pergunta sem resposta. Separar os assuntos e permitir respostas antes da próxima escolha.
- Apresentações familiares devem reconhecer vínculos já confirmados, sem presumir reciprocidade a partir de pontos de interesse; manter uma alternativa de amizade.

## V1.2.3 — Apresentações em diálogo
- Mostrar a apresentação na própria fala do personagem jogável (bloco VOCÊ), seguida de respostas dos presentes. Não narrar que uma fala inclui uma referência ou que um vínculo foi reconhecido. Usar gestos observáveis em vez de explicar o significado da reação. Aplicar às quatro variantes de compromisso e à alternativa de amizade.

- Continuidade temporal: desde a chegada a Godolkin até a Semana das Famílias, não presumir visitas à casa; referências a conversas familiares nesse intervalo devem respeitar o contato por telefone.

## V1.2.5 — Continuidade das apresentações
- Retomar acontecimentos recentes com diálogos específicos da personalidade e interesses de cada estudante; permitir uma resposta antes de mudar de assunto. Não inventar visitas à casa durante a estadia na universidade.

## V1.2.6 — Continuidade recíproca das visitas
- Retomar as notícias compartilhadas por telefone também pelos familiares dos NPCs. Dar espaço para resposta do personagem jogável e humor específico do interlocutor. Não inventar parentesco de visitantes ainda não identificado. Preservar o vínculo e a alternativa de amizade.

### V1.2.7 — Falas em vez de relato indireto
Quando o personagem jogável responde, explica ou relata um acontecimento relevante, escrever a fala real em uma linha `VOCÊ: — ...` (bloco azul), ou utilizar a fala da escolha quando ela efetivamente responde à pergunta. Não substituir com “você relata”, “você explica” ou “você concorda”. Se o jogador tiver escolhido apenas uma ação, a cena seguinte deve mostrar o diálogo correspondente. Responder perguntas relevantes antes de mudar de assunto, sem inventar decisões opcionais.

## V1.2.8 — Contexto antes das confidências
- Reencontros difíceis começam com cumprimento, hesitação e assunto que justifica a conversa; não iniciar diretamente por uma revelação.
- O desabafo deve nascer de algo observado na cena, com espaço para escuta e respostas reais dos presentes.
- Momentos de apoio desenvolvem os dois lados da amizade e respeitam a possibilidade de adiar a conversa.
- Separar as recompensas da narração. Os vínculos confirmados são reconhecidos no contexto social, com escolhas próprias e desfechos afetivos não imersivos; não exigir nova confirmação do relacionamento.
- Decisões importantes: grupos recolhidos inicialmente, expansão no próprio cartão, sem rolagem interna.

## V1.3.0 — Horas perdidas
- As lacunas de memória são eventos ficcionais da narrativa: não apagar dados do save, conquistas ou histórico real do jogador. Fragmentos devem ser desbloqueados por acontecimentos visitados e não por cliques na interface do Diário.
- A descoberta sobre Clara deve reconhecer as três rotas de revelação do Capítulo V e a alternativa de silêncio. Luka só pode falar de algo que conhecia ou acabou de ouvir. Se Clara não foi informada antes, ela também questiona o silêncio do personagem jogável, com repercussões de confiança; não confundir essa reação com a rota na qual ela já conhecia o ocorrido.
- Dar contexto ao passado de Otávio, permitir a decisão de acompanhar ou não sua conversa com Sloane, manter o acidente como acontecimento real e não tratar lembranças incompletas como prova de todos os detalhes.
- Diferenciar o primeiro confronto com Maya do posterior à recuperação parcial. Não equiparar compreensão a perdão. Clara e Maya podem ficar afastadas das reuniões sem desaparecer do campus. Mostrar divergências, motivos e próximos passos de cada integrante.
- Manter a recuperação sobrenatural não operacional e voluntária; a alternativa de não participar preserva a narrativa principal. As memórias não substituem a confirmação documental dos fatos do F-01.
- Preservar vínculos confirmados, alternativas de amizade, apoio individual, autonomia e desfechos afetivos não imersivos. Não pedir outra confirmação automática do relacionamento.
- O teste do motor não substitui uma leitura manual de todas as ramificações ou a validação em Safari/Render.

## V1.3.1 — Clareza e consequência
- Situar encontros cotidianos antes da ruptura. Depois dela, respeitar afastamentos e conflitos, sem voltar à normalidade automaticamente.
- Revelações com reação individual, respostas concretas, responsabilidade e consequências; não antecipar segredos reservados.
- Investigações distinguem o que foi comprovado, o que se suspeita e o que ainda falta descobrir.
- Memórias dramatizam acontecimentos e suas consequências, sem confundir lembrança com prova documental.
