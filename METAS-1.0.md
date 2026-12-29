# EKUMI 1.0 · A Carruagem Zero

## Revisão de 29 de Dezembro de 2026

A candidata RC2 mantém a versão interna 1.0.0 e o formato das partidas. Para passar da edição portátil anterior para esta, fecha o jogo, guarda uma cópia da pasta Partidas e coloca-a junto do novo EKUMI.exe com o ficheiro portatil.txt. Para mudar de navegador ou de ficheiro HTML, exporta e volta a importar em Partidas.

### O que foi corrigido

- Ao retomar uma partida numa posição agora ocupada pelo trânsito, a personagem procura um ponto livre próximo. A procura só corre na entrada. O regresso ao cais actualiza a posição e os veículos disponíveis.
- Se as portas laterais estiverem obstruídas, o automóvel permite sair pela frente ou por trás quando houver espaço. O velocímetro só actualiza o texto quando o valor apresentado muda.
- A mudança de idioma no menu inicial também actualiza a sinalização do cenário.
- No Windows, uma única transacção verifica a versão da partida, conserva a cópia anterior e grava a nova. Se outra janela já tiver gravado, exporta o progresso pendente e importa-o num espaço livre. A cópia anterior continua disponível depois de fechar e reabrir.

### Verificações

- 22 baterias Node, incluindo as missões 1 a 40, três opções na votação, dois itinerários, jogo livre e três circuitos das 24 zonas com 864 amostras de câmara. Foram verificadas 127 portas, 72 veículos estacionados e 26 980 amostras de trânsito. Os cenários de sobreposição e regresso ao cais falharam nas 24 zonas antes da correcção e passaram nas 24 depois.
- WebView2 no Windows, PT e EN. Abertura do jogo, percurso do Acto I, mergulho em Nacala, partida para Quelimane, gravação, exportação e importação. O teste de actualização carregou os ficheiros da PR #66, manteve a partida aberta durante a troca, voltou ao menu e continuou sem rede. O HTML descarregado pela página coincidiu com o ficheiro autónomo.
- Verificação de disposição em 360 × 800, 844 × 390, 800 × 500 e 1280 × 720. São dimensões simuladas no mesmo computador.
- Windows x64 portátil extraído numa pasta nova, offline. Foram testados o arranque em português e inglês, uma cópia de uma partida da PR #66, a leitura após reiniciar, a recusa de uma escrita tardia entre dois processos e a reposição reversível da cópia anterior.

### Desempenho urbano

WebView2 com Intel Graphics e Direct3D 11. Janela de 1920 × 1080, qualidade Média, resolução interna adaptativa e áudio desligado. Percurso em primeira pessoa junto da segunda paragem com dois negócios activos. Foram medidos 7,5 segundos de tarde e 26 segundos à noite com chuva, após aquecimento. P95 é o tempo máximo observado em 95% dos intervalos entre fotogramas. A referência é uma média de 40 FPS por cenário. A medição não garante um mínimo em todos os momentos.

| Cidade | Condições | PR #66 · FPS | RC2 · FPS | RC2 · P95 em ms | Resolução interna final |
| --- | --- | ---: | ---: | ---: | ---: |
| Maputo | Tarde | 42,5 | 40,8 | 50,0 | 1221 × 687 |
| Maputo | Noite com chuva | 44,0 | 53,3 | 33,3 | 1163 × 654 |
| Beira | Tarde | 36,4 | 45,2 | 49,9 | 1221 × 687 |
| Beira | Noite com chuva | 42,9 | 51,5 | 33,4 | 1163 × 654 |
| Pemba | Tarde | 51,7 | 50,1 | 33,4 | 1338 × 752 |
| Pemba | Noite com chuva | 48,6 | 56,9 | 16,9 | 1454 × 818 |

Antes do ajuste específico à chuva, a Beira marcou 38,3 FPS à noite. O motor passa a reduzir a resolução interna quando detecta duas janelas sucessivas de chuva com tempos de fotograma acima do limite. O limite inferior de resolução, os controlos e a simulação mantêm-se. Repetimos os três ensaios de chuva após o ajuste. As medições de tarde antecedem essa alteração e usam o mesmo código de tempo seco. Uma passagem por cenário permite detectar quebras grandes, mas pequenas diferenças podem reflectir variações da carga do sistema.

Numa passagem separada durante a compilação, a RC2 registou médias de 37,7 FPS em Maputo, 36,1 na Beira e 51,6 em Pemba, de tarde. A carga de outras aplicações influencia os resultados.

### Distribuição

- Compatibilidade verificada num PC com Windows x64 e WebView2. Para avaliar outros equipamentos, convém repetir os percursos numa segunda máquina com gráficos integrados e experimentar os controlos num telemóvel físico.
- O [instalador único de Windows x64](https://github.com/danielcodemoz/ekumi/releases/download/v1.0.0-rc2-setup/EKUMI-Setup.exe) contém o mesmo executável do ZIP público, sem assinatura digital. O sítio oferece um guia silencioso e permite comparar o SHA-256 do instalador no próprio dispositivo.
- Teste em Windows com WebView2 presente. Instalação por utilizador, atalhos, arranque, reinstalação e desinstalação com a base de partidas intacta. Para migrar do [ZIP portátil](https://github.com/danielcodemoz/ekumi/releases/download/v1.0.0-rc2/EKUMI-1.0-RC2-Windows-x64.zip), usa a exportação e importação em Partidas.
- SHA-256 do instalador `CBBA77B7DE123A320B1429A3FA0C79B80F2968C73D7287AEED6D264F76FBFBE7`
- SHA-256 do HTML `EAAEFD58EA516EE24FF9225F920EB191998A5508AD9F7D35B02C828E7F52B1E3`
- SHA-256 do ZIP público de Windows (21 753 129 bytes) `CD03C18F7D20CFD4849DD1C9EF21B57620BC379D2F24EB3B71D5D0050B2B2DAC`
- SHA-256 do ZIP local anterior `6EA4DD642DC9B6DAAE5145F2AFE12773EAF52ABD45BBFDFFB8693A579FFC2BBC`

### Repetição dos testes

Com Node 24 a partir da raiz, executa `node build.mjs` e depois

```powershell
$tests = 'story contacts arrival bairro casa chapas endurance estaleiro fluidez galeria gestos macuti mercado negocios oficios recados saves social soundscape perf101 reentry vehicle-ui'
foreach ($name in $tests.Split(' ')) {
    node "tests/$name.cjs"
    if ($LASTEXITCODE -ne 0) { throw $name }
}
```

Para o ensaio de concorrência usa uma pasta portátil de teste. Abre duas janelas com a mesma partida, grava na segunda e tenta gravar na primeira. A primeira deve avisar do conflito e permitir a exportação. Fecha as janelas, reabre o jogo, confere o progresso da segunda e repõe a cópia anterior. Depois de reiniciar, verifica se podes desfazer a reposição.
