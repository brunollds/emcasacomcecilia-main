# Diário — Cola e Decora

## 2026-11-28 · Rodada enxuta de reforço (seção 2.3 do `PROGRAMA.md`)

- **Papéis:** a coleta, a Frente A e a malha ficaram com a sessão Gemini. A coordenação (Claude) revisou o `#1541`, e o Bruno
  repassou a revisão. A correção de `/cupons/colaedecora` foi pedida, com o OK do Bruno, à sessão de cupons.
- **Coletas (`1-bruto/20261128-1504-reforco-enxuto/FONTE.md`, das 15:04 às 15:54):**
  1. **Search Console** com o mesmo conjunto de páginas (`&page=*colaedecora`), com e sem `&query=*cola`:
     - 450 impressões e 2 cliques em 28 dias, posição média 6,8;
     - 98,4% das impressões vêm de consultas com a marca;
     - `cupom cola e decora` teve 87 impressões e nenhum clique, na posição 5,9.
     
     O **Bing** deu 1 clique em `cama montessori colaedecora`, sem citações em *AI Performance*.
  2. **Autocompletar e Google Trends**, com as âncoras fixas `casatema` e `cama montessoriana`:
     - bicama, mesa e cadeira, escrivaninha e cozinha aparecem com a marca e não tinham URL própria;
     - nenhum duelo literal com "ou";
     - em alta nas consultas relacionadas à marca: `cozinha infantil` (+90%) e `cama montessoriana` (+50%);
     - `mesa infantil` ficou perto da âncora (77,42 contra 83,57).
  3. **Vitrine, fichas, página de frete e carrinho** em `lojacolaedecora.com.br`, parado antes da identificação no checkout.
- **Bloqueio respeitado:** a Biblioteca de Anúncios da Meta devolveu `1675004: Rate limit exceeded` depois dos 21 primeiros
  criativos ativos (parada sem nova tentativa). Nesses criativos, a Bicama Theo aparece em 4 anúncios ou mais.
- **O que o carrinho respondeu:**
  - **O piso de R$ 599 conta depois do cupom.** Um carrinho de R$ 609,80 tinha frete grátis em São Paulo e em Salvador. Com o
    código, caiu para R$ 548,82, a barra passou a mostrar "Faltam R$ 50,18 para o frete grátis" e o frete voltou a ser cobrado:
    R$ 34,12 em SP e R$ 59,92 em Salvador. Para manter o frete grátis com os 10%, o pedido precisa de R$ 665,56 em produtos antes
    do código.
  - **Aviso do frete.** A página de frete diz "todo o Brasil". A gaveta do carrinho mostra "* Para as regiões Sul e Sudeste."
    antes do CEP, e mesmo assim o frete grátis saiu em Salvador.
  - **Combo e brinquedo.** O combo Mesa e 2 Cadeiras Theo foi de R$ 659,90 a R$ 593,91 com o código, R$ 5,09 abaixo do piso. A
    Mesa Musical foi de R$ 369,90 a R$ 332,91, o que destravou a NT9.
  - **Ficha da Bicama Theo.** A altura máxima do colchão auxiliar diverge dentro da própria loja: 14 cm numa página e 15 cm na
    outra.
- **O que a revisão do `#1541` pediu:**
  - tirar CD8, CD9 e CD10 da seção 1 da Fila, porque estavam no ar pelo `#1546`;
  - citar nos 7 artigos o aviso "Sul e Sudeste" do carrinho, como fazem os três novos.
  
  O PR entrou na main sem os dois. A coordenação fez a limpeza da Fila e registrou o alinhamento do aviso na seção 4.
- **Saídas:**
  - `#1546`, às 19:55: CD9, CD8 e CD10 publicados, com 15 mídias no CDN.
  - `#1541`, às 22:53: a regra do piso pós-cupom nos 7 artigos, os ajustes do `colaedecora-e-boa` e a malha de relacionados
    com os três novos.
  - `#1549`, squash `8c75dc994`: no FAQ de frete, em `shipping`, na linha de frete do `stacking` e no `testNote` de
    `/cupons/colaedecora`. A revisão do Redesenho aprovou o PR, e a coordenação conferiu os números contra a coleta.
- **Publicação:** `mesa-cadeira-escrivaninha-infantil-colaedecora`, `bicama-infantil-colaedecora-theo-nina` e
  `cozinha-infantil-madeira-colaedecora` estão no ar, conferidos com HTTP 200. O `#1541` e o `#1549` estão na main, à espera do
  deploy.

## Pendências

- **Deploy** do `#1541` e do `#1549`, com o GO do Bruno. Depois do deploy, conferir no ar o FAQ de frete de
  `/cupons/colaedecora` e a regra dos R$ 665,56 nos 7 artigos.
- **Aviso de frete:** na próxima releitura, alinhar os 7 artigos ao aviso "Sul e Sudeste" do carrinho, sem mexer em `seoTitle`
  nem em `metaDescription` (Fila, seção 4).
- **Preços regulares:** a vitrine `/live` trazia "Termina hoje · 28/11". Reler os preços de tabela na redação de cada artigo
  novo e na próxima releitura dos que citam preço de campanha.
- **NT9** (Natal, 1 a 3 anos): no ar até 10/12, com link recíproco com `cozinha-infantil-madeira-colaedecora` (Fila, seção 1).
- **Próxima rodada:** a CD11 (estantes montessorianas, baú organizador e prateleiras de livros) fica no estoque. A CD12, de
  penteadeiras, segue como capítulo da CD7. A Biblioteca de Anúncios completa e a divergência de 14 contra 15 cm do colchão
  auxiliar esperam uma nova leitura.

## 2026-12-05 · Segunda passada rápida pós-Black Friday (`Fase 1, #2`)

- **Coletas (`1-bruto/20261205-reforco/FONTE.md`):**
  1. Vitrine `/live`, `/pagina/frete-gratis.html`, 32 fichas + brinquedos e 2 simulações de carrinho/CEP (`Prateleira + Quadro` `R$ 139,80 → R$ 125,82`; `Mini Cozinha Pocket` `R$ 649,90 → R$ 584,91`, com total entregue de `R$ 620,21` em SP e `R$ 627,50` em Salvador).
  2. Reclame Aqui na virada `01/06–30/11/2026` (`Boa 7,1/10`, `65` reclamações, `83,1%` respondidas, `21d 18h`, `90%` resolvidas, `45%` voltariam; Geral `Ótima 8,2/10` com `48,7%` de atraso na entrega).
  3. Search Console (`5` cliques, `1.780` impressões, 6 URLs inspecionadas e indexadas incluindo `CD8`–`CD10` e `NT9`), Bing (`2` cliques) e Meta Ads Library (`~120` resultados perenes, sem rate limit).
- **Saídas integradas (GO do Bruno com pareceres do ChatGPT e do Claude em `05/12/2026`):**
  - Banner `colaedecora-black-2026.json` mantido (`1B`, `verifiedAt: "2026-12-05"`, reconferir em `12/12`); `black-friday-colaedecora` encurtado para `564 px` (`Black Friday Cola e Decora 2026: o cupom de 10% soma?`) e removido da `review-title-width-baseline.json`.
  - Aviso `"* Para as regiões Sul e Sudeste."` alinhado nos 7 artigos de `19–25/11`; `Cama Evolutiva Nina` atualizada linha a linha para `R$ 1.099,00` (de `R$ 1.499,00`); envio em até 15 dias registrado na `Bicama Theo` e `Cama Theo` (`CD8`); conta entregue da `Mini Cozinha Pocket` incluída na `CD10`; Reclame Aqui `jun–nov` atualizado em `CD2` e `CD3`; links contextuais cruzados entre `NT9` e `CD10` (mais `CD7`).
  - Handoff para `/cupons/colaedecora` registrado em `../../02_Artigos/colaedecora-reforco-fatos-0512.md` (`metaTitleMonth: false`, `545 px`).
