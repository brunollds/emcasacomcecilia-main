---
parceiro: "Mais Mu"
slug_cupom: "mais-mu"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-20"
---

# Dossiê Factual: Mais Mu

Parceria iniciada em 20/10/2026 com a página `/cupons/mais-mu`, ainda sem artigo. Fica na
prateleira de saúde de `/cupons`, junto das outras marcas de suplemento (Probiótica, Max Titanium,
Dr. Peanut e Black Skull).

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `MMEMCASACOMCECILIA`: 10% OFF em todo o site | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `mais-mu`) | 2026-11-30 | 2026-12-30 | Vale também em produto já em oferta (testes de 20/10, 23/11 e 30/11); conta nova e antiga | Alta |
| A loja não acumula cupons | condicao_comercial_volatil | FAQ da loja (`lojamaismu.com.br/faq/`) | 2026-11-30 | 2026-12-30 | O crédito do cashback e o desconto de boas-vindas entram no mesmo campo de cupom, então não somam com o nosso | Alta |
| Boas-vindas: 10% na primeira compra para quem assina a newsletter | condicao_comercial_volatil | Rodapé do site oficial, lido pelo Chrome | 2026-11-30 | 2026-12-30 | O mesmo percentual do MMEMCASACOMCECILIA, sem somar; o nosso não pede cadastro e vale para quem já comprou (FAQ de `/cupons/mais-mu`, #601) | Alta |
| Cashback: programa próprio da loja, resgatado por código enviado por e-mail (`'Resgatar Crédito'`) | condicao_comercial_volatil | `lojamaismu.com.br/faq/` | 2026-12-01 | 2026-12-31 | Em 30/11 e 01/12, `/apps/pulse-b-mu/cashback` e `/pulseb-cashback/` retornaram 404, o checkout não exibiu geração de cashback e `/faq/`, `/politica-de-privacidade/` e `/quem-somos/` não trazem "90 dias", "R$ 200" nem percentual fixo; o `/faq/` diz apenas para localizar o e-mail com o valor disponível, clicar em `'Resgatar Crédito'`, copiar o código e colar no campo de cupom, sem acumular | Alta |
| Frete grátis acima de R$ 299 no Sul, Sudeste e Centro-Oeste e acima de R$ 399 no Norte e Nordeste | condicao_comercial_volatil | Faixa do topo do site oficial | 2026-12-01 | 2026-12-31 | Piso regular anunciado na faixa superior; abaixo disso, frete calculado no checkout (em 30/11 houve oferta ativa de frete grátis da campanha em produtos selecionados) | Alta |
| Soma com os 3% de desconto do Pix e vale em todas as formas de pagamento | condicao_comercial_volatil | Bruno, 20/10/2026; FAQ da loja (3% no Pix) | 2026-11-30 | 2026-12-30 | Confirmado pelo Bruno depois do teste (o meio de pagamento só aparece depois dos dados pessoais) | Alta |
| Sem link de afiliado: `offerUrl` é o site oficial | condicao_comercial_volatil | `offerUrl` em `src/lib/couponsData.ts` | 2026-10-20 | 2027-01-20 | A atribuição é pelo cupom | Alta |
| Link de afiliado da marca no Mercado Livre: `https://meli.la/24RjvdP` | condicao_comercial_volatil | Bruno, 20/10/2026; `mercadoLivreUrl` no FAQ | 2026-10-20 | 2027-01-20 | O cupom não vale no Mercado Livre; lá vale o preço do anúncio | Alta |

Reforço de 2026-11-30 / 2026-12-01 ([[mais-mu-reforco-fatos-3011]] e `05_Demanda/parceiros/mais-mu/1-bruto/20261130-reforco/`): Blue Friday ativa com até 60% OFF (sem data de fim) e faixas anunciadas de brinde por valor (Garrafa acima de R$ 299; Pote +Mu + caixa de Chocowheyfer acima de R$ 399, conforme estoque; a creatina de 210 g de 23/11 saiu do ar). No checkout com CEP `01310-100` e sem dados pessoais, o `MMEMCASACOMCECILIA` aplicou 10% no Teste A (`R$ 357,36` -> `R$ 321,62` em 5 itens) e no Teste B (`R$ 324,96` -> `R$ 292,46`), mantendo a Garrafa Corrida Brinde e o frete Mandaê Econômico grátis da campanha (reconfirmar o piso regular de R$ 299 fora da campanha). `/contato/` redireciona para `/faq/`, sem formulário, e o canal público publicado é `fala.ai@maismu.com.br`. No Whey Isolado, os sabores adoçados (`Baunilha` e `Morango` 450 g e `Baunilha` 900 g) listam mistura de proteína isolada, concentrada e hidrolisada do soro do leite, enquanto o `Sem Sabor` 450 g lista proteína isolada e hidrolisada; todos declaram `CONTÉM LACTOSE`. Reclame Aqui reconferido em 01/12 seguia na janela `01/05 a 31/10/2026` (`Boa 7,1/10`, `109` reclamações; `RA Reviews 4,8/5` em `535` avaliações).

Teste do Lote 7A, 2026-11-23 (Chrome, Carrinho → Iniciar compra, sem dados pessoais): na Blue Friday ("compre qualquer produto e ganhe uma Creatina pote 210 g", enquanto durar o estoque, sem data de fim), o MMEMCASACOMCECILIA deu 10% sobre os preços da campanha: R$ 556,13 → R$ 500,52, com a creatina de brinde no pedido. A vitrine destaca o preço do Pix (3% OFF); o cartão é o Pix ÷ 0,97. O checkout mostrou cashback de 10% do valor na campanha (não citar percentual nos textos). Reclame Aqui em 23/11: 6 meses Boa 7,1 (109; 95,4% respondidas; 78,2% resolvidas; 56,4% voltariam); 12 meses Boa 7,4 (297); 2025 Ótima 8,0 (287); Geral Boa 7,7 (776); histórico mai–jun Boa, jul–set Regular, out Boa; RA Reviews 4,8 em 544 avaliações. Sem selo Empresa Verificada.

Teste de checkout em 2026-10-20 (sem finalizar e sem dados pessoais): Whey Protein Concentrado
Paçoquita 450 g (R$ 159,99) e Creatina 100% Pura Sem Sabor refil 500 g em oferta (R$ 79,90, de
R$ 119,00); subtotal de R$ 239,89; com o cupom, "Desconto do cupom − R$ 23,99" e total de R$ 215,90.
O cupom fica no checkout (depois de "Iniciar compra" no carrinho), em "Adicionar cupom de desconto".

Pagamento e frete publicados pela loja, lidos no site dela em 2026-11-12 pela sessão de cupons (estão em `/cupons` desde o #924; reler na rodada mensal):

- Parcelamento: 3x sem juros no cartão (selo da home).

---

## 2. Fatos Oficiais & Catálogo (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca brasileira de proteína: whey concentrado, proteína vegetal, creatina, pré-treino Exquenta, barras (Crushbar, Mukebar), Chocowheyfer, bebidas proteicas e snacks salgados | fato_oficial | Site oficial lojamaismu.com.br | 2026-10-20 | 2027-01-20 | A loja vende combos de influenciadores e combos exclusivos |
| Nasceu há 10 anos com o whey "na garrafinha" | fato_oficial | Blog da loja ("A História do Whey na Garrafinha") | 2026-10-20 | 2027-01-20 | Conferir o ano de fundação antes de citar |
| Loja na Nuvemshop; entrega em todo o Brasil; 3x sem juros no cartão | fato_oficial | Site oficial | 2026-10-20 | 2027-01-20 | O domínio é lojamaismu.com.br (um "m"); maismu.com.br redireciona para ele |

### Reputação e dados da empresa (20/10/2026)

- **Reclame Aqui** (lido pelo Claude no navegador; `reclameaqui.com.br/empresa/mais-mu/`):

  | Período | Reputação | Nota | Resolvidas | Voltariam a fazer negócio | Reclamações |
  |---|---|---|---|---|---|
  | 6 meses (01/04 a 30/09/2026) | Regular | 6,4 | 67,9% | 47,2% | 112 |
  | 12 meses (01/10/2025 a 30/09/2026) | Boa | 7,2 | 76,3% | 59,3% | 290 |
  | Geral (21/10/2023 a 20/10/2026) | Boa | 7,7 | 81,7% | 65,9% | 770 |

  As principais queixas são produto não recebido, atraso na entrega e produto com defeito. O histórico de 6 meses passa de Boa para Regular.
- **CNPJ:** 21.526.148/0001-34, ativo desde 05/12/2014 (BrasilAPI). O site diz "há 10 anos": citar só o CNPJ.
- **Divergências, para a próxima revisão do couponsData (fora das sessões de artigo):**
  - a boas-vindas aparecia como R$ 15 acima de R$ 250 no cashback e como 10% na primeira compra no rodapé; resolvido em 05/11: o site só mostra os 10% da newsletter (#601);
  - o FAQ da loja chama o botão de "Usar cupom", mas o checkout do teste mostrou "Adicionar cupom de desconto";
  - o Pix sai em nome de "Loja Integrada" (não citar);
  - para avisar a loja (20/10/2026): a creatina sem sabor 200 g diz "60 doses" no texto e 66 porções de 3 g no rótulo; o texto do isolado refil 900 g fala em "pote de 450 g" (o rótulo traz 33 porções de 27 g). Os artigos seguem o rótulo.

### Decisões do Bruno que valem para todos os artigos da Mais Mu (20/10/2026)

- **Reputação recente:** vai direta, com os números e o período. Anvisa fora.
- **Black Friday:** o guia sai sem esperar o anúncio da loja e entra no fim de `articleSlugs` (só em `/black-friday`).
- **Briefings aprovados:**
  - [[mais-mu-e-confiavel]]
  - [[mais-mu-reclame-aqui-nota-reputacao]]
  - [[cupom-mais-mu-como-usar]]
  - [[black-friday-mais-mu]]
  - [[mais-mu-ou-growth]]
  - [[mais-mu-ou-dux]]

---

## 3. Alertas Editoriais

- **Bioghen e Anvisa (apurado em 23/10/2026; a pauta da creatina saiu da fila por isso):** a Anvisa mandou recolher e suspendeu a venda e o uso de tudo o que a Bioghen Suplementos Nutricionais (CNPJ 19.416.061/0001-62, Itapecerica da Serra/SP) fabricou (RE 770, 26/02/2026; nova medida na RE 1.937, 08/05/2026, para o fabricado até 09/04/2026). Em 08/07/2026 a Diretoria Colegiada suspendeu só o recolhimento ativo: venda, distribuição, propaganda e uso do fabricado entre 2024 e 09/04/2026 seguem proibidos, "independentemente da marca" (notícia da Anvisa de 09/07/2026). A Mais Mu confirmou no Reclame Aqui (04/03/2026) que a Bioghen é "uma das fábricas parceiras"; a resposta dela, que diz não haver restrição de venda, é anterior às decisões de maio e julho. Não se sabe quem fabrica a creatina vendida hoje nem a data dos lotes. A regra "Anvisa fora" dos artigos de 20/10 foi decidida sem este caso; rever com o Bruno antes de qualquer pauta de produto da Mais Mu. **Decisão do Bruno (23/10/2026): o caso Bioghen fica fora dos textos;** os artigos publicados da Mais Mu não são revistos por causa dele.
- **Tabela nutricional (23/10/2026):** a loja não publica tabela nutricional dos wheys, nem na galeria nem na descrição (conferido no Chrome). Só declara "20 g de proteína" por dose; a dose em gramas aparece no sachê ("15 sachês com 31 g cada" no título) e no pote de 450 g (12 doses), não nos refis. Não citar dose em gramas de potes e refis nem calcular preço por proteína do refil.
- **Leitura do site:** a loja (Nuvemshop) responde com o desafio da Cloudflare quando lida em paralelo. Decisão do Bruno (23/10/2026): com bloqueio, parar a leitura automática e ir para o Chrome.
- O nome é Mais Mu; o logo escreve "+Mu". O cupom é longo: em layout estreito, conferir a quebra.
- O cashback é da loja, não da parceria: nunca apresentá-lo como vantagem do cupom.
- Nos artigos deste parceiro, usar `affiliate: "mais-mu"` e link relativo para `/cupons/mais-mu`,
  conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`. Os artigos de onboarding passam primeiro pela pauta
  (Job 1) e depois pela sessão de artigos.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/mais-mu.png` | Logo oficial do cabeçalho do site (vaquinha de óculos e "+Mu"), 253 × 88 sem ampliar, baixado em 2026-10-20 | Parceiros comerciais no `/sobre` | Identificação da marca parceira |
| `/images/about/partners/mais-mu-icon.png` | Avatar oficial da página da marca no Facebook ("+Mu" branco sobre azul), 187 px ampliado para 256 × 256 | Bolinha da home, chip e imagem de compartilhamento | Identificação da marca parceira |
| `/images/logos/watermarks/mais-mu.webp` | Silhueta do contorno, dos óculos e do "+Mu" do logo | Marca-d'água da página e dos cards | Identificação da marca parceira |
| `/images/logos/bolinhas/mais-mu.png` | Logo do cabeçalho do site (`https://acdn-us.mitiendanube.com/stores/005/697/238/themes/common/logo-126954542-1743780230-76d062964d8f483e27341e030f4d44931743780230.png`, 253 × 88), baixado em 2026-11-11. Recortado o "+Mu" (130 × 74 px), ampliado 6× e pintado de branco, em 512 × 512 transparente (92% da largura); o azul dele no logo virou o `background` (`#00A0E3`) | Bolinha da home e de /reviews | Identificação da marca parceira |

Os logos estão no CDN e no mapa de entrega. Para trocar um logo, criar arquivo com nome novo,
conforme `docs/GUIA-MIDIA-EDITORIAL.md`.
