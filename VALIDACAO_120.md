# V1.2.0 — Relatório de validação

## Escopo estrutural
- 2.412 cenas, 621 novas e 1.791 anteriores preservadas integralmente.
- 968 escolhas novas; 4.195 destinos totais verificados. Equivalência entre story.js e story.json; referências de participantes verificadas; sintaxe JavaScript válida.
- 50 escolhas novas condicionadas à ficha; 29 registros de acontecimentos de vínculos entre NPCs; 41 descobertas; 22 registros de arquivo; 82 descrições de memória; 17 oportunidades de interesse, incluindo quatro marcos de até +5; 12 novas conquistas.

## Simulações
- 132 percursos do Capítulo V com estados preparados de conclusão do Capítulo IV, abrangendo onze mutações, seis origens, três alojamentos, quatro desfechos da decisão sobre Maya, quatro vínculos confirmados e níveis de mutação I–III.
- 530 cenas novas alcançadas nesses percursos; 107–162 transições por percurso; aproximadamente 4.900–6.182 palavras de texto narrativo exibido, sem contar as opções. A duração real não foi medida.
- Testes de limites dos períodos livres, recompensas, ranking, retrospectiva do Capítulo IV, checkpoint do Capítulo V e limpeza de flags futuras após reinício.
- Migração adicional: partida simulada criada no motor da V1.1.9, desde a criação até o final do Capítulo IV (544 transições). Importação no novo motor, leitura do checkpoint compactado no armazenamento simulado, conclusão do Capítulo V (161 transições adicionais), preservação do resultado do IV e restauração do início do V. Nome escolhido renderizado na cena pós-créditos.
- 12 verificações de regressão dos menus, vínculos, memória, arquivo, atributos sociais e compactação.

## Limitações
- Os testes usaram o motor JavaScript com DOM e armazenamento simulados. A persistência foi desativada nos percursos longos em lote depois da verificação inicial de gravação/leitura. Não houve jogatina manual integral, teste no Safari/Render ou acesso ao save pessoal do jogador.
- Revisão textual e estrutural direcionada; não certifica ausência de falhas de continuidade em todos os caminhos.
- O álbum usa cartões de lembrança com ícones, não fotografias novas. Os desfechos afetivos são não imersivos. A meta de 60–75 minutos ainda precisa de validação real.
