# Gen V · Campus Godolkin — V1.3.2

## Como jogar

Extraia o ZIP e mantenha os arquivos juntos na raiz. Abra `index.html` ou use o mesmo endereço onde já joga. A campanha inclui o prólogo e os capítulos I a VI. A abertura do VII está disponível como prévia.

Exporte uma cópia da partida antes de trocar a versão. Os saves do navegador dependem do endereço e do dispositivo. Ao mudar de endereço, use a importação do JSON. A versão mantém a chave dos slots anteriores.

## Capítulo VI · Horas perdidas

- As atividades com os colegas acontecem antes da primeira lacuna. Quem já passou da nova terça-feira em uma partida anterior ainda pode treinar e descansar no intervalo antigo.
- Na quinta, em **Um intervalo só nosso**, escolha alguém para conversar. O encontro a sós depois da aula pode ser com o par confirmado na gala, mesmo que o intervalo tenha sido com outra pessoa. Também dá para ir direto ao encontro. O beijo é opcional e não rende pontos extras.
- Na sexta depois da discussão, confira a mensagem do seu par para conversar sobre o que mudou. O contato não apaga a reação de Clara nem desfaz a ruptura.
- O Arquivo F-01 reúne documentos, imagens, depoimentos e perguntas à medida que as pistas aparecem. O próximo passo escolhido no sábado orienta a prévia.
- Para rever o VI, exporte o save e use **Capítulos → Recomeçar capítulo** se houver um checkpoint. Essa opção volta ao início do VI e substitui o progresso posterior do slot ativo. Quando houver um slot livre, a confirmação oferece salvar uma cópia.

## Capítulo VII · O sexto nome

Depois de concluir o VI, escolha **Jogar a prévia do capítulo VII** no resumo ou abra **Capítulos → 07**. Uma partida já concluída na V1.3.1 dá acesso direto. O primeiro trecho acompanha as consequências da separação do grupo e a investigação de uma pista do observatório.

A prévia permite voltar uma cena e experimentar respostas diferentes. Suas escolhas duram apenas durante a prévia. Sair ou recarregar devolve o acesso à partida principal, que permanece no fim do VI. O restante do VII continua em produção.

As notas de versões anteriores descrevem lançamentos históricos. As orientações acima valem para esta edição.

---

# GEN V: Campus Godolkin — V1.1.6

Correção de diálogos nos períodos livres e na gala. Consulte o histórico de alterações abaixo.

## Histórico da V1.1.2

## Recomeçar capítulo

- Menu Capítulos: botão de reinício no prólogo e capítulos I–IV já iniciados quando existe um checkpoint inicial íntegro e compatível com o histórico. Capítulos futuros ou não iniciados permanecem sem botão. No menu durante a história, o atalho reinicia o capítulo atual.
- A confirmação restaura a cópia completa do início no slot ativo, inclusive ficha, atributos, recursos, ranking, vínculos, mensagens, evidências, agenda, histórico, retrospectivas e cadeias. O progresso posterior e seus checkpoints são descartados. Os pontos anteriores são preservados. Conquistas compartilhadas e galeria de finais permanecem.
- Antes do reinício, exporte um JSON ou escolha um slot vazio para guardar uma cópia da partida. A ação pede confirmação; não sobrescreve outro slot ocupado, nem reinicia se a gravação falhar. Saves sem checkpoint inicial não são reconstruídos artificialmente.
- Os checkpoints já existentes são reaproveitados; novos capítulos publicados terão captura inicial quando o motor registrar a entrada. A revisita de atos em outro slot também preserva os checkpoints anteriores disponíveis.
- Armazenamento local compactado sem perda usando deduplicação de estruturas JSON e Pako (licença incluída no game.js). Saves antigos em JSON continuam legíveis; exportação/importação continuam em JSON normal. A versão antiga do motor não lê o novo formato interno: exporte antes de voltar a uma versão anterior. A chave do slot não mudou. O jogo avisa se não conseguir gravar.
- Validação: percurso de 539 transições gerado na V1.1.1 até o fim de IV, 27 checkpoints; restauração dos cinco inícios, comparação dos dados restaurados, cópia em slot vazio, cancelamento, slot ocupado/inválido, falhas simuladas de gravação, retomada de ato, oito transições após reiniciar IV e novo reinício. O save completo de teste caiu de aproximadamente 9,3 milhões para 308 mil caracteres de armazenamento (cerca de 97% de redução no exemplo). A jogatina completa após restauração não foi concluída no teste; Safari/Render e desempenho real ainda não validados. As 1.769 cenas e o elenco permanecem idênticos; sem mudanças narrativas ou de música.

---

# GEN V: Campus Godolkin — V1.1.0

## Capítulo IV — A imagem perfeita

Versão completa sobre a V1.0.2. Exporte o save antes de substituir os arquivos da raiz no GitHub/Render. Abra `index.html` no navegador. Ao concluir III, escolha Iniciar Capítulo IV. A chave de armazenamento anterior e todas as 1.256 cenas anteriores foram preservadas.

- 513 novas cenas e ramificações, 1.769 no total; oito atos nas semanas 5 e 6. Três alojamentos, cinco momentos de escolha em cada abertura.
- Semana dos Patrocinadores, três propostas preliminares com negociação ou recusa, entrevistas e participação especial de Trem-Bala. A gala inclui preparativos, entrada, recepção, jantar, breve aparição de Capitão Pátria, campanha, convivência e encerramento.
- Beatriz: convocação, queda para a posição #100, ausência, pertences retirados do dormitório compartilhado com Zoe e registro oficial de transferência. O destino real não é revelado. Elias Monroe e novas evidências de avaliação confidencial de Nicolas. Rank #6 permanece reservado.
- Continuidade de Clara e Matteo, pressão de Augusto, autonomia criativa de Zoe, amizade de Luka e Otávio, acompanhamento de Maya. Matteo e Zoe têm momentos cotidianos de carinho e apoio como casal.
- Quatro atividades retomam os convites de III conforme o histórico, também acessíveis a quem não recebeu convite. São atividades em ambientes públicos. 31 escolhas opcionais de registro de interesse (+1 a +3 Romance); bônus de +4 condicionado a compromisso anterior confirmado e realizado. Afinidade independente, sem relacionamento automático. Registro opcional de compromisso mútuo quando há abertura anterior e condições narrativas; sem cenas imersivas de intimidade com o personagem jogável.
- 107 escolhas com requisitos de atributo, arquétipo, característica, origem ou motivação, além de rotas por mutação. Exercícios para as onze mutações, com progressão até o Nível II. Preservação do ponto de atributo concedido em III.
- Agenda e compromissos, mensagens e feed, nove conquistas novas (25 disponíveis), filtros IV–X com proteção de capítulos futuros, Reações em Cadeia, Arquivo F-01 e retrospectiva congelada de IV. III registra Romance final e variação quando o valor inicial está disponível, sem inventar dados de saves antigos. Sem trilha sonora nova.

### Validação

132 percursos simulados no motor JavaScript com DOM e armazenamento simulados, iniciados em estados de conclusão de III: 11 mutações × 3 alojamentos × 4 perfis de teste. Todos chegaram a IV concluído (101–156 transições). Ranking com 100 posições únicas, #6 reservado e transferência de Beatriz, limites de atividades, retrospectivas II/III/IV, leitura do save gravado, agenda, investigação, IDs de mensagens e ocultação de conquistas futuras conferidos. As 513 novas cenas são alcançáveis no grafo estático; todos os destinos existem. Sintaxe JavaScript e equivalência dos arquivos de história conferidas. Não houve teste manual no Safari, Render ou com o save pessoal do jogador. Duração de 50–60 minutos permanece meta não validada.

---

# Histórico — V1.0.0

## Capítulo III — Fora dos holofotes

Versão jogável sobre a V0.20.6. Abra `index.html` em um navegador ou publique os arquivos da raiz no seu serviço estático. Exporte seu save antes da atualização. A chave original do armazenamento local e os IDs das 859 cenas anteriores permanecem preservados. Ao concluir o Capítulo II, escolha **Iniciar Capítulo III**. O menu Capítulos libera III e mantém IV–X bloqueados.

- 375 novas cenas e ramificações, 1.234 cenas no total; oito atos nas semanas 3 e 4.
- Cinco escolhas em cada abertura dos dormitórios. Conversas encadeadas, nove atividades pessoais e festival com seis locais.
- Investigação deliberada de Nicolas: perguntas a Eleanor, veteranos e secretaria, revisão de datas, visita autorizada à exposição histórica e reação da administração. Não revela o paradeiro nem o propósito completo do F-01.
- Arcos dos seis colegas: legado de Augusto Valença (Inferno), passado de Clara e Matteo, fotografias de Zoe, inseguranças de Luka, influência institucional sobre Maya, mostra e conflito de Otávio. A reportagem varia conforme a trajetória pública. Participação promocional fictícia do Profundo.
- 13 escolhas de aproximação afetiva, com respostas condicionais e convites de convivência; amizade permanece independente, sem namoro automático.
- 45 escolhas especiais condicionadas a atributos, arquétipos, características ou histórico. Os cinco atributos e os sete arquétipos têm opções próprias; um ponto de atributo disponível ao concluir III, limite de quatro por atributo.
- Aulas e treinamentos complementares das onze mutações, XP/domínio, Nível II e progressão preservados. Níveis III–V ainda bloqueados.
- Conquistas: 16 entradas disponíveis, filtros por capítulo, conquistas secretas e capítulos futuros sem detalhes. Coleção compartilhada no armazenamento local, exportada com o save. Recuperação a partir de flags/histórico verificáveis.
- Novas mensagens e posts, agenda, registro de investigação, Reações em Cadeia, ranking reservado #6 e retrospectiva congelada de III. Promessa a Otávio reconhecida conforme o histórico. Nenhuma trilha sonora adicionada.

## Verificação desta edição

Foram simulados 132 percursos do Capítulo III no motor JavaScript, incluindo 11 mutações, 3 alojamentos e 4 estratégias de escolha. Os caminhos medidos incluíram 118–125 escolhas/transições. Validados: destinos, sincronização de story.js e story.json, 859 cenas anteriores idênticas, ranking de 100 posições com #6 reservado, limite de atividades, retrospectiva anterior e nova congeladas, mensagens sem IDs duplicados e catálogo com capítulos futuros bloqueados. Estes testes não cobrem todas as combinações possíveis de escolhas nem substituem uma jogatina manual. A meta de 45–50 minutos e o visual no Safari/iPhone/Render permanecem a validar.

## Limites e continuidade

O Capítulo III é jogável; IV–X permanecem apenas planejados. O suspense da ala de pesquisa foi adaptado para acesso autorizado à exposição e consulta pública. Ações e manifestações são fictícias, sem gore explícito. As aproximações são apresentadas como possibilidades narrativas de convivência, com limites e reciprocidade, não como romance obrigatório. A V1.0.0 não representa o fim da temporada.

---

# V0.20.5 — Arena viva e incidente de Beatriz

- Cinco rodadas com cenas de resultado por ação, reações das quatro equipes e recortes das demais equipes. Notas dos adversários calculadas a partir da mesma base da classificação final.
- Falha de equipamento fictício da Vought, Beatriz ferida sem descrição gráfica, resgate com Dante, Matteo, Zoe e as onze mutações do jogador.
- Decisões posteriores, afinidade de Zoe e ranking preservados. Partidas já concluídas não são alteradas retroativamente.

# V0.20.4 — Diálogos nas aproximações do Capítulo II

- Oito ramificações de Clara, Luka, Maya e Otávio com fala contextualizada do jogador, respostas próprias e continuidade da atividade.
- Preservados os efeitos, condições e destinos de todas as escolhas.
- Partidas pausadas nas cenas de aproximação exibem a fala correspondente sem repetir recompensas.

# V0.20.3 — Ajustes na biblioteca e no corredor

- Eleanor responde à pergunta sobre a competição antes de mencionar Nicolas; Luka e Maya fazem perguntas contextualizadas.
- Luka demonstra preocupação com Maya antes de questionar a postura de Caldwell.
- Duas cenas revisadas, sem alterações em escolhas, efeitos, pistas ou identificadores.

# V0.20.2 — Continuidade de assunto nos dormitórios

- Revisão contextual das 45 cenas nas três rotas: respostas retomam a pergunta e objetos mencionados (cartaz, roteiro, marcador, mensagens). Mudanças de assunto só após desenvolver o anterior.
- Cinco escolhas por rota, IDs, falas do jogador, efeitos e condições preservados. Sem mudanças nas mecânicas.
- 96 caminhos estruturais verificados; leitura de cada par de ramificações e destino. Não substitui jogatina no navegador.

# V0.20.1 — Conversas conectadas

- Reescrita das três rotas de dormitório: cinco escolhas por rota, reações dos colegas e transições causais entre assuntos.
- Revisão do café, almoço compartilhado, encontros livres e passagens entre inscrições e aulas.
- IDs, destinos, efeitos e condições das escolhas preservados.

# V0.20.0 — Revisão estrutural do Capítulo II

- 717 cenas totais, 101 novas; 159 cenas anteriores do Capítulo II alteradas. Prólogo e Capítulo I intactos.
- Três aberturas de dormitório com cinco decisões cada; novos debates com Maya, investigação de Nicolas e almoço compartilhado com Clara, Luka, Maya, Otávio, Matteo e Zoe.
- Revisão das 22 demonstrações individuais na arena, conversas das equipes e transições; novas falas do jogador nas atividades e diálogos.
- Treino complementar: onze rotas, duas opções (30 XP / 5 domínio ou 22 XP / 6 domínio), além do limite original de atividades e requisitos de evolução. Níveis III–V continuam bloqueados.
- Interface de mutações com 55 descrições; celular repaginado, remetentes separados e afinidade contextual sem duplicação de resposta. Mantido ID c2_group para resposta anterior; c2_group_luka herda o estado de leitura anterior.
- +1 afinidade ao selecionar equipe para cada um de seus três colegas; +1 Zoe ao defender Beatriz. Não há ganhos retroativos para escolhas já realizadas.
- Progresso do Capítulo II agora segue marcos da história em vez da quantidade de cenas. Notificação de Nível II corrigida.
- Documento QUALIDADE_NARRATIVA.md inclui regras para próximos capítulos. Arquivos de saves e identificadores anteriores preservados.
- Testes: 132 percursos simulados (11 mutações × 4 equipes × 3 alojamentos), com treinamento complementar, conclusão e ranking de 100 posições; mensagens separadas, resposta anterior preservada, teste de clique de afinidade sem duplicação. Validação de sintaxe e destinos. Não substitui jogatina real em navegador móvel.

# V0.19.9 — Capítulo II: O preço de subir

- Continuação do Capítulo I, com menu de capítulos, retrospectiva separada e saves compatíveis com a estrutura anterior.
- Desafio de Ascensão: seis equipes de quatro, avaliação individual, desafio coletivo e cinco rodadas de simulação; resultados calculados e ranking semanal persistente.
- Onze mutações com Nível II, XP, domínio, ponto de especialização e escolha de direção. Habilidades avançadas ficam para capítulos futuros.
- Oito histórias pessoais, aproximações leves e opcionais separadas de amizade, três atividades livres e respostas condicionais. O romance não é compromisso nesta fase.
- Investigação em vários momentos: biblioteca, mural, entrevistas com veteranos, questionamento institucional e convite especializado. Fatos e hipóteses permanecem separados.
- Maya: primeiro indício de acompanhamento clínico e conflito de autonomia. Caldwell é o responsável pela pressão institucional e Sloane seu intermediário. A eventual participação de Maya nos acontecimentos posteriores será construída gradualmente, sem substituir a responsabilidade de Sloane pelas lacunas de memória nem o segredo anterior de Otávio. A revelação anteriormente planejada deverá distinguir as responsabilidades de cada um. Essas notas são para autores, não uma revelação na história jogável.
- Ação estilizada, sem ferimentos gráficos, sem trilha sonora. Preservar os 392 nós anteriores, mapa, design e convenções de narração.
- Meta de 45–50 min ainda não comprovada: a versão inicial do capítulo precisa de jogatina e eventual expansão. Não há garantia de ausência absoluta de bugs.

# V0.19.8 — Encerramento da primeira semana

- Capítulos: prólogo e I publicados; II–X bloqueados até publicação. Sem saltar etapas, preservando o save ativo.
- Retrospectiva em quatro abas, baseada nos dados da partida e checkpoints. Tempo ativo estimado apenas a partir desta versão; não é possível recuperar tempo anterior.
- Reação em Cadeia: textos condicionados às decisões reais, inclusive em saves anteriores; etapas futuras ocultas e sem duplicação.
- Notificações compactas com configuração de leitura respeitada.
- Oito novas mensagens contextuais de convivência, sem ganhos repetíveis.
- Metadado e cache atualizados; 392 cenas preservadas, nenhuma alteração no mapa, diálogos existentes ou trilha sonora.
- Para a próxima versão: publicar o capítulo II no registro CHAPTERS_198 apenas quando início e fim estiverem implementados, criar uma transição que mantenha o estado da temporada e atualizar a retrospectiva por capítulo.

# V0.19.7 — Conversas e aproximações graduais

- Quatro rotas pessoais ampliadas: Clara, Luka, Maya e Otávio. Cada uma possui dois assuntos opcionais antes de uma escolha afetiva sinalizada, reações condicionais e dois novos assuntos após a escolha. Amizade permanece uma alternativa completa.
- A escolha afetiva é opcional e não presume reciprocidade; o registro de interesse é independente da afinidade. Pode acrescentar 2 pontos uma vez no Capítulo I, mesmo com interesse sinalizado no prólogo. Registros anteriores são preservados; não há bônus retroativo.
- Mantidos os identificadores existentes, os limites de atividades e a chave de armazenamento. Sem novos capítulos, alterações ao mapa ou música.
- ZIP com arquivos na raiz, pronto para extração e publicação.

# V0.19.5 — Reação em Cadeia e flerte gradual

- Reação em Cadeia do Capítulo I agora usa descrições narrativas em estilo mais próximo ao efeito borboleta: cada etapa exibe um texto contextualizado, com teaser próprio, em vez de resumos genéricos.
- Conversas de tempo livre ganharam uma etapa intermediária: "Puxar mais assunto" não sinaliza romance por si só. O flerte virou uma escolha separada, marcada com selo próprio, com cena curta de reação e pontos de interesse romântico independentes.
- Ajuste visual no Diário de Consequências: o estado "Interesse sinalizado" agora aparece como selo compacto, sem deixar espaço vazio no bloco de afinidade.
- Compatível com saves da V0.19.4.

# V0.19.3 — Dossiês compactos

Lista paginada, fichas individuais com cinco abas, relações expansíveis, memórias paginadas, retorno ao ranking e integração com pessoas conhecidas no Capítulo I. Sem alterações de história, atributos ou formato de save.

# Gen V: Campus Godolkin — V0.19.0
## Capítulo I — Bem-vindo ao espetáculo

Abra `index.html` em um navegador ou publique os oito arquivos na raiz do repositório. Não crie uma pasta assets: as imagens ficam ao lado do CSS. O `index.php` permanece como entrada alternativa. Não há trilha sonora.

### Atualização de uma instalação existente
1. Na V0.18.2, exporte seu save JSON como cópia de segurança (Menu > Partidas e ajustes / Exportar Save).
2. Substitua os arquivos no mesmo repositório e publique novamente no Render. Não mude o domínio se quiser preservar o armazenamento local do navegador.
3. Abra a versão nova. Continue a partida; se estiver no fim do prólogo, use **Ver resultado do prólogo > Iniciar Capítulo I**. A versão não exige reiniciar a criação de personagem.
4. Caso o save não esteja disponível no navegador, use Importar save e escolha a cópia JSON. Não apague o armazenamento local antes de confirmar a importação.

### O que está disponível
- Prólogo preservado (159 cenas) + Capítulo I (213 cenas e ramificações), primeira semana em Godolkin.
- Seis aberturas condicionadas ao final já registrado, três alojamentos, onze avaliações de mutação.
- Aulas, novos estudantes, almoço em quatro rotas, programa de talentos, seis histórias pessoais, treinamento e descanso. Dois encontros livres na terça e um na sexta.
- Conversas com múltiplas escolhas, respostas específicas, aproximação afetiva opcional sem compromisso e continuidade após a reação; não existem rotas de namoro completas neste capítulo.
- Menu por quatro áreas expansíveis; perfil, mutação, portal acadêmico, pessoas e cadeias em painéis separados. Celular, mapa, diário, histórico, exportação/importação e leitura preservados.
- Estado de temporada separado; XP, domínio, indicadores públicos e institucionais, notas parciais, agenda, conhecimento registrado por cena e vínculos. A primeira evolução de nível é reservada ao Capítulo II.
- Ranking de 100 posições persistente com fechamento semanal, variações determinísticas dos NPCs e posição #6 reservada. Fórmula do jogador ancorada à posição anterior; pontuação completa individual dos NPCs ainda será aprimorada.
- Reações em Cadeia persistentes; consequências futuras permanecem abertas. As cadeias antigas do prólogo podem ser consultadas.
- Pontos de salvamento adicionais, final do Capítulo I e resumo. O Capítulo II não está incluído.

### Validação e limites
- Validação de destinos do grafo e sintaxe JavaScript; 66 trajetórias simuladas no motor JavaScript (11 poderes x 6 finais), alternando alojamentos, escolhas, atividades e recursos iniciais, com saves de teste. Verificação de chegada ao fim, preservação do final, 100 posições, registro bloqueado, limites de períodos, salvamento e renderização das funções de painéis em DOM simulado.
- As rotas testadas tiveram aproximadamente 53–66 transições e 2.772–3.305 palavras de texto-base. Duração de 40–50 minutos ainda não validada; será necessário teste de leitura e navegação real e, possivelmente, expansão de diálogos.
- O navegador do ambiente de testes bloqueou o acesso ao servidor local. Não foi possível validar a aparência e as interações em navegador real/iPhone nesta etapa. A interface foi adaptada com CSS responsivo.
- Migração preserva o identificador do localStorage, o formato básico e os finais anteriores. Não foi testada com o save pessoal do jogador. Exporte uma cópia antes de atualizar.
- Os sistemas de longo prazo são bases do Capítulo I; ranking confidencial completo, níveis II–V, eventos de despertar, contratos, combate avançado, propagação integral de rumores e desfechos de reações em capítulos futuros não estão implementados nesta versão.

### Arquivos
`index.html`, `index.php`, `game.js`, `story.js`, `story.json`, `style.css`, `campus.webp`, `grain.webp`, `README.md`.

## V0.19.3 — Polimento narrativo e identidade visual
- Revisão textual de 182 cenas do Capítulo I, incluindo as onze mutações e as 44 respostas de avaliação, seis aberturas e seis atividades pessoais. Não há mudança de destinos, efeitos ou estrutura dos saves.
- Dossiês com estética de credencial Godolkin: vermelho, dourado, tipografia de impacto e rank no topo. Mantém duas colunas no celular, seis estudantes por página e cinco abas.
- Regras para capítulos futuros: separar `label` (escolha) de `speech` (fala natural); ações sem fala são `kind: action`. Narrar em segunda pessoa; não explicar o funcionamento de flags, pontuações ou reciprocidade dentro das cenas. Cada personagem deve responder ao assunto concreto. Verificar presença e conhecimento antes de atribuir reações. Evitar finais de cena copiados; não transformar amizade em obrigação de romance. Manter os identificadores de cenas e os efeitos das escolhas para compatibilidade. Ao mudar o rótulo de uma escolha, registrar o anterior em `legacyLabels`.
- Nenhum conteúdo do prólogo foi alterado. Nenhuma trilha sonora adicionada.

## V0.19.4 — Vínculos em desenvolvimento
- Ganhos pequenos e contextualizados de afinidade nas seis atividades pessoais: +1 pela conversa inicial, +1 ou +2 pela resposta seguinte e +1 pela opção de amizade já existente. A aproximação afetiva não concede bônus automático. Sem exigir flerte ou compromisso.
- Interações com alguns colegas secundários e conversas no almoço, corredor e aula também podem render +1. Confiança, respeito e proximidade continuam separados.
- Feedback compacto no resultado da escolha, com nome e variação da afinidade. Histórico e dossiê continuam mostrando os valores. Mantém proteção contra repetir uma escolha, limites de atividade e chave do save. Não concede pontos retroativos.
- Sem mudanças de diálogos, cenas, destinos, mapa ou música. Valores sujeitos a balanceamento em partidas reais.

## V0.20.6 — Ecos da Ascensão
- Nova reunião após o Desafio, repercussão no feed, mensagens pós-competição por equipe.
- Resultados das rodadas congelados por partida; retrospectiva II congelada ao concluir. Saves concluídos antigos conservam os atributos disponíveis na migração, sem reconstruir eventos não vividos.
- Capítulo III permanece bloqueado. Prólogo e I preservados.

## V1.0.1 — Vínculos e diálogos do Capítulo III

- Diário & Vínculos e dossiê / Seu vínculo: barra Romance (0–100) rosa, independente da afinidade, visível inclusive quando zerada para Clara, Luka, Maya e Otávio. O valor é o interesse selecionado pelo protagonista, não uma probabilidade de reciprocidade nem um estado de namoro.
- Oito escolhas opcionais em conversas cotidianas (quatro atividades pessoais e quatro atividades do festival) concedem +1 de romance e +1 de afinidade. A amizade não concede romance automaticamente. As treze escolhas explícitas anteriores mantêm +1 de romance; as respostas dependem do contexto de confiança e afinidade. Uma opção cotidiana não cria reciprocidade automaticamente.
- Convites e desfechos revisados com falas, assuntos concretos, reações e alternativas de convivência em grupo. Não há penalidade de romance por recusar um convite. Preferir uma atividade em grupo ou recusar um convite impede a sugestão automática daquele convite até nova escolha explícita.
- 18 novos nós, 47 nós anteriores revisados, 1.252 no total. Identificadores anteriores preservados; 859 cenas fora do Capítulo III inalteradas. Rótulos anteriores registrados para evitar repetir recompensas; saves antigos mantêm valores, conquistas e retrospectivas. Cenas já concluídas não ganham pontos retroativos. A V1.0.1 não contém o Capítulo IV.
- Validação: 42 combinações de escolhas de interesse com afinidade baixa/alta em Node com DOM simulado; ganhos únicos, preservação dos pontos antigos, barras do Diário e dossiê, convite em grupo e rótulos legados. Todos os destinos existentes, equivalência dos dois arquivos de história e sintaxe JS conferidos. Não foi feita jogatina completa no Safari nem teste real de deploy.

## V1.0.2 — Continuidade dos vínculos
- 53 cenas revisadas, 4 novas e 1256 no total. Respostas de atividades pessoais, festival e pós-filme contextualizadas, 26 respostas condicionais distintas. Convites recuperam contexto anterior quando registrado no histórico.
- Quatro confirmações opcionais de interesse (+1 Romance, uma vez por personagem), sem bônus automático por aceitar convite comum. Amizade, recusa e preferência pelo grupo preservadas. A cena após o curta valoriza a presença e o trabalho de Otávio, com retomada do compromisso anterior quando existente.
- Mantidos identificadores, rótulos legados, saves, conquistas e retrospectivas. Sem reabrir cenas concluídas ou conceder pontos retroativos. Sem música nova.
- Validação V1.0.2: 54 verificações direcionadas do motor em Node (reciprocidade baixa/alta, confirmação única, escolhas comuns, grupo/recusa, histórico e retomada pós-filme), 859 cenas anteriores ao Capítulo III preservadas, 26 respostas condicionais sem duplicatas, equivalência story.js/story.json, destinos válidos e sintaxe JS. Não foi feita jogatina completa nem teste no Safari/Render.

## V1.1.1 — Identificação das atividades
- 12 opções nos dois períodos livres do Capítulo IV receberam nomes dos personagens no padrão `Atividade · Personagem(ns)`. Rótulos legados preservados; sem mudanças nos destinos, efeitos, limites ou saves.

## V1.1.3 — Conversas de verdade
- 81 cenas revisadas (texto, falas condicionais ou escolhas com fala), nos períodos livres e na convivência da gala.
- 28 escolhas recebem fala contextualizada, sem alterar rótulos históricos, efeitos ou destinos.
- 1.769 cenas preservadas. Reinício de capítulos e armazenamento V1.1.2 mantidos.
- Testes desta revisão: 187 cenas renderizadas com blocos de fala; 28 falas recuperadas em estados de save antigo; ganho de +1 afinidade/+2 romance na escolha do cenário de papel e proteção contra repetição verificados no motor simulado. Sem teste manual no Safari ou no Render.


## V1.1.4 — Capas que contam histórias
Novo encontro de Clara no período livre de quinta-feira (S5), com três escolhas, respostas próprias e retorno ao mesmo período. Mantém o show de quarta-feira, o vôlei e o limite de duas atividades. Não substitui nem marca como cumprido o compromisso do show.


## V1.1.5 — Sem entender o que aconteceu
Após a cena do quarto vazio de Beatriz, conversa inédita com Zoe na área comum. Dois momentos de escolha, até +3 afinidade, sem alterar romance, atividades livres ou revelações. Retorna ao encontro com Matteo e à manhã de sexta.


## V1.1.6 — Opiniões em choque
Discussão de Zoe e Clara durante o vídeo da gala, com Matteo e Luka defendendo suas perspectivas e Maya e Otávio tentando conter a discussão. Respostas públicas e encaminhamento do relatório com falas próprias. A tensão permanece no encerramento. Nenhuma alteração em escolhas, efeitos, IDs ou pontuações.


## V1.1.7 — Uma conversa entre amigos
- Substitui a tela de registro de vínculo por uma conversa com Matteo sobre Zoe e a convivência.
- Seleção de personagens disponíveis com pelo menos 1 ponto de Romance; a confirmação mantém os requisitos anteriores de reciprocidade, compromisso realizado, confiança, afinidade e interesse.
- Duas cenas novas; dezessete cenas existentes revisadas. Mantém os IDs, os efeitos e o retorno à gala. Sem cenas imersivas de intimidade.

Validação direcionada: 45 percursos simulados, abrangendo 16 combinações da lista de interesses, seis estados por personagem, quatro saves já confirmados e a saída sem seleção. 1.791 cenas; 17 revisadas, duas novas. Não houve teste no Safari/Render.


## V1.1.8 — Revisão narrativa
Triagem das 1.791 cenas e revisão direcionada de 209 cenas. Ver REVISAO_NARRATIVA_118.md. Todos os destinos, condições, rótulos e efeitos foram preservados. Validação estrutural; falta jogatina manual integral.


## V1.1.9 — Vínculos e memória
- Afinidades entre NPCs: acontecimentos visitados no prólogo e capítulos I–IV produzem deltas de afinidade nas duas direções; preservar alterações direcionais anteriores. Calcular uma vez por cena visitada, sem acumular por abrir fichas; reiniciar capítulo restaura as visitas anteriores.
- Confiança, respeito, rivalidade e proximidade variam conforme escolhas contextualizadas. Registrar deltas no histórico e exibir a última alteração registrada; não reatribuir pontos do jogador retroativamente. Afinidade e Romance mantêm o balanceamento anterior.
- Memórias descrevem acontecimentos vividos, não rótulos de botões. Recuperar registros antigos por identificador e rótulo histórico; não inferir reciprocidade, segredos ou cenas não vividas. Descobertas mostram atividades visitadas e fatos conhecidos, sem prometer desbloqueios não implementados.
- Menu abre sem renderizar novamente a tela atual; cadeias expansíveis no próprio cartão. Status da ficha acompanha compromisso confirmado.
- Revisar o contexto das primeiras escolhas de interesse sem acelerar o vínculo; manter consequências, alternativas de amizade e autonomia.

## V1.2.0 — O que ficou para trás (Capítulo V)
- Oito atos nas semanas 7 e 8: Semana das Famílias, histórias de origem, conflitos entre amigos, investigações, avaliação de Hart e confraternização.
- 621 novas cenas; 2.412 no total. As 1.791 cenas anteriores permanecem idênticas à V1.1.9.
- Seis rotas familiares, três alojamentos, oito atividades em dupla, três períodos livres, convidados condicionais, jogo de perguntas e seis conversas particulares no encerramento.
- A ausência do pai de Clara, o episódio sobrenatural envolvendo Maya, a pressão de Augusto, a história do acidente de Otávio e a descoberta do F-01 integram o percurso narrativo.
- Nível III: 250 XP, 45% de domínio, estágio anterior e avaliação de Hart. O desbloqueio não é obrigatório para terminar o capítulo.
- Novos eventos de afinidade entre NPCs, descobertas, memórias, escolhas especiais e 12 conquistas (37 disponíveis). O álbum apresenta cartões descritivos com ícones; não contém fotografias novas.
- Vínculos afetivos permanecem opcionais e consensuais. Os marcos de até +5 Romance são apresentados como resultados narrativos não imersivos, com alternativas de amizade.
- Checkpoints, retrospectivas e migração do save anterior preservados. Consulte VALIDACAO_120.md para o escopo dos testes e limitações.

## V1.2.1 — De volta para casa
Cadastro opcional de nomes fictícios dos pais no início do Capítulo V (também aparece ao retomar uma visita familiar em andamento sem cadastro). Na origem confidencial, há campo para o responsável pela visita. Campos vazios usam o parentesco. Os nomes são salvos no perfil e preservados ao restaurar capítulos. As seis visitas familiares foram revistas, com reencontros, diálogos distintos e menos linguagem de relatório. Nenhuma escolha, pontuação, destino ou ID foi removido ou modificado. Os diálogos já registrados no histórico não são reescritos.

## V1.2.2 — Apresentações em família
- Seis sequências de passeio divididas em perguntas, respostas e escolha do destino, preservando os efeitos originais.
- A apresentação reconhece um compromisso único confirmado no Capítulo IV; sem compromisso, permanece a conversa com amigos.
- 30 novas cenas, 12 cenas revisadas. Testes simulados: 108 percursos, 30 apresentações, 30 contextos de ranking/proposta e verificação de interesse sem compromisso. Safari/Render não testados.

## V1.2.3 — Prazer em conhecer
As seis cenas de apresentação familiar agora exibem uma fala real do jogador e respostas específicas nas quatro variantes de compromisso ou amizade. Nenhum efeito, destino ou identificador alterado.
Validação: 30 combinações de origem/vínculo e continuidade até a decisão familiar; interesse sem compromisso; sintaxe JavaScript e preservação do grafo. Safari/Render não testados.


## V1.2.4 — Continuidade da visita familiar
- A apresentação de Otávio menciona a conversa por telefone com a família, não uma visita à casa durante o semestre. Nenhuma escolha ou pontuação alterada.

## V1.2.5 — Histórias por telefone
A apresentação familiar possui um breve desdobramento social com o personagem de vínculo confirmado e um amigo, com duas respostas distintas por personagem. Os seis caminhos de origem voltam à decisão familiar original. Sem ganhos ou mudanças de estado do relacionamento.

## V1.2.6 — Notícias de casa
As visitas dos familiares de Clara, Luka, Maya e Otávio retomam as ligações da universidade em quatro conversas sociais exclusivas para o vínculo confirmado no Capítulo IV. Duas respostas por personagem, sem alteração de pontos ou de estado do vínculo. Os visitantes de Maya e Luka continuam sem parentesco específico estabelecido.
Validação V1.2.6: 108 percursos direcionados (seis origens, dois pontos de entrada, quatro vínculos, ausência de compromisso, amizade e estado ambíguo), incluindo as duas respostas. Sintaxe e integridade do pacote verificadas; Safari/Render ainda não testados.

### V1.2.7 — A voz do jogador
Revisão direcionada de 30 cenas do Capítulo V. Os três caminhos de relato sobre Maya têm falas explícitas do jogador; visitas e almoço familiares recebem respostas contextualizadas. IDs, escolhas e efeitos preservados.

## V1.2.8 — Tempo para conversar
- 74 cenas adicionais, 35 cenas anteriores modificadas; 2.600 cenas e 4.483 escolhas ao todo.
- Seis conversas de apoio ampliadas; encontro de Clara e Matteo com abertura gradual e respostas mais extensas; revelação obrigatória de Otávio contextualizada.
- Quatro sequências de convivência na festa com cinco escolhas cada; marco de +5 Romance e +2 afinidade preservado, sem reconfirmar vínculo nem duplicar ganhos. Alternativa de amizade mantida.
- Decisões importantes recolhidas ao abrir a aba; listas expandidas sem rolagem interna.
- 155 percursos direcionados simulados (128 combinações da festa, 18 de apoio, 8 de Clara/Matteo e Otávio, 1 amizade), verificações adicionais de visibilidade, recompensa já registrada e HTML recolhido. Sem validação manual no Safari/Render ou migração integral de save real nesta revisão.

## V1.3.0 — Capítulo VI: Horas perdidas
- Capítulo VI disponível ao terminar o V ou em Capítulos. As 2.600 cenas anteriores permanecem idênticas; foram acrescentadas 597 cenas (3.197 no total). A história segue até a confirmação pós-créditos de Nicolas, preparando o Capítulo VII, ainda bloqueado.
- Oito atos: rotina, convocação e seis origens, investigação com Elias, duas lacunas, falso suspeito e reconstrução, confronto de Otávio/Sloane/Luka, revelação de Maya e sete memórias, consequências e divisão do grupo.
- Quatro rotas condicionais para o episódio de Clara da Semana das Famílias, incluindo a revelação tardia por Luka e respostas com efeitos na confiança. Se Luka não sabia anteriormente, ele só comenta depois de ouvir a confirmação de Maya ou Otávio.
- Três períodos livres, oito atividades em dupla, onze mutações e exercícios de controle/expansão, sem liberar o Nível IV.
- Diário: seis fragmentos possíveis (cinco se não houver um compromisso pessoal salvo), mensagens, Reações em Cadeia, dez conquistas, registros nas fichas, ranking e resumo do capítulo. As memórias recuperadas não removem dados do save.
- Quatro vínculos confirmados reconhecidos no desfecho de apoio, com cinco etapas de escolha, amizade alternativa, espaço individual e sem nova confirmação obrigatória. Interações afetivas em resumo não imersivo; sem intimidade encenada.
- Compatibilidade estrutural com saves V1.2.8: mesmas chaves, IDs anteriores e checkpoints. Recomenda-se exportar a partida antes de atualizar.
- Validação: 24 percursos completos, 3.567 transições; 33 percursos de treinamento, 14 de atividades e round-trip do save no motor simulado. Não foi realizado teste manual no Safari, no Render ou com um save real do usuário. A meta de 700–850 cenas e a duração de 75–90 minutos não foram atingidas/verificadas nesta entrega. A revisão textual foi direcionada às sequências centrais; não equivale à leitura manual de todas as combinações.

## V1.3.1 — A confiança quebrada

- 159 cenas novas; 68 cenas anteriores alteradas; 3356 cenas e 5573 escolhas no total.
- 2.600 cenas de Prólogo a Capítulo V idênticas à V1.3.0; todos os IDs anteriores preservados; nenhum destino ausente.
- 192 percursos de diálogo inicial (6 pessoas × 32 combinações) e 120 percursos de memória (6 personagens × 16 e 6 origens × 4) verificados estruturalmente.
- Os 22 resultados das demonstrações da quinta-feira encaminham para o encontro antes da lacuna. O caminho principal após a revelação segue a discussão e os documentos, sem menu de convivência tardia.
- Revelação de Otávio sobre Sloane e discussão com Luka preservadas integralmente; ecos de seu passado ampliados sem revelar participação no encobrimento.
- Novas escolhas e cenas da revelação de Maya, quatro históricos de Clara mantidos. Explicações sobre o registro de Nicolas separam evidência, hipótese e lacunas.
- Vínculos confirmados reconhecidos em resumo afetivo não imersivo; sem beijo ou intimidade encenada. Recompensa antecipada de +3 romance, apenas para vínculo confirmado e sem duplicação.
- Testes de grafo não equivalem a playtest completo no navegador. Não testado no Safari/Render ou com save real. Para revisitar cenas anteriores, exportar save e reiniciar Capítulo VI pelo checkpoint.
