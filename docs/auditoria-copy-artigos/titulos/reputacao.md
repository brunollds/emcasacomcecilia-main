# Força-tarefa de títulos: série de reputação

Tabela fechada em 02/12/2026. Nenhum artigo foi editado e nada foi commitado: quem aplica é a sessão de artigos, num PR só com a série. Base: `main` em `2bf563a9a`, com os lotes 1, 2 e 3 (o lote 3 entrou em 02/12, no #1703).

A série são os 78 artigos em português da classe `confianca-reputacao`: 37 de Reclame Aqui e Trustpilot, 40 "é confiável?" e o da Sofá na Caixa. A mesma tabela está em `reputacao.json`, e o `aplicar-reputacao.cjs` grava os títulos e os rótulos de link a partir dela, sem redigitar.

## Resumo

- **26 artigos mudam, de 19 lojas, e 52 ficam como estão.** 22 trocam o H1 e 8 trocam o título de busca (4 trocam os dois).
- **O que muda no H1:**
  - 16 fechavam com "o que os dados mostram" ou "o que os números mostram" e passam a dizer o que o artigo traz além da nota;
  - "Quem fabrica" sai da Max Titanium e da Probiótica: os artigos dizem de quem é a marca, e não quem fabrica;
  - 4 tinham final de defesa, leitura ambígua ou duas janelas misturadas: I Wanna Sleep, Lejour e Cola e Decora nos "é confiável?", e a Arm Fitness no Reclame Aqui.
- **O que muda no título de busca:** "o que conferir" na DAMIE, "Quem fabrica" na Max Titanium e na Probiótica, "De quem é" sem complemento na Dr. Peanut e na Black Skull, o selo solto ("Boa", "Ótima") na Cola e Decora e na Lejour, e a nota da Arm Fitness, que sai do H1 e vai para a busca.
- **Nenhum H1 desta série é o título do resultado de busca:** os 78 artigos têm `seoTitle`. A troca dos 22 H1 muda a página e os rótulos de link, e o site segue emitindo o mesmo `<title>` nesses artigos. O Google pode usar o H1 para montar o título que exibe, então o resultado pode mudar mesmo assim.
- **Largura:** os 8 títulos de busca novos medem de 474 a 576 px.
- **Trava de 30 dias:** 6 dos 8 títulos de busca são de artigos com 30 dias ou mais e entram agora. Dois são de artigos mais novos: o da Cola e Decora no Reclame Aqui (30 dias em 19/12) e o da Arm Fitness (31/12). **O Bruno decidiu em 02/12 ("Entram agora"):** a exceção dos lotes 1 e 3 vale para a série, o PR roda com `--tudo` e registra a exceção no `PROGRAMA.md` (seção 4). Nesses dois artigos a trava passa a contar da data da troca.
- **Rótulos de link:** 14 textos de link em 11 artigos copiavam um H1 que muda. O aplicador troca os 14.
- **Um PR:** 22 H1, 8 títulos de busca e 14 rótulos, em 31 arquivos.
- **Famílias:** 3 artigos da tabela têm versão em 11 idiomas (Hostinger, SHEIN e YesStyle na Trustpilot). Só o português entra agora.
- **Uma decisão do Bruno em aberto, que não segura o PR:** o número da nota no H1 (fim da seção 2).

## 1. Recorte

Dos 78 artigos da série:

- 6 foram trocados no lote 3 e ficam fora das propostas: `dolce-gusto-e-confiavel` e `nestle-nutre-e-confiavel` (H1), `insider-store-e-confiavel`, `starlink-e-confiavel` e `stylekorean-e-confiavel` (título de busca) e `yesstyle-e-confiavel` (os dois);
- os outros 72 foram lidos de novo, os dois títulos contra o corpo do artigo, inclusive os que já tinham passado pelo lote 1 (9) e pelo lote 2 (19).

Na minha leitura entraram 22 artigos. A conferência independente achou mais 4 entre os que eu tinha mantido (seção 2), e a tabela fechou em 26.

## 2. Como as propostas foram feitas e conferidas

**Critério.** A seção 2 da `REGRAS-GLOBAIS.md` (`docs/Memoria de Artigos/memreview/00_Sistema/REGRAS-GLOBAIS.md`). Para esta série ela diz três coisas: no artigo de Reclame Aqui a lista no título é permitida, porque é a resposta (a nota e as reclamações); no "é confiável?" o título é a pergunta e a lista do que o artigo traz; e nenhum título fecha com método ou defesa ("o que os dados mostram", "o que observar antes de comprar", "o que conferir").

**Decisões da onda.**

1. **A forma do H1 de Reclame Aqui.** "A nota, o que mais gera reclamação" e um terceiro item, que sai do artigo: "como a loja responde" em 12, "o que fazer se o pedido der problema" na Dolce Gusto, na Skelt e na Arm Fitness, "como desligar a renovação automática" na Hostinger e "como falar com a loja" na Probiótica. É a forma dos dois artigos mais novos da série, o da Gocase e o da ZZ Mall. Cada item foi conferido contra um capítulo.
2. **O número da nota fica no título de busca, e não entra no H1 novo.** A nota muda a cada releitura do perfil, e o H1 é copiado como rótulo de link em outros artigos. O exemplo está na própria série: o `lejour-e-confiavel` ainda linka o artigo de Reclame Aqui da Lejour com um H1 que já foi trocado. No título de busca o número é um campo só, relido junto com o corpo, e já está lá em 7 dos 16 artigos.
3. **A ressalva da loja parceira não vai ao título.** O título diz o assunto ("o que mais gera reclamação"), e o corpo diz qual é a queixa.
4. **"Quem fabrica" na Max Titanium e na Probiótica.** Os dois artigos dizem que a marca pertence ao grupo Supley e que a Supley opera a loja; "fabricação" só aparece como atividade no CNPJ. Os títulos passam a "De quem é a marca", como os da Black Skull e da Dr. Peanut.

**Search Console** (3 meses até 17/11). As consultas da série são "<loja> é confiável" e "<loja> reclame aqui", com variações como "site da max titanium é confiável" e "clea store reclame aqui". Nenhuma das palavras que saem ("quem fabrica", "o que conferir", "dados mostram") aparece nas 1.003 consultas do export. Os artigos publicados depois de 17/11 não têm dado, e ausência de dado não é dado.

**Primeira rodada: 16 leitores independentes.** Seis de fato e promessa, que abriram o JSON de cada um dos 22 artigos e conferiram cada item do título contra um capítulo; dois críticos de redação (um como leitor do resultado, outro só de regra e português); um crítico do conjunto, que leu os 78 pares de títulos lado a lado; e sete varrendo os 56 artigos que eu tinha mantido (os 6 do lote 3 inclusive, lidos com os títulos do lote 3), também com o corpo aberto. Foram 47 apontamentos: 3 de erro, 17 médios e 27 de preferência.

- **Nenhum erro de fato nem promessa sem capítulo nas 22 propostas.** Todos os números e selos dos títulos bateram com o corpo, na janela que o artigo destaca.
- **O que os conferentes derrubaram:**
  - "De quem é e site oficial", na busca da Max Titanium e da Probiótica: frase sem o que é de quem. Ficou "De quem é a marca e site oficial". A Dr. Peanut já usava a frase truncada e a Black Skull, "Site oficial e de quem é": as duas entraram na tabela, e os quatro títulos ficam iguais;
  - o H1 da Hostinger tinha a lista sem paralelismo ("do que as pessoas reclamam"): ficou na forma da série;
  - o H1 da YesStyle na Trustpilot dizia "o que a loja responde" e os outros, "como a loja responde": ficou igual aos outros;
  - o H1 da Lejour: o título de busca promete "taxas" e o H1 novo não citava. Entrou, e o artigo traz em "Quanto custa usar a Lejour".
- **O que a varredura dos mantidos achou:**
  - `colaedecora-e-confiavel`: o H1 fechava com "o que conferir na entrega" e não prometia o mesmo que a busca. Dois leitores apontaram, e o H1 entrou na tabela;
  - `arm-fitness-reclame-aqui-nota-reputacao`: o H1 juntava a nota de 6 meses com o selo de 12 meses. Dois leitores apontaram, e o artigo entrou.

**Segunda rodada: 8 leitores, só erro.** Três lentes sobre as 26 linhas: fato (três leitores com o corpo aberto), promessa (outros três) e regra e português (um). **Nenhum erro.** Um oitavo leitor releu as 11 linhas que tinham mudado e deixou três apontamentos de redação, um médio e dois de preferência.

- **Dois títulos de busca voltaram à forma da série.** Nos da Lejour e da Cola e Decora no Reclame Aqui, os conferentes divergiram nas duas rodadas (um pedia "reputação Ótima", outro "reclamações"; um pedia "entregas", outro "atrasos"). Parei de reescrever e fiquei com "nota e reclamações", que é a forma que a regra cita e a dos outros artigos. As duas redações finais são as que a primeira rodada conferiu contra o corpo.

**O que os conferentes sugeriram e não entrou:**

- trocar o terceiro item por "como falar com a loja" (Dr. Peanut e Let's Eat It), "o que fazer se o pedido der problema" (Mais Mu) ou "o que a Trustpilot acrescenta" (SHEIN): ficou "como a loja responde", que é o capítulo de cada um;
- levar "os alertas de golpe" ao H1 da Insider: é ressalva, fica no corpo;
- "o que diz o Reclame Aqui" no lugar de "Reclame Aqui" no H1 da Cola e Decora: preferência; a série usa o nome como item da lista;
- os títulos mantidos que algum leitor apontou, ou que os lotes 1 e 2 tinham deixado para esta série, estão na tabela 3.5, com o motivo de cada um.

**Parecer externo depois da entrega (ChatGPT, colado pelo Bruno).** Três pontos entraram:

- **Aplicador.** A troca dos rótulos procurava a frase no arquivo inteiro. Agora ela exige o texto do link e o destino `/reviews/<slug>` juntos, nas duas formas que os artigos usam (o link no meio do texto e o botão de seção), e a mesma frase em outro campo não é tocada. O cenário do parecer (a frase no subtítulo e o link com outro texto) agora para com erro, sem gravar nada.
- **O rótulo velho do `lejour-e-confiavel`** vai para a forma curta, "Lejour no Reclame Aqui", e não para o H1 atual, que traz a nota e envelheceria de novo.
- **A frase sobre o Google** no resumo: o site segue emitindo o mesmo `<title>`, e o Google pode usar o H1 para montar o título que exibe.

Os títulos que o parecer sugeriu foram a nove leitores de fato, com o corpo aberto, e a um júri de três lentes por decisão (a regra escrita, o leitor na busca e a parceria com a série). Nenhum entrou:

| Sugestão do parecer | Votos pela redação da tabela | O que os leitores acharam no corpo |
|---|---|---|
| Arm Fitness, busca: "nota 9,2 em 6 meses" | 2 a 1 | A janela está certa, mas a sugestão tira "reclamações", que é a forma que a regra cita e está no H1. As duas juntas medem 653 px. |
| Lejour, busca: "nota 9,8 em 12 meses" | 3 a 0 | Idem: a janela está certa e fica no corpo, que já explica a aba de 6 meses sem reputação. |
| Cola e Decora, busca: "nota e queixas de entrega" | 3 a 0 | O peso da entrega (50%) é da aba Geral, de até três anos; no semestre da nota 7,1 o artigo lista atraso e produto danificado, sem ordem. A sugestão também tira o número. |
| DAMIE, busca: "nota e atrasos na entrega" | 2 a 1 | Os 51,24% são da aba que soma até três anos, e o artigo não mede atraso como fato da loja. É a ressalva da parceira no título (decisão 3). |
| YesStyle, H1: "as queixas de entrega" | 3 a 0 | Entrega são 20 das 40 avaliações lidas; produto, estoque, devolução e outros temas somam as outras 20 e ficariam fora da promessa. |
| "Dono da marca e site oficial", nos quatro | 2 a 1 | Só o artigo da Max Titanium responde "quem é o dono" com essas palavras. Na Dr. Peanut a Supley aparece como sócia, e na Black Skull o texto diz "a loja é da GDS". O título de busca repete o H1, "De quem é a marca". |

Nos três casos de 2 a 1, o voto vencido foi o do leitor na busca, que quer a queixa nomeada ("nota 9,2 e atrasos na entrega", "nota 7,9 e as queixas de entrega") e acha "Dono da marca" mais natural. Nomear a queixa no título de busca de uma parceira contraria a decisão 3 desta onda; se o Bruno preferir assim, é uma mudança de linha que vale para a série inteira.

**Decisão do Bruno: número e faixa no H1.** Cinco H1 da série, todos escritos antes desta onda, trazem a nota, a faixa ou o selo: Lejour ("nota 9,8, reputação Ótima"), Cola e Decora ("nota 7,1"), Denavita ("reputação Ótima") e Barbour's ("o selo RA1000") no Reclame Aqui, e a Starlink ("a queda de Ótima para Boa"). O crítico de conjunto apontou que a série fica com dois jeitos. Eu não mexi: a regra não proíbe, os fatos batem com o corpo, nenhum desses H1 está copiado em rótulo de link hoje, e a resposta no título é o que o critério pede. Minha recomendação é deixar como está e levar cada um à forma da série quando a nota do artigo for relida. Se o Bruno preferir a série inteira sem número no H1, são mais cinco H1, e eu fecho numa rodada curta.

## 3. Tabela

Em cada célula, a seta marca o título novo. "Fica" quer dizer que o campo não muda.

### 3.1 Reclame Aqui e Trustpilot: o H1 (17)

| Artigo | H1 | Título de busca | Por quê |
|---|---|---|---|
| `arm-fitness-reclame-aqui-nota-reputacao`<br>arm-fitness · 01/12 | Arm Fitness no Reclame Aqui: nota 9,2, RA1000 e queixas<br>→ **Arm Fitness no Reclame Aqui: a nota, o que mais gera reclamação e o que fazer se o pedido der problema** | Arm Fitness no Reclame Aqui: nota e reclamações · 494 px<br>→ **Arm Fitness no Reclame Aqui: nota 9,2 e reclamações** · 528 px<br>artigo com menos de 30 dias (completa em 31/12): entra pela exceção de 02/12 | A varredura dos mantidos achou: o H1 juntava a nota de 6 meses (9,2) com o selo de 12 meses (RA1000), e o histórico do próprio artigo diz que a faixa do mês passou a Ótima em novembro. O H1 vai para a forma da série e a nota vai para o título de busca. Artigo de 01/12. |
| `black-skull-reclame-aqui-nota-reputacao`<br>black-skull · 14/10<br>busca em 3 meses: 32 impressões, 0 cliques | Black Skull no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **Black Skull no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde** | fica: Black Skull no Reclame Aqui: nota e reclamações · 480 px | Sai "o que os dados mostram". O H1 passa a dizer o que o artigo traz além da nota: o capítulo das queixas e o de como a loja responde. A busca fica. |
| `clea-store-reclame-aqui-nota-reputacao`<br>clea-store · 14/10<br>busca em 3 meses: 238 impressões, 0 cliques | Cléa Store no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **Cléa Store no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde** | fica: Cléa Store no Reclame Aqui: nota 7,1 e reclamações · 511 px | Sai "o que os dados mostram". O H1 passa a dizer o que o artigo traz além da nota: o capítulo das queixas e o de como a loja responde. A busca fica. |
| `damie-reclame-aqui-o-que-os-dados-mostram`<br>damie · 20/06<br>busca em 3 meses: 311 impressões, 2 cliques | Damie no Reclame Aqui: o que os dados mostram antes de você comprar<br>→ **DAMIE no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde** | DAMIE no Reclame Aqui: nota 7,9 e o que conferir · 491 px<br>→ **DAMIE no Reclame Aqui: nota 7,9 e reclamações** · 478 px | H1: sai "o que os dados mostram antes de você comprar" e "Damie" vira DAMIE; entra o que o artigo traz além da nota. Busca: sai "o que conferir", final de defesa, e entra "reclamações", a forma da série. As consultas da loja no Search Console são de "é confiável", nenhuma com "o que conferir". |
| `dolce-gusto-reclame-aqui-nota-reputacao`<br>dolce-gusto · 05/11<br>busca em 3 meses: 43 impressões, 0 cliques | Dolce Gusto no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **Dolce Gusto no Reclame Aqui: a nota, o que mais gera reclamação e o que fazer se o pedido der problema** | fica: Dolce Gusto no Reclame Aqui: nota e reclamações · 501 px | Sai "o que os dados mostram". O terceiro item é o que este artigo tem de próprio: os capítulos de entrega, de promoção que não aplicou e de assistência da máquina dizem o que fazer em cada caso. A busca fica. |
| `dr-peanut-reclame-aqui-nota-reputacao`<br>dr-peanut · 14/10<br>busca em 3 meses: 21 impressões, 0 cliques | Dr. Peanut no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **Dr. Peanut no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde** | fica: Dr. Peanut no Reclame Aqui: nota 7,9 e reclamações · 514 px | Sai "o que os dados mostram". O H1 passa a dizer o que o artigo traz além da nota: o capítulo das queixas e o de como a loja responde. A busca fica. |
| `hostinger-reclame-aqui-nota-reputacao`<br>hostinger · 19/10 · família<br>busca em 3 meses: 12 impressões, 0 cliques | Hostinger no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **Hostinger no Reclame Aqui: a nota, o que mais gera reclamação e como desligar a renovação automática** | fica: Hostinger no Reclame Aqui: nota e reclamações · 475 px | Sai "o que os dados mostram". O terceiro item é o capítulo que só este artigo tem, o passo a passo para desligar a renovação automática. A busca fica. Família: só o português entra agora. |
| `i-wanna-sleep-reclame-aqui-nota-reputacao`<br>i-wanna-sleep · 24/10<br>busca em 3 meses: 31 impressões, 0 cliques | I Wanna Sleep no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **I Wanna Sleep no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde** | fica: I Wanna Sleep no Reclame Aqui: RA1000, nota e queixas · 553 px | Sai "o que os dados mostram". O H1 passa a dizer o que o artigo traz além da nota: o capítulo das queixas e o de como a loja responde. O selo RA1000 segue no título de busca, trocado no lote 1. A busca fica. |
| `insider-store-reclame-aqui-nota-reputacao`<br>insider · 05/10<br>busca em 3 meses: 102 impressões, 0 cliques | Insider Store no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **Insider Store no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde** | fica: Insider Store no Reclame Aqui: nota e reclamações · 503 px | Sai "o que os dados mostram". O H1 passa a dizer o que o artigo traz além da nota: o capítulo das queixas e o de como a loja responde. A busca fica. |
| `lets-eat-it-reclame-aqui-nota-reputacao`<br>letseatit · 03/10<br>busca em 3 meses: 388 impressões, 2 cliques | Let's Eat It no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **Let's Eat It no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde** | fica: Let's Eat It no Reclame Aqui: nota 7,7 e reclamações · 512 px | Sai "o que os dados mostram". O H1 passa a dizer o que o artigo traz além da nota: o capítulo das queixas e o de como a loja responde. A busca fica. |
| `mais-mu-reclame-aqui-nota-reputacao`<br>mais-mu · 20/10<br>busca em 3 meses: 22 impressões, 1 clique | Mais Mu no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **Mais Mu no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde** | fica: Mais Mu no Reclame Aqui: nota e reclamações · 459 px | Sai "o que os dados mostram". O H1 passa a dizer o que o artigo traz além da nota: o capítulo das queixas e o de como a loja responde. A busca fica. |
| `max-titanium-reclame-aqui-nota-reputacao`<br>max-titanium · 14/10<br>busca em 3 meses: 38 impressões, 1 clique | Max Titanium no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **Max Titanium no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde** | fica: Max Titanium no Reclame Aqui: nota 7,8 e reclamações · 543 px | Sai "o que os dados mostram". O H1 passa a dizer o que o artigo traz além da nota: o capítulo das queixas e o de como a loja responde. A busca fica. |
| `probiotica-reclame-aqui-nota-reputacao`<br>probiotica · 14/10<br>busca em 3 meses: 28 impressões, 1 clique | Probiótica no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **Probiótica no Reclame Aqui: a nota, o que mais gera reclamação e como falar com a loja** | fica: Probiótica no Reclame Aqui: nota, reputação e queixas · 539 px | Sai "o que os dados mostram". O terceiro item é o do capítulo "Probiótica ou Supley, e como falar com a loja". A busca fica. |
| `shein-reclame-aqui-nota-reputacao`<br>shein · 29/10 · família<br>busca em 3 meses: 87 impressões, 0 cliques | SHEIN no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **SHEIN no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde** | fica: SHEIN no Reclame Aqui: nota e reclamações · 438 px | Sai "o que os dados mostram". O H1 passa a dizer o que o artigo traz além da nota: o capítulo das queixas e o de como a loja responde. Família: só o português entra agora. A busca fica. |
| `skelt-reclame-aqui-nota-reputacao`<br>skelt · 21/10<br>busca em 3 meses: 34 impressões, 0 cliques | Skelt no Reclame Aqui: nota, reclamações e o que os dados mostram<br>→ **Skelt no Reclame Aqui: a nota, o que mais gera reclamação e o que fazer se o pedido der problema** | fica: Skelt no Reclame Aqui: nota 8,4, RA1000 e reclamações · 550 px | Sai "o que os dados mostram". O terceiro item é o do capítulo "O que fazer se o pedido der problema". A nota 8,4 e o RA1000 seguem no título de busca. |
| `toda-up-reclame-aqui-nota-reputacao`<br>toda-up · 26/10<br>busca em 3 meses: 447 impressões, 0 cliques | Toda Up (antiga Fita Up) no Reclame Aqui: nota, reputação e o que os números mostram<br>→ **Toda Up (antiga Fita Up) no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde** | fica: Fita Up (Toda Up) no Reclame Aqui: nota e reputação · 521 px | Sai "o que os números mostram", o mesmo final com outra palavra. O H1 passa a dizer o que o artigo traz além da nota. A busca fica. |
| `yesstyle-trustpilot-nota-reclamacoes`<br>yesstyle · 29/10 · família<br>busca em 3 meses: 71 impressões, 0 cliques | YesStyle na Trustpilot: nota, reclamações e o que os dados mostram<br>→ **YesStyle na Trustpilot: a nota, o que mais gera reclamação e como a loja responde** | fica: YesStyle na Trustpilot: nota e reclamações · 419 px | Sai "o que os dados mostram". O artigo lê as avaliações de uma estrela e tem o capítulo "O que a loja responde". A busca fica. Família: só o português entra agora. |

### 3.2 "É confiável?": o H1 (5)

| Artigo | H1 | Título de busca | Por quê |
|---|---|---|---|
| `colaedecora-e-confiavel`<br>colaedecora · 19/11 | Cola e Decora é confiável? Quem vende e o que conferir na entrega<br>→ **Cola e Decora é confiável? Quem vende, Reclame Aqui, prazo de entrega e trocas** | fica: Cola e Decora é confiável? Entrega, Reclame Aqui e trocas · 579 px | A varredura dos mantidos achou: o H1 fechava com "o que conferir na entrega", variante do final de defesa, e não prometia o mesmo que o título de busca. A lista nova é a dos capítulos e conversa com a busca, que fica. |
| `i-wanna-sleep-e-confiavel`<br>i-wanna-sleep · 14/08<br>busca em 3 meses: 162 impressões, 2 cliques | I Wanna Sleep é confiável? O que observar antes de comprar<br>→ **I Wanna Sleep é confiável? CNPJ, lojas físicas, Sleeptest e regras de troca** | fica: I Wanna Sleep é confiável? CNPJ, lojas físicas e Sleeptest · 563 px | O H1 fechava com "O que observar antes de comprar", final de defesa. Entra a lista do que o artigo traz, a mesma do título de busca do lote 1, mais as regras de troca. |
| `lejour-e-confiavel`<br>lejour · 14/10<br>busca em 3 meses: 101 impressões, 0 cliques | Lejour é confiável? Quem está por trás, Fast Shop, segurança e saques<br>→ **Lejour é confiável? Quem está por trás, parceria com a Fast Shop, segurança, taxas e saques** | fica: Lejour é confiável? Fast Shop, taxas e saques · 445 px | "Quem está por trás, Fast Shop" podia ser lido como se a Fast Shop fosse a dona; o artigo tem um capítulo que diz que não é, é parceria. Entra "taxas", que o título de busca já promete e o artigo traz em "Quanto custa usar a Lejour". A busca fica. |
| `max-titanium-e-confiavel`<br>max-titanium · 14/10<br>busca em 3 meses: 276 impressões, 1 clique | Max Titanium é confiável? Quem fabrica, site oficial, trocas e reputação<br>→ **Max Titanium é confiável? De quem é a marca, site oficial, trocas e reputação** | Max Titanium é confiável? Quem fabrica e site oficial · 520 px<br>→ **Max Titanium é confiável? De quem é a marca e site oficial** · 576 px | "Quem fabrica" sai dos dois títulos: o artigo diz que a marca pertence ao grupo Supley e que a Supley opera a loja, e "fabricação" só aparece como atividade do CNPJ. Entra "De quem é a marca", como na Black Skull e na Dr. Peanut. As consultas no Search Console são "site da max titanium é confiável"; nenhuma com "quem fabrica". |
| `probiotica-e-confiavel`<br>probiotica · 14/10<br>busca em 3 meses: 197 impressões, 0 cliques | Probiótica é confiável? Quem fabrica, site oficial, trocas e reputação<br>→ **Probiótica é confiável? De quem é a marca, site oficial, trocas e reputação** | Probiótica é confiável? Quem fabrica e site oficial · 490 px<br>→ **Probiótica é confiável? De quem é a marca e site oficial** · 546 px | "Quem fabrica" sai dos dois títulos: o artigo tem o capítulo "De quem é a Probiótica?" (grupo Supley) e não afirma quem fabrica. Entra "De quem é a marca". As consultas no Search Console são "site probiotica é confiavel"; nenhuma com "quem fabrica". |

### 3.3 Só o título de busca, artigos com 30 dias ou mais (3)

| Artigo | H1 | Título de busca | Por quê |
|---|---|---|---|
| `black-skull-e-confiavel`<br>black-skull · 14/10<br>busca em 3 meses: 77 impressões, 1 clique | fica: Black Skull é confiável? De quem é a marca, site oficial, trocas e frete | Black Skull é confiável? Site oficial e de quem é · 462 px<br>→ **Black Skull é confiável? De quem é a marca e site oficial** · 547 px | Só forma: "Site oficial e de quem é" ficava sem o que é de quem. Fica igual ao H1 e aos títulos novos da Max Titanium e da Probiótica. |
| `dr-peanut-e-confiavel`<br>dr-peanut · 14/10<br>busca em 3 meses: 55 impressões, 1 clique | fica: Dr. Peanut é confiável? De quem é a marca, site oficial, trocas e frete | Dr. Peanut é confiável? De quem é e site oficial · 463 px<br>→ **Dr. Peanut é confiável? De quem é a marca e site oficial** · 547 px | Só forma: "De quem é e site oficial" ficava sem o que é de quem. Fica igual ao H1 e aos títulos novos da Max Titanium e da Probiótica. |
| `lejour-reclame-aqui-nota-reputacao`<br>lejour · 14/10<br>busca em 3 meses: 27 impressões, 0 cliques | fica: Lejour no Reclame Aqui: nota 9,8, reputação Ótima e reclamações | Lejour no Reclame Aqui: nota 9,8, Ótima e reclamações · 546 px<br>→ **Lejour no Reclame Aqui: nota 9,8 e reclamações** · 474 px | Só forma: "Ótima" aparecia solto, sem a palavra "reputação". Fica a forma da série, "nota e reclamações". O H1, com "reputação Ótima", não muda. |

### 3.4 Só o título de busca, artigo com menos de 30 dias (1)

| Artigo | 30 dias em | Título de busca | H1 | Por quê |
|---|---|---|---|---|
| `colaedecora-reclame-aqui-nota-reputacao`<br>colaedecora · 19/11 | 19/12 | Cola e Decora no Reclame Aqui: nota 7,1, Boa e entregas · 557 px<br>→ **Cola e Decora no Reclame Aqui: nota 7,1 e reclamações** · 548 px<br>artigo com menos de 30 dias (completa em 19/12): entra pela exceção de 02/12 | fica: Cola e Decora no Reclame Aqui: nota 7,1, tempo de resposta e entregas | Só forma: "Boa" aparecia solto, sem a palavra "reputação", e não se lia como a faixa do Reclame Aqui. Fica a forma da série, "nota e reclamações". O H1, com a nota, o tempo de resposta e as entregas, não muda. |

### 3.5 Mantidos com observação (14)

Os outros 38 mantidos ficam sem observação.

| Artigo | H1 | Título de busca | Por que fica |
|---|---|---|---|
| `sofa-na-caixa-crise-reclamacoes-procon-sp`<br>damie · 10/08 | O que aconteceu com a Sofá na Caixa? | O que aconteceu com a Sofá na Caixa? RA e Procon-SP · 550 px | A sigla "RA" no título de busca não é clara, e dois leitores apontaram. Fica porque é o título que mais rende na série: 309 impressões e 19 cliques em três meses, com consultas como "sofa na caixa procon". Com "Reclame Aqui" por extenso a pergunta passa de 600 px (623). Se o Bruno quiser trocar: "Sofá na Caixa: o que aconteceu? Reclame Aqui e Procon", 557 px. |
| `denavita-reclame-aqui-nota-reputacao`<br>denavita · 19/11 | Denavita no Reclame Aqui: reputação Ótima, tempo de resposta e entregas | Denavita no Reclame Aqui: reputação Ótima e respostas · 558 px | O H1 traz a faixa ("reputação Ótima"). A regra não proíbe, e o fato bate com o artigo. Entra na decisão do número no H1 (seção 2). |
| `barbours-reclame-aqui-nota-reputacao`<br>barbours · 18/11 | Barbour's Beauty no Reclame Aqui: a nota, o selo RA1000 e o que mais gera reclamação | Barbour's Beauty no Reclame Aqui: nota e selo RA1000 · 542 px | O H1 traz "o selo RA1000". A regra não proíbe, e o fato bate com o artigo. Entra na decisão do número no H1 (seção 2). O #1699, de 02/12, releu o perfil e tirou o número do título de busca. |
| `starlink-reclame-aqui-nota-reputacao`<br>starlink · 19/11 · família | Starlink no Reclame Aqui: a nota, a queda de Ótima para Boa e o que mais gera reclamação | Starlink no Reclame Aqui: nota e reclamações · 450 px | O H1 diz "a queda de Ótima para Boa", que é a resposta do artigo (capítulo "A nota e a queda") e já saiu assim nos 11 idiomas. É faixa datada e ressalva de parceira no título; fica como exceção registrada, para o Bruno decidir junto com o número no H1. |
| `la-ganexa-reclame-aqui-nota-reputacao`<br>la-ganexa · 13/11 | La Ganexa no Reclame Aqui: nota, reputação e o que mais gera reclamação | La Ganexa no Reclame Aqui: nota, reputação e reclamações · 593 px | O título de busca mede 593 px: passa da meta de 590 e fica abaixo dos 600 do build. O artigo é de 13/11, e a trava de 30 dias não abre por 3 px. |
| `denavita-e-confiavel`<br>denavita · 19/11 | Denavita é confiável? CNPJ, prazo de entrega e trocas | Denavita é confiável? CNPJ, reputação Ótima e trocas · 537 px | A busca cita "reputação Ótima" e o H1, "prazo de entrega": os dois itens têm capítulo, e a busca pode citar menos que o H1. Artigo de 19/11, na trava. |
| `toda-up-e-confiavel`<br>toda-up · 26/10 | Fita Up (Toda Up) é confiável? Empresa, CNPJ, site oficial e trocas | Fita Up (Toda Up) é confiável? CNPJ, site oficial e trocas · 551 px | Este H1 abre com "Fita Up (Toda Up)" e o do Reclame Aqui, com "Toda Up (antiga Fita Up)". As consultas de confiança chegam por "toda up" e "todaup" (178 e 87 impressões), e "fita up" segue nas de cupom e de uso. Sem defeito de regra. |
| `skelt-e-confiavel`<br>skelt · 21/10 | Skelt é confiável? Empresa, CNPJ, site oficial e trocas | Skelt é confiável? CNPJ, site oficial, trocas e frete · 489 px | A busca cita o frete e o H1, não. Os dois itens têm capítulo. Sem defeito de regra. |
| `lets-eat-it-e-confiavel`<br>letseatit · 03/10 | Let's Eat It é confiável? CNPJ, localizador da Le Creuset, regras de devolução e pós-venda | Let's Eat It é confiável? CNPJ, Le Creuset e políticas · 510 px | H1 trocado no lote 2. "Pós-venda" nomeia o assunto do capítulo de reputação. |
| `lamazonie-e-confiavel`<br>lamazonie · 16/11 | L’Amazonie é confiável? CNPJ, Anvisa, garantia de 60 dias e devolução | L’Amazonie é confiável? CNPJ, Anvisa e devolução · 502 px | "CNPJ" e "Anvisa" aparecem na lista e o artigo trata os dois como ponto em aberto. O título nomeia o assunto que o artigo traz, e cada um tem capítulo. O mesmo vale para "Anvisa" na Rituária e "Ferrero" na BOLD. |
| `holyfoods-e-confiavel`<br>holyfoods · 05/11 | HolyFoods é confiável? CNPJ, site oficial, entrega e a garantia de 30 dias | HolyFoods é confiável? CNPJ, site oficial e garantia · 505 px | O lote 2 registrou que "entrega" aparece na lista e o artigo a trata como ponto de atenção. O título nomeia o assunto, que tem capítulo ("Entrega e frete"), e os leitores desta rodada não apontaram. |
| `insider-store-e-confiavel`<br>insider · 05/10 | Insider Store é confiável? CNPJ, loja física, trocas e reputação | Insider Store é confiável? CNPJ, loja física e trocas · 499 px | O lote 1 deixou o H1 para esta série. A lista é a dos capítulos, e os leitores não apontaram. O título de busca trocou no lote 3. |
| `magazine-voce-e-confiavel`<br>magalu · 12/10 | Magazine Você é confiável? É golpe? Como funciona a loja de influenciador do Magalu | Magazine Você (Magalu) é confiável? Como funciona · 526 px | O H1 tem duas perguntas ("é confiável? É golpe?") porque as duas são consultas reais: é o artigo mais visto da série, com 1.638 impressões em três meses. A busca foi trocada no lote 1. |
| `bold-snacks-reclame-aqui-nota-reputacao`<br>bold · 18/11 | BOLD Snacks no Reclame Aqui: nota, reputação e o que mais gera reclamação | BOLD Snacks no Reclame Aqui: nota e reclamações · 509 px | Sete H1 de Reclame Aqui usam "nota, reputação e o que mais gera reclamação" (BAW, BOLD, La Ganexa, L’Amazonie, Petz, Prohall e Rituária) e outros seis, formas próximas. Estão dentro da regra e ficam; a forma dos H1 novos é a dos artigos mais recentes (Gocase e ZZ Mall). |

## 4. O que o PR leva junto

**Aplicador.** Da raiz do repositório:

```
node docs/auditoria-copy-artigos/titulos/aplicar-reputacao.cjs --tudo            # mostra o que mudaria
node docs/auditoria-copy-artigos/titulos/aplicar-reputacao.cjs --tudo --gravar   # grava
```

Saída esperada: `22 H1, 8 títulos de busca e 14 rótulos de link, em 31 arquivos`, com "(--tudo: a trava de 30 dias foi ignorada)" na primeira linha. O script confere tudo antes de gravar a primeira linha: se um H1, um título de busca ou um rótulo não for o que a tabela registrou, ele para com erro e não grava nada. Nesse caso, avise sem forçar. Rodar de novo é seguro.

**Trava de 30 dias: exceção decidida pelo Bruno em 02/12 ("Entram agora").** Sem `--tudo`, o aplicador seguraria os títulos de busca da Cola e Decora (30 dias em 19/12) e da Arm Fitness (31/12); com `--tudo` os dois entram agora. O mesmo PR registra a exceção no item 4 da seção 2.3 do `PROGRAMA.md` (`docs/Memoria de Artigos/memreview/05_Demanda/PROGRAMA.md`). A frase de hoje começa em "Exceção de 02/12/2026, por decisão do Bruno:" e vai até "a trava conta da data da troca."; ela passa a ser:

> Exceção de 02/12/2026, por decisão do Bruno: os lotes 1 e 3 e a série de reputação da força-tarefa de títulos (`docs/auditoria-copy-artigos/titulos/lote-1.md`, `lote-3.md` e `reputacao.md`) trocaram o `seoTitle` de artigos com menos de 30 dias, o lote 1 para a busca prometer o mesmo que o H1 novo, o lote 3 para tirar do título de busca o final de método, a lista de critérios e os defeitos de forma, e a série de reputação para tirar a faixa solta do título de busca da Cola e Decora no Reclame Aqui e levar a nota da Arm Fitness do H1 para a busca; nesses artigos a trava conta da data da troca.

**Rótulos de link (14, em 11 artigos).** O aplicador troca o texto do link que aponta para o artigo (texto e destino juntos). Treze copiavam um H1 que muda; o do `lejour-e-confiavel` já estava velho e vai para a forma curta, sem a nota.

| Arquivo | Link para | De | Para | Vezes |
|---|---|---|---|---|
| `creatina-probiotica-qual-compensa.json` | `probiotica-e-confiavel` | Probiótica é confiável? Quem fabrica, site oficial, trocas e reputação | Probiótica é confiável? De quem é a marca, site oficial, trocas e reputação | 1 |
| `dr-peanut-e-confiavel.json` | `dr-peanut-reclame-aqui-nota-reputacao` | Dr. Peanut no Reclame Aqui: nota, reclamações e o que os dados mostram | Dr. Peanut no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde | 1 |
| `dr-peanut-e-confiavel.json` | `probiotica-e-confiavel` | Probiótica é confiável? Quem fabrica, site oficial, trocas e reputação | Probiótica é confiável? De quem é a marca, site oficial, trocas e reputação | 1 |
| `insider-store-e-confiavel.json` | `insider-store-reclame-aqui-nota-reputacao` | Insider Store no Reclame Aqui: nota, reclamações e o que os dados mostram | Insider Store no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde | 1 |
| `lejour-e-confiavel.json` | `lejour-reclame-aqui-nota-reputacao` | Lejour no Reclame Aqui: nota, reclamações e o que os dados mostram | Lejour no Reclame Aqui | 1 |
| `lista-de-casamento-lejour-como-criar.json` | `lejour-e-confiavel` | Lejour é confiável? Quem está por trás, Fast Shop, segurança e saques | Lejour é confiável? Quem está por trás, parceria com a Fast Shop, segurança, taxas e saques | 2 |
| `mais-mu-e-confiavel.json` | `mais-mu-reclame-aqui-nota-reputacao` | Mais Mu no Reclame Aqui: nota, reclamações e o que os dados mostram | Mais Mu no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde | 1 |
| `max-titanium-e-confiavel.json` | `max-titanium-reclame-aqui-nota-reputacao` | Max Titanium no Reclame Aqui: nota, reclamações e o que os dados mostram | Max Titanium no Reclame Aqui: a nota, o que mais gera reclamação e como a loja responde | 1 |
| `max-titanium-e-confiavel.json` | `probiotica-e-confiavel` | Probiótica é confiável? Quem fabrica, site oficial, trocas e reputação | Probiótica é confiável? De quem é a marca, site oficial, trocas e reputação | 1 |
| `max-titanium-ou-probiotica.json` | `probiotica-e-confiavel` | Probiótica é confiável? Quem fabrica, site oficial, trocas e reputação | Probiótica é confiável? De quem é a marca, site oficial, trocas e reputação | 1 |
| `max-titanium-reclame-aqui-nota-reputacao.json` | `max-titanium-e-confiavel` | Max Titanium é confiável? Quem fabrica, site oficial, trocas e reputação | Max Titanium é confiável? De quem é a marca, site oficial, trocas e reputação | 1 |
| `probiotica-e-confiavel.json` | `probiotica-reclame-aqui-nota-reputacao` | Probiótica no Reclame Aqui: nota, reclamações e o que os dados mostram | Probiótica no Reclame Aqui: a nota, o que mais gera reclamação e como falar com a loja | 1 |
| `probiotica-reclame-aqui-nota-reputacao.json` | `probiotica-e-confiavel` | Probiótica é confiável? Quem fabrica, site oficial, trocas e reputação | Probiótica é confiável? De quem é a marca, site oficial, trocas e reputação | 1 |

**Gerados.** Depois do aplicador, `node scripts/content/build-index.mjs`. Entram no PR o `src/lib/generated/content-index.ts` e o `public/search-index.json`. O `store-banners.ts` só aparece no `git status` por quebra de linha: descartar. A lista da catraca de largura não muda, porque nenhum artigo da série está nela.

**Gates.** `npm run validate:content`, `npm run test:review-i18n`, `npm run test:site-search`, `npm run test:title-width` e o `npm run build`.

**Ensaio em 03/12, na `main` em `2bf563a9a`, que já tem o lote 3.** No meu worktree apliquei a série com `--tudo --gravar`: 22 H1, 8 títulos de busca e 14 rótulos, em 31 arquivos. Rodei o `build-index`; passaram o `validate:content`, o `test:review-i18n`, o `test:site-search` e o `test:title-width`; e desfiz tudo. A série mudou 44 linhas do `content-index.ts` e 1 do `public/search-index.json`; o `store-banners.ts` só trocou a quebra de linha. Não rodei o `npm run build`: ele fica para o PR. Numa cópia isolada testei também: o ensaio sem `--gravar` (não grava), rodar duas vezes (a segunda não grava nada), que só `title`, `seoTitle` e os rótulos mudam em cada arquivo, com as quebras de linha preservadas, um H1 e um rótulo diferentes dos da tabela (para com erro, nada gravado), uma aplicação interrompida (a nova rodada completa), `--data` com `--gravar` (recusado) e os dois casos do rótulo: a frase no subtítulo com o link de outro texto (para com erro, nada gravado) e a frase no subtítulo com o link como na tabela (troca só o link).

**Fora do PR.**

- `src/lib/couponsData.ts`, linha 390: o "Leia antes de comprar" da DAMIE tem um item com `title: 'DAMIE no Reclame Aqui: o que os dados mostram'`. É da sessão Adicionar Cupons. Sem o `title`, o item passa a mostrar o H1 novo do artigo (#1695).
- Datas, slugs, `description`, `metaDescription` e as outras 10 versões das famílias não mudam.

## 5. O que fica para depois

- **Famílias.** Hostinger, SHEIN e YesStyle na Trustpilot nos outros 10 idiomas, na onda das famílias.
- **Número e faixa no H1.** Os cinco H1 da decisão no fim da seção 2.
- **Sem defeito, e por isso sem proposta:** os 7 H1 com "nota, reputação e o que mais gera reclamação" e as três formas da primeira prova nos "é confiável?" ("Empresa", "Quem vende", "De quem é a marca"). Cada uma diz o que o artigo identifica.
