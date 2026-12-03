---
parceiro: "Barbour's Beauty"
slug_cupom: "barbours"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-03-02"
---

# Dossiê Factual: Barbour's Beauty

Loja de código com link de afiliado, cadastrada em 18/11/2026 a pedido do Bruno (`CECILIALINHARES`, `10% OFF`).
Página `/cupons/barbours` e cluster de 9 artigos dedicados em PT (+ guias multi-loja de presentes). Marca de fragrâncias
para o corpo (body splash, perfume para cabelo, geleia, body cream, óleo de banho, iluminador Golden Glow e a linha masculina
Homme; roll-on não consta mais nos 312 itens do catálogo em `02/12/2026`). A vitrine roda no Shopify, mas o botão
`Finalizar a compra` da sacola leva ao checkout próprio `seguro.thebarboursbeauty.com.br`, onde o cupom entra.

Reforço `v1.2` executado em `02/12/2026` ([[barbours-reforco-fatos-0212]] e `05_Demanda/parceiros/barbours/1-bruto/20261202-reforco/`).

---

## 1. Dados Comerciais (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `CECILIALINHARES`, `10% OFF`, cliente novo e antigo | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `barbours`, `#1694`) | 2026-12-02 | 2027-01-02 | Link de afiliado `https://barbours.gogroup.com.br/emcasacomcecilia` (GoGroup; nunca abrir). Em `01/12` (fim da Cyber Monday) chegou a dar `15%` num teste pontual, mas voltou a `10,00%` exatos nos 3 carrinhos testados em `02/12` | Alta |
| Teste A (`02/12`, Natal): `1x Body Splash Bold Homme 200ml` (`R$ 59,90`) → `Descontos - R$ 5,99` (`10%`) → `R$ 53,91` | teste_carrinho | Checkout `seguro.thebarboursbeauty.com.br` (`Cupom (opcional)`) | 2026-12-02 | 2027-01-02 | Avulso na campanha de Natal (`De R$ 69,90 Por R$ 59,90`) | Alta |
| Teste B (`02/12`, Natal): `1x Kit Clássicos Masculinos` (`De R$ 179,70 Por R$ 139,90`) → `Descontos - R$ 13,99` (`10%`) → `R$ 125,91` | teste_carrinho | Checkout `seguro.thebarboursbeauty.com.br` (`Cupom (opcional)`) | 2026-12-02 | 2027-01-02 | Kit promocional (`R$ 41,97`/frasco com o código) | Alta |
| Teste C (`02/12`, Natal): `1x Kit Clássicos Masculinos` + `1x Midnight Homme 200ml` (`R$ 199,80`) → `Descontos - R$ 19,98` (`10%`) → `R$ 179,82` | teste_carrinho | Checkout `seguro.thebarboursbeauty.com.br` (`Cupom (opcional)`) | 2026-12-02 | 2027-01-02 | Carrinho misto (kit + avulso) | Alta |
| Preço de tabela vs preço promocional: a loja vende sempre em formato `"De X por Y"` (`De R$ 69,90` no avulso de 200 ml tanto na Black quanto no Natal). Em `02/12` (campanha de Natal): avulsos 200 ml `R$ 59,90`, *Feliz no Simples* `R$ 79,90`, Duos `R$ 99,90`, Trios `R$ 139,90` (`Trilogia Essencial` a `R$ 99,90`), Kit 6 `R$ 249,90`, Perfume Capilar/Body Cream/Golden Glow `R$ 49,90`, Geleia/Óleo de Banho/BB Charm `R$ 39,90` | condicao_comercial_volatil | Vitrine `thebarboursbeauty.com.br` | 2026-12-02 | 2027-01-02 | Tratar `R$ 69,90` como valor de lista cheio do avulso para régua de faixas de presente, e os valores `"Por"` sempre datados na campanha vigente (nunca como `"preço regular"`) | Alta |
| O `/checkout` direto do `www` (Shopify) recusa o código (`"Insira um código de desconto válido"`) | teste_carrinho | Teste de 18/11 | 2026-11-18 | 2027-01-02 | Usar sempre `COMPRAR` → sacola → `Finalizar a compra` (`seguro.`) | Alta |
| Pagamento: Pix (sem desconto extra divulgado) e cartões em até `4x sem juros` conforme o valor (trios de `R$ 139,90` e sextetos de `R$ 249,90` em `4x`) | condicao_comercial_volatil | Vitrine e checkout | 2026-12-02 | 2027-01-02 | — | Alta |
| Frete grátis publicado: SP acima de `R$ 119`; ES, RJ e MG acima de `R$ 149`; Sul e Centro-Oeste acima de `R$ 169`; Nordeste acima de `R$ 199`; Norte acima de `R$ 259` | condicao_comercial_volatil | `/pages/politica-de-frete-gratis` (`HTTP 200`) e Central de Ajuda (`app.goconnect360.com.br/hc/barbours-beauty`) | 2026-12-02 | 2027-01-02 | Não há calculadora de CEP na página de produto, na sacola lateral nem em `/cart`; o cálculo real por CEP só abre na etapa `2 de 3 · Entrega` do checkout (após identificação). Prazo médio informado: 7 a 10 dias úteis | Alta |

---

## 2. Fatos Oficiais & Reputação

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Empresa do checkout e do RA: `BEAUTY HUB VAREJO LTDA`, CNPJ `60.453.162/0001-07`, Serra (ES) | fato_oficial | Rodapé do checkout e Reclame Aqui | 2026-12-02 | 2027-03-02 | Termos citam `BB VAREJO LTDA` (`54.137.817/0001-35`) e rodapé do site cita `Lescent Varejo LTDA` (`57.344.563/0002-03`) |
| Linhas ativas (`312` itens em `/collections/all`): body splash 200 ml (inclusive *Feliz no Simples by Theodoro*, *Oriental Sweetness*, *Shimmer* e masculina *Homme*), mini *BB Charm* 34 ml e *Layering* 55 ml, perfume para cabelo, geleia corporal, body cream, óleo de banho e iluminador *Golden Glow* | fato_oficial | Menu e vitrine | 2026-12-02 | 2027-03-02 | Roll-on ausente do catálogo em `02/12` |
| Cancelamento e troca: desistência em até 7 dias corridos do recebimento (caixa fechada) e 30 dias para defeito; pedido já enviado deve ser recusado na entrega; trocas pelo portal `thebarboursbeauty.troque.app.br`; estorno cartão em 1 a 2 faturas e Pix em até 7 dias úteis | fato_oficial | `/policies/refund-policy` e Central de Ajuda | 2026-12-02 | 2027-03-02 | — |
| Reclame Aqui (`/empresa/barbours-beauty/`, 6 anos, `2º` em Perfumarias, Empresa verificada): **6m (`01/06–30/11/2026`) RA1000 · `9,0/10`** (`1.256` rec., `98,6%` resp., `17` aguard., `787` aval., `97,6%` sol., `79,6%` volt., cons. `8,52`, `3d22h`); **12m RA1000 `8,6`**; **2025 RA1000 `8,6`**; **2024 Boa `7,1`**; **Geral Ótima `8,2`** (`7.470` rec., `32,57%` *Produto não recebido*) | reputacao_terceiros | `reclameaqui.com.br/empresa/barbours-beauty/` | 2026-12-02 | 2027-01-02 | Oscilou de `9,1` (`100%` resp.) para `9,0` (`98,6%` resp., `17` aguardando) na virada para jun–nov/2026 |

---

## 3. Alertas Editoriais

- **Teste pelo caminho do cliente:** `COMPRAR` no produto → sacola → `Finalizar a compra`. O `/checkout` direto cai no Shopify e dá recusa falsa.
- O checkout e popups de roleta oferecem cupons próprios da loja: nunca citar.
- Zero palavras de disponibilidade/estoque (`em estoque`, `esgotado`, `indisponível`) no texto publicado.
- A loja avisa que não possui vínculo com as grifes citadas como referência olfativa e que a menção não promete resultado idêntico: sempre atribuir a referência à loja e nunca prometer cheiro idêntico ou duração em horas.
- Nos artigos, usar `affiliate: "barbours"`, `coupon: "CECILIALINHARES"` e link relativo para `/cupons/barbours`, com a âncora `"cupom Barbour's"`.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/barbours.png` | Logo oficial do site (`Barbours_Marca_RubyRed`, PNG do CDN da loja), baixado em 2026-11-18, centrado em 256 × 256 sobre branco | Página da loja, cards, imagem de compartilhamento e `/sobre` | Logo da marca parceira, para divulgação da parceria |
| `/images/logos/bolinhas/barbours.png` | O mesmo logo em branco, 512 × 512 transparente, sobre o `background` #CD2D2F | Bolinha da vitrine e de /reviews | Idem |
| `/images/logos/watermarks/barbours.webp` | O mesmo logo todo em preto, 480 px de largura | Marca-d'água da página e dos cards | Idem |
| `/images/reviews/barbours/cupom-barbours-checkout-com-cupom.webp` | Resumo da compra do checkout no teste 2 de 18/11, sem dado pessoal | `cartPrint` em "Como usar" | Próprio |

Para trocar um logo, criar arquivo com nome novo, conforme `docs/GUIA-MIDIA-EDITORIAL.md`.
