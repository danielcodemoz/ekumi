# EKUMI 1.0 · A Carruagem Zero

## Lançamento oficial · 29 de Dezembro de 2026

[Site oficial](https://ekumi.danielpro.dev/) · [Jogar no navegador](https://ekumi.danielpro.dev/jogar.html) · [Publicação v1.0.0](https://github.com/danielcodemoz/ekumi/releases/tag/v1.0.0)

A edição oficial inclui 40 missões, cinco actos, 24 zonas e 30 histórias locais. O jogo e os sons mantêm o conteúdo da revisão aprovada em Dezembro. A janela de instalação e o guia de descarga identificam a edição como **EKUMI 1.0**.

### Instalação e partidas

- Para Windows x64, descarrega [EKUMI-Setup.exe](https://github.com/danielcodemoz/ekumi/releases/download/v1.0.0/EKUMI-Setup.exe). O instalador é por utilizador e não tem assinatura digital. Compara o ficheiro no guia de descarga do site antes de o abrir. Se o WebView2 estiver em falta, o assistente pede autorização para o instalar pela Internet.
- Para actualizar uma edição instalada, guarda a partida, fecha o jogo e executa o instalador na mesma conta do Windows. Usa **Continuar** para retomar o progresso.
- Para migrar do ZIP portátil, do HTML autónomo ou de outro dispositivo, exporta a partida em **Partidas** e importa o JSON na edição de destino.

### Ficheiros oficiais

| Ficheiro | Bytes | SHA-256 |
| --- | ---: | --- |
| EKUMI-Setup.exe | 25 758 954 | `C9475CCD876BDBB38A949341C4DADEAC98D06D5B2833330F135A343BE71E9D31` |
| EKUMI-1.0.html | 2 317 464 | `076582275F9F388831074609833845947226644728881D48D2036DD11026DAEC` |

### Verificação

Os [22 conjuntos de testes e os ensaios de áudio e toque](https://github.com/danielcodemoz/ekumi/actions/runs/52617409437) cobrem a campanha, a simulação, as partidas, os gestos e o processamento de som. Os testes de telemóvel usaram ecrãs simulados. A [verificação de Windows](https://github.com/danielcodemoz/ekumi/actions/runs/52617409352) utiliza uma máquina virtual descartável. As medições da sessão prolongada e da fluidez nas cidades constam do histórico abaixo.

## Histórico · RC3 e RC3.1 de 29 de Dezembro de 2026

- O som do martelo distingue o impacto e a ressonância. A entrada na água combina salpicos e bolhas. As conversas de fundo variam e a chuva muda de ciclo sem uma quebra de volume.
- A narração respeita o volume dos efeitos. Ao perder o foco ou silenciar o jogo, o áudio pára. O fim de uma narração antiga já não desliga a actual.
- O guia animado em português e inglês inclui a janela real do instalador. A comparação do ficheiro corre no próprio navegador.

### Actualização do ambiente de rua · RC3.1

- As conversas usam trechos da gravação de feira [urbanmarket2](https://freesound.org/people/kayaker25/sounds/849935/), de kayaker25, disponível sob [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Retirámos os pregões que se destacavam, reduzimos o vento e sobrepusemos pequenos fragmentos para tornar as frases difíceis de distinguir.
- Os grupos de vozes começam em pontos independentes e têm ciclos de 13,7 e 17,3 segundos. Dentro das lojas e à distância, o jogo suaviza as frequências agudas. Os ficheiros incluem a mistura e dispensam acesso à Internet durante o jogo.
- Repetimos os 22 conjuntos de testes. No mesmo PC, com o processamento de som activo e a saída silenciada, registámos as seguintes médias em FPS, de tarde e à noite com chuva, respectivamente. Maputo marcou 59,2 e 60,0. A Beira marcou 60,0 e 59,5. Pemba marcou 60,0 em ambos os percursos. São medições de uma passagem por cenário.
- O ensaio prolongado de uma hora descrito abaixo refere-se à RC3 anterior. Para esta revisão, também testámos a interrupção da transferência do áudio, a retoma da partida sem rede e a reprodução das duas camadas em memória.

### Testes da candidata

- Os 22 conjuntos de testes passaram localmente e no executor Linux. Incluem os cinco actos, 24 zonas, câmara, missões, trânsito, colisões, interacções, partidas, gestos e som.
- Na máquina virtual Windows, testámos a ausência do WebView2, a recusa e a aceitação da instalação do componente, os controlos do assistente em dois idiomas, o arranque do jogo, a reinstalação e a desinstalação. A base de dados de teste com progresso da RC2 manteve o mesmo SHA-256.
- No [ensaio de actualização dos instaladores públicos](https://github.com/danielcodemoz/ekumi/actions/runs/52595054314), a máquina virtual criou uma partida pela janela do jogo da RC2 e iniciou a primeira missão. A instalação da RC3 substituiu o executável e preservou todos os bytes da base SQLite. Retomámos a partida, mudámos para primeira pessoa, guardámos e desinstalámos o jogo. Após a reinstalação, o botão Continuar recuperou a personagem e a vista guardada. A verificação de integridade da base passou em todas as leituras. O fluxo **EKUMI installed RC2 to RC3** repete o ensaio numa máquina Windows descartável, com o som desligado.
- No WebView2, uma actualização interrompida manteve a RC2 activa. Ao repetir a descarga, a RC3 aguardou o regresso ao menu. A partida da RC2 voltou a abrir sem Internet.
- A mistura foi renderizada em memória com os altifalantes fora do circuito. Verificámos os passos, a chuva, duas mudanças de rádio, o silêncio com o jogo em segundo plano e o regresso do som. As duas janelas de silêncio tiveram amplitude média quadrática zero.
- Simulação com vários toques e rotação durante o movimento e a pausa, de 320 × 568 a 412 × 915, nas duas orientações. Confirmámos o cancelamento de gestos, a gravação e o regresso ao jogo.
- Sessão automatizada de 1 h 00 min 18 s no WebView2, com mudanças de cidade a cada minuto e percursos diurnos e nocturnos. No total, 118 amostras válidas, 10,7 km e três recuperações da personagem. A gravação final foi validada. A memória JavaScript observada variou entre 16 e 39 MiB. A média dos primeiros dez minutos foi de 21,3 MiB e a dos últimos dez de 19,6 MiB. O ensaio prolongado usou uma janela de 960 × 540 e cadência limitada. Medimos os FPS em percursos separados.

### Fluidez nas cidades

No PC com gráficos Intel, WebView2 e Direct3D 11 usámos a qualidade Média, janela de 1920 × 1080, resolução interna adaptativa e áudio desligado. Cada passagem começou após o aquecimento, junto da segunda paragem, com dois negócios activos. Medimos 7,5 segundos à tarde e 26 segundos à noite com chuva. As primeiras três comparações decorreram com o teste de uma hora em paralelo. A ordem das versões foi alternada. A última comparação decorreu após esse teste.

| Cidade | Cenário | RC2 com carga · mediana | RC3 com carga · mediana | RC2 isolada · FPS | RC3 isolada · FPS | RC3 isolada · P95 em ms |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Maputo | Tarde | 43,3 | 50,8 | 60,0 | 60,0 | 16,8 |
| Maputo | Noite com chuva | 39,5 | 40,4 | 51,3 | 55,9 | 33,1 |
| Beira | Tarde | 40,6 | 45,2 | 60,0 | 59,2 | 16,8 |
| Beira | Noite com chuva | 48,6 | 49,4 | 60,0 | 60,0 | 16,8 |
| Pemba | Tarde | 53,6 | 50,8 | 60,0 | 60,0 | 16,8 |
| Pemba | Noite com chuva | 48,3 | 50,8 | 59,6 | 60,0 | 16,8 |

Uma média por percurso não garante uma taxa mínima a cada instante. Com outros testes em curso, uma passagem da RC3 em Maputo à noite registou 37,3 FPS. Após o ensaio de uma hora, a RC3 marcou entre 55,9 e 60,0 FPS nas seis passagens. Na Beira à tarde, a RC3 ficou 0,8 FPS abaixo da RC2. Uma passagem isolada por versão e cenário é insuficiente para concluir que pequenas diferenças se repetem. P95 indica o intervalo entre fotogramas que 95% das amostras não ultrapassaram.

### Ficheiros e limites da verificação

- Instalador de Windows x64, 25 757 193 bytes. SHA-256 `E0FEA46AC850F83804FCB9DF72752DA96F01B05322D46F7A53C5597F3E832BFC`
- Ficheiro autónomo EKUMI-1.0.html, 2 317 464 bytes. SHA-256 `076582275F9F388831074609833845947226644728881D48D2036DD11026DAEC`
- O instalador continua sem assinatura digital. Os testes de desempenho usaram um único PC físico. O segundo ambiente Windows foi virtual e os testes de telemóvel foram simulados.
- As verificações de som e gestos com Chrome usam `node tests/rc3-browser.cjs` com `playwright-core` instalado. O procedimento dos restantes testes encontra-se no fim deste documento.

## Histórico · RC2 de 29 de Dezembro de 2026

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
