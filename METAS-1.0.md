# EKUMI · Critérios para lançar a 1.0

**Decisão de 29 de Dezembro de 2026.** A 0.95 encerra o desenvolvimento de funcionalidades. A próxima versão pública prevista é a 1.0. O conteúdo fica fixo nos cinco actos, 40 missões principais, 24 zonas, 30 histórias locais e 24 cartas existentes. Preservar PT e EN, gravações anteriores e jogo sem ligação.

## Lista de aceitação da versão final

Verificar a mesma compilação candidata e guardar as evidências na PR da 1.0. Assinalar cada linha uma única vez. Se houver uma correcção, repetir o teste que falhou e os testes afectados.

- [ ] **Campanha.** Concluir M01 a M40, verificar as três propostas e os dois itinerários e retomar o jogo livre. As 24 zonas devem permanecer acessíveis. Passar as 18 baterias de regressão da 0.95, incluindo história, gravações, fluidez e gestos.
- [ ] **Progresso.** No navegador, importar uma partida anterior, guardar, fechar, reabrir sem rede, exportar e reimportar noutro espaço. Confirmar a missão, zona, saldo e inventário. Simular uma actualização com duas janelas sem perder a sessão nem substituir uma gravação mais recente.
- [ ] **Desempenho.** Em Maputo, Beira e Pemba, medir os fotogramas desenhados a caminhar ao fim da tarde e com chuva à noite. Exigir pelo menos 40 FPS de média em cada uma das seis medições e registar também o percentil 95 do tempo entre fotogramas. Usar o perfil Médio, janela 1920 × 1080, resolução interna adaptativa e Intel Graphics da máquina de referência.
- [ ] **Distribuição.** Validar o arranque, uma gravação e a continuação em navegador, HTML autónomo e Windows x64, incluindo a abertura sem rede. Testar os menus e controlos em PT e EN. Confirmar o número da versão nos pacotes.
- [ ] **Publicação.** Com as quatro verificações anteriores aprovadas e zero falhas bloqueantes, publicar a 1.0 pela PR, verificar a revisão em produção e testar Novo jogo e Continuar num perfil de teste. Confirmar que os ficheiros distribuídos abrem e correspondem à revisão aprovada.

**Regra de fecho.** Uma falha só adia o lançamento se impedir um destes critérios, causar perda de progresso, bloquear a campanha ou tornar o jogo inutilizável. Registar o caso e a forma de o reproduzir. Assim que as cinco linhas estiverem concluídas, a 1.0 está pronta. Novas cidades, missões, efeitos e polimento opcional ficam para depois do lançamento.

## Ponto de partida medido na 0.95

18 de 18 baterias locais aprovadas. Os testes incluem M39 e M40, as três propostas, os dois itinerários, o jogo livre, as gravações e três circuitos de 24 zonas. O menu e as 16 imagens da galeria foram verificados no WebView2. A validação do pacote nativo de Windows fica para a 1.0.

| Cidade | Fim da tarde, FPS | P95, ms | Noite com chuva, FPS | P95, ms |
| --- | ---: | ---: | ---: | ---: |
| Maputo | 58,0 | 16,8 | 56,5 | 33,2 |
| Beira | 54,8 | 33,3 | 42,6 | 50,0 |
| Pemba | 55,9 | 16,9 | 59,3 | 16,8 |

Windows, WebView2 com Intel Graphics e Direct3D 11. Uma amostra por cenário, após 80 fotogramas de aquecimento. Primeira pessoa junto à segunda paragem do chapa, com dois negócios activos, a alternar entre andar em frente e recuar a cada 3,4 s. Início às 17h25 com tempo limpo (7,5 s de medição) e às 18h50 com chuva (26 s). A resolução interna variou. Na Beira à chuva terminou em 1105 × 621. O P95 indica o tempo dentro do qual foram desenhados 95% dos fotogramas. A média da Beira excedeu a meta, mas houve quebras momentâneas. Repetir este cenário na candidata final.
