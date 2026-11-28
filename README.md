# Gen V: Campus Godolkin — 0.9.0

Abra index.html ou publique os arquivos na raiz do repositório. Não crie pasta assets: campus.webp e grain.webp ficam junto do CSS.

## Novidades
- 54 cenas, incluindo recepção, dormitórios, dois intervalos exploráveis e encontros opcionais.
- Mapa esquemático interativo com 13 locais e posições narrativas dos seis alunos principais e protagonista. Deslocamento nos intervalos liberados.
- Memórias individuais e notificações de escolhas relevantes, registradas no diário; consequências do favor de Clara e regras do quarto reaparecem em cenas posteriores.
- Dois encontros pela manhã; até três atividades à tarde (duas se aceitar o favor).
- Diálogos de abertura revisados e títulos sem numeração de turnos.
- Chaves de saves anteriores preservadas. Para experimentar as novas cenas, comece uma partida nova em outro slot.

## Verificação
Sintaxe JS, destinos de cenas e teste de lógica em Node com DOM simulado. Navegação real no navegador de teste bloqueada pelo ambiente; verificar visual e demais caminhos no Render.

## 0.10.0 — Ficha de matrícula
- 6 etapas de criação; 7 arquétipos, 11 poderes, 5 qualidades e 3 defeitos.
- Histórico familiar, motivação e revisão documental; escolhas exclusivas em cenas selecionadas.
- Personalidade atual pode mudar por decisões marcadas; perfil inicial permanece no dossiê.
- Saves antigos continuam usando a mesma chave; origem e motivação não registradas aparecem como tal. Comece em outro slot para experimentar a nova matrícula.
- Mapa e imagens na raiz preservados.

## 0.11.0 — Elenco e vínculos
- Seis histórias pessoais opcionais com confidências, escolhas, memórias e retornos na festa.
- Afinidade, confiança, respeito, rivalidade e proximidade; dossiês com campos desbloqueáveis.
- Rotinas narrativas no mapa, conversa opcional entre Clara e Matteo e evento independente de Luka e Otávio.
- Novas opções de convivência nos dormitórios. As histórias são introduções, não arcos completos; o prólogo conserva o limite de atividades, incentivando outras partidas.
- Saves antigos mantêm os dados e recebem indicadores iniciais na primeira interação.

## 0.12.0 — Celular, Vought+ e finais
- Matteo Valença no elenco e ranking; diálogos mantêm o primeiro nome.
- Celular liberado na chegada ao campus, mensagens condicionais e respostas predefinidas com efeitos de confiança; contatos, agenda, mapa, ranking, notícias, arquivos e perfil.
- Vought+ local e fictícia: publicações, curtidas, comentários e seguir contatos, salvos por slot. Reputação calculada a partir das decisões e atividade; não há servidor social real.
- Seis resultados do prólogo, calculados por escolhas, vínculos, reputação e pistas; retrospectiva e resultado preservado no save. Capítulo I ainda não implementado.
- Testes estáticos de sintaxe e integridade; teste visual e todas as combinações ainda pendentes.

## 0.13.0 — Vínculos e relacionamentos
- Afinidade e indicadores sociais recalibrados; ganhos normais de 1–3, excepcionais de 4. Respostas por mensagem dão no máximo 1 de confiança.
- Escolhas de amizade independentes e equivalentes, sem penalidade por encerrar histórias pessoais. Interesse opcional apenas no final do prólogo, sem namoro automático ou reciprocidade presumida. Matteo e Zoe continuam comprometidos.
- Saves anteriores preservam seus valores; comece em novo slot para avaliar o ritmo. Relacionamentos completos ficam para capítulos futuros.

## 0.14.0 — Imersão e continuidade
- Respostas específicas por mensagem, armazenadas como exibidas.
- Interface de conversas e Vought+ renovada.
- Apresentações condicionadas aos colegas de dormitório.
- Encerramentos dos encontros matinais retornam ao pátio; a arena permanece uma escolha explícita.
- Mantidos limites de exploração e progressão social da 0.13.0.

## 0.15.0 — Convivência e continuidade
- Três mesas/alternativas de almoço, conversa coletiva, até duas conversas individuais sem repetição, respostas narrativas próprias, despedida e retorno à exploração.
- O aviso do tablet ocorre após o intervalo; mapa visual preservado.
- Contexto de dormitório, encontros, arena e respostas de Otávio no celular.
- Novos ganhos sociais de 0–1 por resposta. Saves que já passaram do almoço não são reiniciados.


## 0.16.0 — Continuidade e diálogos
- 114 cenas; seis histórias pessoais com respostas próprias, reações e uma segunda decisão; novos momentos no bar, no almoço e nos dormitórios.
- Diálogos antigos com fala separada da narração; remoção de reações repetidas e correção das memórias na varanda.
- Mapa e CSS mantidos; scripts com identificador 0.16.0. Saves anteriores continuam no mesmo slot; cenas já concluídas não são repetidas automaticamente.
- Testes: sintaxe, grafo de destinos e consistência das novas condições. Não foi realizado teste integral em navegador.
- Reação do grupo antes de voltar ao alojamento; o final permanece calculado pelas escolhas anteriores.

## 0.17.0 — Além das aparências
- 132 cenas; seis encontros de cotidiano, cada um com três etapas e respostas próprias, e dilemas morais integrados às histórias pessoais. Gostos definidos pela autora, incluindo livros de romance da Maya.
- Dossiês e exploração utilizam os mesmos requisitos de conhecimento prévio, afinidade, confiança e respeito; confidências profundas ficam reservadas a capítulos posteriores. Os novos encontros contam no limite de atividades da tarde.
- Falas explícitas do protagonista aparecem em destaque azul antes da reação da cena seguinte, persistindo no save. Ações permanecem ações, sem fala inventada.
- Mapa vetorial original inspirado na referência de cartografia universitária, mantendo os 13 locais e o deslocamento existente. Marcadores individuais coloridos, zoom por botões, rolagem ao ampliar, variação visual de horário. Sem arquivos novos de imagem.
- Mantém saves anteriores, mas para testar as novas cenas recomenda-se novo slot. Atualize index.html, game.js, story.js, story.json, style.css e README.md. O identificador dos scripts foi atualizado para 0.17.0.
- Capítulo I e confidências profundas não implementados nesta versão. O mapa continua narrativo, não simulação em tempo real.

## 0.17.1 — O plano de Maya
- Reunião no pátio em três cenas, com falas dos quatro amigos, respostas condicionais e duas decisões do protagonista.
- Retirados os acontecimentos de outras conversas e a alteração automática de vínculo entre Luka e Otávio na preparação para a festa.
- Separação temporal entre reunião, preparação e chegada à Torre Norte. Mapa, CSS e demais sistemas mantidos. Saves preservados; cenas concluídas não reiniciam.
- Atualizar index.html, game.js, story.js, story.json e README.md.

## 0.18.0 — O Primeiro Dia
- Aula inaugural conjunta, com discussão ética, duas decisões e reações do elenco.
- Festa com seis atividades opcionais, até três visitas por partida, preservando o encontro final e a conversa de Matteo.
- Convivência no alojamento antes e depois da festa, com cenas por tipo de quarto.
- Convicções, arquivo F-01 sem revelações antecipadas, registro de diálogos e seis epílogos narrativos.
- Menu: tamanho do texto, modo imersivo, notificações, galeria de finais e cinco pontos de salvamento por ato. Revisitar copia o estado registrado para um slot vazio; não altera a partida de origem.
- A galeria e as preferências são locais ao navegador; os pontos e diálogos são salvos por partida. Saves anteriores não recuperam retroativamente os diálogos nem checkpoints que ainda não existiam. O Capítulo I não está incluído.
- Sem trilha sonora. Mapa e assets da 0.17.1 preservados. Atualize os seis arquivos index.html, game.js, story.js, story.json, style.css e README.md na raiz.

## 0.18.1 — Avaliação na arena
- Oito etapas: chamada, demonstração, exercício em equipe, incidente, reação, avaliação, convite e despedida. Todos os seis estudantes participam. Onze caminhos de poder e alternativas sem uso de poderes. Memórias e consequências limitadas aos participantes. Mantém o caminho para a reitoria e flags anteriores. Novo ponto de salvamento na arena. Nenhuma trilha sonora.
- Os saves que já passaram pela arena não retornam automaticamente.

## 0.18.2 — Consequências e equilíbrio
- Decisões importantes por capítulo na retrospectiva e no diário; escolhas anteriores recuperadas pelo histórico quando identificáveis.
- Vitalidade representa condição física e energia; estresse representa tensão e desgaste. Custos moderados na arena, reitoria e festa; recuperação nas pausas. Flashbacks não transferem desgaste físico para o presente em novas partidas.
- Mudanças de recursos aparecem na cena seguinte e no diário. Não se reaplicam ao abrir menus ou recarregar a página; saves existentes conservam os valores atuais.
- Mantidos os 159 nós e a correção das falas do almoço. Sem trilha sonora.
