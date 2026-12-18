# Testes da V1.3.2

Base de comparação V1.3.1. Os testes rodaram em Node com tela, eventos e armazenamento simulados. A prévia fica separada da campanha.

| Verificação | Resultado |
| --- | --- |
| Campanha | 3425 cenas, 5694 opções. Todos os destinos existem. |
| Histórico | As 2600 cenas até o fim do V são idênticas. Nenhum identificador anterior removido. |
| Capítulo VI | 69 cenas novas e 185 ajustadas, incluindo textos, localização, rótulos e formatação. Todas as novas cenas têm caminho a partir do início do capítulo. |
| Percursos completos do VI | 28 simulações a partir de estados de fim do V, com 6.028 transições. Incluem seis origens, três alojamentos, quatro históricos de Clara, participação ou observação dos Ecos, seis confidentes ou ausência de confidência e as três decisões finais. |
| Romance | 64 percursos dos quatro encontros. Conferidos ganho de três pontos pelo encontro, escolha de beijo ou conversa e bloqueio de romance em quatro casos de amizade mesmo com pontuação alta. |
| Treinamento | 11 poderes em três períodos, total de 33 retornos de treino e 33 de descanso. Limite de dois por período. |
| Retomada | Cinco partidas sintéticas geradas pelo motor anterior. Uma antes do encontro, uma no intervalo antigo e três no resumo do VI. Conferidos recarregamento, leitura do histórico, retomada e acesso à prévia. |
| Prévia de VII | 37 cenas e 49 opções no conjunto das rotas. 288 percursos de escolhas em três estados de fim do VI, com 6.624 avanços. Todas as cenas visitadas. Voltar uma cena e sair para o resumo funcionaram. A comparação do estado serializado e dos dados do slot antes e depois permaneceu idêntica. |
| Pacote | Sintaxe JavaScript, equivalência de story.js e story.json e integridade dos destinos verificadas. |

Os 288 percursos referem-se à combinação das decisões da prévia com os três caminhos de investigação. As demais variações de texto dependem do histórico e não foram esgotadas. As simulações não determinam a duração de leitura. Não houve teste visual em navegador, em iPhone, no Render ou com uma partida pessoal.
