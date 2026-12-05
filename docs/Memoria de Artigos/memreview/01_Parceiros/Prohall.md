---
parceiro: "Prohall"
slug_cupom: "prohall"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-03-04"
---

# Dossiê Factual: Prohall

Parceria iniciada em 12/11/2026, com a página `/cupons/prohall`, na prateleira Beleza de `/cupons`, e 19 artigos publicados em português até 04/12/2026. A parceria não tem link próprio nem UTM: o `offerUrl` é o site oficial (`https://lojaprohall.com.br/`).

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `CECILIAMC`: até 10% OFF, uso ilimitado | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `prohall`); painel da parceria, pelo Bruno ("Cupom com seu nome. Até 10% de desconto para quem compra, uso ilimitado.") | 2026-12-04 | 2027-01-04 | Sempre escrever "até 10% OFF" (nunca "10% OFF" sem "até") | Alta |
| Nos testes de 12/11, 22/11 e 04/12, o desconto efetivo foi de 7% tanto em preço cheio quanto em promoção | condicao_comercial_volatil | Checkout oficial (`checkout.prohall.com.br`), sem login e sem finalizar, em 12/11, 22/11 e 04/12/2026 | 2026-12-04 | 2027-01-04 | Nunca calcular preço simulado com 10%; em exemplos de valor, usar carrinho testado ou 7% atribuído aos testes | Alta |
| O cupom soma com as promoções vigentes do site: entra sobre o preço promocional | condicao_comercial_volatil | Testes de 12/11, 22/11 e 04/12/2026 | 2026-12-04 | 2027-01-04 | — | Alta |
| Cashback da loja: 10% em compras a partir de R$ 100, como cupom para a compra seguinte, válido por 30 dias, enviado por WhatsApp; "Não junta com outros cupons"; só no site oficial | condicao_comercial_volatil | `lojaprohall.com.br/pages/cashback-prohall` | 2026-12-04 | 2027-01-04 | O cupom de cashback e o `CECILIAMC` não entram no mesmo pedido | Alta |
| Frete grátis por região: a partir de R$ 99 no Sudeste, R$ 149 no Sul, R$ 179 no Centro-Oeste e R$ 199 no Norte e no Nordeste | condicao_comercial_volatil | `lojaprohall.com.br/pages/formas-de-pagamento` e `/pages/politica-de-frete-gratis-prohall` | 2026-12-04 | 2027-01-04 | O mínimo conta depois do cupom: comprovado na sacola em 04/12 (`R$ 104,80 -> R$ 97,47`, barra "Faltam R$ 1,53 para Envio Rápido Grátis" em Ubá/MG) | Alta |
| Parcelamento em até 10x sem juros, com parcela mínima de R$ 20 | condicao_comercial_volatil | `lojaprohall.com.br/pages/formas-de-pagamento` | 2026-12-04 | 2027-01-04 | Sem desconto extra comprovado no Pix nos testes de checkout | Alta |
| Campanha na home em 04/12/2026: "CYBER week — ÚLTIMA CHAMA / POR TEMPO LIMITADO — Site todo com até 60% off" (`/collections/cyber-prohall`, 22 produtos, sem data de fim) | condicao_comercial_volatil | Home e coleção `/collections/cyber-prohall` (`20261204-reforco/`) | 2026-12-04 | 2026-12-15 | Banner `prohall-black-friday-2026.json` removido em 04/12; reler preços ao fim da Cyber Week | Alta |
| Link da parceria: não há; `offerUrl` = `https://lojaprohall.com.br/` | condicao_comercial_volatil | Bruno, 12/11/2026 ("não tem link utm") | 2026-11-12 | 2027-03-04 | A venda conta pelo cupom | Alta |

### Histórico de testes no checkout (sem finalizar)
- **04/12/2026 (`20261204-reforco/`):**
  - *Carrinho 1 (multi-itens/kit):* `Select One 300 ml` (R$ 109,90) + `Burix One 300 ml` (R$ 99,90) + `Kit Force Hair` (R$ 99,90) = **R$ 309,70 → R$ 288,03** com `CECILIAMC` (menos **R$ 21,67**, `7,00%` exatos).
  - *Carrinho 2 (piso de frete grátis pós-cupom na sacola, referência Ubá/MG — Sudeste R$ 99):* `Biomask 300 g` (R$ 69,90) + `Shampoo Power 400 ml` (R$ 34,90) = **R$ 104,80** antes do código; com `CECILIAMC` (menos **R$ 7,33**, `7%`), o subtotal foi a **R$ 97,47** e a barra da sacola mostrou **"Faltam R$ 1,53 para Envio Rápido Grátis"** (frete do pedido ainda "a calcular" antes de dados pessoais/CEP em `checkout.prohall.com.br`).
- **22/11/2026 (Lote 6A):** `Kit Force Hair` (R$ 99,90) + `Burix One 300 ml` (R$ 99,90) + `Select One 300 ml` (R$ 79,90) = **R$ 279,70 → R$ 260,13** (menos R$ 19,57, `7%`). Campo: `"Código de desconto"` → `"Aplicar"` → linha `"Desconto no pedido"`.
- **12/11/2026 (Bruno + onboarding):** 4 itens com `Shampoo + Condicionador Absolut One` (R$ 89,90) = **R$ 380,70 → R$ 354,06** (menos R$ 26,64, `7%`), com total idêntico entre Pix e cartão. Outros testes de 12/11 (todos `7%`): `R$ 179,80 → R$ 167,22`, `R$ 159,80 → R$ 148,62`, `R$ 264,90 → R$ 246,36`, `R$ 44,90 → R$ 41,76` e `R$ 349,90 → R$ 325,41`.

Respostas do Bruno em 12/11: o código funciona no app; Clube Prohall (assinatura com 5% automático) fica omitido por falta de fonte oficial sobre acúmulo; Moedas PH com cupom não afirmar sem teste. Detalhes adicionais em [[prohall-fatos-1211]] e [[prohall-reforco-fatos-0412]].

---

## 2. Fatos Oficiais, Reputação & Anvisa (Estáveis / Semestrais)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca brasileira de produtos para cabelo (Prohall Professional), fundada em 2017 em Lençóis Paulista (SP) | fato_oficial | Site oficial `lojaprohall.com.br` | 2026-12-04 | 2027-03-04 | Rodapé exibe `CNPJ: 24.815.160/0001-57 | PH GROUP` (`M.D. Boso Comércio de Cosméticos LTDA`) |
| Fabricante detentora dos registros Grau 2 na Anvisa: `STOA INDUSTRIA COSMETICA LTDA`, CNPJ `37.088.088/0001-55` (AFE `4.02426-9`, Macatuba/SP) | fato_oficial | `consultas.anvisa.gov.br/#/cosmeticos/registrados/` e `RE nº 579/2025` | 2026-12-04 | 2027-03-04 | O CNPJ do e-commerce (`24.815.160/0001-57`) retorna 0 registros na Anvisa; registros Grau 2 `ATIVO` em 04/12: `Select One` (`424260021`), `Burix One` (`424260018`), `Select Blond` (`424260020`) e `BTX Blend Repair` (`424260022`). Cinco processos antigos notificados (2021–2023) sofreram proibição/recolhimento na `RE nº 579/2025` por notificação indevida |
| Norma vigente da Anvisa para alisantes: `RDC nº 906, de 19/09/2024` (DOU 23/09/2024), que revogou a `RDC nº 409/2020` (art. 24) | fato_oficial | `anvisalegis.datalegis.net` | 2026-12-04 | 2027-06-04 | Art. 9º exige `ATIVO(S):` (INCI, negrito e caixa alta), quadro `ATENÇÃO!` e instruções de teste de mecha e temperatura máxima da prancha no rótulo |
| Reclame Aqui (`Prohall Professional`, `/empresa/prohall-cosmetic/`): 6 meses (`01/06–30/11/2026`) **Boa — 7,4/10** (`202` rec., `100%` resp., `76,8%` sol., `1d 12h`); 12 meses **Boa — 7,8/10** (`81,4%` sol.); 2025 **RA1000 — 9,0**; 2024 **RA1000 — 9,6**; Geral **RA1000 — 8,9** (`1.146` rec., `92,4%` sol.) | reputacao_semestral | `reclameaqui.com.br/empresa/prohall-cosmetic/` (`20261204-reforco/`) | 2026-12-04 | 2027-01-04 | Principais problemas (Geral): Atraso (`239`, `20,84%`), Danos aos cabelos (`195`) e Produto não recebido (`101`) |
| Transportadoras e troca: Total Express, Mandaê, Jamef e Jadlog; arrependimento em 7 dias (pedido inteiro, lacre intacto) e troca até 30 dias | fato_oficial | `lojaprohall.com.br/pages/formas-de-pagamento` e `/pages/politica-de-frete-e-entrega` | 2026-12-04 | 2027-03-04 | Em arrependimento de compra online, vale o CDC caso tentem cobrar postagem |

---

## 3. Alertas Editoriais

- Nos artigos comerciais deste parceiro, usar `affiliate: "prohall"` e link relativo para `/cupons/prohall`, conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`. *(Atenção técnica: mesmo com `coupon: null`, `affiliate: "prohall"` aciona a barra lateral de cupom em `ReviewSidebar.tsx`.)*
- Sempre **"até 10% OFF"**: nunca calcular preços com `-10%`. Usar carrinho testado ou `-7%` atribuído aos nossos testes.
- Escova progressiva, realinhamento e BTX (`Select One`, `Burix One`, `Select Blond`, `BTX Blend Repair`) são produtos de ação química/uso profissional: descrever estritamente o que a loja e a Anvisa publicam, **sem promessa de resultado, sem afirmar "sem formol" por conta própria e sem recomendar uma química sobre outra por diferença de preço** (a escolha cabe ao cabeleireiro habilitado, conferindo o rótulo e o processo `25351...` do frasco).
- Na linha `Force Hair`, **não publicar conta de economia do kit** contra os avulsos enquanto o kit listar o tônico como `120 g` e o avulso como `120 ml`.
- Diferenças de R$ 0,10 entre kit/combo e avulsos (`Combo Selve Power`, `Kit BTX 1 kg + Âmbar Oil`) devem ser descritas como **"praticamente o mesmo preço"**.
- A máscara `Biomask` maior passou de `500 g` para **`450 g`** (`/products/mascara-ultra-hidratante-biomask-professional-450g`), embora a página da loja ainda exiba imagens antigas de `500 g`.

---

## 4. Mídia da Marca & Artigos no Ar (`04/12/2026`)

- Logo: `/images/about/partners/prohall.png` e `/images/about/partners/prohall-icon.png`. Bolinha: `/images/logos/bolinhas/prohall.png`. Marca-d'água: `/images/logos/watermarks/prohall.webp`.
- Print do checkout com o cupom: `/images/reviews/prohall/cupom-prohall-checkout-desktop-com-cupom.webp`.
- **19 artigos publicados em PT:** `cupom-prohall-como-usar`, `cupom-prohall-primeira-compra`, `black-friday-prohall`, `prohall-reclame-aqui-nota-reputacao`, `prohall-e-confiavel`, `prohall-e-boa`, `select-one-ou-burix-one`, `select-one-como-usar`, `biomask-prohall-para-que-serve`, `force-hair-prohall-para-que-serve`, `btx-blend-repair-prohall-como-usar`, `prohall-ou-cadiveu`, `prohall-ou-forever-liss`, `secar-sem-frizz-prohall`, `cabelo-fino-e-fraco-qual-linha-prohall`, `queda-de-cabelo-mounjaro`, `queda-de-cabelo-ozempic`, `queda-de-cabelo-wegovy` e `queda-de-cabelo-o-que-fazer`.
- **3 artigos na main, esperando deploy (PR #1773, 04/12):** `absolut-one-prohall-para-que-serve` (PH22), `prohall-tem-formol` (PH9, com o CECILIAMC e sem Anvisa) e `prohall-ou-borabella` (PH21). Capas aprovadas pelo Bruno no lote `docs/auditoria-capas/lote-20261204-prohall` (fotos oficiais do spray Absolut One, da Select One e da Burix One), já no CDN. Com o deploy, a parceria passa a 22 artigos no ar. Na releitura de 04/12 à noite, as páginas da Burix One (todos os tamanhos) e do BTX Blend Repair passaram a dizer "sem formol"; só a Select Blond não fala do assunto.
