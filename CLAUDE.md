# Instruções para o Claude

## Regra fixa: todo PDF com questões entra no sistema de estudos
Pedido da usuária: ao fazer **qualquer PDF com questões** (simulado, treino, provas anteriores, de qualquer
matéria ou banca), o sistema precisa conhecer as questões antes de o PDF ser entregue. Ela responde no PDF,
conta no jogo quais errou e quais deixou em branco, e treina essas. Não pergunte se deve incluir: inclua.

Sistema em uso: artifact "Estudo SES + SEEDF" (https://claude.ai/artifact/CUfojUeGbQok4uKkZ2VmYb).
O antigo, só da SES-DF, não recebe mais simulados.

1. Leia os arquivos que estão no ar e a versão atual antes de mudar.
2. `simulados.json`: acrescente `{id, nome, t, tema, bc, e:[], b:[], q:[{g, i, c, a, tx}]}`, com
   **a mesma numeração do PDF**. `t` = item do edital; `bc` = `c` (Cebraspe) ou `q` (Quadrix);
   `g` = C ou E; `i` = enunciado; `c` = comentário; `a` = assunto; `tx` = texto-base, se houver.
   Questão de múltipla escolha vira Certo ou Errado, com o mesmo número, e avise a usuária.
3. `cartas2.js`: uma frase com lacuna por questão, ligada por `"<id>:<número>"`, com 3 alternativas erradas
   que sejam as trocas típicas da banca. Não mude ids que já existem: o progresso dela depende deles.
4. No PDF, na caixa "Como fazer", escreva o nome exato do simulado no sistema.
5. Rode `python3 cebraspe/ferramentas/conferir_pdf.py arquivo.pdf <id> simulados.json`.
6. Teste no navegador contar erros e brancos e jogar. Só então atualize o artifact e entregue o PDF.
7. Se refizer um PDF com outra numeração, atualize o sistema junto e avise qual PDF vale.

O visual dos PDFs é o do "Treino Cebraspe": título azul, cartões por bloco, C e E à direita, folha de
respostas e gabarito comentado com selo verde (C) e vermelho (E).

## Regra fixa: todo PDF de teoria vira lição no jogo
O jogo tem dois modos: "Jogar o que errei" e "Aprender a teoria". Quando a usuária mandar um PDF de aula ou uma
diretriz, transforme em lições em `teoria.js` do mesmo artifact, sem perguntar:

1. Uma lição por ponto do assunto: `L(matéria, id, [itens do edital], nome, fonte, [5 a 7 frases de leitura],
   [frases que já existem], [[id novo, frase com {}, certa, [3 erradas], explicação]])`. De 6 a 13 questões por lição.
2. Escreva com palavras próprias, simples e curtas. Nunca copie o texto do cursinho. Cite a fonte e o ano da diretriz.
3. Confira números e prazos na fonte oficial e avise quando a aula estiver desatualizada.
4. Não mude ids que já existem. Matéria nova entra com `novo(id, nome, disciplina, depois de qual)`.
5. O artifact não tem mais caderno de erros, a pedido dela: o jogo faz esse papel.

O repositório é público: não salve aqui resultados nem dados pessoais da usuária.
