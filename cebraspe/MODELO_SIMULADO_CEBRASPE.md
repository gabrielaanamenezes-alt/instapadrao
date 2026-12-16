# Modelo de prova Cebraspe – SES-DF 2026 (Nutricionista)

Guia de referência para montar simulados no estilo do Cebraspe para o concurso
**SES-DF 2026 – Especialista em Saúde – Nutricionista (Edital nº 1, de 15/12/2026)**.
Quando a Gabriela pedir "um simulado de N questões de tal assunto", siga a
seção 8 (Receita) e use as seções 2 a 7 como padrão de estilo e de nível.

Fontes usadas para modelar (lidas na íntegra):
- Caderno oficial Cebraspe – Residência Multiprofissional HUB/UnB 2018, área Nutrição
  (120 itens Certo/Errado) – `cdn.cebraspe.org.br/concursos/HUB_18_MULTIPROFISSIONAL/arquivos/370_RMULT_002_01.PDF`
- Caderno oficial Cebraspe – Prefeitura de São Cristóvão/SE 2023, Nutricionista
  (múltipla escolha A–D; só como contraste de formato).
- Caderno oficial Cebraspe – SESAU/AL 2026, Especialista em Saúde – Nutrição (C/E, 120 itens,
  mesmo formato da SES-DF): texto em `cebraspe/provas/sesau-al-2026-nutricao.txt`. **É a referência
  mais próxima da prova da SES-DF**: Português com texto literário (Machado de Assis, Graciliano
  Ramos) e itens de crase, colocação pronominal e sentido; ética no serviço público e ética × moral;
  em Nutrição, fibras e biodisponibilidade, DRIs (EAR × UL), caso clínico com ASG, Guias Alimentares
  (2014 e menores de 2 anos), Código de Ética CFN 599/2018, nutrição esportiva e DTHA.
- Edital SES-DF 2026, itens 8, 9, 10 e 17 (formato, pontuação e conteúdo).

---

## 1. Formato oficial da prova da SES-DF

| Prova | Itens/pontos | Mínimo |
|---|---|---|
| P1 – Conhecimentos gerais | 50 itens C/E | 10 pontos |
| P2 – Conhecimentos específicos (Nutrição) | 70 itens C/E | 21 pontos |
| Objetivas (P1 + P2) | 120 pontos | 36 pontos |
| P3 – Discursiva, texto dissertativo de até 30 linhas, tema comum a todas as especialidades | 30 pontos | 15 pontos |

- Duração: 4h30 para tudo (objetivas + discursiva), à tarde.
- **Cada item vale +1 se certo, −1 se errado, 0 em branco ou com dupla marcação.**
- Discursiva: NPD = NC − 6 × NE ÷ TL (NC = nota de conteúdo, até 30; NE = número de erros
  de português; TL = linhas escritas). Fuga ao tema = zero.
- Instrução padrão do caderno (texto real do Cebraspe):
  > "Cada um dos itens das provas objetivas está vinculado ao comando que imediatamente o
  > antecede. De acordo com o comando a que cada um deles esteja vinculado, marque, na Folha
  > de Respostas, para cada item: o campo designado com o código C, caso julgue o item CERTO;
  > ou o campo designado com o código E, caso julgue o item ERRADO."
  >
  > "Em sua prova, caso haja item(ns) constituído(s) pela estrutura **Situação hipotética:**
  > ... seguida de **Assertiva:** ..., os dados apresentados como situação hipotética deverão
  > ser considerados premissa(s) para o julgamento da assertiva proposta."

> Observação: o Cebraspe também aplica múltipla escolha (A–D) em concursos municipais
> (ex.: São Cristóvão 2023), mas **a SES-DF é Certo/Errado**. Simulados para esta prova
> devem ser sempre C/E, salvo pedido contrário.

---

## 2. Anatomia de um bloco de itens

A prova não tem "questões soltas": ela é feita de **blocos**. Cada bloco tem:

1. **Texto-base ou situação** (às vezes só uma frase de contexto), e
2. **Comando** "julgue os itens…", seguido de
3. **3 a 6 itens numerados**, cada um uma única afirmação para julgar.

### Comandos reais usados pelo Cebraspe (copie o estilo)
- "Com referência a esse assunto e a aspectos a ele relacionados, julgue os itens a seguir."
- "Acerca desse assunto, julgue os próximos itens."
- "Com relação ao diabetes melito (DM) e às condutas dietoterápicas no tratamento dessa doença, julgue os itens seguintes."
- "Considerando o caso clínico precedente, julgue os itens que se seguem, a respeito da prescrição dietética adequada para esse paciente."
- "Com base nas diretrizes da Sociedade Europeia de Nutrição Clínica e Metabolismo (ESPEN) acerca da nutrição para o paciente com câncer, julgue os itens subsecutivos."
- "A partir das composições dos cinco alimentos mostrados na tabela precedente, julgue os itens que se seguem, com base no Guia Alimentar para a População Brasileira, do Ministério da Saúde."
- "Considerando as políticas, as diretrizes e as normas que orientam a prática profissional do nutricionista, julgue os itens seguintes."
- "Com referência a essa situação hipotética, julgue os itens seguintes, com relação a diagnóstico, fatores etiológicos e tratamento da obesidade."

### Textos-base típicos
- **Parágrafo introdutório** com uma afirmação verdadeira sobre o tema (ex.: a PNAN "objetiva a
  melhoria das condições de alimentação, nutrição e saúde da população brasileira…").
- **Caso clínico com números**: sexo, idade, peso, altura, IMC, CC, PA, glicemia, HbA1c, lipídios.
- **Dois pacientes comparados** (ex.: paciente A com megaesôfago chagásico × paciente B com câncer de esôfago).
- **Tabela** (ex.: 5 alimentos com lista de ingredientes → classificação do Guia Alimentar).
- **Prescrição para calcular** (ex.: "paciente adulto com 55 kg e em nutrição parenteral").

---

## 3. Tipos de item (exemplos reais do HUB 2018)

### 3.1 Afirmação conceitual direta
> "A sarcopenia é uma síndrome geriátrica caracterizada por progressiva e generalizada perda de
> massa muscular esquelética e de força, com o risco de desfechos adversos como deficiência
> física e má qualidade de vida."

### 3.2 Situação hipotética + Assertiva
> "**Situação hipotética:** Paciente 1: sexo feminino; 15 anos de idade; altura = 165 cm; peso
> usual = 62 kg. Apresenta poliúria, polidipsia, polifagia e perda inexplicada de peso, hálito
> cetônico e fraqueza. Paciente 2: sexo feminino; 42 anos de idade; altura = 160 cm; peso
> usual = 75 kg. Queixa-se de sede constante e de consequente aumento na frequência da urina.
> Após exames clínicos e laboratoriais, as duas pacientes foram diagnosticadas com DM.
> **Assertiva:** Considerando-se os quadros clínicos apresentados pelas pacientes, é correto
> afirmar que ambas desenvolveram DM tipo 2."

### 3.3 Item que exige interpretar o caso (não decorar)
Caso: homem, 45 anos, IMC 27,9; CC 110 cm; PA 140×90; glicemia de jejum 89; HbA1c 6,4%;
CT 145; LDL 63; TG 122.
> "É indicado que o paciente reduza o consumo de alimentos ricos em gordura, em razão dos altos
> valores de colesterol total e de LDL colesterol constatados nos exames."
> (o lipidograma está normal: a justificativa é falsa)

> "A dieta adequada ao paciente é a hipocalórica, para reduzir a circunferência de cintura, já
> que ele apresenta obesidade, conforme resultados de IMC."
> (IMC 27,9 é sobrepeso, não obesidade)

### 3.4 Item de cálculo
> "A prescrição de 600 mL de solução de glicose a 50% para esse paciente não ultrapassa o
> limite recomendado da velocidade de infusão de glicose (VIG)."

> "Para suprir as necessidades de aminoácidos, o paciente deve receber pelo menos 1.100 mL de
> solução de aminoácidos a 10%."

### 3.5 Item de norma, política ou guia ("Segundo a PNAN…", "Conforme o GAPB…")
> "De acordo com a PNAN, somente o excesso de peso caracterizado pela obesidade é considerado um
> problema de saúde pública; ele afeta principalmente as crianças."

> "Conforme o GAPB, os pães feitos de farinha de trigo, levedura, água e sal são alimentos
> minimamente processados que se tornam ultraprocessados quando, além desses ingredientes
> básicos, possuem em sua composição gordura vegetal hidrogenada, açúcar e emulsificante,
> entre outros aditivos."

### 3.6 Ética e legislação profissional
> "O Conselho Federal de Nutricionistas (CFN) veda ao nutricionista solicitar exames
> laboratoriais, pois essa é uma atividade privativa dos médicos."

> "Configura infração ético-disciplinar a divulgação, com consentimento apenas verbal do
> paciente, de fotos de antes e depois do tratamento nutricional por ele realizado, por expressa
> vedação contida no Código de Ética do Nutricionista."

### 3.7 Item longo e todo correto (Cebraspe também cobra isso)
> "A Política Nacional de Alimentação e Nutrição orienta que a organização e a gestão dos
> cuidados relativos à alimentação e nutrição sejam feitas a partir do diagnóstico da situação
> alimentar e nutricional da população do território, com apoio do Sistema de Vigilância
> Alimentar e Nutricional (SISVAN)."

---

## 4. Como o Cebraspe torna um item ERRADO (técnicas de pegadinha)

Use essas técnicas para criar os itens errados do simulado. Exemplos tirados do HUB 2018
(análise própria, não é o gabarito oficial):

| Técnica | Exemplo real |
|---|---|
| **Trocar um elemento da lista** (enxertar um termo errado numa lista certa) | Vitamina A baixa associada a diarreia, infecções respiratórias, mortalidade "e ao beribéri" (beribéri é deficiência de tiamina). |
| **Absolutizar** ("somente", "sempre", "nunca", "independentemente", "todos") | "…suficiente para suprir as necessidades do recém-nascido, independentemente do estado nutricional da mãe." / "A via parenteral deve ser sempre a primeira opção…" |
| **Inverter os conceitos** | "O colostro… contém mais gordura e menos proteína do que o leite maduro." / Fibra **solúvel** "acelera o trânsito intestinal" (essa é a função da insolúvel). |
| **Trocar o número ou o ponto de corte** | Circunferência abdominal "≤ 100 cm" (homens) e "≤ 90 cm" (mulheres) para síndrome metabólica; proteína de "0,6 a 0,8 g/kg/dia" em hemodiálise (isso vale para tratamento conservador). |
| **Afirmação certa com justificativa errada** ("pois", "razão por que", "uma vez que", "já que") | "…reduza o consumo de alimentos ricos em gordura, em razão dos altos valores de colesterol" (os valores estão normais). |
| **Classificação trocada** | Paciente com IMC 27,9 classificado como obeso; adolescente e adulta com quadros diferentes chamadas as duas de DM2. |
| **Extrapolar ou restringir uma competência** | "O CFN veda ao nutricionista solicitar exames laboratoriais…" |
| **Recomendação contrária à boa prática** | "Pacientes com diarreia devem aumentar o consumo de leite e derivados." / misturar medicação líquida com a fórmula enteral. |
| **Fisiologia ou causa trocada** | "A lipodistrofia acomete somente indivíduos obesos…" / "O uso crônico de corticosteroide está associado à falta de apetite, perda de peso e hipoglicemia" (o efeito é o contrário). |
| **Desatualizar a norma** | Citar uma norma revogada como vigente (ex.: RDC 63/2000 no lugar da RDC 503/2021 para TNE). |

**Itens CERTOS** costumam ser longos, técnicos e "completos demais". Não deixe o tamanho do item
entregar a resposta: faça itens errados longos também.

---

## 5. Nível de cobrança

- **Profundidade de diretriz**, não de livro básico: ESPEN, consensos do INCA (BRASPEN),
  Diretrizes da SBD, Diretriz Brasileira de Dislipidemias/Hipertensão, KDOQI/DRC, OMS,
  RDCs da Anvisa, Resoluções do CFN, Guias Alimentares do MS.
- **Os números importam**: kcal/kg, g/kg de proteína, pontos de corte de IMC, CC, HbA1c e TFG,
  % de perda de peso, VIG, concentração de soluções, temperatura e tempo (ex.: pasteurização do
  leite humano a 62,5 °C por 30 min), prazos e percentuais de norma.
- **Aplicação**: o edital diz que os itens avaliam "compreensão, aplicação, análise, síntese e
  avaliação" (17.1.1). Pelo menos 30% dos itens de Nutrição devem depender de caso clínico ou
  de cálculo.
- **Texto literal da norma**: em políticas (PNAN, PNAB, PNPS), leis (8.080, 8.142, 11.346,
  13.709) e RDCs, o Cebraspe troca uma palavra do texto oficial (diretriz × princípio,
  "deverá" × "poderá", competência da União × do município).
- **Conteúdo local**: a SES-DF cobra normas próprias (Portaria SES-DF 374/2023 – PTNED,
  IN DIVISA/SVS 16/2017, Bancos de Leite do DF, Plano Distrital de Saúde 2024–2027). Inclua-as.
- Dificuldade de referência do simulado: cerca de 30% fácil, 50% média, 20% difícil.

---

## 6. Padrão para Conhecimentos Gerais (P1) no formato C/E

Os exemplos abaixo são modelos do padrão Cebraspe, **escritos para o simulado**; não são itens
oficiais.

**Língua Portuguesa** – sempre um texto de 15 a 30 linhas (jornalístico, de divulgação científica
ou da área da saúde), com a fonte no fim ("Internet: <…> (com adaptações)."), seguido de itens
de compreensão e de gramática no próprio texto:
- "Infere-se do texto que…" / "Depreende-se do texto que…" / "O texto tem como objetivo principal…"
- "No trecho '…', a forma verbal 'X' concorda com o termo 'Y'."
- "A substituição de 'X' por 'Y' preservaria a correção gramatical e os sentidos do texto."
- "Seriam mantidos a correção gramatical e o sentido original do texto caso o trecho '…' fosse
  reescrito da seguinte forma: …"
- "O emprego do sinal indicativo de crase em 'à …' é obrigatório."
- "As vírgulas que isolam o trecho '…' poderiam ser suprimidas sem prejuízo para a correção
  gramatical do texto."
- "O pronome 'que', em '…', retoma o antecedente '…'."

**SUS / Saúde pública** – comando curto ("Acerca da Lei nº 8.080/1990, julgue os itens a
seguir.") e itens que alteram o texto da lei; situação hipotética de gestão ("Situação
hipotética: Em uma UBS do DF, a equipe eMulti… Assertiva: …").

**Lei Orgânica do DF** – texto literal (competências, organização dos poderes, tributação e
orçamento), trocando a competência ou o órgão.

**DF e Política para Mulheres** – Lei Maria da Penha (formas de violência, medidas protetivas),
II PDPM, PDCV-Mulher, rede de enfrentamento, RIDE.

**Primeiros socorros** – situação hipotética com a conduta ("Situação hipotética: Em um
restaurante, um adulto consciente leva as mãos ao pescoço e não consegue falar. Assertiva: A
conduta correta é aplicar compressões abdominais (manobra de Heimlich)."). Sequência do SBV,
frequência e profundidade das compressões, não oferecer líquidos à vítima de intoxicação,
convulsão (proteger a cabeça, não introduzir objetos na boca).

**Discursiva (P3)** – tema comum a todas as especialidades (saúde pública ou atualidades). O
comando traz um texto motivador e pede um texto dissertativo abordando, em geral, **3 aspectos**:
> "Considerando que o texto acima tem caráter unicamente motivador, redija um texto dissertativo
> acerca do seguinte tema. [TEMA] Ao elaborar seu texto, aborde os seguintes aspectos:
> 1 …; 2 …; 3 …"

---

## 7. Distribuição de referência para um simulado completo (120 itens)

O edital não divulga quantos itens há por disciplina. A distribuição abaixo é **estimada**
pelo peso do conteúdo:

**P1 – 50 itens**: Língua Portuguesa 13 · SUS/Saúde Pública 20 · Lei Orgânica do DF 6 ·
DF e Política para Mulheres 6 · Primeiros Socorros 5.

**P2 – 70 itens**: Legislação e Ética 6 · SUS e Políticas de Alimentação e Nutrição 12 ·
Fundamentos e Avaliação Nutricional 9 · Clínica e Dietoterapia (inclui TNE/TNP) 18 ·
Ciclos da Vida 9 · Vigilância Sanitária e Segurança dos Alimentos 8 · Alimentação Coletiva e
EAN 5 · Segurança do Paciente, LGPD e Documentação 3.

### 7.1 Incidência real por assunto (Raio-X Estratégia Saúde, jun/2026)

Material que a Gabriela enviou ("Raio-X Estratégico CEBRASPE", Prof. Amanda Menon). É uma
contagem de 3 provas: PF 2025 (C/E, 70 itens), Boa Vista/RR 2025 e Camaçari/BA 2024 (as duas
de múltipla escolha). Use para pesar os assuntos dentro da Nutrição:

| Assunto | Peso | Subtemas que mais caem |
|---|---|---|
| Dietoterapia / Nutrição clínica | ~41% | DM, DRC, dislipidemias, HAS, TNE/TNP, obesidade, hepatopatias, dietas hospitalares (consistências), interação fármaco-nutriente, caquexia/oncologia, DPOC, disfagia |
| Nutrição básica | ~20% | digestão e absorção, macro, vitaminas e minerais (carências e excessos), biodisponibilidade (oxalato, fitato, vit. C + ferro), fibras, IG |
| Higiene e controle sanitário | ~11% | APPCC (7 princípios, PCC), MBP e POP (RDC 216/2004, RDC 275/2002), DTA (Salmonella, S. aureus, C. perfringens, B. cereus, E. coli O157:H7), tempo-temperatura, desinfecção × higienização |
| Saúde pública / atenção básica | ~9% | SUS, PNAN, SISVAN/VAN, SAN e EBIA, carências (vit. A, ferro, iodo), eMulti/NASF |
| Avaliação nutricional | todas as provas | IMC, circunferências, dobras, ASG (A/B/C; perda de peso 5% e 10%), semiologia (queilose, pelagra, Bitot), R24h, índices por fase da vida |
| Outros | resto | EAN, Guia Alimentar, Código de Ética (venda casada, comissão), atividade física, BLH/lactário (RDC 171/2006, RDC 50/2002), ciclos da vida, técnica dietética, transtornos alimentares |

O que repetir nos itens, segundo esse material:
- **Caso clínico com exames limítrofes.** Exemplo da PF 2025: glicemia de jejum 125 e HbA1c 6,0%
  apresentadas como "diabetes". O item é Errado, porque é pré-diabetes (DM exige jejum ≥ 126
  ou HbA1c ≥ 6,5%). Varie o valor que fica no limite.
- **Item certo na conduta e errado no diagnóstico**, ou o inverso.
- **Mistura de conceitos de áreas diferentes.** Exemplo: "SAN é garantida com BPF + APPCC"
  confunde segurança sanitária com segurança alimentar e nutricional.
- **"Exclusivo", "privativo", "obrigatoriamente".** Exemplos: "VAN é atividade exclusiva do
  nutricionista" e "o NASF deverá ter obrigatoriamente nutricionista" são ambos Errados.
- **Guia Alimentar não fixa porções.** Itens que atribuem ao Guia números ou porções ideais são
  Errados.
- **Diretrizes da SBD.** As de 2025 não fixam percentuais rígidos de macronutrientes, mas a
  tabela de 2023 ainda é cobrada: CHO 45–60% (≥ 130 g), sacarose ≤ 5%, fibra ≥ 14 g/1000 kcal,
  gordura 20–35%, saturada < 6%, proteína 15–20%, sódio ≤ 2000 mg. Quando houver conflito,
  cite a fonte no enunciado.
- **PCDF 2025 (nutricionista, C/E)** é a prova Cebraspe mais próxima no DF. Cobrou semiologia,
  R24h, Guia Alimentar, VAN, desnutrição primária × secundária e trigo sarraceno (sem glúten).

---

## 8. Receita para gerar um simulado

Quando a Gabriela pedir "simulado de N itens de [assunto]":

1. **Escopo**: use só os tópicos do edital (item 17 / aba Edital do Sistema de Estudos). Se o
   assunto for amplo, distribua pelos subtópicos; se for um tópico só, varie o ângulo
   (conceito, caso, número, norma).
2. **Blocos**: agrupe em blocos de 3 a 6 itens, cada bloco com texto-base ou contexto e um
   comando no estilo da seção 2. Numere os itens em sequência (1, 2, 3…), como na prova.
3. **Mistura de tipos** (para Nutrição): cerca de 35% conceito direto, 30% caso clínico ou
   situação hipotética, 15% cálculo, 20% norma/política/ética.
4. **Gabarito equilibrado**: entre 40% e 60% de itens Certos. Não repita a mesma resposta mais
   de 4 vezes seguidas. Itens errados usam as técnicas da seção 4, variando a técnica.
5. **Um item = uma afirmação julgável.** Sem ambiguidade, sem depender de opinião, com base
   em norma vigente (atenção às atualizações citadas no edital, como CFN 856/2026, em vigor a
   partir de 23/01/2027, RDC 503/2021, RDC 429/2020, RDC 727/2022 e RDC 918/2024).
6. **Entrega**: primeiro a prova (sem respostas). Ao final, depois de um separador
   "GABARITO", liste cada item: **C ou E**, justificativa de 1 a 3 linhas apontando o trecho
   errado e a fonte (lei, RDC, diretriz, guia), e o assunto do edital.
7. **Correção**: se ela mandar as respostas, corrija com a regra do Cebraspe (certo +1, errado
   −1, branco 0), informe acertos, erros, brancos, nota líquida e % de acerto por assunto, e
   sugira os assuntos para revisar. Lembre que ela pode lançar o resultado na aba **Questões**
   do Sistema de Estudos (artifact "Sistema de Estudos – SES-DF Nutricionista").

### Exemplo de saída (formato)

```
Com relação à terapia nutricional enteral (TNE) e às normas que a regulamentam, julgue os itens a seguir.

1  Conforme a RDC Anvisa nº 503/2021, a prescrição dietética da nutrição enteral é atribuição do
   nutricionista, enquanto a prescrição médica define a indicação da TNE.
2  Em paciente hemodinamicamente instável, com uso crescente de vasopressores, a TNE plena deve
   ser iniciada nas primeiras 24 horas para prevenir a atrofia intestinal.
3  ...

GABARITO
1 C – RDC 503/2021: compete ao médico indicar e prescrever a TNE e ao nutricionista realizar a
    prescrição dietética da NE. [Nutrição clínica – TNE/TNP: RDC 503/2021]
2 E – Na instabilidade hemodinâmica, a TNE deve ser adiada ou iniciada em dose trófica após a
    estabilização (ESPEN/BRASPEN). [Nutrição clínica – TNE/TNP]
```
