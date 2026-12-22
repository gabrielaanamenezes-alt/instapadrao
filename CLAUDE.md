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

## Jogo "Complete a lei" (dentro do sistema de estudos)

Fonte do sistema em `cebraspe/sistema/` (artifact 5A35wDoEvKT3VLeqPwtKUh); ao mudar, publique os mesmos
arquivos nele. Antes de editar, confira se a versão no ar é igual à do repositório.

- `simulados.json`: todos os simulados, com gabarito, comentário e assunto por item (`e` e `b` são os erros
  e brancos que ela já contou no chat). **Ao criar um simulado novo, inclua-o aqui**, para ela poder contar
  o resultado por voz no sistema.
- `lodf1.js` e `cartas2.js`: frases com lacuna; as alternativas erradas são as trocas típicas da banca.
  Não mude os ids das cartas: o progresso dela (`complete-<tema>-<id>`) depende disso.
- `jogo.js`: o jogo, a leitura da fala e o panorama. Item errado sem frase pronta entra como Certo ou Errado,
  e o Claude da própria página pode criar a frase com lacuna.
