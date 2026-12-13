# Validação — V1.3.0

Base: ZIP V1.2.8. Verificação por comparação de objetos JSON: as 2.600 cenas existentes permanecem inalteradas.

- 597 cenas novas; 3.197 cenas e 5.365 escolhas no conjunto.
- Todos os destinos resolvem para cenas existentes; as 597 cenas novas são alcançáveis no grafo estrutural a partir de c6_start.
- story.js e story.json correspondem ao mesmo conteúdo.
- node --check no motor.
- 24 percursos completos em VM Node com DOM e armazenamento simulados, cruzando as seis origens com quatro históricos de revelação de Clara; 3.567 transições. Variação de dormitórios, vínculos, promessas, consentimento e escolhas.
- 33 percursos de treino (11 mutações × 3 períodos), 14 opções de atividades nos períodos livres, teste de codificação/decodificação do save e preservação do checkpoint do início do capítulo.
- Verificação das quatro ramificações de Clara, contagem dos fragmentos, desbloqueio do fim e efeitos de confiança.
- Revisão dirigida à progressão dos acontecimentos, respostas do protagonista, distinção entre os caminhos de revelação, motivações dos NPCs, transições, duração narrativa das conversas e continuidade de promessas.

Limitações: não foi realizado teste real de navegador, Safari ou implantação no Render. A duração de leitura não foi cronometrada. As 597 cenas novas ficam abaixo da meta de 700–850, sem preencher a diferença artificialmente. O teste não é exaustivo sobre todas as combinações possíveis. O romance permanece não imersivo, com vínculos preexistentes reconhecidos em resumos narrativos e escolhas de convivência.
