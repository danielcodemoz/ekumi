# EKUMI · A Carruagem Zero

Edição 1.0 · Actos I a V para navegador e Windows. Um jogador, em português e inglês. Sem conta, compras reais, telemetria ou servidor de partidas.

## 1.0 RC3 · A Carruagem Zero

A campanha abrange 40 missões, 24 zonas, 30 histórias locais e 24 cartas. Depois da última viagem, podes continuar a explorar e a trabalhar. O formato das partidas da 0.95 mantém-se.

- [Conhecer o jogo](https://ekumi.danielpro.dev/). A página inicial apresenta a história, cinco destinos e os comandos. Em **Descarregar**, escolhe Windows x64 para obter [EKUMI-Setup.exe](https://github.com/danielcodemoz/ekumi/releases/download/v1.0.0-rc3.1/EKUMI-Setup.exe). O guia animado mostra a [janela do instalador](https://ekumi.danielpro.dev/instalar-pt.jpg) e pode ser visto antes da descarga. **Guardar HTML** cria um ficheiro autónomo para navegador.
- [Jogar no navegador](https://ekumi.danielpro.dev/jogar.html). Para actualizar, guarda primeiro a partida em curso e volta ao menu.
- [Galeria e versão sem rede](https://ekumi.danielpro.dev/fotos.html). Selecciona **Guardar o jogo offline**. Exporta a partida e importa o JSON se mudares de navegador, perfil ou ficheiro.
- O instalador de Windows x64 não tem assinatura digital. Se o WebView2 estiver em falta, o assistente pede autorização para o instalar pela Internet. As partidas ficam em `%APPDATA%\dev.danielpro.ekumi`. Para migrar do ZIP, exporta cada partida na edição portátil e importa-a em **Partidas** na edição instalada.
- [Pacote portátil anterior · Windows x64 · 1.0 RC2](https://github.com/danielcodemoz/ekumi/releases/download/v1.0.0-rc2/EKUMI-1.0-RC2-Windows-x64.zip). Requer WebView2. O executável ainda não tem assinatura digital. Extrai o ZIP inteiro e abre EKUMI.exe. Mantém o ficheiro portatil.txt ao lado do executável para continuar a usar a pasta Partidas.
- [Critérios e resultados](METAS-1.0.md). As medições de FPS usam o modo Médio e resolução interna adaptativa.

O ambiente das conversas de rua usa excertos editados de [urbanmarket2](https://freesound.org/people/kayaker25/sounds/849935/), de kayaker25, sob [CC0](https://creativecommons.org/publicdomain/zero/1.0/). A mistura está incluída no jogo e funciona sem Internet.

## Revisão de lançamento

Ao retomar uma partida, se o trânsito ocupar a posição guardada, a personagem procura um ponto livre próximo. A opção **Voltar ao cais** repõe os veículos da zona. O teste `node tests/reentry.cjs` cobre os dois casos nas 24 zonas. O teste `node tests/vehicle-ui.cjs` verifica a saída com as portas laterais bloqueadas, as indicações de combustível e a mudança de idioma.

## 0.95 · Gestos e interacções

Em primeira pessoa, aproxima-te de um morador que ainda não conheças e usa E para o cumprimentar. As mãos acompanham o passo e os dedos abrem-se durante o aceno nos modos Médio e Alto. O modo Baixo usa uma forma mais simples. O indicador de destino fora de vista sobe para deixar o rosto livre. O teste `node tests/gestos.cjs` verifica as 24 zonas, a troca de qualidade, a resposta ao cumprimento e o uso dos utensílios.

## 0.90 · Fluidez nas cidades

O motor selecciona as peças visíveis dos conjuntos de edifícios antes do desenho e reutiliza a selecção enquanto a câmara permanecer dentro de uma margem segura. As actualizações do mapa de sombras usam os modelos completos. Os chapas verificam primeiro a distância aos peões e mantêm as regras de travagem e de prioridade.

O modo Médio continua a ser o predefinido. A escolha da placa gráfica fica ao critério do navegador. O jogo distribui os fotogramas pelos ciclos de actualização do ecrã e ajusta a resolução de desenho sob carga persistente. O texto e os controlos mantêm a resolução do ecrã. Activa **Definições → Mostrar FPS** para acompanhar o desempenho.

As partidas anteriores continuam compatíveis. A [galeria](dist/fotos.html#baixa) mantém 16 vistas em Full HD. Após compilar, executa `node tests/fluidez.cjs` para verificar a visibilidade com a câmara em movimento, a reutilização dos dados, a recuperação após interrupção, as sombras, a travagem e a resolução adaptativa.

## 0.85 · Avenidas do Índico

Na Baixa de Maputo, segue o chapa dos CFM até ao Mercado Central. As montras, os candeeiros, a calçada e os reflexos na estrada acompanham a hora e a chuva. Em Pemba, procura o chapa com o letreiro **Praia**. Na Beira continua a circular o da **Baixa**.

As personagens e os chapas ganham detalhe à medida que se aproximam. As sombras de contacto são desenhadas em conjunto. Durante o jogo, a câmara dispensa grupos de objectos fora da vista e mantém os que projectam sombras nas actualizações do mapa de sombras. Se o tempo médio superar 46 ms de forma persistente, o motor pode baixar a escala interna até 68% em Maputo, na Beira e em Pemba e recupera-a gradualmente quando a carga diminui. O modo Leve continua disponível. As partidas da 0.80 mantêm o mesmo formato.

A [galeria](dist/fotos.html#baixa) gera 16 vistas a 1920 × 1080. Para verificar a mudança de cidade, o modo Leve, as conversas e os ficheiros PNG, executa `node tests/macuti.cjs` e `node tests/galeria.cjs` após compilar.

## 0.80 · Ofícios do bairro

Em **O → Ofícios do bairro** (ou **Lojas** no ecrã táctil), escolhe um posto de trabalho. A deslocação até à bancada é temporária. Ao saíres, voltas à zona onde estavas. Podes trabalhar a solo desde o início.

| Posto | Pedidos | Remuneração por turno |
| --- | --- | ---: |
| Mercado da Baixa · Maputo | Junta as frutas pedidas em qualquer ordem. | 18 MT |
| Cais de carga · Beira | Segue a ordem dos volumes na guia. | 23 MT |
| Casa da Capulana · Pemba | Repete duas vezes o motivo de três cores. | 28 MT |

Prepara três pedidos para receber o pagamento. Selecciona as peças pelos botões ou com **1**, **2** e **3**. Usa **Backspace** para desfazer e **Enter** para entregar. **Esc** permite abandonar o turno sem pagamento ou continuar. Pedidos incompletos não são guardados. Os valores são em moeda da partida.

### Amizades e horários

Cumprimenta um morador na rua. Na conversa seguinte, escolhe **Trabalhar em conjunto** para abrir o posto associado à pessoa. Também podes escolher um colega com as setas do painel de trabalho. Alguém que esteja de visita fica indisponível até te despedires ou terminar o arrendamento.

Cada turno em conjunto vale um ponto de amizade. A primeira merenda partilhada em casa vale mais um. Com dois pontos, os turnos seguintes com essa pessoa rendem mais 5 MT. Aos três pontos, tornam-se amigos próximos. Podes consultar o nível durante a conversa e na visita.

Os moradores fazem pausas nas rotas para descarregar volumes, regressar a casa e cumprimentar amigos. As fachadas das lojas variam entre prédios com platibandas, palas e protecções solares. O motor pode excluir da renderização os prédios que ficam fora do campo de visão. A galeria inclui os três novos postos.

As partidas antigas mantêm os contactos e o saldo. A contagem dos turnos e das merendas começa nesta versão.

## 0.75 · Casas com vista

Abre **Lojas** com **O** e escolhe **Habitação · Maputo e Beira**. Alterna entre cidades para conhecer as casas mobiladas. Ao sair, regressas ao local onde estavas. A construção por blocos continua disponível.

| Casa | Arrendamento | Compra |
| --- | ---: | ---: |
| Varanda da Baía, Maputo | 45 MT | 360 MT |
| Casa do Farol, Beira | 35 MT | 280 MT |

A renda cobre dez minutos de exploração no exterior e não se renova automaticamente. Compra e arrendamento usam o saldo da partida. A renda anterior não desconta no preço de compra. A decoração e as reservas da geleira ficam guardadas quando o contrato termina.

- Em **Explorar**, anda com WASD, setas ou o comando táctil. **E** abre o painel da casa. **Esc** recua um ecrã.
- Em **Decorar**, escolhe uma das seis peças. Move-a com as setas e roda com **R** ou com os botões no ecrã. Experimenta Maré, Barro e Índigo. Para guardar, mantém todas as peças dentro da sala e sem sobreposições. **Voltar** cancela as mudanças.
- Em **Vida em casa**, transfere refeições entre a mochila e a geleira ou abastece por 10 MT a unidade. Podes cozinhar, descansar até às 06h00, controlar a iluminação e ligar a ventoinha.
- Cumprimenta alguém na rua e abre **Visitas** para convidar essa pessoa. Podes partilhar uma refeição por visita. Despede-te para receber outra pessoa.

As partidas anteriores começam com as duas casas disponíveis. Em Maputo, a resolução interna pode descer a 68% por dimensão quando há lentidão persistente. Recupera gradualmente com a melhoria do tempo por fotograma. O modo de fotografia inclui as duas casas na galeria de onze vistas Full HD.

## 0.70 · Comércio de bairro

Em **O → Meus negócios**, compra uma loja com o saldo da partida. Usa **Mercado** antes de iniciar os turnos ou durante o funcionamento para preparar o próximo turno. O preço e a equipa ficam definidos no início de cada turno.

- **Fornecedor**. O mercado mantém os valores da 0.65. O Pomar da Beira cobra mais 5 MT e as Tecelãs de Nampula mais 7 MT em cada turno. Trazem um cliente da concorrência com procura normal ou alta. Com procura baixa, compara o custo com a alternativa do mercado.
- **Expansão**. Confirma a compra do expositor por 75 MT na banca ou 110 MT na casa de costura. A instalação é imediata. A partir do turno seguinte, atrai mais um cliente pelo expositor e recebe uma indicação adicional quando a outra loja também funciona. Cada venda extra rende 14 MT em sumos ou 21 MT em tecidos, com um custo adicional de 5 ou 8 MT em materiais, respectivamente.
- **Convites**. Cumprimenta um morador na rua e volta a falar com ele. Com uma loja em funcionamento, podes convidá-lo para a primeira compra do turno seguinte. Cada loja aceita uma reserva por turno. O mesmo morador não pode reservar nas duas.
- **Atendimento**. Entra em **Explorar** para acompanhar a fila, o pedido de cada cliente e o trabalho de Celeste ou Tomás. Os pedidos previstos são liquidados em conjunto ao fechar o turno. Consulta **Contas** e transfere o lucro em **Recolher**. Os negócios não facturam com a partida fechada.
- **Desempenho**. A cidade calcula apenas os totais no fim do turno. Os modelos de clientes e dos expositores pertencem à cena interior. A galeria exporta cada PNG de forma assíncrona quando o navegador o permite.

O jogo preserva o histórico das partidas 0.65 e começa com o fornecedor habitual. Depois de compilar, executa `node tests/mercado.cjs` para verificar a migração, os convites, os limites da caixa, os pedidos e as previsões de 24 turnos.

## 0.65 · Negócios de bairro

Em terra, abre **O → Meus negócios** ou **Lojas → Meus negócios** no ecrã táctil. A banca **Manga & Lima** custa 120 MT da partida e a casa de costura **Fio de Ouro** custa 240 MT. Explora os interiores antes de comprar. Usa **Gerir** ou **E** para voltar ao balcão.

- Confirma a compra, escolhe a equipa e inicia os turnos. Cada turno dura 45 segundos de jogo durante a exploração exterior ou dentro destas lojas. A pausa, o separador oculto e o jogo fechado suspendem a actividade.
- A procura alterna entre normal, alta e baixa. Compara o aumento das vendas com os materiais e o salário de Celeste ou Tomás. Uma alteração de equipa durante o turno só afecta o seguinte.
- **Contas** apresenta vendas e despesas acumuladas e o resultado após o investimento. Cada loja tem caixa própria. Usa **Recolher** para transferir o lucro disponível para a carteira. A mochila mostra a soma das duas caixas.
- As partidas anteriores começam com os dois negócios disponíveis para compra. A [galeria](dist/fotos.html#sumos) tem nove vistas a 1920 × 1080 e usa uma sessão temporária.

Nas cidades, o jogo ajusta a resolução interna à duração dos quadros e volta a subir a qualidade quando há margem. O texto e os botões mantêm a resolução do ecrã. As ruas do norte usam uma malha costeira mais leve e excluem lotes distantes durante o desenho. A navegação mantém a geometria original.

Após compilar, executa `node tests/negocios.cjs` e `node tests/galeria.cjs` para verificar as novas interacções, a compatibilidade, as contas, a resolução adaptativa e as capturas.

## 0.60 · Maré Viva

Em terra, abre **O → Estaleiro · Maré Viva**. No telemóvel, abre **Lojas** e escolhe o estaleiro. São três encomendas opcionais. A campanha principal continua no ponto onde a deixaste.

1. Na **Bancada**, corta sobras gratuitamente quando o cursor passar na faixa verde, usa duas unidades de madeira da mochila ou compra as tábuas por 20 MT.
2. No **Casco**, usa as setas, WASD ou os botões para encaixar cada tábua na marca dourada. Confirma com **E** ou **Fixar**. Cada encaixe fica guardado.
3. Na **Lota**, fala com Zita e Ivo antes de escolheres. Cada entrega à cooperativa paga 60 MT e acrescenta 5 MT às vendas futuras de peixe. A transportadora paga 95 MT e reduz em 5 MT o preço de cada revisão futura. Os efeitos acumulam-se e cada entrega é definitiva.
4. Para retomar, volta ao estaleiro em **O**. A mochila mostra os preços. O livro da lota conserva o destino de cada barco. Sair de um espaço devolve-te à rua sem alterar as coordenadas exteriores.

O jogo aceita partidas anteriores. As capturas já vendidas não recebem prémios retroactivos. Os sete cenários de [fotos.html](dist/fotos.html) usam o motor 3D e não escrevem nas partidas.

Após a compilação, `node tests/estaleiro.cjs` cobre os três barcos, o transporte dos preços para a pesca e a oficina, a retoma e a protecção contra pagamentos duplicados. `node tests/galeria.cjs` verifica os sete destinos.

## 0.57 · Conversas de rua

Em Médio e Alto, falar com uma pessoa na rua aproxima a câmara. O diálogo aparece ao lado do rosto em ecrãs largos e por baixo em formato vertical. Ao sair, a câmara de jogo mantém a posição e a orientação anteriores.

Os olhos podem mudar de direcção e piscar enquanto a boca acompanha o texto, com pausas na pontuação. Tocar na fala completa a frase e interrompe o movimento da boca. Com a preferência de movimento reduzido, o texto aparece imediatamente. As falas continuam escritas, sem voz gravada.

Os moradores têm variações de rosto, cabelo, barba e porte. Fora da Beira, os modelos detalhados dos peões próximos só entram em cena durante a conversa. O modo Leve mantém a câmara habitual. Os controlos e o formato das partidas guardadas mantêm-se.

## 0.56 · Gestos da Beira

Em Médio e Alto, os braços das personagens próximas da Beira têm uma superfície contínua. O cotovelo acompanha a flexão do antebraço. Os pulsos seguem o ritmo da passada com um ligeiro atraso e os dedos fecham-se mais durante a corrida. A vendedora abre a mão ao acenar enquanto segura a cesta com a outra.

Em primeira pessoa, as mãos descansam abertas e a direita fecha-se em torno do cabo quando o jogador equipa uma ferramenta. O relógio e a manga partilham a malha da mão esquerda. Mantêm-se os controlos e as partidas guardadas. O nível Leve conserva os modelos anteriores.

## 0.55 · Luz da Beira

Em Médio e Alto, a iluminação das personagens na Beira acompanha a hora e a chuva. A pele, os tecidos e os adornos têm respostas próprias à luz. O relevo visual da trama usa a textura partilhada. As sombras junto aos pés seguem a passada e perdem intensidade quando o calcanhar sobe.

As sombras de contacto dos peões são desenhadas em conjunto. Os transeuntes distantes usam modelos animados mais simples e a malha do mar concentra os detalhes perto da costa. Nos materiais que usam o novo filtro de sombras, quatro amostras de profundidade interpoladas reduzem o trabalho por píxel. O modo Leve mantém as personagens tradicionais.

## 0.54 · Rostos da Beira

Na Beira, em Médio e Alto, as personagens próximas têm quatro variantes de rosto, novos penteados e roupa com pormenores de capulana. A vendedora usa um lenço atado, tem um pulso articulado para acenar e segura a cesta com a outra mão. O motorista ganhou uma expressão própria. O protagonista usa a cor de roupa e o calçado escolhidos e leva uma mochila com um bolso bordado.

O movimento da anca acompanha a passada e o pé de apoio compensa a inclinação do tronco. As expressões de fala e o piscar dos olhos partilham a textura existente. A mochila usa a articulação original e integra a mesma malha da personagem. O modo Leve mantém os modelos simplificados.

[Ver a paragem da Beira em Full HD](https://ekumi.danielpro.dev/fotos.html#beira)

## 0.53 · Marés do Macúti

Na Beira, os modos Médio e Alto mostram a ondulação até à margem e a espuma em redor do navio encalhado. O casco, a cabine e o convés foram remodelados. A luz muda com o tempo e a hora do dia. O asfalto inclui agora a pintura da passadeira, marcas de pneus, remendos e grelhas de drenagem. Depois da chuva vêem-se os reflexos dos faróis do chapa.

A pintura da estrada é preparada uma vez. O modo Leve mantém a geometria simplificada. A [galeria](https://ekumi.danielpro.dev/fotos.html#macuti) gera cinco vistas em Full HD, incluindo o farol ao pôr do sol e a paragem depois da chuva.

## 0.52 · Varandas da Beira

Em Médio ou Alto, a Rádio Chiveve ganhou portadas, colunas, azulejos e uma varanda lateral que prolonga o espaço dos músicos. A calçada acompanha a marginal com um desenho de ondas. Na estação, as janelas apanham a luz ao entardecer. O chapa da Baixa tem bagagem no tejadilho, novos vidros, aros e faróis. A carrinha da rádio também foi remodelada.

A nova fachada, a calçada, os vidros da estação e os pormenores da carrinha usam uma textura e uma só malha. Desenhar as personagens próximas e o chapa antes do cenário reduz o trabalho nas superfícies ocultas. A opção Leve dispensa esta malha e mantém os veículos simples. O formato das gravações e as outras 23 zonas não mudaram.

A [galeria](https://ekumi.danielpro.dev/fotos.html#beira) mostra a rua a partir da passadeira. Os testes `node tests/macuti.cjs` e `node tests/galeria.cjs` verificam a geometria, as mudanças de qualidade e de zona e a exportação das quatro vistas.

## 0.51 · Cores do Chiveve

Na Beira, aproxima-te da vendedora à porta da rádio com os gráficos em Médio ou Alto. Os rostos pestanejam e a boca acompanha a fala. A capulana, o cesto de fruta e os dedos acompanham os gestos. Em primeira pessoa, vê as mãos e o relógio e experimenta equipar uma ferramenta.

A folhagem da margem e as buganvílias partilham uma textura e uma geometria. Ao anoitecer acendem-se as janelas da rádio. Com o piso molhado, os reflexos seguem os faróis do chapa. O modo Leve dispensa a camada de folhas e os modelos de proximidade. As restantes 23 zonas e o formato das gravações mantêm-se.

O teste `node tests/macuti.cjs` percorre os níveis de qualidade, troca de zonas, verifica os estados dos rostos, as mãos e ferramentas, a porta do chapa e o ajuste de resolução.

## 0.50 · Luz do Macúti

A Beira é a primeira zona com a nova direcção visual. Experimenta os gráficos Médios ou Altos à volta da paragem perto da rádio. As figuras próximas usam articulações, padrões de capulana e cabelos modelados. O chapa mantém a mesma trajectória, porta deslizante e ordem de saída e embarque. O farol, as árvores da margem, os toldos e o piso molhado também mudaram.

A opção Leve conserva as personagens e viaturas da versão anterior. Nos outros níveis, os modelos de proximidade partilham materiais e usam as animações existentes. A cidade omite grupos de objectos de regiões distantes e simplifica a grelha do mar. A resolução adaptativa continua activa. As outras 23 zonas e o formato das gravações mantêm-se.

A [vista da Beira](https://ekumi.danielpro.dev/fotos.html#beira) usa a câmara de fotografia do jogo. Para testar a troca de zona, os três níveis gráficos e o embarque, executa `node build.mjs` e `node tests/macuti.cjs`.

## 0.49 · À espera do chapa

A [galeria](https://ekumi.danielpro.dev/fotos.html) gera quatro vistas em Full HD no próprio navegador. Selecciona uma para a guardar em PNG. A galeria não abre nem grava partidas. **Guardar o jogo offline** reúne o jogo num único HTML.

Nas cidades, procura o sinal azul com o desenho do chapa. Os passageiros acenam ao motorista à aproximação da viatura. Quando o passeio tem espaço, quem vai descer sai primeiro e segue a pé. A pessoa que espera aproxima-se do degrau quando a porta fica livre. No modo leve, a paragem mostra só o embarque.

As viaturas abrandam mais cedo nas paragens, moderam a velocidade com chuva e guardam espaço nas filas. A carroçaria inclina-se com a travagem e nas curvas. A viseira, os retrovisores e os pormenores da frente e da traseira usam a mesma malha de instâncias da carroçaria.

As paragens animam a rua. As viagens do jogador e os controlos dos veículos mantêm-se como antes. Depois de compilar, executa `node tests/chapas.cjs` e `node tests/bairro.cjs` para verificar portas, passageiros, trânsito, iluminação, chuva e mudanças de zona.

## 0.48 · Recados do bairro

No **Diário de viagem**, abre **Vida no bairro** e escolhe **Recado da banca**. Segue a seta a pé e usa **E** junto da banca. Leva o pedido à roda de batuque, escolhe **Maré mansa** ou **Passo ligeiro** e volta à mesma banca com a resposta. A pessoa que pediu a música acompanha o ritmo com palmas.

Podes ocultar a seta e retomar o recado no diário. O recado termina ao saíres da zona ou ao voltares ao menu inicial. Não gasta dinheiro nem altera a campanha. O volume do batuque segue **Efeitos**.

Para cumprimentar um peão, aproxima-te e escolhe **Conversar** e **Cumprimentar**. Se te afastares e voltares mais tarde durante a mesma visita, ele pode reconhecer-te. Com chuva, os peões apressam o passo e fazem pausas mais curtas.

Depois de compilar, `node tests/recados.cjs` verifica as duas escolhas de ritmo, a navegação, as reacções à chuva e os reencontros.

## 0.47 · Sons do bairro

Entra numa loja com **E** à porta ou escolhe uma em **O**. No interior, usa WASD, as setas ou o comando táctil. Selecciona **Rádio**, **Balcão** ou **Roteiro** para caminhar até ao objecto. Podes interromper a caminhada com uma direcção ou **E**. Junto ao objecto, **E** abre a interacção. **Esc** fecha o painel e volta à loja. A saída mantém a posição no exterior.

À esquerda, o rádio toca dois instrumentais originais. À direita, o roteiro permite marcar o espaço cultural da zona para procurar o postal local. A marcação mantém o progresso da missão. A música da loja termina à saída.

Em Definições, **Ambiente** controla a rua, os vendedores, o mar e a chuva. **Música** inclui o rádio. **Efeitos** inclui os passos e o veículo conduzido. A síntese de música e ambiente usa um Worker local quando disponível e funciona sem descarregar áudio externo.

Depois da compilação, `node tests/soundscape.cjs` verifica a mistura, os controlos e os interiores com áudio e gráficos simulados.

## 0.46 · Chegadas e vida nas ruas

Ao mudar de zona aparece brevemente a origem, o meio de transporte e o destino. Quando o relógio está activo, a indicação inclui a hora de chegada. Podes andar e abrir o mapa de imediato. A opção **Câmara estável** ou a preferência de movimento reduzido do dispositivo evitam o movimento do título.

A primeira cena passa a carregar Entreáguas depois do retrato. A câmara e a personagem chegam juntas ao destino. A travessia entre Inhambane e Maxixe só grava a posição final no cais, preservando a cópia anterior à partida.

Os peões ajustam as passadas à distância percorrida. As conversas têm pausas e gestos de escuta, as sombras respondem ao sol e à chuva e as aves alternam entre bater as asas e planar. O modo leve usa duas aves e actualiza com menos frequência os membros de peões distantes.

Depois da compilação, `node tests/arrival.cjs` verifica as chegadas, a gravação da travessia, as animações e a iluminação com gráficos simulados.

## 0.45 · Câmara e leitura

Em **Definições** podes escolher a sensibilidade do rato e do toque, reduzir o balanço ao andar e o afastamento da câmara ao acelerar, e aumentar o texto dos menus. A câmara em terceira pessoa acompanha os degraus e aproxima-se quando há uma parede. Em primeira pessoa dispensa a detecção de obstáculos atrás da personagem. Os peões deixam de encolher a distância da câmara.

A pausa suspende a simulação e o desenho contínuo da cena. Ao mudar de janela durante a exploração, o jogo faz uma pausa e pede uma gravação. Usa **Continuar** para retomar. O marcador distingue curvas e destino e considera a direcção da câmara ao olhar para o lado.

Depois da compilação, `node tests/endurance.cjs` verifica a câmara, a pausa, a leitura e os regressos às regiões com gráficos simulados.

## 0.44 · Recuperação de partidas e fluidez

Em **Partidas**, cada espaço no navegador conserva uma cópia anterior. Podes exportá-la ou repô-la. O jogo protege espaços ilegíveis, assinala falhas de escrita e verifica alterações de outras janelas antes de guardar. A versão Windows revista também guarda uma cópia anterior por espaço no ficheiro SQLite, mesmo depois de fechares o jogo. Se abrires a mesma partida em duas janelas, uma gravação desactualizada é recusada. Exporta o progresso dessa janela antes de fechar e importa-o num espaço livre. Guarda regularmente uma cópia independente.

Em **Definições**, activa **Mostrar FPS** para acompanhar o desempenho enquanto jogas. **Fauna** permite manter os animais sem ataques. A navegação na Ilha actualiza as células por onde passam os peões e reutiliza a memória da pesquisa. O menu de acções mantém o interlocutor. Ocultar o separador pausa a exploração.

Para verificar a recuperação, a navegação e os controlos com armazenamento e gráficos simulados, executa `node tests/saves.cjs` depois da compilação.

## 0.43 · Ao cair da noite

Em Definições, a Luz exterior permite experimentar o entardecer e a noite sem alterar a hora da partida. Auto repõe a iluminação da região ou do relógio. As fachadas têm sombreamento, portadas e varandas com floreiras. Os veículos ajustam a distância ao trânsito e sinalizam travagens, curvas e embarques. As luzes de rua e dos veículos partilham dois grupos de desenho.

## 0.42 · Vida no bairro

Abre J e escolhe Vida no bairro. Segue a seta a pé e usa E junto à banca ou aos vizinhos. Prepara o cabaz e dá o troco (20 MT), ou repete a sequência de batuque (25 MT). Cada desafio paga uma vez por localidade. Os moradores recordam a ajuda e os desafios continuam disponíveis para treino. O batuque também tem pistas visuais para jogar sem som.

## 0.41 · Às 05h18

A M39 reúne a assembleia junto da Bina em Entreáguas. Compara três serviços, escolhe uma proposta e confirma o acordo. Na M40, acompanha a passageira desde o cais até Tete. O bilhete é gratuito em ambos os percursos. Depois, abre J para escolher uma base, viajar ou trabalhar no serviço que elegeste. As partidas antigas são compatíveis.

## 0.40.1 · Vozes da rua

O desenho das articulações dos moradores é agrupado por personagem para reduzir o trabalho gráfico em ruas movimentadas.

Na rua, os moradores conversam, os vendedores chamam os clientes e os chapas param para embarcar passageiros. As falas aparecem em balões. O som dos pregões e a leitura da fita usam uma voz local quando o dispositivo dispõe da língua seleccionada. A transcrição funciona sempre. Não há pedidos a serviços de voz externos.

M37 · Abre J e procura Uma rota antes do voto. Organiza as ligações na Baía, liberta um banco no mercado da Ilha e confirma o regresso em Entreáguas. M38 · Leva o desenho da torre à cabine dois. O progresso da entrevista fica guardado entre perguntas.

## 0.39 · Rostos e tecidos

Na roupa da mochila ou na loja, abre o Provador para ver os tecidos, rodar a personagem, correr e aproximar o rosto. A pré-visualização nunca altera as compras nem o equipamento.

Expressões em conversa, na corrida e nos saltos. Respiração em repouso, inclinação nas curvas, amortecimento ao aterrar e oscilação da mochila. Novas estampas inspiradas na capulana na roupa de Lagoa, Hibisco, Tangerina e Índigo. Os materiais dos perfis Médios e Altos incluem veio da madeira e desgaste no reboco. O formato de partida e os comandos continuam iguais.

## 0.38 · Luz e movimento

38 missões principais. Definições → Tempo permite escolher Auto, Limpo ou Chuva. Os níveis Médios e Altos acrescentam materiais, reflexos e poças, com ajuste automático da resolução. O perfil Leves conserva o céu simples e reduz a chuva. O tempo da história tem prioridade. As fachadas da estação e do mercado de Maputo são interpretações estilizadas.

## 0.37 · O pomar das cartas

Usa J para viajar até à Baía do Pomar. Com E junto da Safina, separa as cartas, escolhe uma família e combina uma reparação. A escolha fica visível no pomar.

No Windows, o modo normal conserva a base de dados habitual. Para usar o modo portátil, coloca portatil.txt junto de EKUMI.exe antes de abrir o jogo numa pasta com permissão de escrita. O modo portátil utiliza a pasta Partidas. Para transferir progresso entre modos, exporta e importa o JSON.

## 0.36 · O preço da verdade

Na M35 abre J para viajar até à Ilha. Usa E junto da Amina, procura o registo na oficina e leva-o ao cais. Podes acompanhar a leitura ou deixar Amina gravar a sós. A conversa e a tua resposta ficam no diário.

## 0.35 · Sete minutos emprestados

Após a assembleia usa E no centro comunitário ou abre a rádio em J. Compara os relógios da rua e da plataforma. Localiza a chamada e verifica a ordem no livro de turnos. Há pistas escritas, repetição dos toques e depoimento autorizado a qualquer hora.

## 0.34 · A assembleia sem palco

A M33 abre o Acto V. Em Entreáguas usa E junto da Bina ou abre J. Distribui os lugares por ordem de intervenção e reúne os três depoimentos. Podes alterar os lugares até começar a sessão no centro comunitário. O primeiro orador determina a proposta de abertura da acta. O diário conserva a acta e o bilhete.

## 0.33 · O regresso pelo avesso

A M32 fecha o Acto IV. Depois da M31 usa E no terminal de Maputo e escolhe o bilhete antigo. J também dá acesso ao itinerário. As provas das três regiões ficam válidas. Podes ir de expresso, passar pela Beira e por Nampula ou pedir à Bina que confirme até dois troços. Na Beira há duas formas de identificar a mala, mesmo sem teres feito a S02. Em Entreáguas, procura as três cadeiras no centro comunitário. A M33 fica para a próxima edição.

## 0.32 · A noite em que faltou lugar

Depois da M30, usa E na cabine da estação de Maputo (ponto 3). Cruza as três fontes pela ordem que quiseres. Podes pausar o depoimento e retomá-lo no mesmo trecho. A leitura opcional requer som activo e uma voz local do sistema no idioma escolhido. O diário regista a decisão da família.

No ponto 14, a banca muda de prato às 11h e às 17h. Cada refeição custa 15 MT e recupera até 30 pontos de saciedade. Se estiveres a seguir o jantar do Tomás, conclui primeiro as chamadas no mercado.

## 0.31 · A Baixa de Maputo

Escolhe Maputo no terminal. Depois de concluir a M28 na Matola, segue para a Estação dos CFM. Procura a placa azul junto ao terminal e usa F para ir de chapa até à estação. É gratuito nos dois sentidos. E abre a informação da paragem. Podes acompanhar a viagem ou carregar novamente em F para chegar já. No mapa das seis últimas zonas, os números ligam os pontos à lista de destinos.

Na M29, «O homem que pagou a busca», compara a acta com a hora do recibo e lê as condições da concessão. Na M30, «A conta que não fecha», ajuda a Irene a calcular as tarifas de três rotas fictícias. As escolhas ficam no diário. A estação e o Mercado Central são interpretações artísticas. A empresa Horizonte, os preços, o traçado das ruas e a linha azul fazem parte da ficção.

Em J → Secundárias, procura a Íris para a S47. Pede autorização para fotografar, respeita quem preferir ficar de fora e monta uma exposição na estação. O álbum guarda escolhas ilustradas, sem aceder à câmara. Na S48 fala com o Tomás e convida três pessoas através do telefone da banca no mercado. Volta à mesa uma vez por mês de jogo (43 200 segundos de jogo activo).

A aceleração a pé é calculada pelo tempo decorrido. Podes pedir outro salto no instante antes de aterrar. No telemóvel, Saltar ocupa o lugar do travão quando andas a pé. No veículo, o comando filtra os pequenos desvios ao avançar ou ao virar. O carro também vira com menos velocidade nas manobras.

Para trazer uma partida da edição 0.30 para a edição portátil, usa Partidas → Exportar na edição antiga. Na nova, usa Partidas → Importar num espaço livre. Guarda o ficheiro JSON. A edição portátil abre o HTML local no Edge ou no navegador predefinido. Não substitui a base de dados da aplicação Tauri.

## 0.30 · Matola e mobilidade

No terminal, escolhe Matola. Depois da M27, começa a M28, «A marca por baixo da cadeira», na oficina. Compara a marca da madeira com o desenho da Lina e investiga as datas no arquivo. Podes começar por ajudar a Lídia na S45. A cadeira que entregas dá acesso a uma amostra para a reportagem. Na S46, o teu voto transforma o pátio. Veste a camisola da Matola no diário.

A pé, usa WASD ou as setas. Shift corre e Espaço salta. Usa E para interagir e F para entrar ou sair. Na bicicleta, na mota e no carro, W acelera, A e D viram, S trava e depois recua. Espaço trava sem engatar a marcha-atrás. Arrasta para olhar em volta e solta para voltar a olhar em frente. No telemóvel tens um comando analógico e o botão Travar. O tractor mantém os controlos relativos ao campo. A partida da 0.29 é compatível.

Cenário original com pátios e oficinas. A galeria branca com mural inspira-se na [arquitectura cultural da Matola](https://clubofmozambique.com/news/mozambique-matola-returns-to-cultural-capital-status-with-the-mtl-festival/). As ruas, as distâncias e as personagens são fictícias.

## 0.29 · Chókwè

No terminal, escolhe Chókwè. Depois da M26 em Xai-Xai, fala com a Joana na cantina. Na M27, «O segundo prato», investiga a contagem de passageiros, refeições e camas antes de transmitir a reportagem. O diário guarda a escolha e o progresso das três equipas. Podes trazer a tua partida da edição 0.28.

Abre J → Secundárias. Na S43 ouve os regantes, distribui os turnos e experimenta a rega. Na S44 identifica o lote de arroz e escolhe uma marca para os sacos. Usa F junto ao tractor para entrar ou sair. Conduz com WASD ou as setas dentro do campo. Na feira, cada saco vale 65 MT, até três vendas. Usa E para ler e interagir.

O canal e as parcelas são uma interpretação artística inspirada no [regadio de Chókwè](https://www.jica.go.jp/oda/project/1000731/index.html) e nas [imagens dos canais](https://clubofmozambique.com/news/portugal-keen-to-explore-chokwe-irrigation-system/). A linha férrea é cénica. O transporte entre zonas continua disponível no terminal.

## 0.28 · Xai-Xai

Vai a Xai-Xai de autocarro. Depois da M25, fala com a Elisa na cooperativa, separa os recibos na biblioteca e confere as horas e os valores no posto do condutor. Regressa à Elisa para escolher a revisão. O diário guarda a decisão e a pista para Chókwè.

Em J → Secundárias, ajuda a Rita a preparar a rotação de três culturas na S41. Visita o talhão do outro lado da ponte e experimenta as quatro fases. Na S42, leva livros às duas escolas de bicicleta ou com colegas, recolhe os cartões e volta à Marisa. Os 115 MT são pagos uma única vez. A biblioteca oferece um de três microcontos por semana, em rotação. Cada semana corresponde a 10 080 segundos de jogo activo, independentemente do relógio visual.

Experimenta E no mural junto à biblioteca. Atravessa a ponte a pé ou de bicicleta. F continua a servir para entrar e sair dos veículos. Guarda os teus progressos em Partidas. As partidas da versão 0.27 recebem os novos campos ao abrir.

Cenário original inspirado na [ponte sobre o Limpopo](https://xaixai-mozambique.com/cidade-de-xa-xai/). A distância entre as margens, a cooperativa, as escolas e as actividades são ficcionais.

## 0.27 · Maxixe

Na ponte-cais de Inhambane, segue até à última placa e usa E para embarcar. Também podes escolher a Maxixe no terminal. A travessia é guiada nos dois sentidos. E ou Esc permite saltar a cena. F continua a servir para entrar e sair dos veículos conduzíveis.

A M25 começa na associação cultural depois da M24. A decisão do Dondo muda a entrega da carta. Podes esperar ao telefone ou explorar enquanto aguardas a chamada. Em J → Secundárias, ajuda o Félix a preparar o ensaio ou entrega o gelo da Lena às duas bancas de peixe. Podes repetir a música e tocar no diário. A caixa térmica permite recuperar 60 pontos por refeição.

A embarcação inspira-se numa [reportagem da TVM](https://tvm.co.mz/index.php/noticias/nacional/item/13925-travessia-inhambane-maxixe-governo-aloca-uma-nova-embarcacao). A cena, os edifícios e a música são criações para o jogo. A disposição da cidade é fictícia.

## 0.26 · Inhambane

Escolhe Inhambane no terminal. Depois da M23, fala com a Amélia na escola de música. Vai a pé até às três placas da ponte-cais e usa E para copiar os versos em qualquer ordem. Na escola, compara os silêncios com os furos do bilhete. Podes fazer tudo sem som. O coro e o solo têm arranjos instrumentais sintetizados distintos. A escolha fica no diário.

Em J → Secundárias, segue a S37 com a Amélia para compor «Volta pela maré» ou a S38 com a Olívia no Clube do Mar para fotografar um tubarão-baleia. A observação no Tofo é uma cena 3D guiada. A imagem é recriada a partir da pose guardada no jogo. Não são enviados dados ou fotografias. As gravações da 0.25 recebem os novos campos ao abrir.

A escala é livre. A escola, o arquivo e os versos são ficcionais. Referências para os modelos originais disponíveis no HPIP ([conjunto urbano](https://hpip.org/pt/heritage/details/2139) e [arquitectura de Inhambane](https://hpip.org/pt/Heritage/Details/2137)) e na [Marine Megafauna Foundation](https://marinemegafauna.org/projects/mozambique-whale-sharks).

## 0.25 · Vilankulo e a bóia de vidro

No terminal escolhe Vilankulo. Depois da M22, fala com a Noémia à esquerda do cais. Faz o passeio e compara os anéis ou o ritmo das três bóias. Podes nadar até à marca, mergulhar com C e usar E para enquadrar a caixa. Também podes orientar a guia a partir da praia. A fotografia fica registada na partida e a leitura da etiqueta abre a pista para Inhambane.

Em J → Secundárias, escolhe o álbum do recife (S35) ou a limpeza da praia (S36). A lente do recife, a bandeira e a repetição da regata ficam disponíveis na zona. A Casa das Velas e a carta da Noémia podem ser descobertas à chegada. As ilhas ao longe são cenário. O passeio e a regata têm trajectos automáticos.

A praia e os barcos são modelos originais. Referências de ambiente no [guia de Vilankulo](https://www.visitmozambique.gov.mz/wp-content/uploads/2025/04/Brochura-Vilankulo_Guide2020.pdf) e no [estudo sobre a comunidade pesqueira](https://archive.iwlearn.net/asclme.org/reports2013/National%20MEDAs/MEDA%20Mozambique/Mozambique%20Annex%20XI.%20Vilanculo%20Local%20Economic%20Development%20Plan.pdf#page=57).

## 0.24 · As janelas da Beira

Depois da M21, procura a carrinha laranja, a Lurdes e o arquivo da estação pela ordem que preferires. Usa E para reunir as três provas. Conversa com a Sara no farol do Macúti e escolhe como corrigir a emissão. A decisão fica no diário.

Os trabalhos S33 e S34 podem começar antes da M22. Usa J → Secundárias ou procura a Célia junto da exposição e o Simão ao lado da rádio. Ao concluir a S33, abre o Estúdio em Mossuril com G e escolhe Q → Casas → Sobre pés. A casa da Beira é uma demonstração. A versão habitável é construída no Pomar. Para rever o concerto da S34, abre o diário na Beira ou regressa ao maestro.

## 0.23 · Beira e M21

Em Viagens, escolhe **Beira**. A visita é livre desde o início. Depois da M20, fala com Lurdes junto da rádio. Usa E para interagir, F para entrar ou sair dos veículos e Q para ver outras acções. A história tem pistas visuais e sonoras. A Casa da Maré e a carta de Lurdes podem ser descobertas antes da campanha.

O cenário aproxima locais distantes numa rua fictícia. Os volumes da gare e do bloco de escritórios seguem o [estudo de arquitectura da estação](https://2012congressomz.wordpress.com/wp-content/uploads/2013/08/t06c08.pdf). Referências visuais da [estação](https://commons.wikimedia.org/wiki/File:Beira_Railway_Station_(8660386520).jpg) e do [Macúti](https://commons.wikimedia.org/wiki/File:Rio_Macuti_Lighthouse.jpg). Toda a geometria é original.

## 0.22 · Vida em casa

Em terra, escolhe **G → Q → Casas → Mobilada → Ir ao Pomar**. Confirma com E e sai da construção com G. A casa com sala e quarto inclui uma estante. Entra pela porta com E e usa V para ver melhor o interior. Podes também colocar peças da bancada. Junto da mobília, usa **E** ou escolhe uma alternativa com **Q**.

- **Cama**. Acorda às 06:00, 12:00, 18:00 ou 00:00. Precisas de mais de 8 pontos de alimento. Dormir gasta 8, repõe a energia e recupera até 15 de saúde. Depois de acordares, o relógio avança um minuto por segundo de exploração. O céu e os horários dos moradores acompanham a hora. Podes voltar à iluminação habitual na cama.
- **Cadeira**. Recupera a energia sem gastar provisões.
- **Mesa**. Uma refeição da mochila ou da reserva recupera até 60 de alimento e 10 de saúde e repõe a energia.
- **Estante**. Transfere uma unidade de cada vez. As estantes partilham 30 lugares por partida para refeições, pensos, madeira, barro e fibra. Retirar a última estante conserva os bens até colocares outra.

As partidas anteriores abrem com reserva vazia e iluminação regional. Exporta uma cópia antes de mudar de versão. O teste de navegador em tests/domestic.cjs percorre a casa, muda a hora, usa a reserva e reabre a partida em português e inglês.

## 0.21 · Comandos de exploração

- **E** executa a acção indicada junto da personagem. Serve para falar, abrir e fechar portas, acender e apagar luzes, ler cartas, usar utensílios e registar paragens. Fecha uma carta com E ou Esc.
- **F** entra e sai da bicicleta, mota ou carro. Se ainda precisares de alugar ou comprar, escolhe a opção com o preço. Longe dos veículos, F abre a garagem.
- **Q** abre Acções. Aí podes escolher outra interacção próxima, consultar a pista da missão, a saúde ou o diário, abrir a mochila ou ir às lojas. No ecrã táctil, toca no botão principal ou em **+1** para ver as alternativas.
- **Esc** volta ou pausa. **G** entra e sai da construção. Neste modo, Q mostra as ferramentas, E coloca e R remove.
- As teclas antigas de exploração L, X, U, N, R, Y e T continuam a funcionar como atalhos. A pista fica em Q → Pista ou no painel da missão.

Com Node e Playwright, define CHROME_EXE e executa `node tests/controls.cjs`. O teste cobre o teclado, os botões, a sobreposição de opções e o regresso a veículos alugados. `node tests/story.cjs` percorre a campanha, os trabalhos, as cartas e os recursos.

## 0.18 · Construir em primeira pessoa

Em terra usa **G → Q → Terrenos**. A viagem para a Ilha, a Baía do Pomar ou Entreáguas é gratuita. O Pomar tem o terreno maior. Escolhe uma ferramenta e volta ao jogo com Construir.

- **Peça, Linha, Piso e Parede**. Usa E ou um clique esquerdo. Para conjuntos, marca o início e o fim. X cancela a primeira marca. A parede pode ter de 1 a 8 blocos de altura. Uma posição inválida cancela a colocação de todo o conjunto.
- **Forma e cor**. Há oito formas para a barra de materiais, onze cores e o acabamento natural. Combina madeira e Lagoa num mosaico ou aplica uma cor nova com Pintar. C ou o botão central copia o estilo. T roda 90°. As peças da bancada mantêm a sua forma.
- **Inventário**. Usa 1–9 ou a roda do rato. Z troca de barra, K abre a bancada, R ou o botão direito desmonta uma peça. U desfaz, Y refaz. O histórico guarda até 40 alterações na sessão. A obra fica gravada. Lajes, degraus e mosaicos no chão admitem passagem se houver espaço por cima. As restantes formas usam a grelha de colisão.
- **Exploração**. Cada zona tem uma sala com dois objectos e um anfitrião. Entra pela rua ou em O e colecciona os 24 postais em J. As ruas têm veículos em circulação e moradores com rotinas. Usa N perto de um morador.

### Verificação da edição

Depois de `node build.mjs`, corre `node tests/bairro.cjs` e `node tests/story.cjs`. Com Playwright e CHROME_EXE configurados, corre também `node tests/studio.cjs`. O teste cobre a visita a Tete, o álbum, o editor, o inventário guardado e os ecrãs em PT e EN.

## 0.17 · Do terminal ao centro

Em Tete, segue a avenida pela ponte até à passadeira do centro. Em Mocuba também há ruas nas duas margens. Nos outros núcleos urbanos segue as placas da rua comercial. Em M escolhe o bairro e marca a rota. O atalho O permite escolher uma loja directamente ou traçar o caminho para a zona comercial. Usa E junto à entrada com indicação no ecrã. A Ilha mantém os seus arruamentos e o Pomar continua rural.

O losango vazio assinala uma mudança de direcção. Q → Pista e J recuperam o fio da história depois de um desvio. As pistas de uma visita antecipada ficam guardadas para o capítulo correspondente. Os dois encontros em Tete usam pontos diferentes.

C alterna entre mergulho e subida nas zonas de natação. Continua a nadar para terra para subir e sair. T abre a garagem, F permite usar um veículo próximo. O ruído da corrente, os motores e o contacto com a estrada são gerados em Web Audio e seguem o volume de efeitos.

Depois de compilar, executa `node tests/story.cjs` para verificar a progressão, o acesso aos pontos das 24 zonas e as ligações das lojas aos terminais. `node tests/streets.cjs` requer Playwright com Chromium e testa a passagem em Tete, portas, áudio, água e mapa em ecrã estreito.

## Às 05h17

O apito de um comboio acorda Entreáguas. No pontão, a rede trouxe uma mala. Escolhe investigar ou explorar primeiro. A Ilha, a Baía do Pomar, Mossuril e Nampula ficam acessíveis a partir dos terminais. As localidades são cenários compactos de ficção. A viagem de barco entre a Ilha e o pomar é animada. As outras ligações são rápidas, gratuitas e reversíveis.

Q → Pista mostra o próximo passo. J abre o diário de pistas, M traça uma rota local e I mostra a mochila. Ocultar a missão conserva todas as pistas. A bicicleta é gratuita em qualquer zona. No Centro Comunitário de Entreáguas, a Bina ajuda a Lia a recuperar o mapa do cais. Na banca amarela há um músico à procura de uma mala trocada.

A campanha cobre M01–M38. Na oficina podes comprar as seis peças por 600 MT, recolher 12 madeiras na mata de Mossuril, 6 argilas e 4 fibras no estaleiro do pomar ou resolver o enigma com uma maquete gratuita. A mesa da rádio aceita uma sequência de sons ou a leitura dos tempos de gravação. Em Nacala-Porto podes nadar até à bóia e mergulhar ou pedir uma fotografia à Yara. Cada caso do Acto II reúne três provas e uma escolha. Podes visitar as regiões por qualquer ordem. O diário regista as conclusões pela ordem da história.

Os jogos anteriores mantêm a posição, saldo, blocos e progresso da casa. Se já entregaste as mangas, lê o recado da Bina e investiga o recibo pelo diário. O pagamento é único. Também podes visitar Entreáguas pelo terminal para investigar a mala. O diário permite consultar o recibo e o desenho já encontrados.

## Actualizar uma partida

Guarda a partida e abre [jogar.html](https://ekumi.danielpro.dev/jogar.html) no mesmo navegador e perfil. Confirma a versão e escolhe Continuar. Evita limpar os dados do site. Se abrires um ficheiro HTML independente, exporta a partida no ficheiro anterior e importa-a no novo.

## Jogar

Serve a pasta dist como conteúdo estático em HTTPS ou localhost. Para testar localmente, usa `python -m http.server 8123 --directory dist --bind 127.0.0.1` e abre http://127.0.0.1:8123. Requer WebGL. A primeira visita em linha permite guardar os recursos para utilização offline.

WASD ou setas para andar, Shift para correr, espaço para saltar, arrastar para orientar a câmara, roda do rato para aproximar, E para interagir, I para a mochila, M para o mapa, F para entrar e sair dos veículos, Q para mais acções, G para construir, T para rodar, U para desfazer e Esc para sair do modo ou fazer pausa. No ecrã táctil, usa o comando virtual e os botões.

H oculta ou mostra o painel. V alterna entre primeira e terceira pessoa. No mapa escolhe o destino e confirma a rota. A mochila permite ocultar a missão. Os botões do cais permitem viajar ou pescar sem aceitar uma encomenda. A pesca paga 60 MT por captura e cada molho de madeira recolhido vale 25 MT.

Com G entras no modo de construção livre. Nos terrenos verdes do mapa escolhe um material com 1 a 9, arrasta para apontar e coloca com um clique ou E. Repete R ou o botão direito até a barra de remoção encher. K abre a bancada, Z troca entre os blocos e as peças fabricadas. O limite por partida é 1000 blocos e a altura máxima é 15. Os edifícios históricos e os caminhos públicos estão protegidos. O talhão da casa usa a construção por etapas com B.

Fala com Amina, regressa ao barco e atravessa para a Baía do Pomar. Fala com Safina e procura os dois cestos nas mangueiras marcadas. Volta de barco e entrega a encomenda à Celina, sob o toldo amarelo. A oficina da Lina vende as peças da casa. Entra pela porta quando estiver pronta e procura o azul da fortaleza. A baía é fictícia. As distâncias são encurtadas para o jogo.

[Plano de expansão e cronologia](PLANO.md)

## Som

A faixa original «Maré da Ilha» dura 80 segundos. O primeiro toque ou clique inicia o áudio. Em Definições podes regular música, ambiente e efeitos separadamente. As falas aparecem em cartões de texto. A música baixa durante as conversas. As pisadas usam excertos adaptados de [Fantozzi’s Footsteps](https://lpc.opengameart.org/content/fantozzis-footsteps-grasssand-stone) (CC0). Há variação por pé e piso, com filtragem para madeira e síntese de reserva.

## Progresso local

Três partidas por perfil. Gravação automática nas transições e a cada minuto, e gravação manual na pausa. IndexedDB no navegador, com alternativa localStorage se não abrir, e SQLite na aplicação Tauri. A edição portátil para Windows usa o armazenamento do navegador. Usa Partidas → Exportar e Importar para transferir um ficheiro JSON. Limpar os dados do navegador ou mudar de perfil pode tornar as partidas indisponíveis. Guarda uma cópia.

## Compilar e verificar

- Node.js 24, `node build.mjs` gera o JS a partir de src e actualiza a versão da cache. Three.js r160 está incluído em dist com a respectiva licença. Sem pedidos a CDN.
- `node tests/story.cjs` exercita o percurso, as alternativas gratuitas e a migração sem precisar de renderizar gráficos.
- Com Playwright e o Chromium instalados, `node tests/check.cjs` serve localmente e percorre a missão, gravação, importação, troca de idioma, recuperação offline e fortaleza. CHROME_EXE pode indicar um Chromium já instalado.
- `node tests/update.cjs` verifica actualização em dois separadores e reabertura offline.
- Windows x64 com Rust, MSVC e WebView2, `cd desktop` e `cargo build --release --locked`. O binário inclui os recursos de dist.
- O protótipo contém dezassete zonas com casas modulares na Ilha. O interior da casa, o resto do país, as contas, a sincronização e o multijogador ficam para etapas posteriores.

## 0.7 · Rádio Maré

Escolhe um nome e segue a investigação até Tete. No diário J, alterna entre a campanha e S03–S10, com E em cada paragem. S01 e S02 começam com Bina e o músico. E lê um dos 14 envelopes. As letras dos selos revelam uma gravação. O idioma dos papéis muda junto com o jogo.

F escolhe transporte local ou permite descer. Mota 220 MT, carro 480 MT, com compras permanentes por partida. C mergulha e sobe nas zonas de banho de Entreáguas, Ilha, Nacala e Pemba. P abre a loja ou o celular de 120 MT em Nampula, Nacala, Quelimane e Tete. Empréstimo simulado de 300 MT, sem juros. As fotos PNG vão para as transferências. As compras e dívidas só afectam a partida.

E encontra utensílios e recolhe recursos marcados. E abre acções junto a moradores. A barra começa em 50/100 e reage a trabalhos, ofertas e agressões. A catana é uma peça de colecção. As mãos acompanham os movimentos em primeira pessoa.

Validação adicional com `node tests/life.cjs` para a câmara, o PNG, a colecção e a persistência.

## 0.8 · Chimoio

Escolhe Chimoio no terminal. Podes andar pela praça, ler a carta com E e entrar a pé na cantina e na escola. A M19 segue o recibo encontrado em Tete na M18. Guarda as pistas da Paula, da banca, do desenho e do armário. Regressa à Paula para conferir a data e escolher a forma da entrevista. Depois da entrevista, apanha o comboio para o Dondo no terminal.

Há 15 zonas, 19 missões principais, 12 trabalhos locais e 15 cartas. A nova carta é independente dos 14 selos originais. Em J → Secundárias, segue S29 ou S30. Usa X em cada paragem. S29 paga 105 MT. S30 entrega o Caderno da Lídia para alternar entre manhã e poente em Chimoio. Usa N para conversar com os moradores. O respeito e as escolhas alteram as respostas.

Com o jogo compilado, `node tests/story.cjs` cobre a migração, os dois finais de M19 e as recompensas. `node tests/chimoio.cjs` percorre as duas salas em Chromium, recupera pistas após recarregar e confirma o caderno.

## 0.9 · O banco número oito

A história vai até M40. Há 24 zonas, 40 missões principais, 30 histórias locais e 24 cartas. O Dondo está disponível no terminal desde o início. A ligação de comboio a Chimoio é uma viagem rápida. A carruagem visitável é uma exposição. O comboio de mercadorias em segundo plano é decorativo.

- E permite recolher o recado do Bento, comparar a maquete e entrar na investigação da carruagem e da escola de ofícios. As provas ficam guardadas mesmo que a M19 esteja em curso. A escolha de convidar Dário fica no diário.
- J → Secundárias dá acesso a S31 e S32. E regista cada paragem. A primeira dá 120 MT e coloca as marcas de orientação na maquete. A segunda dá uma camisola que se pode vestir ou guardar em J.
- E junto da bola inicia o desafio gratuito de cinco penáltis. Usa as setas esquerda e direita, espaço ou os três botões no ecrã. O recorde fica na partida. Esc permite sair.
- A carta com uma nota musical é independente da sequência dos 14 selos originais.

`node tests/dondo.cjs` verifica os interiores, a retoma de pistas, os penáltis e a camisola em Chromium. `node tests/story.cjs` cobre ainda as duas escolhas da M20, as 36 paragens de S03–S10 e S29–S32 e a migração a partir da 0.8.

## 0.16 · Vida nas 16 zonas

- Q → Saúde mostra saúde, energia, alimento e ar. C mergulha e volta à superfície nas cinco zonas de mar. Sem ar, a saúde desce. No hospital regressas com o progresso e as posses.
- O abre a rua comercial. Escolhe uma porta, anda até ao balcão e usa E. Há doze destinos, incluindo o banco e as lojas de roupa e materiais.
- F permite usar os veículos estacionados no terminal. F também abre a garagem à distância e permite sair. A bicicleta é grátis. A mota e o carro têm aluguer local ou compra, combustível e manutenção partilhados.
- E recolhe utensílios e trabalha nas marcas. Aproxima-te dos materiais largados. Há manutenção gratuita no menu dos utensílios. As nove receitas usam os materiais da mochila.
- Na lagoa do pomar, espera pelo lançamento e usa E na faixa verde. O peixe sobe até à cana e a venda rende 60 MT.

O teste de navegador `node tests/everyday.cjs` usa Playwright e CHROME_EXE. Com `SNAPS=1`, grava capturas na pasta de trabalho acima do projecto. Esta bateria histórica termina na M20.

## 0.19 · Construir por conjuntos

Em G, abre Q e escolhe Modelos para colocar uma varanda, uma banca ou um pórtico. A primeira barra define o material principal. T roda o modelo e E coloca as peças. Cada conjunto pode ser alterado peça a peça.

Em Copiar área, usa E em duas peças nos cantos opostos da caixa, incluindo a altura. Colar fica activo após a segunda marca. A primeira marca define o eixo horizontal da rotação, com a base à altura da peça mais baixa dos dois cantos. U desfaz e Y refaz o conjunto. O histórico e a cópia existem apenas na sessão dessa partida. Em Pintar área, escolhe o acabamento antes de marcar os cantos.

O teste de navegador `node tests/groups.cjs` cobre a selecção, a rotação, a pintura, os modelos, o inventário e a recuperação da partida. Usa Playwright e CHROME_EXE.

## 0.20 · Casas no modo de construção

Abre G → Q → Casas. O estúdio ocupa 5 × 5 e a casa com duas divisões ocupa 7 × 6. A planta permite escolher paredes, cobertura, mobiliário e luz. Ir ao Pomar procura uma posição livre sem construir. Posicionar permite escolher o local com a mira. Usa T para rodar, E para confirmar, U para desfazer e Y para refazer.

Sai com G. E abre ou fecha a porta mais próxima. E acende ou apaga a luz mais próxima quando indicada, ou usa Q para a escolher. Ao construir, R mantém a função de remoção. Os elementos fornecidos com a planta não usam o inventário da bancada. O limite continua a ser 1 000 peças.

O teste de navegador `node tests/homes.cjs` usa Playwright e CHROME_EXE. Inclui a colocação de duas casas, a passagem por duas portas, as luzes, o inventário e o restauro. As gravações da 0.19 continuam válidas. Usa a 0.20 para reabrir gravações que incluam as novas casas.
