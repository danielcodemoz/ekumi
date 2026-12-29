# EKUMI 1.0 · Validação de lançamento

29 de Dezembro de 2026 · A Carruagem Zero

## Verificações da candidata

- [x] **Campanha.** 18 de 18 baterias Node aprovadas. O percurso automatizado vai de M01 a M40 e inclui as três propostas, os dois itinerários e o regresso ao jogo livre. Três circuitos das 24 zonas e 864 amostras de câmara. O teste de interface percorreu o Acto I, o mergulho em Nacala e a ligação a Quelimane.
- [x] **Progresso.** A actualização 0.95 → 1.0 manteve a sessão antiga aberta. Uma tentativa de gravação desactualizada foi recusada e a última gravação foi recuperada sem ligação. Ao importar o JSON noutro espaço, o teste comparou todos os campos excepto a data de gravação, incluindo a missão, o saldo e o inventário.
- [x] **Desempenho.** Pelo menos 40 FPS de média nos seis cenários de referência. Valores e condições abaixo.
- [x] **Distribuição.** Menus PT/EN. HTML autónomo testado offline e idêntico ao gerado pela galeria com 16 imagens Full HD. O ZIP de Windows x64 foi extraído numa pasta nova. Executável 1.0.0 e gravação SQLite verificados em dois processos independentes com o WebView2 em modo offline.
- [ ] **Publicação.** Confirmar a revisão no servidor e o arranque no site após integrar a PR. Verificar Novo jogo e Continuar num perfil de teste.

## Desempenho em primeira pessoa

| Cidade | Cenário | FPS médios | P95 em ms | Resolução interna no fim | FPS com carga extra |
| --- | --- | ---: | ---: | ---: | ---: |
| Maputo | Tarde | 53,7 | 33,4 | 1221 × 687 | 43,0 |
| Maputo | Noite com chuva | 50,0 | 33,4 | 1279 × 719 | 31,8 |
| Beira | Tarde | 46,4 | 49,9 | 1221 × 687 | 20,4 |
| Beira | Noite com chuva | 40,6 | 50,0 | 989 × 556 | 31,9 |
| Pemba | Tarde | 52,7 | 33,4 | 1221 × 687 | 30,9 |
| Pemba | Noite com chuva | 59,3 | 16,8 | 1454 × 818 | 41,3 |

Windows x64, WebView2, Direct3D 11 e Intel Graphics, perfil Médio, janela de 1920 × 1080 e resolução interna adaptativa. Percurso a pé na segunda paragem do chapa com dois negócios activos, alternando o sentido a cada 3,4 segundos. Após 80 fotogramas de aquecimento foram medidos 7,5 segundos de tarde e 26 segundos à noite com chuva. P95 é o tempo abaixo do qual ficaram 95% dos intervalos entre fotogramas. A média não garante um mínimo instantâneo.

A última coluna mostra a primeira execução, em simultâneo com a compilação Rust e com testes de interface. A coluna principal usa a máquina após o fim da compilação. A diferença mostra a sensibilidade à carga do sistema. Os resultados são de uma única máquina.

## Pacotes

- Windows x64 portátil, sem assinatura digital. Extrair a pasta completa e manter portatil.txt. Requer Microsoft Edge WebView2.
- HTML autónomo. Para transferir o progresso entre ambientes, exportar e importar em Partidas.
- Testes de navegador executados com Playwright e WebView2 em perfis isolados. O lançamento directo do Edge no ambiente de testes falhou. A interface WebView2 usou uma pasta local de transferências. O teste de duas janelas usou os botões da página através de eventos DOM na janela secundária.
- SHA-256 do ZIP de Windows x64 `4E4C670E69984473E0A5D11DB1A075C1989E74822C23760B0797B091D2DC85C6`.
- SHA-256 do HTML `76F8B7F7F8EFBB2EB9C06668EEF430DABA0A38AE9B31D45E1014E2BB3B631B5E`.

O âmbito fica fechado nos cinco actos, 40 missões principais, 24 zonas, 30 histórias locais e 24 cartas. Novos conteúdos ficam para depois do lançamento.
