---
parceiro: "HolyFoods"
slug_cupom: "holyfoods"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-03-02"
---

# Dossiê Factual: HolyFoods

Parceria iniciada em 05/11/2026 com a página `/cupons/holyfoods` e cluster de 9 artigos em PT. Fica na
prateleira de alimentação de `/cupons`. Reforço `v1.2` executado em `02/12/2026` ([[holyfoods-reforco-fatos-0212]],
evidências em `05_Demanda/parceiros/holyfoods/1-bruto/20261202-reforco/`).

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `EMCASA`: 15% OFF em todo o site | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `holyfoods`) | 2026-12-02 | 2027-01-02 | Vale em avulsos, packs e kits no primeiro pedido e nos seguintes, somando sobre os preços promocionais do site (testes de `05/11`, `01/12` e `02/12`) | Alta |
| Campanha prorrogada (`Ressaca da Black / Black da Holy`): 30% OFF direto nos preços do site todo até `03/12/2026` às `23h59` (BRT), substituindo o desconto progressivo | condicao_comercial_volatil | Home, FAQ da home e Meta Ad Library (`1137781602370671`) | 2026-12-02 | 2026-12-04 | Reler após `03/12 23h59` (PR 2) para confirmar volta ao preço de lista (`R$ 19,90` avulsos, `R$ 59,90` packs, `R$ 147,00` Projeto 21 Dias) e retorno do desconto progressivo | Alta |
| Frete e prazo: calculados pelo CEP no checkout (`seguro.holyfoods.com.br`, etapa `2 de 3 · Entrega`, após identificação); preparo e postagem em até 3 dias úteis | condicao_comercial_volatil | FAQ da home, `/pages/duvidas-frequentes`, `/policies/shipping-policy` (v2.1) e prints da sacola lateral | 2026-12-02 | 2027-01-02 | A tabela fixa de novembro (`R$ 199` SP; `R$ 249` RJ, MG, DF, PR; `R$ 289` GO, SC, ES, RS) saiu da home e a barra de progresso por região saiu da sacola lateral em `02/12` | Alta |
| Garantia de satisfação de 30 dias corridos + arrependimento CDC de 7 dias | condicao_comercial_volatil | `/policies/refund-policy` (versão 2.1, revisada em 01/10/2026) | 2026-12-02 | 2027-01-02 | Aceita 1 unidade aberta/experimentada se as demais voltarem lacradas; devolução sem custo e reembolso integral incluindo a unidade aberta via `contato@holyfoods.com.br` (Pix em até 7 dias úteis após validação; cartão em até 2 faturas) | Alta |
| Pagamento: Pix (sem desconto extra) ou cartão de crédito em até 3x sem juros | condicao_comercial_volatil | Vitrine e checkout `seguro.holyfoods.com.br` | 2026-12-02 | 2027-01-02 | `EMCASA` vale nas duas formas de pagamento | Alta |
| Link de afiliado da marca no Mercado Livre: `https://meli.la/2mjWEVp` | condicao_comercial_volatil | Bruno, 05/11/2026; `mercadoLivreUrl` no FAQ | 2026-11-05 | 2027-01-02 | O cupom não vale no Mercado Livre; lá vale o preço do anúncio | Alta |
| Link de afiliado: `https://www.holyfoods.com.br/?utm_source=afiliados&utm_medium=emcasacomcecilia&utm_campaign=inbazz` | condicao_comercial_volatil | Bruno, 05/11/2026; `offerUrl` em `src/lib/couponsData.ts` | 2026-11-05 | 2027-01-02 | Vai exatamente como veio (inclusive UTMs Inbazz nas URLs de produto `www.holyfoods.com.br/products/...` nos artigos). Não aplica o cupom sozinho | Alta |

### Histórico resumido de testes de checkout (`seguro.holyfoods.com.br`)
- **`2026-12-02` (coleta `v1.2`, sem dados pessoais e carrinho esvaziado ao final)**:
  - Campo atual após clicar em `"Inserir cupom de desconto"`: **`Cupom (opcional)`** (sem código pré-preenchido e sem campo `"Cartão-presente"`).
  - **Teste A (`1x Projeto 21 Dias`)**: `R$ 102,90` (de `R$ 147,00`) → `Descontos -R$ 15,44` (`15%`) → **`R$ 87,47`** (`R$ 4,17`/sachê).
  - **Teste B (`1x Projeto 21 Dias` + 8 avulsos = 9 itens)**: `R$ 214,34` (de `R$ 306,20`) → `Descontos -R$ 32,15` (`15%`) → **`R$ 182,19`**.
- **`2026-12-01` (registrado em `/cupons/holyfoods`)**: sacola de 23 itens (`Jantar Premium`, `Almoço Proteico`, `Projeto 21 Dias`, risotos, massas e sopa) de `R$ 702,17` → `-R$ 105,33` (`15%`) → **`R$ 596,84`**.
- **`2026-11-05`**: `Pack Sopa da Vovó + 2x Sopa Detox` de `R$ 69,79` → `-R$ 10,47` → `R$ 59,32`; `Despensa Cheia` (20 itens) de `R$ 334,60` → `-R$ 50,19` → `R$ 284,41`.

O cupom não entra pela API `/cart/update.js` da Shopify nem na sacola lateral: testar sempre na tela `"Finalizar compra"` (`seguro.holyfoods.com.br`).

---

## 2. Fatos Oficiais, Catálogo & Reputação

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Refeições de despensa para preparar em casa: sopas avulsas (4 sabores), packs de sopa de 10 sachês (3 sabores), risotos (3 sabores), macs (4 sabores) e kits (`Projeto 21 Dias`, `Projeto 30 Dias`, `Jantar Premium`, `Almoço Proteico`, `Almoço Completo`, `Vegano`, `Vegetariano`, `Descoberta`, `Rotina Resolvida`, `Despensa Cheia`) | fato_oficial | Site oficial `holyfoods.com.br` | 2026-12-02 | 2027-03-02 | `Super Aveia` e `Feijão sem Pressão` avulso seguem sem venda em `02/12`; `Mel` não consta no catálogo |
| Holy Group Ltda, CNPJ `50.874.415/0001-62`, aberta em 30/05/2023, sede na Rua Gumercindo Luiz Pinto Monteiro, 35, Centro, Extrema (MG) | fato_oficial | `open.cnpja.com` e rodapé do site oficial | 2026-12-02 | 2027-03-02 | Telefone no RA: `(11) 4003-8025`; e-mail SAC: `contato@holyfoods.com.br` |
| Loja na Shopify (`holyfoods.com.br`, domínio de 14/05/2024) com checkout próprio em `seguro.holyfoods.com.br` | fato_oficial | Site oficial e RDAP Registro.br | 2026-12-02 | 2027-03-02 | O logo escreve `holyfoods` em minúsculas |
| Reclame Aqui (`/empresa/holysoup/`, 5 anos, `9º` em Alimentos Diet e Light): **6m (`01/06–30/11/2026`) Boa `7,2/10`** (`215` rec., `98,6%` resp., `3` aguard., `113` aval., `86,7%` sol., `47,8%` volt., cons. `5,73`, `1d16h`); **12m Boa `7,5`**; **2025 Ótima `8,1`**; **2024 Ótima `8,2`**; **Geral Boa `7,8`** (`1.032` rec., `29,07%` *Produto não recebido*) | reputacao_terceiros | `reclameaqui.com.br/empresa/holysoup/` | 2026-12-02 | 2027-01-02 | Sem selo RA1000 nem Empresa Verificada; caiu de `7,6` / `100%` resp. / `52,1%` volt. na virada para jun–nov/2026 |

---

## 3. Alertas Editoriais

- Nos artigos deste parceiro, usar `affiliate: "holyfoods"` e link relativo para `/cupons/holyfoods`,
  conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`, mantendo os UTMs Inbazz nas URLs de produto de `www.holyfoods.com.br`.
- Os depoimentos e nomes comerciais da loja falam em emagrecimento (`Kit Seca Barriga`, `Sopa Detox`, `Sopa Low Carb`, `Projeto 21 Dias`). Os nossos textos nunca prometem perda de peso, desintoxicação nem efeito de saúde: descrevem apenas rótulo, preparo e preço.
- Zero palavras de disponibilidade/estoque (`em estoque`, `esgotado`, `indisponível`) no texto publicado.
- Link da marca no Mercado Livre (`https://meli.la/2mjWEVp`) restrito ao FAQ `"vale no Mercado Livre?"`, nunca clicado em automação.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/holyfoods.png` | Logo oficial verde-escuro (PNG do cabeçalho do site), 340 × 98, fundo transparente | Parceiros comerciais no `/sobre` | Identificação da marca parceira |
| `/images/about/partners/holyfoods-icon.png` | Logo oficial centralizado em 256 × 256 sobre branco | Bolinha da home, chip e imagem de compartilhamento | Identificação da marca parceira |
| `/images/logos/watermarks/holyfoods.webp` | Logo oficial, 480 × 139, fundo transparente | Marca-d'água da página e dos cards | Identificação da marca parceira |
| `/images/logos/bolinhas/holyfoods.png` | Símbolo oficial, os dois "o" com o sorriso (`https://holyfoods.com.br/cdn/shop/files/Prancheta_1_831ea882-0509-4895-8e8b-7c9a0f213d81.png?v=1748388403`, o favicon do site, 1000 × 1000), baixado em 2026-11-11. Pintado com o verde do fundo do favicon, em 512 × 512 transparente (88% da largura) | Bolinha da home e de /reviews | Identificação da marca parceira |

Os logos estão no CDN e no mapa de entrega. Para trocar um logo, criar arquivo com nome novo,
conforme `docs/GUIA-MIDIA-EDITORIAL.md`.
