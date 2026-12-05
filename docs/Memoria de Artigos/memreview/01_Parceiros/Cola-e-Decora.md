---
parceiro: "Cola e Decora"
slug_cupom: "colaedecora"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2026-12-19"
---

# Dossiê Factual: Cola e Decora

Loja de código, cadastrada em 19/11/2026 a pedido do Bruno ("Novo afiliado: Cola e Decora
(https://www.lojacolaedecora.com.br/) EMCASACOMCECILIA 10% OFF"). Página `/cupons/colaedecora`, só em português. Loja de
decoração infantil (móveis, quadros, almofadas, prateleiras, tapetes, enfeites, brinquedos) na Loja Integrada. A parceria
não tem link próprio: o `offerUrl` é o site oficial.

---

## 1. Dados Comerciais (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom EMCASACOMCECILIA: 10% OFF, cliente novo e antigo | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `colaedecora`) | 2026-11-19 | 2026-12-01 | | Alta |
| Teste: Quadro Infantil Oração Santo Anjo de R$ 99,90 por R$ 79,90 + Prateleira de Livros 50cm Rosa - Theo de R$ 199,90 por R$ 59,90; R$ 139,80 → −R$ 13,98 → R$ 125,82; checkout com "Cupom ativo R$ 13,98" | teste_carrinho | Carrinho lateral e resumo do checkout, sem login, parado no pedido de e-mail | 2026-11-19 | 2026-12-01 | Print do carrinho no `cartPrint` | Alta |
| Pix pelo mesmo preço do cartão à vista (1x R$ 79,90 nos dois) | condicao_comercial_volatil | Formas de pagamento da página de produto | 2026-11-19 | 2026-12-19 | Sem desconto próprio no Pix | Média |
| Teste 2 (Bruno): 5 Cadeiras Infantis Brancas - Theo a R$ 159,90; R$ 799,50 → "Cupom aplicado (10% OFF)" −R$ 79,95 → R$ 719,55, "OBA! SEU FRETE É GRÁTIS", e com o Pix escolhido o valor ficou em R$ 719,55 | teste_carrinho | Prints do Bruno (carrinho e pagamento), sem publicar o CEP | 2026-11-19 | 2026-12-19 | Confirma o cupom no Pix e o frete grátis quando o subtotal pós-cupom segue acima de R$ 599 | Alta |
| Frete grátis nacional acima de R$ 599 calculado **depois do desconto do cupom** (exige ao menos R$ 665,56 / cerca de R$ 666 em produtos antes dos 10% OFF) | teste_carrinho | `/pagina/frete-gratis.html` e simulações em `/store/cart/zipcode` (SP `01310-100` e Salvador `40020-000`) em `1-bruto/20261128-1504-reforco-enxuto/` | 2026-11-28 | 2026-12-19 | Cesta de R$ 609,80 teve `R$ 0,00 Frete Grátis` em SP (14 d.u.) e em Salvador (15 d.u.) antes do código (apesar do aviso fixo `"* Para as regiões Sul e Sudeste."` antes do CEP); com `EMCASACOMCECILIA` (−R$ 60,98 → R$ 548,82), exibiu `"Faltam R$ 50,18 para o frete grátis"` e voltou a cobrar entrega (R$ 34,12 em SP, total R$ 582,94; R$ 59,92 em BA, total R$ 608,74). No combo `Mesa + 2 Cadeiras Theo` (R$ 659,90 → R$ 593,91), exibiu `"Faltam R$ 5,09 para o frete grátis"`. **Pendente para a sessão de cupons:** corrigir a FAQ `"O cupom não mexe no frete"` em `/cupons/colaedecora` (`couponsData.ts`) | Alta |
| Teste 3 (brinquedos e combos): `Brinquedo Mesa Musical` R$ 369,90 → −R$ 36,99 → R$ 332,91 com `EMCASACOMCECILIA`; em combos fechados (ex.: `Mesa e 2 Cadeiras Theo` a R$ 659,90 contra R$ 589,70 nas 3 peças avulsas em 28/11), comparar sempre o pacote pronto contra a soma dos avulsos + frete | teste_carrinho | Carrinho lateral e fichas em `1-bruto/20261128-1504-reforco-enxuto/` | 2026-11-28 | 2026-12-19 | Destrava a pauta `NT9` e fundamenta a `CD9` | Alta |
| Até 10x sem juros (faixa do site); parcela conforme o valor | condicao_comercial_volatil | Faixa do topo e vitrine | 2026-11-28 | 2026-12-19 | | Alta |
| Cupons próprios de primeira compra (topo do site) e de campanha (banner/cards) | condicao_comercial_volatil | Faixa do topo, home e vitrines | 2026-11-28 | 2026-12-19 | **Nunca citar** nos artigos, tabelas ou briefings | Alta |
| Segunda passada (`05/12/2026`): vitrine `/live` e hero seguem exibindo `"Black Friday Cola e Decora"` com contador diário sem data de fim (`colaedecora-black-2026.json` mantido e reconferência agendada para `12/12`); `EMCASACOMCECILIA` reconfirmado em `10% OFF` (`R$ 139,80 → R$ 125,82` e `Mini Cozinha Pocket` `R$ 649,90 → R$ 584,91`, com total entregue de `R$ 620,21` em SP e `R$ 627,50` em Salvador ainda menor que sem cupom); `Cama Evolutiva Nina` passou a `R$ 1.099,00` (de `R$ 1.499,00`) e `Bicama Theo`/`Cama Theo` passaram a indicar `"Envio em até 15 dias"` | teste_carrinho | Leitura e 2 simulações em `05/12/2026` (`[[colaedecora-reforco-fatos-0512]]` e `05_Demanda/parceiros/colaedecora/1-bruto/20261205-reforco/FONTE.md`) | 2026-12-05 | 2026-12-12 | Handoff enviado à sessão `/cupons`: `metaTitle: "Cupom Cola e Decora: EMCASACOMCECILIA 10% OFF"` com `metaTitleMonth: false` (`545 px`, exceção pela regra de 24/10 pois com mês bate `656 px`) | Alta |
| Reclame Aqui (`/empresa/cola-e-decora/`, CNPJ `40.238.802/0001-59`) | reputacao_volatil | Leitura no navegador em `05/12/2026` (`05_Demanda/parceiros/colaedecora/1-bruto/20261205-reforco/`) | 2026-12-05 | 2027-01-05 | 6m (`01/06–30/11/2026`): **Boa 7,1/10** (`65` rec., `83,1%` resp., `11` aguardando, `21d 18h`, `21` aval., `90%` sol., `45%` volt., nota `6,05`). 12m: **Ótima 8,0/10** (`141` rec.). Geral: **Ótima 8,2/10** (`230` rec.; `Atraso na entrega` `48,7%` / `112` queixas) | Alta |

---

## 2. Fatos Oficiais (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Trocas: até 7 dias corridos do recebimento, pelo sistema `lojacolaedecora.troque.app.br`; embalagem original, sem uso, etiquetas e nota fiscal | fato_oficial | `/pagina/trocas-e-devolucoes` | 2026-11-19 | 2027-02-19 | O carrinho anuncia "1ª devolução grátis" |
| Empresa: MULLER & SPENGLER STORE LTDA | fato_oficial | Rodapé do checkout | 2026-11-19 | 2027-02-19 | |
| Linhas: almofadas, quadros, móbiles, tapetes, móveis (camas, escrivaninhas, cadeiras, estantes; linha montessoriana, como a cama montessoriana e a estante Montessori), roupa de cama, enfeites, prateleiras e organizadores, brinquedos, bastidores, macramês e pelúcias | fato_oficial | Menu do site, `/pagina/cama-montessoriana-infantil.html` e vitrine | 2026-11-19 | 2027-02-19 | Base do `aboutBrand` ("móveis montessorianos" e "móbiles") |

---

## 3. Alertas Editoriais

- Testar pelo caminho do cliente: "comprar" no produto, carrinho lateral, "aplicar" ao lado de "Tem um cupom?". O checkout
  pede e-mail logo depois: parar ali.
- Produtos para quarto de criança: sem promessa de segurança ou desenvolvimento além do que a loja escreve.
- Nos artigos, usar `affiliate: "colaedecora"`, `coupon: "EMCASACOMCECILIA"` (o código) e link relativo para
  `/cupons/colaedecora`, com a âncora exata "cupom Cola e Decora".

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/colaedecora.png` | Logo colorido do header do site (`logo-site-3-….png`, baixado em 2026-11-19), centrado em 256 × 256 sobre branco | Página da loja, cards, imagem de compartilhamento e `/sobre` | Logo da marca parceira, para divulgação da parceria |
| `/images/logos/bolinhas/colaedecora.png` | O mesmo logo em branco, 512 × 512 transparente, sobre o `background` #DF7D66 (o coral do logo) | Bolinha da vitrine e de /reviews | Idem |
| `/images/logos/watermarks/colaedecora.webp` | O mesmo logo em preto, 480 px de largura | Marca-d'água da página e dos cards | Idem |
| `/images/reviews/colaedecora/cupom-colaedecora-carrinho-com-cupom.webp` | Carrinho lateral no teste de 19/11 (os dois produtos e o rodapé com o cupom), sem dado pessoal | `cartPrint` em "Como usar" | Próprio |

Para trocar um logo, criar arquivo com nome novo, conforme `docs/GUIA-MIDIA-EDITORIAL.md`.

## Teste de 05/12/2026

Handoff colado pelo Bruno, aplicado pela sessão de /cupons: no carrinho (Tray), o EMCASACOMCECILIA deu 10% sobre os preços "Por": Luminária Nuvem + Prateleira Nuvem R$ 139,80 → R$ 125,82 antes do frete; Mini Cozinha Pocket R$ 649,90 → R$ 584,91, mais frete: R$ 620,21 (SP) e R$ 627,50 (Salvador). Frete grátis acima de R$ 599 conta depois do cupom (≥ R$ 665,56 antes dos 10%); a página institucional diz "todo o Brasil" e a gaveta do carrinho, "* Para as regiões Sul e Sudeste." Título sem o mês (656 px com ele, 545 px sem), #1677.
