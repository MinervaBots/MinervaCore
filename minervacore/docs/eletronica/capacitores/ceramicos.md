---
sidebar_position: 1
title: 1. Capacitores Cerâmicos (MLCC)
---

# Capacitores Cerâmicos - MLCC

> Olá a todos! Vou tentar falar um pouco sobre os capacitores cerâmicos MLCC, que é provavelmente o tipo de capacitor mais usado na maioria dos circuitos, pois praticamente todo circuito auxiliar tem pelo menos um dele!

![image.png](/img/uploads/1798530317390-image.png)

## O que é um capacitor cerâmico MLCC?
Bom, esse capacitor da imagem é o clássico cerâmico SMD, ele é o MLCC, a sigla significa *multilayer ceramic capacitor*.
Pelo nome dá para ter uma ideia de como ele é, sua interna tem diversos capacitores bem finos empilhados e conectados em paralelo (soma-se a capacitância).

![image.png](/img/uploads/1798568232000-image.png)

Não vou entrar nos detalhes de fabricação deles pois não é o foco aqui, mas você pode encontrar todas as informações neste artigo: [Murata - Basics of capacitors [Lesson 3] How multilayer ceramic capacitors are made](https://article.murata.com/en-global/article/basics-of-capacitors-3)

O que é importante saber dos capacitores MLCC é que eles são normalmente bem pequenos em comparação a qualquer outro tipo de capacitor, você encontra MLCCs de até 0201, 0402, 0603 e esses encapsulamentos minúsculos, ele também é barato e não possui polaridade.

## Classes e materiais dielétricos
O dielétrico é camada do material cerâmico isolante que fica entre os eletrodos internos
do capacitor, ele que é responsável por armazenar energia e definir o comportamento do capacitor no circuito,
por isso é muito importante se atentar a essas especificações quando está dimensionando um capacitor.

### Classe 1
O primeiro tipo de classe de material dielétrico que temos é a 1, ela é uma classe feita para ser estável e com isso
ela acaba tendo pouca capacitância por volume. Estável aqui quer dizer que o valor de capacitância tem pouco variação relacionada a fatores externos.

> Essa estabilidade tem um custo, capacitores da classe 1 são bem mais caros que os da classe 2 e as vezes não são necessários no circuito!

:::tip Quando usar classe 1?
Por ter um valor de capacitância bem preciso, esses capacitores vão ser usados em osciladores, filtros de alta precisão, PLLs, temporizadores e circuitos nesse estilo que precisão ter a melhor precisão possível.
Um exemplo real é em circuitos de timers para gerar frequência em um emissor infra-vermelho por exemplo, em um circuito de modo astável tem um capacitor para estabilizar os comparadores, ele precisa ter uma precisão excelente para gerar a frequência que você define com os resistores.
:::

> Fisicamente não tem muita diferença, ele se parece com um cerâmico normal só que normalmente tem a cor mais clara.

#### Classificação
Para identificar capacitores dessa classe existe um código, normalmente (quase sempre), quando se usa capacitores da classe 1 você vai usar os C0G (NPO), ele é facilmente encontrado assim como os da classe 2, mas é aquilo, provavelmente será bem mais caro.

Nessa tabela você vê o que cada letra significa, incluindo do modelo C0G:

![image.png](/img/uploads/1798569051453-image.png)

### Classe 2
A classe 2 já é a mais comum, ela tem como característica ter muita capacitância e variar com a temperatura, tensão e tempo.
O principal motivo disso é o material que a classe 2 utiliza, é o titanato de bário, um ferroelétrico, quando fica abaixo da temperatura de Curie (uns 125°), o cristal se alonga e polariza em pequenas regiões, isso reduz a capacitância.

> Como eles entragam uma capacitância bem maior em encapsulamentos pequenos são bem vantajosos, mas tem que tomar cuidado com a imprecisão! É recomendado o uso em circuitos de desacoplamento e filtragem, fora disso pode ser perigoso.

#### Classificação
Assim como na classe 1, temos os códigos para identificar a classe, os mais comuns que você encontra são os X7R e X5R. O código aqui é fácil de entender, é a temperatura mínima, máxima e a tolerância de variação:

![image.png](/img/uploads/1798569697150-image.png)

:::warning Atenção
É importante notar que o código trata temperatura e tolerância de fabricação, ela não vale nada sobre as perdas com tensão DC, vamos falar disso mais para frente!
:::

> Uma recomendação geral e padrão é sempre tentar pegar capacitores X7R ou X8R, por terem uma segurança melhor, os X7R são bem fáceis de encontrar. Se você precisa de um capacitor que só encontra em X5R, provavelmente está procurando um alto valor de capacitância e talvez o cerâmico MLCC não seja a melhor opção para seu caso!

### Comparação geral

No fim acho que acaba ficando claro qual classe usar, a recomendação geral é:
- C0G (NP0): Osciladores, filtros de precisão, temporização, PLLs, etc.
- X7R: Bypass, desacoplamento, filtros básicos e uso geral em circuitos que não utilizam a capacitância como referência precisa.
- X5R: Capacitância alta em encapsulamentos minúsculos, aqui alerto novamente que talvez se você só encontra capacitores cerâmicos do valor que quer nessa classe, provavelmente está procurando o tipo errado, capacitâncias altas são mais recomendadas com tântalo ou eletrolítico.

Nesse gráfico conseguimos ter uma ideia a relação da temperatura com as classes e também o porque o C0G é estável.

![image.png](/img/uploads/1798601762600-image.png)

## Capacitância Real
Como falamos, os MLCCs da classe 2 sofrem alguns problemas que mudam seus valores de capacitância, não apenas com a temperatura, diferente dos da classe 1 que são estáveis a todo momento.
Um dos maiores problemas na classe 2 além da temperatura é também a tensão aplicada a eles.

### DC Bias
Esse é o que mais devemos tomar cuidado, pois ele trás um problema real de dimensionamento que pode trazer grandes falhas ao circuito.

O DC Bias é um efeito que a tensão contínua (DC) faz em capacitores cerâmicos, basicamente a tensão cria um campo que prende os domínios em uma direção só, isso faz com que tenha menos domínios livres para responder ao sinal, com isso, o valor de capacitância vai cair.
E aqui entra um ponto importante, o que é levado em conta não é só a tensão e sim o campo eletromagnético, ou seja, a tensão dividida pela área de espessura e por isso capacitores X5R não são recomendáveis, seu material dielétrico é muito fino para conseguir ter altos valores de capacitância, mas por esse mesmo motivo está mais sucinto ao efeito DC Bias perdendo valor de capacitância de acordo com a tensão contínua aplicada.

Nessa imagem conseguimos observar o quanto um capacitor X5R de encapsulamento menor sofre mais perda de capacitância com o aumento da tensão:

![image.png](/img/uploads/1798602319301-image.png)

#### Como dimensionar considerando o DC Bias?
> Aqui entramos em detalhes muito importantes, o mais óbvio é se atentar a tensão máxima que seu capacitor é, quando você vai comprar um cerâmico ele vai ter seu valor de tensão e aquilo deve ser levado a risca, tente ficar sempre em apenas 60% da tensão máxima do seu capacitor no circuito.
Então se você tem um circuito para um bateria 4S (~16.8V) nunca use capacitores de 16V, talvez nem de 25V, prefira sempre o de 50V e classes como X7R ou C0G, fuja de outras. É importante ressaltar que isso é uma dica para não precisar fazer uma verificação complexa, mas o ideal é olhar a curva exata que o capacitor que você está adquirindo tem.


:::tip Dica
Capacitores de capacitância baixa para bypass no geral não é tão necessário um cálculo absurdo, claro que se você ficar, excelente, mas no geral seguir a regra da tensão já é o suficiente nesses casos.
:::

#### Simuladores
Para os que querem fazer análises mais precisas ou tem apenas curiosidade vou recomendar alguns simuladores aqui que vocês podem usar.

O primeiro é o
[K-SIM](https://ksim3.kemet.com/capacitor-simulation), ele
é um simulador muito completo sobre capacitores, você consegue simular não apenas cerâmicos e não só o DC Bias, você pode analisar diversos gráficos e dados sobre o capacitor específico que você ta querendo usar, podendo ainda ter o mesmo modelo com o Part Number.

Um detalhe que é importante falar é: se você não achou o capacitor que você ta querendo usar, cuidado! Pode ser uma fabricação feita fora dos limites e talvez nem tenha o valor que você ta realmente procurando. Vale a pena analisar.

Aqui tem uma simulação que fiz com modelos de capacitores cerâmicos de 1uF com diferentes encapsulamentos e tensão limite, ele é um capacitor que faz parte do circuito de alimentação do ESP32-WROOM que é alimentado com 3.3V e nesse caso podemos ver que a diferença não é tão absurda, então dá para usar o 0805!

![image.png](/img/uploads/1798603393818-image.png)

Outro simulador que você podem dar uma olhada é o [SimSurfing - Murata](https://ds.murata.com/simsurfing/mlcc.html?lcid=en-us),
ele é basicamente uma planilha com diversos modelos de capacitores cerâmicos e lá você consegue encontrar um modelo e analisar sua curva DC Bias também, aqui um exemplo:

![image.png](/img/uploads/1798603738114-image.png)

Onde está circulado com uma seta apontando (eu tentei esse site tem muitas informações kkkk) é onde você consegue ver o DC Bias do modelo selecionado, e também na imagem tem um exemplo de um capacitor 0603 10uF 4V X5R, você pode ver que tem 3V ele tem praticamente 1uF, na real ele nem começa com 10uF.


:::warning Repito
Fuja de capacitores cerâmicos de mais de 10uF, até 4.7uF é até aceitável, 10uF provavelmente um de tântalo seria melhor, mas talvez até vá dependendo, maior que isso, você provavelmente está tentando resolver algo com o componente errado!
:::

### Tempo
Sim, o tempo também afeta capacitores da classe 2, porém aqui é um pouco interessante.

> Um capacitor da classe 2 perde de 1 a 2% de capacitância por década de horas (são saltos de casas: de 1h a 10h, de 10h a 100h, e ai por diante), a Vishay mostrou isso para X7R nesse estudo aqui: [Time-Dependent Capacitance Drift of X7R MLCCs
Under Exposure to a Constant DC Bias Voltage](https://www.vishay.com/docs/45263/timedepcapdrix7rmlccexptoconstdcbiasvolt.pdf)

A queda é aproximadamente linear em escala logarítmica de tempo, o que pode parecer assustar, afinal isso começa a contar na fabricação. Porém, tem um fator interessante, se você aquecer o capacitor acima da temperatura de Curie (aqueles 125º), o processo é reiniciado, então na soldagem o seu capacitor vai ter a capacitância resetada! O que é legal e mostra o porquê alguns capacitores
soltos ou já soldados a muito tempo tem uma capacitância menor do que o valor indicado, na solda ele volta a um valor mais próximo do original.

:::tip Lembre-se
No fim, em um MLCC da classe 2, esses fatores podem mudar sua capacitância: Tolerância de fabricação, temperatura, DC Bias e tempo de vida.
:::

## Comportamento em Frequência
Isso é um ponto muito curioso, todo capacitor real é na verdade um circuito RLC em séria, pois ele tem a capacitância, uma resistência (ESR) e uma indutância (ESL).

Aqui os MLCCs se destacam, eles tem um ESR e ESL muito baixas, então eles são bem próximos do ideal. Capacitores eletrolíticos tem ESL altas, capacitores de tântalo além da ESL alta também tem ESR alta.
Um ponto a destacar é que a classe 2 (coitada da classe 2) tem uma ESR maior que a classe 1, mas relaxa que não é nada absurdo, é que a classe 1 é quase um modelo ideal de projeção.

Essa é a equação que faz forma de V em função da frequência:

![image.png](/img/uploads/1798604704403-image.png)

Aqui os pontos importantes são:
- Abaixo da frequência de ressonância: A capacitância manda e |Z| cai com a frequência.
- Na frequência de ressonância: Reativos se cancelam e |Z| = ESR
- Acima da frequência de ressonância: O componente se comporta como indutor e |Z| sobe.

Tá, mas o que isso importa?

A questão aqui é que dependendo da frequência, talvez seu componente tenha que ser redimensionado. É algo mais difícil de acontecer, mas pode acontecer.
O que precisa ter em mente é que valores menos são melhores em alta frequência até a frequência de ressonância, quando você passa dela você tem que reduzir a indutância no circuito com trilhas curtas, vias próximas e por ai vai, pois a indutância das trilhas e vias se somam a ESL.

Se for trabalhar em frequências muito altas como MHz, GHz, etc. vale a pena conferir o estudo feito pela Murata: [Guidelines for EMI Suppression (EMC) Section 1
Chapter 6 EMI suppression filters](https://www.murata.com/en-eu/products/emc/emifil/library/knowhow/basic/chapter06-p6)

E claro, naqueles simuladores que botei aqui acima vocês também conseguem analisar o comportamento do componente em relação a frequência!

## Conclusão geral: Cerâmicos são ruins?
Óbvio que cerâmicos não são ruins, na maioria das placas que você ver vão ter dezenas e as vezes centenas deles, mas eles devem ser bem dimensionados.
Umas dicas para dimensionamento:

1. Analise a função do capacitor, ele é para o que? Um temporizador, oscilador, PLL? Use C0G. É bypass ou filtragem padrão? Use X7R.
2. Temperatura importa? Sim, nos da classe 2, então se tiver um regulador ou mosfet que esquenta próximo do capacitor, fique atento e prefira X7R sempre!
3. Tensão nominal sempre com muita folga em relação a tensão máxima do circuito.
4. Se precisar de um valor de capacitância razoável (sem necessariamente toda precisão da classe 1), fique atento à capacitância efetiva considerando temperatura, tolerância de fabricação, DC Bias e até o envelhecimento.
5. Qual encapsulamento? É importante relacionar ao DC Bias, eu particularmente gosto de me manter entre o 0603 e 0805 para tensões baixas, mas nunca passo de 1uF. Se for uma tensão maior e uma valor de capacitância considerável (>nF) considere encapsulamentos maiores e faça o dimensionamento correto.

> Escolha o cerâmico certo e ele vai te amar!
