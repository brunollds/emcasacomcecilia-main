---
parceiro: "La Ganexa"
data_coleta: "2026-12-02"
escopo: "Leituras ao vivo sem login em lojalaganexa.com.br e testes individuais no checkout Yampi (seguro.lojalaganexa.com.br) para LG9 (7 kits de degustação + conflito 8 suspiros), LG10 (Doce de Leite Zero 400 g + Kits 2 e 3) e seção 4 (LG8 e LG5)."
---

# Leituras ao vivo — La Ganexa `LG9`, `LG10` e `LG8` (`02/12/2026`)

Conferência pública feita pelo navegador real em **02/12/2026** (sem login, sem dados pessoais, sem UTM/afiliado e carrinho esvaziado para `0` itens entre cada teste individual e ao final). Nenhum bloqueio anti-robô ou CAPTCHA foi encontrado.

---

## 1. Doce de Leite Zero (`LG10` e `LG8`) — Páginas e Testes Individuais no Checkout Yampi

Todos os 4 produtos abaixo foram adicionados **um por vez** no carrinho e testados no checkout Yampi (`seguro.lojalaganexa.com.br`, campo `"Inserir cupom de desconto"` -> `CECILIA`):

| Produto (`handle`) | Preço exibido na página (`02/12`) | Aviso de não acúmulo na página? | Resultado individual no checkout com `CECILIA` | Total com `CECILIA` | Custo por `100 g` |
|---|---|---|---|---|---|
| `Pote 400 g` (`/products/doce-de-leite-zero-400g`) | `R$ 69,99` (de `R$ 84,99`; descrição ainda traz texto antigo `"R$ 64,99"`) | Não | **Aceitou** (`"Cupom adicionado."`, `- R$ 7,00`) | **`R$ 62,99`** | **`R$ 15,75`** |
| `Kit 2 × 400 g` (`800 g`, `/products/kit-2-doce-de-leite-zero-400g`) | `R$ 104,99` (de `R$ 169,99`; topo `só R$ 52,49 por pote`, barra `R$ 52,50/cada`) | **Sim:** `"DESCONTO JÁ APLICADO NO PRODUTO E NÃO ACUMULA COM OUTRAS PROMOÇÕES/CUPONS"` | **Aceitou** (`"Cupom adicionado."`, `- R$ 10,50`) | **`R$ 94,49`** | **`R$ 11,81`** |
| `Kit 3 × 250 g` (`750 g`, `/products/kit-3-doce-de-leite-250g`) | `R$ 119,99` (de `R$ 164,99`; não existe pote avulso de `250 g` — `/products/doce-de-leite-zero-250g` dá 404) | Não | **Aceitou** (`"Cupom adicionado."`, `- R$ 12,00`) | **`R$ 107,99`** | **`R$ 14,40`** |
| `Kit 3 × 400 g` (`1,2 kg`, `/products/kit-3-doces-de-leite`) | `R$ 194,97` (de `R$ 254,97`, `R$ 64,99/cada`) | **Sim:** `"DESCONTO JÁ APLICADO NO PRODUTO E NÃO ACUMULA COM OUTRAS PROMOÇÕES/CUPONS"` | **Aceitou** (`"Cupom adicionado."`, `- R$ 19,50`; não exibiu barra de brinde `R$ 180`) | **`R$ 175,47`** | **`R$ 14,62`** |

### Rótulo completo do Doce de Leite Zero (`400 g`, HTML + imagem `7fa457cc-0755-45f6-9285-bc203b915f08_1.png`)
- **Porções:** `20` porções de `20 g` (`1 colher de sopa`).
- **Por `100 g` (`20 g`, `%VD*`):**
  - Valor energético: `204 kcal` (`39 kcal` | `2%`)
  - Carboidratos: `39 g` (`7,9 g` | `3%`)
  - Açúcares totais: `11 g` (`2,2 g` | `—`: `5,5 g` galactose + `5,5 g` glicose gerados pela lactase)
  - Açúcares adicionados: `0 g` (`0 g` | `0%`)
  - Lactose: `0 g` (`0 g` | `—`)
  - Polióis totais: **`28 g`** (`5,6 g` | `—`)
  - Proteínas: `8 g` (`1,6 g` | `3%`)
  - Gorduras totais: **`6,2 g`** (`1,2 g` | `2%`)
  - Gorduras saturadas: **`3,3 g`** (`0,7 g` | `4%`)
  - Gorduras trans: **`0 g`** (`0 g` | `0%`)
  - Fibras alimentares: `7,5 g` (`1,5 g` | `6%`)
  - Sódio: **`169 mg`** (`34 mg` | `2%`)
- **Ingredientes:** `Leite integral, polidextrose, cloreto de sódio (sal), edulcorantes sorbitol, eritritol e sucralose, enzima lactase, estabilizante citrato de sódio e conservante sorbato de potássio.`
- **Alergênicos:** `CONTÉM LEITE, PODE CONTER NOZES. NÃO CONTÉM GLÚTEN. NÃO CONTÉM LACTOSE.` (Não é vegano.)
- **Avisos literais:**
  - `"Este não é um alimento baixo ou reduzido em valor energético."`
  - **Diabetes (FAQ da página):** `"Não há adição de açúcares na formulação, mas o produto contém 11g de açúcares próprios do leite e 28g de polióis por 100g. Confira a tabela nutricional e converse com seu médico ou nutricionista antes de incluir na sua rotina."`
  - **Efeito laxativo:** **não há** menção no texto HTML nem na imagem do rótulo publicada na página.
  - **Validade e conservação:** fechado `1 ano` (`local seco, fresco e protegido do sol`); aberto manter refrigerado entre **`4 °C e 7 °C` e consumir em até `7 dias`**.
  - **Nota `Kit 3 × 250 g`:** traz os mesmos ingredientes e alergênicos na aba, mas sua aba `Tabela Nutricional` está vazia em HTML e não exibe selo de validade na página.

---

## 2. Kits de Degustação (`LG9`) — 7 Kits Lidos + Conflito do Kit 8 Suspiros + Checkout Yampi

Todos os 7 kits abaixo estavam disponíveis em `02/12/2026`, todos traziam aba `Ingredientes` (sem tabela nutricional em HTML; 6 trazem tabelas em imagens na galeria e o Xagadinho não traz imagem de tabela nutricional na página do kit), e **todos os 7 aceitaram o cupom `CECILIA` (`10% OFF`)** no checkout Yampi:

| Kit (`handle`) | Sabores / composição na página (`02/12`) | Preço na página | Teste no checkout com `CECILIA` | Por unidade / `100 g` (com `CECILIA`) |
|---|---|---|---|---|
| **Pasta de Amendoim, 6 sabores** (`6 × 150 g = 900 g`) | Leitinho, Creme de Avelã, Pistache, Cookies, Caramelo e Flor de Sal e Leitinho Black (**aviso ativo na página:** substituição temporária do Leitinho Black por Chocolate Crocante ao Leite / `Chocrante`) | `R$ 139,99` (de `R$ 149,99`) | **`- R$ 14,00` → `R$ 125,99`** | `R$ 21,00`/pote · `R$ 14,00/100 g` |
| **Alfajores, 6 sabores** (`6 × 50 g = 300 g`) | Leitinho, Creme de Avelã, Caramelo e Flor de Sal, Brigadeiro, Cookies e Pistache (página traz selos `"Zero Açúcar"`, `"Zero Glúten"`, `"Com Whey"`; aba Ingredientes traz 5 blocos e cita Pistache nos alergênicos) | `R$ 79,50` (de `R$ 93,54`) | **`- R$ 7,95` → `R$ 71,55`** | `R$ 11,93`/un. · `R$ 23,85/100 g` |
| **Suspiros, 3 sabores** (`3 × 30 g = 90 g`) | Tradicional, Caramelo e Pistache | `R$ 35,99` (de `R$ 47,97`) | **`- R$ 3,60` → `R$ 32,39`** | `R$ 10,80`/un. · `R$ 35,99/100 g` |
| **Suspiros, 5 sabores** (`5 × 30 g = 150 g`) | Maracujá, Tradicional, Caramelo, Pistache e Bala de Coco | `R$ 59,95` (de `R$ 63,96`) | **`- R$ 6,00` → `R$ 53,96`** | `R$ 10,79`/un. · `R$ 35,97/100 g` |
| **Suspiros, 8 unidades (4 sabores)** (`8 × 30 g = 240 g`) | 2× Maracujá, 2× Caramelo, 2× Tradicional e 2× Pistache (**ver conflito abaixo**) | `R$ 99,77` (de `R$ 127,92`) | **`- R$ 9,98` → `R$ 89,79`** | `R$ 11,22`/un. · `R$ 37,41/100 g` |
| **Cookies Cacau e Baunilha** (`2 × 50 g = 100 g`) | 1 caixa Cacau e 1 caixa Baunilha | `R$ 36,28` (de `R$ 65,80`) | **`- R$ 3,63` → `R$ 32,65`** | `R$ 16,33`/caixa · `R$ 32,65/100 g` |
| **Xagadinho 2 sabores** (`2 pacotes`, `90 g` na linha) | 1 Pizza e 1 Cebola e Salsa (variante da página diz `"1 unidade de cada sabor"`, sem exibir `45 g`/`90 g` no texto do kit) | `R$ 24,90` (de `R$ 31,80`) | **`- R$ 2,49` → `R$ 22,41`** | `R$ 11,21`/pacote (`R$ 24,90/100 g` pelos pacotes de `45 g`) |

### Detalhe do conflito no Kit Degustação Suspiros — 8 unidades (`kit-degustacao-suspiros-4-sabores-copia`)
- O **título** (`8un (2un Maracujá, 2un Caramelo, 2un Tradicional, 2un Pistache)`), a **descrição** (`"duas unidades de cada"`), o **peso** (`240 g`, correspondente a `8 × 30 g`) e a linha do carrinho (`"Você leva: 8 suspiros (2 de cada sabor)"`) apontam **8 unidades**.
- O **seletor de variante** na página mostra `Peso: 240g (4 un./1 de cada)`, o texto sob o botão calcula equivocadamente `= R$ 24,94 por unidade` (`R$ 99,77 ÷ 4`), e o subtítulo da gaveta repete `240g (4 un./1 de cada)`.
- Ao adicionar ao carrinho (`1×`), entra `R$ 99,77` (`R$ 89,79` com `CECILIA`).
