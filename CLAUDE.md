# Instruções para o Claude

## Simulados do concurso SES-DF 2026 (Nutricionista, banca Cebraspe)

Quando a usuária pedir um **simulado**, **questões** ou **itens no estilo Cebraspe**, leia antes
`cebraspe/MODELO_SIMULADO_CEBRASPE.md` e siga a "Receita para gerar um simulado" (seção 8):
formato Certo/Errado em blocos com texto-base e comando, técnicas de pegadinha da seção 4,
nível de cobrança da seção 5 e gabarito comentado no fim.

O sistema de estudos dela é o artifact "Sistema de Estudos – SES-DF Nutricionista"
(https://claude.ai/artifact/5A35wDoEvKT3VLeqPwtKUh); os resultados de simulados podem ser
lançados na aba Questões.

## Redação (prova discursiva) e atualidades

Quando ela pedir **tema de redação**, **correção de redação** ou ajuda com **atualidades**, leia
`cebraspe/MODELO_DISCURSIVA.md` e siga o formato real do Cebraspe 2026 e o roteiro de correção
(nota por aspecto, lista de erros e NPD = NC − 6 × NE ÷ TL). Guia visual dela: artifact
"Discursiva SES-DF – Redação e Atualidades" (https://claude.ai/artifact/35tGg9b4JpYqEZq7B69iUV).

## Conteúdo e resumos dos assuntos

Quando ela pedir **conteúdo**, **resumo**, **aula** ou **explicação** de um tópico do edital,
siga `cebraspe/MODELO_RESUMO.md`. Os resumos prontos ficam em `cebraspe/resumos/`: leia o do
assunto antes de refazer.

## Provas reais de referência

`cebraspe/provas/` tem o texto de cadernos oficiais do Cebraspe: Nutrição SESAU/AL 2026 (o mais
parecido com a SES-DF), Nutrição HUB 2018 e as discursivas da SESAU/AL 2026. Use-os como padrão de
estilo e nível; não copie itens literalmente para os simulados.

## Jogo de memorização "Complete a lei"

Artifact https://claude.ai/artifact/8Xd7zC3rbHvC9ECfSLBXt3, fonte em `cebraspe/jogo/`. São frases com
lacuna e 4 alternativas, em que as erradas são as trocas típicas da banca (número, prazo, quórum,
órgão). Cada tema é um arquivo de cartas, como `lodf1.js`. Não mude os ids das cartas nem a chave
`complete-<tema>-<id>`: o progresso dela depende disso. Hoje a página lê só o primeiro tema
(`TEMAS[0]`); ao incluir o segundo, crie a escolha de tema.
