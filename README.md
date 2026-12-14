# EKUMI · Ilha de Moçambique

Protótipo 0.4 para navegador e Windows. Um jogador, em português e inglês. Sem conta, compras reais, telemetria ou servidor de partidas.

## Jogar

Serve a pasta dist como conteúdo estático em HTTPS ou localhost. Para testar localmente, usa `python -m http.server 8123 --directory dist --bind 127.0.0.1` e abre http://127.0.0.1:8123. Requer WebGL. A primeira visita em linha permite guardar os recursos para utilização offline.

WASD ou setas para andar, Shift para correr, espaço para saltar, arrastar para orientar a câmara, roda do rato para aproximar, E para interagir, I para a mochila, M para o mapa, B para construir, R para rodar, Z para desfazer e Esc para sair do modo ou fazer pausa. No ecrã táctil, usa o comando virtual e os botões.

H oculta ou mostra o painel. V alterna entre primeira e terceira pessoa. No mapa escolhe o destino e confirma a rota. A mochila permite ocultar a missão. Os botões do cais permitem viajar ou pescar sem aceitar uma encomenda. A pesca paga 60 MT por captura e cada molho de madeira recolhido vale 25 MT.

Com G entras no modo de construção livre. Nos terrenos verdes do mapa escolhe um material com 1 a 6, arrasta para apontar e coloca com um clique ou E. Usa R ou o botão direito para retirar um bloco teu. O limite por partida é 1000 blocos e a altura máxima é 15. Os edifícios históricos e os caminhos públicos estão protegidos. O talhão da casa usa a construção por etapas com B.

Fala com Amina, regressa ao barco e atravessa para a Baía do Pomar. Fala com Safina e procura os dois cestos nas mangueiras marcadas. Volta de barco e entrega a encomenda à Celina, sob o toldo amarelo. A oficina da Lina vende as peças da casa. Entra pela porta quando estiver pronta e procura o azul da fortaleza. A baía é fictícia. As distâncias são encurtadas para o jogo.

[Plano de expansão e cronologia](PLANO.md)

## Som

A faixa original «Maré da Ilha» dura 80 segundos. O primeiro toque ou clique inicia o áudio. Em Definições podes regular música, ambiente e efeitos separadamente. As falas aparecem em cartões de texto. A música baixa durante as conversas.

## Progresso local

Três partidas por perfil. Gravação automática nas transições e a cada minuto, e gravação manual na pausa. IndexedDB no navegador, com alternativa localStorage se não abrir, e SQLite na aplicação Windows. Usa Partidas → Exportar e Importar para transferir um ficheiro JSON. Limpar os dados do navegador ou mudar de perfil pode tornar as partidas indisponíveis. Guarda uma cópia.

## Compilar e verificar

- Node.js 24, `node build.mjs` gera o JS a partir de src e actualiza a versão da cache. Three.js r160 está incluído em dist com a respectiva licença. Sem pedidos a CDN.
- Com Playwright e o Chromium instalados, `node tests/check.cjs` serve localmente e percorre a missão, gravação, importação, troca de idioma, recuperação offline e fortaleza. CHROME_EXE pode indicar um Chromium já instalado.
- Windows x64 com Rust, MSVC e WebView2, `cd desktop` e `cargo build --release --locked`. O binário inclui os recursos de dist.
- O protótipo contém uma interpretação livre da Ilha e de uma baía continental, com casas modulares. O interior da casa, o resto do país, as contas, a sincronização e o multijogador ficam para etapas posteriores.
