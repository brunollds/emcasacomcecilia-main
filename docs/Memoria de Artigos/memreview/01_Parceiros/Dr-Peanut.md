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
| Cupom `DREMCASACOMCECILIA`: 10% OFF em todo o site | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `dr-peanut`) | 2026-11-22 | 2026-12-22 | Todas as formas de pagamento; soma com as promoções vigentes (Bruno, 13/10) e com os 3% do Pix. Testado no carrinho em 12/11; conferido em 22/11 | Alta |
| Sem link de afiliado: `offerUrl` é o site oficial | condicao_comercial_volatil | `offerUrl` em `src/lib/couponsData.ts` | 2026-10-13 | 2026-11-13 | A atribuição é pelo cupom | Alta |
| Frete grátis quando o total, já com o cupom, chega a R$ 149,90 | condicao_comercial_volatil | Aviso no carrinho | 2026-10-13 | 2026-11-13 | Abaixo disso, frete pela loja | Alta |

Teste de checkout em 2026-10-13 (prints do Bruno, guardados para o futuro artigo de como usar):
carrinho de R$ 440,16 com pasta de amendoim Bombom Italiano em promoção, display de alfajor e whey;
com o cupom, R$ 44,02 de desconto e total de R$ 396,14 (10% em todos os itens, inclusive no que já
estava com preço promocional).

---

## 2. Fatos Oficiais & Catálogo (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca de pastas de amendoim de Curitiba (PR), do Grupo Supley | fato_oficial | Gulfood (expositor), ABC da Comunicação | 2026-10-13 | 2027-01-13 | O grupo também tem Probiótica e Max Titanium |
| Linha vista no carrinho: pastas de amendoim, alfajores, whey 100% Dr. Peanut (Max Titanium) | fato_oficial | Carrinho do teste de 13/10 | 2026-10-13 | 2027-01-13 | "Produto fornecido e entregue por Dr. Peanut" |

| Empresa: Body Food Fabricantes de Alimentos Saudáveis Ltda. ("DR PEANUT"), CNPJ 28.324.667/0001-69, matriz em Curitiba (PR), ativa desde 02/08/2017, fábrica de alimentos; a Supley é sócia | fato_oficial | BrasilAPI e rodapé do site (print do Bruno) | 2026-10-14 | 2027-01-13 | O rodapé mostra o selo "RA 4.7 Ótimo", que não bate com o perfil do Reclame Aqui (Boa em 6 meses, 4,6 nas avaliações de compra) |
| Trocas: 7 dias de arrependimento (loja paga a devolução); troca por outro produto com frete do cliente; defeito em 30 dias (alimentos) ou 90 dias (duráveis), coleta paga pela loja; SAC sac@supley.com.br | politica | Política de Trocas e Devoluções (texto colado pelo Bruno) | 2026-10-14 | 2027-01-13 | Estorno do boleto em até 72 horas |
| Frete grátis: R$ 149,90 em SP capital, Sudeste e Sul; R$ 199,90 no Centro-Oeste, Nordeste e Norte; conta o total com cupom; entrega mais barata | condicao_comercial_volatil | Política de Frete Grátis (texto colado pelo Bruno) | 2026-10-14 | 2026-11-14 | |

O site oficial bloqueia acesso automático (checagem da Vercel): os fatos do catálogo precisam de
consulta pelo navegador ou de prints do Bruno. Prints de 14/10/2026 em
`midia-staging/2026-10-14-onboarding-dr-peanut/`.

---

## 3. Alertas Editoriais

Nos artigos deste parceiro, usar `affiliate: "dr-peanut"` e link relativo para `/cupons/dr-peanut`,
conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`.

### Decisões do Bruno que valem para todos os artigos da Dr. Peanut

- **Saúde** (20/10/2026): nenhum texto diz que um produto da marca é ou não é saudável, nem que engorda, emagrece ou faz mal. O texto mostra o que o rótulo traz (ingredientes, açúcares totais e adicionados, adoçantes e polióis, lactose, glúten, gordura saturada, kcal por porção) e manda para nutricionista ou médico. Sem citar a Anvisa e sem repetir o marketing da marca ("equilíbrio perfeito entre saúde e prazer").
- **Alfajores** (20/10/2026): a loja não publica os ingredientes nem os alérgicos dos alfajores, só a tabela nutricional em imagem. O texto diz isso e não afirma nada sobre a composição.
- **Comparativos (Bruno, 24/10/2026):** a concorrente (La Ganexa, primeira em "dr peanut ou") entra sem link, cupom, cashback, foto ou print, como a Growth e a Dux nos suplementos. A loja oficial dela hoje é `lojalaganexa.com.br` (Shopify; `laganexa.com.br` com erro 525 em 23 e 24/10). Briefing [[dr-peanut-ou-la-ganexa]].
- **Tamanhos e assinatura (lidos no Chrome em 24/10/2026):** pastas só em 250 g e 600 g (não há 800 g nem 1 kg no site); combos de 2 a 5 potes; assinatura só com pastas de 250 g, desconto progressivo de 4% (1 pasta) a 15% (4 ou mais). O cupom DREMCASACOMCECILIA entra na assinatura e soma com o progressivo, com os 10% sobre o subtotal (teste do Bruno no carrinho, 24/10/2026: 3 pastas de 250 g, R$ 77,67, menos R$ 9,32 e R$ 7,77, total R$ 60,58); frete grátis da assinatura a partir de R$ 149,90 (Sul e Sudeste) ou R$ 199,90 (demais). Link da loja sem UTM (Bruno, 24/10). Doctor Bar só em display de 8; alfajor avulso ou em kit de 10 pelo mesmo R$ 12,99 por unidade; wafer avulso a R$ 11,46 ou em kit de 12 a R$ 130,68 (R$ 10,89 por unidade, /combos em 24/10/2026). Briefings [[dr-peanut-qual-tamanho-compensa]] e [[snacks-dr-peanut-qual-escolher]].
- **La Ganexa parceira (13/11/2026):** a regra de 24/10 (concorrente sem link nem cupom) deixou de valer. O `dr-peanut-ou-la-ganexa` virou comparativo neutro das duas parceiras (revisão LG7). Leitura de 13/11 no Chrome: 11 sabores de pasta. O Beijinho saiu e o Chocolate Branco voltou, só em 600 g. Os preços são R$ 25,89 no 250 g e R$ 59,89 no 600 g, iguais em todos os sabores. As tabelas são as mesmas de 16/10.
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
