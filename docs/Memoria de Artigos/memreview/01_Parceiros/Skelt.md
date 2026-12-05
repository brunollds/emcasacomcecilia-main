---
parceiro: "Skelt"
slug_cupom: "skelt"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-03-03"
---

# Dossiê Factual: Skelt

Parceria iniciada em 21/10/2026 com `/cupons/skelt` e pacote editorial ativo em `/reviews/loja/skelt`. Fica na prateleira de beleza de `/cupons`.

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `SKEMCASACOMCECILIA`: **10% OFF** em todo o site | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `skelt`) | 2026-12-04 | 2027-01-04 | Em `04/12/2026`, aplicou `10% de desconto INBAZZ` em preço cheio (`R$ 119,90 -> R$ 107,91`), kit com 20% OFF (`R$ 104,72 -> R$ 94,25`), perfumaria com 15% OFF (`R$ 67,92 -> R$ 61,13` e `R$ 84,92 -> R$ 76,43`), Exotic Trip com 40% OFF (`R$ 59,94 -> R$ 53,95`) e Dark com 60% OFF (`R$ 51,96 -> R$ 46,76`). Em picos como a Black Friday (`18/11–01/12`), reduziu temporariamente para 5% | Alta |
| Desconto adicional no Pix sobre o total já com cupom | condicao_comercial_volatil | Vitrine e checkout de `skelt.com.br` | 2026-12-04 | 2027-01-04 | Vitrine anuncia `+10% OFF no Pix` (era `5%` em outubro; a soma com o cupom fica como simulação porque a sacola só discrimina o Pix na etapa de pagamento). Não cravar percentual fixo de Pix em prosa atemporal; manter `%` apenas em notas/tabelas datadas | Alta |
| Um cupom por pedido | condicao_comercial_volatil | Sacola VTEX (`skelt.com.br/checkout/#/cart`) | 2026-12-04 | 2027-03-03 | Aplicar outro código da loja substitui o anterior | Alta |
| **Frete grátis a partir de R$ 180,00 para todo o Brasil**, sobre o valor final após todos os descontos | condicao_comercial_volatil | `skelt.com.br/politica-de-frete` e sacola VTEX | 2026-12-04 | 2027-01-04 | Substituiu a antiga regra regional. Tanto o cupom quanto o Pix reduzem o valor considerado para o piso de R$ 180 (`R$ 189,70 -> R$ 170,73` pós-cupom perdeu o frete grátis). Quando entra brinde grátis na sacola acima de R$ 249, a VTEX pode cobrar resíduo de entrega do item-brinde (ex. `R$ 2,12` a `R$ 9,03` em `80010-010`) mesmo com a barra de frete grátis preenchida: orientar conferir sempre pelo CEP e modalidade | Alta |
| Mínimo dos brindes conta o valor final após todos os descontos (cupom e Pix inclusive) | condicao_comercial_volatil | `skelt.com.br/politica-de-brindes` | 2026-12-04 | 2027-01-04 | Em `04/12`, brinde `Body Cream Velvet Milano` ativo acima de R$ 249 líquidos (confirmado nas sacolas de `R$ 310,05`, `R$ 267,94` e `R$ 253,89`) | Alta |
| Troca sem defeito em **20 dias corridos** (embalagem original, sem uso) e com defeito em **45 dias**; 1ª devolução grátis via `skelt.troque.app.br` | fato_oficial | `skelt.com.br/institucional/politica-de-troca` | 2026-12-03 | 2027-03-03 | Reembolso em até 7 dias úteis após recebimento e conferência; atendimento em `contato@skelt.com.br` e WhatsApp `(41) 3042-4721` | Alta |
| Link de afiliado: `https://www.skelt.com.br/?utm_source=creators&utm_medium=SKEMCASACOMCECILIA&utm_campaign=inbazz` | condicao_comercial_volatil | `offerUrl` em `src/lib/couponsData.ts` | 2026-10-21 | 2027-03-03 | Produtos citados levam a mesma query string UTM com `rel="sponsored"` | Alta |
| Link oficial no Mercado Livre: `https://meli.la/2unTb7k` | condicao_comercial_volatil | Bruno, 21/10/2026 | 2026-10-21 | 2027-03-03 | O cupom não vale no Mercado Livre; lá vale o preço do anúncio | Alta |

---

## 2. Fatos Oficiais, Societários, Reputação & Catálogo

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| `SKELT BEAUTY BRANDS S/A`, CNPJ `38.290.785/0001-57`, Rua Heitor Stockler de França, 396, 23º andar, Centro Cívico, Curitiba/PR | fato_oficial | Rodapé de `skelt.com.br` e Receita | 2026-12-03 | 2027-06-03 | Criada em 2017 em Curitiba por Gabriel Beleze; linha declarada vegana e cruelty-free |
| Perfil no Reclame Aqui (`reclameaqui.com.br/empresa/skelt-cosmeticos/`, CNPJ `17.616.018/0001-15` da `Beleze & Oliveira`, da qual a S/A é sócia): **RA1000**, nota **8,5/10** nos 6 meses (`jun–nov/2026`, `657` recebidas, `98,6%` respondidas, `347` avaliadas, `91,4%` resolvidas, `77,2%` voltariam, consumidor `7,31`, `7d 8h`); `12m` **RA1000 8,4**, `Geral` **RA1000 8,4** (`26,24%` produto não recebido) | reputacao_volatil | `reclameaqui.com.br/empresa/skelt-cosmeticos/` | 2026-12-03 | 2027-01-03 | Atenção: `/empresa/skelt/` retorna HTTP 404 |
| Catálogo em `03/12/2026`: `98` produtos ativos (`93` disponíveis; `Protetor Solar Instant Bronzer 477`, `Removedor 18`, `Autobronzeador Facial 11`, `Spray Gradual 2` e `Kit Body & Face 33` sem disponibilidade na consulta). `Iluminador Glow Stick FPS 65` (`17 g`, `FPUVA 22`, `/iluminador-glow-stick-fps-65-17g/p`) disponível | fato_oficial | API pública VTEX | 2026-12-03 | 2027-01-03 | Dossiê detalhado de Fase 1, Fase 2 e fichas `perfume-para-cabelo-skelt` + `SF3` em `02_Artigos/skelt-reforco-fatos-0312.md` |

---

## 3. Alertas Editoriais

- Usar `affiliate: "skelt"` e link relativo para `/cupons/skelt`, conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`.
- Nunca cravar `%` de Pix em prosa atemporal (a loja alterna entre `5%` e `10%` por campanha); deixar a porcentagem apenas em tabelas datadas e avisar que tanto o cupom quanto o Pix abatem do valor considerado para os pisos de frete grátis (`R$ 180`) e brinde (`R$ 249`).
- Nunca citar palavras de estoque (`em estoque`, `esgotado`, `indisponível`) nem cupons da própria loja/influenciadoras.
- Respostas rápidas enxutas: opções, para quem é cada uma e vantagem objetiva + `SKEMCASACOMCECILIA` (`10% OFF`), deixando tabelas e minúcias para os capítulos.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/skelt.png` | Logo oficial do cabeçalho do site (SVG), 300 × 114 | Parceiros comerciais no `/sobre` | Identificação da marca parceira |
| `/images/about/partners/skelt-icon.png` | O "s" do logo oficial (SVG), centralizado em 256 × 256 sobre branco | Bolinha da home, chip e imagem de compartilhamento | Identificação da marca parceira |
| `/images/logos/watermarks/skelt.webp` | Logo oficial (SVG), 480 × 183 | Marca-d'água da página e dos cards | Identificação da marca parceira |
| `/images/logos/bolinhas/skelt.png` | Logo SVG do cabeçalho do site, recortado o "s" em 512 × 512 transparente | Bolinha da home e de `/reviews` | Identificação da marca parceira |
