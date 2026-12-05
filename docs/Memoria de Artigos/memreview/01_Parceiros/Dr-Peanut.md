---
parceiro: "Dr. Peanut"
slug_cupom: "dr-peanut"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-13"
---

# Dossiê Factual: Dr. Peanut

Parceria iniciada em 13/10/2026 com a página `/cupons/dr-peanut`. Fica na
prateleira "Saúde e suplementos" de `/cupons`, junto com a Probiótica, do mesmo grupo (decisão do
Bruno, 13/10).

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `DREMCASACOMCECILIA`: 10% OFF em todo o site | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `dr-peanut`) | 2026-12-05 | 2027-01-05 | Todas as formas de pagamento; soma com as promoções vigentes e com os 3% do Pix (retestado em 30/11 e em 05/12/2026 em 5 itens: 10,00% em todos, R$ 178,58 -> R$ 160,71) | Alta |
| Sem link de afiliado: `offerUrl` é o site oficial | condicao_comercial_volatil | `offerUrl` em `src/lib/couponsData.ts` | 2026-12-05 | 2027-01-05 | A atribuição é pelo cupom | Alta |
| Frete grátis e brindes calculados sobre o valor final pago após descontos | condicao_comercial_volatil | `/politica-de-frete-gratis` e `/politica-de-brindes` | 2026-12-05 | 2027-01-05 | Frete grátis a partir de R$ 149,90 (SP capital, Sudeste e Sul) e R$ 199,90 (Centro-Oeste, Nordeste e Norte) após cupom, na modalidade mais econômica; brindes condicionados ao valor final pago após cupons, Pix e demais descontos | Alta |

Testes de checkout:
- `2026-10-13` (prints do Bruno): carrinho de R\$ 440,16 com pasta Bombom Italiano em promoção, display de alfajor e whey → R\$ 396,14 com `DREMCASACOMCECILIA` (`-R$ 44,02`).
- `2026-11-30` ([[dr-peanut-reforco-fatos-3011]] e `05_Demanda/parceiros/dr-peanut/1-bruto/20261130-reforco/`): sacola multicategoria de 5 itens R\$ 389,98 → R\$ 350,97 (`-R$ 39,01`, frete grátis e 3 brindes mantidos); prova real do piso de R\$ 149,90 e da faixa de brinde em SP (`CEP 01310-100`) com 6× `Pasta Bueníssimo 250 g` a R\$ 155,34 (frete grátis e 2 brindes antes do código) → R\$ 139,80 em produtos + R\$ 14,28 de frete = R\$ 154,08 (ainda R\$ 1,26 abaixo do pedido sem código, com remoção automática de 1 dos brindes).

---

## 2. Fatos Oficiais & Catálogo (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca de pastas de amendoim de Curitiba (PR), do Grupo Supley | fato_oficial | Gulfood (expositor), ABC da Comunicação | 2026-10-13 | 2027-01-13 | O grupo também tem Probiótica e Max Titanium |
| Linha vista no carrinho: pastas de amendoim, alfajores, whey 100% Dr. Peanut (Max Titanium) | fato_oficial | Carrinho do teste de 13/10 | 2026-10-13 | 2027-01-13 | "Produto fornecido e entregue por Dr. Peanut" |

| Empresa: Body Food Fabricantes de Alimentos Saudáveis Ltda. ("DR PEANUT"), CNPJ 28.324.667/0001-69, matriz em Curitiba (PR), ativa desde 02/08/2017, fábrica de alimentos; a Supley é sócia | fato_oficial | BrasilAPI e rodapé do site (print do Bruno) | 2026-10-14 | 2027-01-13 | O rodapé mostra o selo "RA 4.7 Ótimo", que não bate com o perfil do Reclame Aqui (Boa em 6 meses, 4,6 nas avaliações de compra) |
| Trocas e SAC: 7 dias de arrependimento (loja paga a devolução); troca por outro produto com frete do cliente; defeito em 30 dias (alimentos) ou 90 dias (duráveis), coleta paga pela loja; brindes trocados apenas por defeito; SAC `sac@supley.com.br` (política de trocas) e `sac@drpeanut.com.br` / `4004-2696` seg. a sex. 10h–16h (`/contato`) | politica | `/politica-de-troca-e-devolucoes`, `/politica-de-brindes` e `/contato` | 2026-11-30 | 2027-01-13 | Estorno do boleto em até 72 horas |
| Frete grátis: R$ 149,90 em SP capital, Sudeste e Sul; R$ 199,90 no Centro-Oeste, Nordeste e Norte; conta o total com cupom; entrega mais barata | condicao_comercial_volatil | `/politica-de-frete-gratis` | 2026-12-05 | 2027-01-05 | Brindes também exigem manter o valor final pago após descontos (`/politica-de-brindes`) |

O site oficial bloqueia acesso automático (checagem da Vercel): os fatos do catálogo precisam de
consulta pelo navegador ou de prints do Bruno. Prints de 14/10/2026 em
`midia-staging/2026-10-14-onboarding-dr-peanut/`.

---

## 3. Alertas Editoriais

Nos artigos deste parceiro, usar `affiliate: "dr-peanut"` e link relativo para `/cupons/dr-peanut`,
conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`.

### Decisões do Bruno que valem para todos os artigos da Dr. Peanut

- **Saúde** (20/10/2026): nenhum texto diz que um produto da marca é ou não é saudável, nem que engorda, emagrece ou faz mal. O texto mostra o que o rótulo traz (ingredientes, açúcares totais e adicionados, adoçantes e polióis, lactose, glúten, gordura saturada, kcal por porção) e manda para nutricionista ou médico. Sem citar a Anvisa e sem repetir o marketing da marca ("equilíbrio perfeito entre saúde e prazer").
- **Alfajores** (20/10/2026, complementado em 30/11/2026): a página individual do produto não publica a lista de ingredientes nem os alérgicos em texto, só a tabela nutricional em imagem; porém a FAQ oficial (`https://www.drpeanut.com.br/faq`) informa expressamente que os alfajores contêm glúten (e que a marca não utiliza lactase na produção). O texto informa o glúten atribuído à FAQ oficial e orienta quem tem outras restrições a conferir a embalagem física, sem inventar os demais ingredientes.
- **Comparativos (Bruno, 24/10/2026):** a concorrente (La Ganexa, primeira em "dr peanut ou") entra sem link, cupom, cashback, foto ou print, como a Growth e a Dux nos suplementos. A loja oficial dela hoje é `lojalaganexa.com.br` (Shopify; `laganexa.com.br` com erro 525 em 23 e 24/10). Briefing [[dr-peanut-ou-la-ganexa]].
- **Tamanhos e assinatura (lidos no Chrome em 24/10/2026 e relidos em 30/11/2026):** pastas só em 250 g e 600 g (não há 800 g nem 1 kg no site); combos de 2 a 5 potes; assinatura só com pastas de 250 g, desconto progressivo na página `/assinaturapro` de 4% (1 pasta), 8% (2), 12% (3) e 20% (4 ou mais). O cupom DREMCASACOMCECILIA entra na assinatura e soma com o progressivo, com os 10% sobre o subtotal (teste do Bruno no carrinho, 24/10/2026: 3 pastas de 250 g, R$ 77,67, menos R$ 9,32 e R$ 7,77, total R$ 60,58; a faixa de 20% com 4 ou mais potes ainda não foi testada no carrinho com o código); frete grátis da assinatura a partir de R$ 149,90 (Sul e Sudeste) ou R$ 199,90 (demais). Link da loja sem UTM (Bruno, 24/10). Doctor Bar só em display de 8; alfajor avulso a R$ 12,99 ou em display de 12 por R$ 155,88 (em 30/11, vitrine com Avelã e Leite em Pó); wafer avulso a R$ 11,46, display de 12 a R$ 137,52 ou kit sortido de 12 a R$ 130,68 (R$ 10,89 por unidade). Briefings [[dr-peanut-qual-tamanho-compensa]] e [[snacks-dr-peanut-qual-escolher]].
- **La Ganexa parceira (13/11/2026) e releitura de 30/11/2026:** a regra de 24/10 (concorrente sem link nem cupom) deixou de valer. O `dr-peanut-ou-la-ganexa` virou comparativo neutro das duas parceiras (revisão LG7). Na leitura de 30/11 no navegador ([[dr-peanut-reforco-fatos-3011]]), a vitrine tinha 12 sabores de pasta (8 em 250 g e 11 em 600 g, com Banoffee em edição especial e Beijinho em 600 g, além de Brownie e Chocolate Branco só em 600 g e Caramelo Salgado só em 250 g). Os preços seguiam em R$ 25,89 no 250 g e R$ 59,89 no 600 g, iguais em todos os sabores.
- **Leitura do site:** o site (VTEX) devolve 429 para leitura direta; o catálogo é lido no navegador, com a liberação do Bruno. As tabelas nutricionais ficam em imagens de `drpeanut.vteximg.com.br`.
- **Whey Dr. Peanut (23/10/2026):** está à venda no próprio site (`/whey-protein`, 5 sabores, R$ 224,39) com o nome "100% Whey Dr. Peanut - Max Titanium". Nos artigos, o link e o código são os da Dr. Peanut.
- O artigo de sabores (`dr-peanut-melhor-sabor`) é a referência da tabela por sabor; os outros artigos linkam para ele em vez de repetir.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/dr-peanut.png` | Logotipo enviado pelo Bruno em 2026-10-13, achatado sobre branco | Parceiros comerciais no `/sobre` | Identificação da marca parceira |
| `/images/about/partners/dr-peanut-icon.png` | O mesmo logotipo, centralizado em 256 × 256 | Bolinha da home, chip e imagem de compartilhamento | Identificação da marca parceira |
| `/images/logos/watermarks/dr-peanut.webp` | Silhueta do logotipo | Marca-d'água da página e dos cards | Identificação da marca parceira |
| `/images/logos/bolinhas/dr-peanut.png` | Logo do cabeçalho do site (`https://www.drpeanut.com.br/dr-peanut-logo.png`, 600 × 338), baixado em 2026-11-11. Recortado o amendoim que pende da faixa "DR. PEANUT", sem o contorno branco, ampliado 4,8×, em 512 × 512 transparente (92% da altura) | Bolinha da home e de /reviews | Identificação da marca parceira |

Os logos estão no CDN e no mapa de entrega. Para trocar um logo, criar arquivo com nome novo,
conforme `docs/GUIA-MIDIA-EDITORIAL.md`.

- `2026-12-05` ([[dr-peanut-reforco-fatos-0512]] e `05_Demanda/parceiros/dr-peanut/1-bruto/20261205-reforco/`): vitrine em campanha de Natal (`Leve 8, Pague 5 + 3 brindes` sem data de fim no banner -> `dr-peanut-natal-2026.json`, reconferir em `12/12`; `dr-peanut-comprou-ganhou-2026.json` removido porque os 3 alfajores valem apenas nos SKUs `Combo Comprou, Ganhou`, não no pote avulso de `600 g`; `dr-peanut-assinatura-doctor-2026.json` apontado para `/assinaturapro`); tabela nutricional da `Doctor Bar Speculoos` (`62 g`: `250 kcal`, `21 g` prot, `0,9 g` açúcares totais, `0,1 g` adicionados, `12 g` polióis, `5,6 g` saturada) publicada na galeria; sacola de `6 × 250 g` confirmada em `R$ 155,34 -> R$ 139,80 + R$ 14,28 = R$ 154,08` (e multicategoria `R$ 178,58 -> R$ 160,71`); Reclame Aqui `01/06–30/11/2026` em `Boa 7,9/10` (`47` rec, `91,5%` resp, `90%` sol) e `12 meses` em `Ótima 8,0/10` (`175` rec, `88%` sol).
