---
parceiro: "BioBio"
slug_cupom: "biobio"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2026-12-20"
---

# Dossiê Factual: BioBio

Loja de cupom, cadastrada em 20/11/2026 a pedido do Bruno ("Novo afiliado: EMCASABIOBIO", com o print do resumo da
compra). Página `/cupons/biobio`, só em PT. A parceria não tem link próprio: o botão abre `biobio.com.br`. Dermocosméticos
de origem natural e veganos (BioBio Cosméticos Naturais LTDA, CNPJ 50.300.951/0001-54, Curitiba/PR pelo DDD do SAC).

---

## 1. Dados Comerciais (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| EMCASABIOBIO dá 10% no pedido | condicao_comercial_volatil | Teste do Bruno (print de 20/11/2026) e testes pelo Chrome em 20/11, 27/11 e 04/12/2026; `src/lib/couponsData.ts` (slug: `biobio`) | 2026-12-04 | 2027-01-04 | Em 04/12/2026 (`seguro.biobio.com.br/checkout`): `Trio Essencial` R$ 299,70 → −R$ 29,97 → R$ 269,73; `Sunnature Facial FPS 30 Leve 2` R$ 219,80 → −R$ 21,98 → R$ 197,82 (acumula com `Leve 2`); `Dupla Make Prática` (#200 Amêndoa / Romã) R$ 199,80 → −R$ 19,98 → R$ 179,82. Vale para cliente novo e recompra | Alta |
| O cupom entra no checkout próprio (`seguro.biobio.com.br`), no Resumo da compra, antes da identificação: "Inserir cupom de desconto", campo "Cupom (opcional)", botão "Adicionar"; linha "Descontos" | condicao_comercial_volatil | Testes pelo Chrome em 20/11, 27/11 e 04/12/2026 | 2026-12-04 | 2027-01-04 | Ao recortar capturas do checkout, manter apenas o card `Resumo da compra` (sem expor a barra superior promocional da loja) e parar antes de nome, e-mail, CPF e WhatsApp | Alta |
| Soma com promoções vigentes, combos `Leve 2` e kits (Black Month até 50% OFF em 20/11; Black Friday até 70% OFF em 27–29/11; Cyber Week até 70% OFF de 1 a 10/12/2026) | condicao_comercial_volatil | `/collections/cyber-week` e testes em `seguro.biobio.com.br` em 20/11, 27/11 e 04/12/2026 (`content/campanhas/biobio-cyber-week-2026.json`) | 2026-12-04 | 2026-12-11 | Em `/collections/cyber-week`, a loja informa vigência de 1 a 10/12/2026 com até 70% OFF em produtos e kits (reconferir em 11/12). Nos kits de maquiagem, somar os avulsos na cor escolhida antes de fechar (em 27–28/11 a cor `Amora` invertia a `Dupla Make Prática`; em 04/12 a cor `Romã` a R$ 74,90 somava R$ 194,80 com a Base a R$ 119,90, R$ 5 abaixo dos R$ 199,80 da Dupla) | Alta |
| Cashback de 10% em pedidos a partir de R$ 99,90 (frete conta), saldo válido por 45 dias, paga até 50% do valor dos produtos em pedidos a partir de R$ 100 (não abate frete); saldo e cupom entram na mesma compra | condicao_comercial_volatil | `/pages/termos-de-servico` e `/pages/cashback` (relidos em 04/12/2026); resumo da compra com `EMCASABIOBIO` seguiu exibindo `"10% de cashback para a próxima compra"` | 2026-12-04 | 2027-01-04 | Os Termos remetem diretamente à página Cashback (45 dias) | Alta |
| Frete grátis para Sul e Sudeste acima de R$ 279 (pendente se conta antes ou depois do código); parcelamento anunciado de **até 3x sem juros no cartão** (ou até 10x no total) | condicao_comercial_volatil | Faixa da home (`"Até 3x sem juros ou até 10x"`), PDPs (`"3x sem juros no cartão"`) e `/pages/politica-de-frete-e-privacidade` em 04/12/2026 | 2026-12-04 | 2027-01-04 | O parcelamento **não voltou para 8x sem juros** após novembro, e o frete fixo promocional de R$ 9,99 acima de R$ 199 (visto em 27–28/11) foi encerrado. Expedição informada: 3 a 5 dias úteis | Alta |
| O cupom vale no Pix e em todas as formas de pagamento | condicao_comercial_volatil | Regra do Bruno (20/11/2026): todo cupom funciona com Pix; percentual de desconto no Pix é critério da loja e muda sem aviso | 2026-11-20 | 2026-12-20 | Não é pendência nem pede teste. A página não cita percentual do Pix | Alta |
| Reclame Aqui (`biobio-cosmeticos`): **Boa `7,4/10` em 12 meses** (`01/12/2025–30/11/2026`, `32` reclamações, `100%` respondidas em `1d 19h`, `19` avaliadas, `68,4%` resolvidas, `63,2%` voltariam, consumidor `7,0`); `Sem Reputação` em 6 meses (`01/06–30/11/2026`, `15` queixas, `5` avaliadas `< 10`); `Regular 6,3/10` no Geral (`56` queixas, `Atraso na entrega` `23,21%`) | reputacao_volatil | `reclameaqui.com.br/empresa/biobio-cosmeticos/` | 2026-12-04 | 2027-01-04 | Volume absoluto segue baixo; atualizar sempre junto em `biobio-e-confiavel` | Alta |

---

## 2. Fatos Oficiais (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Dermocosméticos multifuncionais de origem natural, 100% veganos: protetor solar mineral (`Sunnature Facial FPS 30` `50 g` e `Kids FPS 50` `13 g`), base em bastão FPS 33 (`14 g`), BBS FPS 63 (`4,5 g`), pó solto translúcido FPS 42 em pote compacto (`4 g`), skincare | fato_oficial | `biobio.com.br`, PDPs e `/pages/conheca-a-biobio` | 2026-12-04 | 2027-02-20 | Base do `aboutBrand` e dos guias |
| Troca e desistência em 7 dias corridos do recebimento, embalagem original, sem uso e com lacre; defeito em até 30 dias corridos com fotos; reembolso em até 10 dias úteis; SAC sac@biobio.com.br e WhatsApp (41) 99117-2455, seg a sex, 9h às 17h | fato_oficial | Página "Trocas e Devoluções" | 2026-11-20 | 2027-02-20 | Nos kits, troca ou devolução exige todos os itens juntos |

---

## 3. Alertas Editoriais

- A loja exibe cupons próprios (pop-up de cadastro de primeira compra, códigos de vitrine/campanha e faixa do topo do checkout) e códigos de outras criadoras: **nunca citar nenhum deles** em artigos, tabelas ou briefings (e recortar capturas do checkout apenas ao card `Resumo da compra`).
- O cashback é da loja (regra atribuída a `/pages/cashback`, 45 dias) e soma com o cupom; não chamar de desconto do cupom.
- Sem link de afiliado: o botão abre o site oficial (`biobio.com.br`).
- O cupom vale para clientes novos e antigos (vantagem direta na recompra).
- Em `11/12/2026`, reconferir o encerramento da `Cyber Week` (`biobio-cyber-week-2026.json`, anunciada de `1 a 10/12`) e reler os preços fora de campanha nos artigos com nota datada de `04/12`.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/biobio.png` | Logo do header do site (`/cdn/shop/files/logo_horizontal.png`, 719 × 214, baixado em 2026-11-20), em #F09604, centrado em 256 × 256 sobre branco | Página da loja, cards, imagem de compartilhamento e `/sobre` | Logo da marca, para divulgação do cupom |
| `/images/logos/bolinhas/biobio.png` | O mesmo letreiro em branco, 440 px de largura em 512 × 512 transparente, sobre o `background` #F09604, com `round: true` | Bolinha da vitrine e de /reviews | Idem |
| `/images/logos/watermarks/biobio.webp` | O mesmo letreiro em #F09604, 480 px de largura | Marca-d'água da página e dos cards | Idem |
| `/images/reviews/biobio/cupom-biobio-checkout-com-cupom.webp` | Print do Bruno do Resumo da compra com o cupom (20/11/2026) | `cartPrint` da página | Print próprio |
| `/images/reviews/biobio/po-translucido-biobio-fps-42-capa.webp` | Capa da BI11 (lote `docs/auditoria-capas/lote-20261204-biobio-bi11`): recorte da foto oficial da base, do BBS e do pó, com o logo da BioBio; aprovada pelo Bruno em 04/12/2026 | Capa de `po-translucido-biobio-fps-42` (#1778) | Foto oficial da loja |

Para trocar um logo, criar arquivo com nome novo, conforme `docs/GUIA-MIDIA-EDITORIAL.md`.

## Teste de 04/12/2026

Handoff de outra sessão, aplicado com o GO do Bruno em 04/12 (PR da sessão de /cupons): no checkout `seguro.biobio.com.br`, o EMCASABIOBIO levou o Trio Essencial BioBio de R$ 299,70 a R$ 269,73 (−R$ 29,97, 10%) e o Leve 2 do Sunnature Facial FPS 30 de R$ 219,80 a R$ 197,82 (−R$ 21,98), com o aviso de 10% de cashback nos dois. Parcelamento: até 3x sem juros na home e nas fichas em 04/12 (era 8x). O `metaTitle` perdeu o "+ cashback" (634 px com o mês); o cashback segue na `metaDescription`.
