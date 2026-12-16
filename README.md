# TauTech

[Explorar os dez laboratórios](https://rosivaldsilva-dev.github.io/TauTech/)

Quando ensino repetição, gosto de separar duas perguntas. Quantas vezes passei pelo porteiro? Quantas bolas coloquei na caixa? Na [quadra de lógica](https://rosivaldsilva-dev.github.io/TauTech/quadra.html), basta mudar a regra de coleta para que os resultados sejam diferentes. O fluxograma está pintado no chão e o percurso acompanha o programa em Java.

Quero usar o TauTech para estudar e para levar experiências como essa à sala de aula. Minha sugestão é prever o resultado, mexer em uma variável por vez e tentar explicar o que mudou.

## O que experimentar

| Laboratório | Primeira investigação |
| --- | --- |
| [BitLab](https://rosivaldsilva-dev.github.io/TauTech/#contador) | Por que todos os tambores se movem na passagem de 7 para 8? |
| [LoopLab](https://rosivaldsilva-dev.github.io/TauTech/looplab.html) | O que acontece com cada laço se a fila estiver vazia? |
| [Fábrica de Objetos](https://rosivaldsilva-dev.github.io/TauTech/labs.html#fabrica) | Duas referências podem alterar o mesmo robô? |
| [WebLab](https://rosivaldsilva-dev.github.io/TauTech/labs.html#web) | O que continua funcionando quando desligamos o ouvinte do botão? |
| [CoreLab](https://rosivaldsilva-dev.github.io/TauTech/labs.html#core) | Quem espera mais quando mudamos a política de escalonamento? |
| [DataLab](https://rosivaldsilva-dev.github.io/TauTech/labs.html#dados) | Como listar alunos sem nota? |
| [CircuitLab](https://rosivaldsilva-dev.github.io/TauTech/labs.html#circuitos) | Qual porta acende a saída de transporte? |
| [NetLab](https://rosivaldsilva-dev.github.io/TauTech/labs.html#rede) | Que etapas desaparecem quando o endereço já está em cache? |
| [StructLab](https://rosivaldsilva-dev.github.io/TauTech/labs.html#estruturas) | Quantas comparações são necessárias para encontrar 23? |
| [NeuronLab](https://rosivaldsilva-dev.github.io/TauTech/labs.html#neuron) | Aumentar a taxa sempre melhora a aprendizagem? |

## Execução e testes

Baixe o repositório e abra index.html em um navegador moderno. As simulações rodam localmente. Links de referência externos precisam de internet.

Com Node.js e um JDK 21 disponíveis, execute na raiz do projeto

```sh
node test.cjs
node looplab.test.cjs
node quadra.test.cjs
node labs.test.cjs
```

Os testes verificam os cálculos e a execução dos exemplos. Para conferir a interface, teste o reinício, os controles de cada experiência e o retorno ao portal. Na quadra, o arquivo Quadra.java pode ser baixado e executado com java Quadra.java. Digite os dois inteiros indicados na tela.

## Alcance

Material complementar em validação. BitLab reúne nove experiências e LoopLab reúne seis. Cada um dos outros oito laboratórios começa com uma simulação guiada. O DataLab exemplifica junções em memória. O NetLab representa uma rota lógica simplificada. O NeuronLab usa dados fictícios de treinamento. O código da Fábrica de Objetos ilustra chamadas de métodos em Java.

Rosival Donizeti · Projeto educacional desenvolvido com auxílio de IA.
