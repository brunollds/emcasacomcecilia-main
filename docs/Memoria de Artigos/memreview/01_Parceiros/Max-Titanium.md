---
parceiro: "Max Titanium"
slug_cupom: "max-titanium"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-14"
---

# Dossiê Factual: Max Titanium

Parceria iniciada em 14/10/2026 com a página `/cupons/max-titanium`, ainda sem artigo. Fica na
prateleira "Saúde e suplementos" de `/cupons`. A Max Titanium é do Grupo Supley, o mesmo da
Probiótica e da Dr. Peanut (ver [[Probiotica]] e [[Dr-Peanut]]).

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `MAX10EMCASACOMCECILIA`: até 10% OFF | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `max-titanium`) | 2026-12-05 | 2027-01-05 | O percentual varia por produto: nem todo item recebe 10% (Bruno, 14/10) | Alta |
| Todas as formas de pagamento; conta nova e antiga; soma com as promoções do site | condicao_comercial_volatil | Bruno, 14/10/2026 | 2026-12-05 | 2027-01-05 | Nenhuma exclusão vista nas regras | Alta |
| Sem link de afiliado: `offerUrl` é o site oficial | condicao_comercial_volatil | `offerUrl` em `src/lib/couponsData.ts` | 2026-12-05 | 2027-01-05 | A atribuição é pelo cupom | Alta |

Teste de checkout em 2026-10-14 (prints do Bruno, guardados para o futuro artigo de como usar):
Top Whey 3W 900 g em promoção, de R$ 273,55 por R$ 189,00, e dois brindes no carrinho; com o cupom,
R$ 16,75 de desconto e total de R$ 172,25. Os brindes continuaram no carrinho. O campo se chama
"Cupom de Desconto".

Decisão atualizada do Bruno (`25/11/2026`, PRs `#1457`, `#1458` e `#1460`): `"até 10% OFF"` entra **sem a ressalva** de percentual menor (`2%`, `7%`, `8,86%` ou `"varia por produto"`) em `/cupons/max-titanium`, resposta rápida, subtítulo, snippet, FAQ, quadro de decisão e títulos de capítulo, usando o melhor exemplo testado em reais (`Top Whey 3W + Sabor 900 g` de `R$ 189,00` por `R$ 172,25`); apenas a FAQ `"O que fazer se o cupom não funcionar?"` / `"Por que não deu 10%?"` e o corpo analítico explicam a variação.

Pagamento, frete e brindes publicados pela loja (relidos em `2026-11-30`, ver [[max-titanium-reforco-fatos-3011]] e `05_Demanda/parceiros/max-titanium/1-bruto/20261130-reforco/`):

- **Frete grátis por região (`/politicas/politica-de-frete`):** `R$ 104` na capital de São Paulo, `R$ 134` no Sudeste, `R$ 204` no Centro-Oeste, `R$ 249` no Sul, `R$ 299` no Nordeste e `R$ 599` no Norte, pelo envio de menor valor (Sedex não elegível); avaliado sobre o total **após** o cupom (no teste de `30/11` no `CEP 01310-100`, um carrinho de `R$ 113,19` com frete grátis caiu para `R$ 103,01` com o código, cobrou `R$ 12,58` de entrega e foi a `R$ 115,59`).
- **Brindes (`/politica-de-brindes`):** *"O recebimento do brinde está condicionado ao valor final pago após os descontos de cupons, Pix e demais formas de pagamento"*, devendo estar selecionado no carrinho e sem troca salvo defeito (no teste de `30/11`, `R$ 203,19` → `R$ 185,04` com o código removeu automaticamente o brinde de mínimo `R$ 199,90`).
- **Parcelamento e Pix (faixa superior do site):** até `6x sem juros` (número de parcelas nos cards varia conforme o valor do item) e Pix/boleto com anúncio de `até 5% OFF` (`3% OFF` nos suplementos e `5% OFF` nos acessórios verificados em `30/11`). Programa **Elite Member** (`/politicas/politica-elite-member`): `4%` a `8%` de cashback válido por `60 dias`, teto de `20%` do pedido seguinte, não cumulativo com o desconto de Pix.

## Teste de 05/12/2026

Valores do handoff colado pelo Bruno em 05/12/2026 (teste de outra sessão, não refeito por esta), aplicados em
`/cupons/max-titanium`: no carrinho do site oficial, o Top Whey 3W + Sabor 900 g em promoção caiu de R$ 189,00 para
R$ 172,25 (menos R$ 16,75); o Kit 2x Whey Pro 1 kg em oferta relâmpago, de R$ 169,80 para R$ 166,40; a Creatina 1 kg,
de R$ 119,90 para R$ 117,50 no cartão (R$ 113,98 à vista no Pix no minicarrinho). O valor do Kit 2x Whey Pro de 01/12
(R$ 189,90 por R$ 173,08) saiu da página. A página passou a dizer que o brinde depende do valor final pago depois do
cupom, do Pix e dos demais descontos (`/politica-de-brindes`), ganhou o `paymentPerks` de até 6x sem juros e a linha
do Pix em "O que acumula" cita o desconto à vista no Pix, no boleto ou em 1x no cartão, que chega a 5% conforme o item (o teste
barra "até X%" e a frase do Pix no `paymentPerks`, por isso ela não entrou lá como o handoff pedia). Entraram nos
relacionados o Hórus Elite, a barra de proteína, Max Titanium ou Dark Lab e Adaptogen ou Max Titanium.

---

## 2. Fatos Oficiais & Catálogo (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca brasileira de suplementos: whey protein, creatina, pré-treinos, aminoácidos e snacks proteicos | fato_oficial | Site oficial maxtitanium.com.br | 2026-10-14 | 2027-01-14 | |
| Parte do Grupo Supley, com Probiótica e Dr. Peanut | fato_oficial | ABC da Comunicação; dossiê da Dr. Peanut | 2026-10-13 | 2027-01-14 | Reconfirmar no site antes de citar em artigo |

---

## 3. Alertas Editoriais

- **Proteína por dose (23/10/2026):** vale a tabela nutricional, não o texto da página. O Top Whey 3W "+ Sabor" (Brigadeiro) tem 25 g em 40 g na tabela, e a página diz 26 g. As tabelas ficam na última imagem da galeria (`...-Tabela-Nutricional`).
- A Max não vende **whey** de soro zero lactose (todos declaram lactose): o "Zero Lactose" tradicional do menu é o hipercalórico Mass Titanium 17500, e em dezembro de 2026 a marca lançou o `Fruit Juice Protein 900 g` (proteína bovina hidrolisada sem lactose).
Nos artigos deste parceiro, usar `affiliate: "max-titanium"` e link relativo para
`/cupons/max-titanium`, conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`. Nunca prometer 10% em todo
produto. Os artigos de onboarding passam primeiro pela pauta (Job 1) e depois pela sessão de
artigos (Bruno, 14/10/2026).

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/max-titanium.png` | Logotipo SVG do site oficial (MAX TITANIUM), baixado em 2026-10-14 | Parceiros comerciais no `/sobre` | Identificação da marca parceira |
| `/images/about/partners/max-titanium-icon.png` | Favicon SVG oficial ("MAX" empilhado), com margem, sobre branco em 256 × 256 | Bolinha da home, chip e imagem de compartilhamento | Identificação da marca parceira |
| `/images/logos/watermarks/max-titanium.webp` | Silhueta do logotipo | Marca-d'água da página e dos cards | Identificação da marca parceira |
| `/images/logos/bolinhas/max-titanium.png` | Favicon SVG oficial, o "MAX" empilhado (`https://www.maxtitanium.com.br/favicon.svg`), baixado em 2026-11-11. Versão clara do arquivo, em 512 × 512 transparente (84% do lado) | Bolinha da home e de /reviews | Identificação da marca parceira |

Os logos estão no CDN e no mapa de entrega. Para trocar um logo, criar arquivo com nome novo,
conforme `docs/GUIA-MIDIA-EDITORIAL.md`.

- **2026-12-05 (`1-bruto/20261205-reforco/`, `[[max-titanium-reforco-fatos-0512]]`):**
  - Pós-*Max November* confirmado (sem banner sazonal datado): `Top Whey 3W + Sabor 900 g` manteve `R$ 189,00 -> R$ 172,25` (`-R$ 16,75`), `Kit 2x Whey Pro 1 kg` caiu para `R$ 169,80 -> R$ 166,40` com o código (oferta até `15/12`; avulso a `R$ 126,20`), e nas creatinas sem sabor (`5 g = 5.000 mg` em todas as tabelas) a `Creatina 1 kg` (`R$ 119,90 -> R$ 117,50`, `R$ 113,98` Pix) assumiu o menor custo por grama (`150 g` `R$ 38,89 -> R$ 38,11`; `300 g` `R$ 59,90 -> R$ 58,70`; `Creapure 250 g` `R$ 139,89 -> R$ 137,09`; `100 g` e `500 g` esgotados na data).
  - Reclame Aqui `01/06 a 30/11/2026`: `Boa 7,9/10` nos 6 meses (`370` recebidas, `97,3%` respondidas, `84,5%` resolvidas, `67%` voltariam, `6,79`, `8d 15h`), `7,4` em 12m, `7,6` em 2025 e `7,5` no Geral (`28,87%` atraso na entrega).
