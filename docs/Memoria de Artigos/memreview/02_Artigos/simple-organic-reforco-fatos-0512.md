# Reforço de Conversão e Funil — Simple Organic (`05/12/2026`)

Evidências brutas e hashes SHA-256 em `docs/Memoria de Artigos/memreview/05_Demanda/parceiros/simple-organic/1-bruto/20261205-reforco/FONTE.md`.

---

## 1. Vitrine, Simple Week (`03/01/2027`), Soluções Progressivas e Checkout Mobile (`05/12/2026`)

- **Campanha `Simple Week — Linha POP: Leve 2, Pague 1`**:
  - Conferida em zoom 1:1 na arte da Home (`2_desk.jpg`) e em `/collections/linha-pop`: **`*Ação válida de 01/12/2026 a 03/01/2027`** (`endsAt` mantido em `2027-01-03T23:59:59-03:00`, `verifiedAt: 2026-12-05`).
  - Teste em `05/12` (`Ultra Sérum Niacinamida R$ 69 + Ácido Hialurônico R$ 69`): `PROMO POP -R$ 69,00` + `S-EMCASACOMCECILIA -R$ 3,45` = **`R$ 65,55`** (`R$ 32,78` cada).
- **Campanha `Suas Soluções Favoritas com até 30% OFF` (`/collections/solucoes`)**:
  - **Sem datas publicadas** na arte ou na coleção (por isso não ganha card em `content/campanhas/`).
  - **Comportamento real verificado em `checkout.simpleorganic.com.br`**: embora o banner diga `2 produtos = 20% OFF | 3 ou mais = 30% OFF`, sem cupom o checkout aplica **`15% OFF PROGRESSIVO` em 2 unidades** e **`30% OFF PROGRESSIVO` em 3 unidades**; aplicando **`S-EMCASACOMCECILIA`**, entram **+5 pontos percentuais sobre o preço cheio**:
    - `2 × Soluções de R$ 99` (`Vitamina C + Gaba = R$ 198`): `R$ 168,30` sem cupom (`-15%`) → **`R$ 158,40`** com `S-EMCASACOMCECILIA` (`-20%`, `R$ 79,20` cada, mantendo frete grátis acima de `R$ 149`).
    - `Solução PDRN (R$ 179) + Solução Gaba (R$ 99) = R$ 278` avulsas: `R$ 236,30` sem cupom (`-15%`) → **`R$ 222,40`** com `S-EMCASACOMCECILIA` (`R$ 143,20 + R$ 79,20`, `R$ 2,09` abaixo do `Kit GLP-1` com cupom a `R$ 224,49`).
    - `3 × Soluções de R$ 99` (`Vitamina C + Gaba + Retinol-Like = R$ 297`): `R$ 207,90` sem cupom (`-30%`) → **`R$ 193,05`** com `S-EMCASACOMCECILIA` (`-35%`, `R$ 64,35` cada, frete grátis).
- **UX do Checkout Mobile (`checkout.simpleorganic.com.br`)**:
  - Confirmado via `/cart.js` que o token do carrinho da Shopify retém `discount_code` de sessões anteriores na gaveta `#app-minicart`, mas **não transfere o código automaticamente para `checkout.simpleorganic.com.br` em todos os carrinhos**; além disso, **no celular o campo de cupom fica recolhido sob `"Exibir resumo da compra: Aplicar cupom/gift card"`** no topo da tela.
- **Canais oficiais declarados pela marca**:
  - `/pages/sobre-nos`, `/pages/onde-encontrar` (`10` Lojas Simple listadas) e `/pages/farmacias` (`1.997` farmácias no mapa; *"mais de 15.000 farmácias"* e *"market places"* sem nomear Sephora, Shopee ou Beleza na Web). O código `S-EMCASACOMCECILIA` vale exclusivamente em `simpleorganic.com.br`.

---

## 2. GSC (`28d` / `7d`), Trends e Meta Ads (`05/12/2026`)

- **GSC (`28d`)**: `52` cliques e `6.343` impressões (`pos. 9,1`). `/cupons/simple-organic` soma `1.576` imp (`pos. 10,3`; na busca exata `cupom simple organic` no Brasil em 7d está na **`pos. 10,0`** com `106` imp) e tinha título estourando **`679 px`** com `(dez/2026)` → handoff `metaTitleMonth: false` (**`568 px`**, opção `2A`). `SO12` (`simple-organic-ou-sallve`) e `SO13` (`solucao-pdrn-simple-organic`) confirmadas **indexadas** desde `03/12`.
- **Meta Ads (`@simpleorganicbeauty`, `page_id=1047135975334517`)**: `~400` anúncios ativos, liderados em dezembro por *Simple Week Linha POP Leve 2, Pague 1*, *Natal Simple*, *Géis de Limpeza Suave/Profunda*, *Ultra Sérum Niacinamida* e *Solução PDRN*.

---

## 3. Ajustes Aplicados e Handoff (`05/12/2026`)

- **8 artigos reforçados**: `simple-organic-ou-principia` (conta de `R$ 65,55` já na Resposta rápida), `simple-organic-e-boa` (abertura com `"Sim"`, `seoTitle` em `557 px`, reforço dos 2 géis de 350 g e das Soluções progressivas), `cupom-simple-organic-como-usar` (passo do celular `"Exibir resumo da compra"` + Soluções progressivas), `cupom-simple-organic-primeira-compra` (passo do celular + 4 links internos recebidos com âncora `"primeira compra"`), `simple-organic-e-confiavel`, `solucao-pdrn-simple-organic`, `simple-organic-vitamina-c-ou-niacinamida` e `simple-organic-para-acne`.
- **Cópia automática em `src/`**: mantida segurada para decisão futura com a sessão *Redesenho*.
- **Fila (`SO15` e `SO16`)**: baixa de `SO3`, `SO4`, `SO8`, `SO9`, `SO12` e `SO13` da seção 1 (já publicadas e indexadas) e registro de `SO15` (Niacinamida) e `SO16` (Gel Suave vs Profunda) no estoque sem GO até acumular 2–4 semanas de GSC pós-`03/12`.
