---
parceiro: "Belive"
slug_cupom: "belive"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-16"
---

# Dossiê Factual: Belive

Parceria iniciada em 16/10/2026 com a página `/cupons/belive`, ainda sem artigo. Fica na
prateleira de alimentação de `/cupons`.

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `MAUAD`: 10% OFF em todo o site | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `belive`) e testes no carrinho WooCommerce | 2026-12-02 | 2027-01-02 | Todas as formas de pagamento; conta nova e antiga; soma com as promoções; vale 1 cupom por pedido | Alta |
| Soma com os 5% de desconto do Pix (`14,5%` sequenciais) | condicao_comercial_volatil | Testes de carrinho de 16/10/2026 e 02/12/2026 | 2026-12-02 | 2027-01-02 | O carrinho com o cupom mostra o "Total no PIX (5% de desconto)" sobre o valor já com os 10% | Alta |
| Frete grátis por região: acima de R$ 170 em SP, MG, RJ, DF e GO; R$ 250 no Sul; R$ 300 nos demais estados (contado antes do cupom) | condicao_comercial_volatil | belivebefree.com.br/regras-de-frete e teste de carrinho em 02/12/2026 | 2026-12-02 | 2027-01-02 | Citar sempre os três valores por região. No teste de 02/12 (`3x Panetone` = R$ 179,70 -> R$ 161,73 com `MAUAD`), o envio econômico permaneceu gratuito tanto em SP (`01310-100`) quanto no RJ (`20040-020`) | Alta |
| Sem link de afiliado: `offerUrl` é o site oficial | condicao_comercial_volatil | `offerUrl` em `src/lib/couponsData.ts` | 2026-12-02 | 2027-01-02 | A atribuição é pelo cupom | Alta |
| Link de afiliado da marca no Mercado Livre: `https://meli.la/2xDjP2k` | condicao_comercial_volatil | Bruno, 16/10/2026; `mercadoLivreUrl` no FAQ | 2026-10-16 | 2027-01-16 | Nunca abrir `meli.la`; o cupom não vale no Mercado Livre; lá vale o preço do anúncio | Alta |

Testes de carrinho registrados:
- `2026-10-16` (prints do Bruno): carrinho com quatro combos e kits em oferta (Combo Doces COMPLETÃO 30 unid., Combo Experimentação COMPLETÃO 40 unid. com GoodSoy, Kit 10 Brownies Proteicos e Combo Doces 16 unid.), subtotal de R$ 576,82; com o MAUAD, R$ 57,68 de desconto e total de R$ 519,14, ou R$ 493,18 no Pix.
- `2026-12-02` (`belive-reforco-fatos-0212`): `Kit 1 Panetone Frutas + 2 Chocotones` em oferta (`De R$ 194,70 Por R$ 165,50`) -> `-R$ 16,55` (`10%`) -> `R$ 148,95` no cartão -> `R$ 141,50` no Pix (`-5%`). Sozinho no CEP `01310-100` (SP), cobrou `R$ 17,41` de frete por ficar abaixo de `R$ 170`; somado a `1x Bolinho de Chocolate 40 g` (`R$ 5,39`, subtotal bruto `R$ 170,89` -> `R$ 153,80` com `MAUAD` / `R$ 146,11` no Pix), teve frete grátis. `3x Panetone Chocolate` avulsos (`R$ 179,70` bruto -> `R$ 161,73` com `MAUAD` / `R$ 153,64` no Pix) também mantiveram frete grátis em SP e no RJ.

Pagamento e frete publicados pela loja, relidos em `2026-12-02`:

- Parcelamento: até 2x sem juros no cartão e demais parcelas a partir de R$ 35 (`/faq/`, processado via Pagar.me/Stone).
- Frete: `/regras-de-frete/` põe o RJ na faixa de R$ 170 e a `/faq/` da loja ainda lista o RJ na de R$ 300; o carrinho ao vivo aplica R$ 170 para o RJ, confirmando `/regras-de-frete/`.

---

## 2. Fatos Oficiais & Catálogo (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca brasileira de alimentos sem glúten, sem leite e sem lactose: doces sem açúcar, snacks, brownies proteicos e pães | fato_oficial | Site oficial belivebefree.com.br | 2026-12-02 | 2027-03-02 | O site fala em "mais de 50 produtos" no título e em "mais de 40" no schema; não citar a contagem |
| Empresa: NHD Foods Indústria, Comércio, Importação e Exportação Ltda (filial `21.541.988/0002-57`, matriz `21.541.988/0001-76`, Uberaba/MG) | fato_oficial | Rodapé e políticas do site oficial | 2026-12-02 | 2027-03-02 | Marca irmã GoodSoy fabricada no mesmo grupo e vendida na mesma loja |
| Página "Onde Encontrar" (`/onde-tem-belive/`) lista 47 redes de supermercados e 3 redes de drogarias | fato_oficial | belivebefree.com.br/onde-tem-belive/ | 2026-12-02 | 2027-03-02 | O cupom `MAUAD` vale apenas no carrinho do site oficial |
| Reputação no Reclame Aqui (`belive-be-free`, leitura de 02/12/2026): 6m (`01/06-30/11/2026`) Ótima `8,5/10` (`37` rec., `100%` resp., `85,7%` sol., `14` aval.); 12m Boa `7,5/10` (`74` rec., `76,7%` sol., `30` aval.); Geral Boa `7,6/10` (`164` rec., `29,88%` "Não encontrei meu problema", `4,88%` atraso na entrega) | reputacao_terceiro | reclameaqui.com.br/empresa/belive-be-free/ | 2026-12-02 | 2027-01-02 | `6º lugar` em Alimentos Diet e Light; sem selos Empresa Verificada ou RA1000 |

---

## 3. Alertas Editoriais

- O `MAUAD` é o mesmo código da Let's Eat It (ver [[Lets-Eat-It]]). Cada página procura o código
  pela loja, então não há conflito no site, mas um texto sobre o "cupom MAUAD" precisa dizer de
  qual loja fala.
- MAUAD é o sobrenome da Cecília: a página da Belive não tem a pergunta "Por que o cupom se chama
  MAUAD?" e não destaca o sobrenome.
- Nos artigos deste parceiro, usar `affiliate: "belive"` e link relativo para `/cupons/belive`,
  conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`. Os artigos de onboarding passam primeiro pela pauta
  (Job 1) e depois pela sessão de artigos.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/belive.png` | Selo oficial do cabeçalho do site (fundo preto, texto branco e pássaro amarelo), 280 × 135 sem ampliar, baixado em 2026-10-16 | Parceiros comerciais no `/sobre` | Identificação da marca parceira |
| `/images/about/partners/belive-icon.png` | Ícone oficial do site (o pássaro amarelo), sobre branco em 256 × 256 | Bolinha da home, chip e imagem de compartilhamento | Identificação da marca parceira |
| `/images/logos/watermarks/belive.webp` | Silhueta do texto e do pássaro do selo | Marca-d'água da página e dos cards | Identificação da marca parceira |
| `/images/logos/bolinhas/belive.png` | Ícone oficial do site, o pássaro amarelo (`https://belivebefree.com.br/wp-content/uploads/2024/03/cropped-icone-passaro-belive-1.webp`, 512 × 512), baixado em 2026-11-11. Sem troca de cor, em 512 × 512 transparente (100% da largura) | Bolinha da home e de /reviews | Identificação da marca parceira |

Os logos estão no CDN e no mapa de entrega. Para trocar um logo, criar arquivo com nome novo,
conforme `docs/GUIA-MIDIA-EDITORIAL.md`.
