---
parceiro: "Insider"
slug_cupom: "insider"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-05"
---

# Dossiê Factual: Insider

Parceria iniciada em outubro de 2026 pelo Insider Creators Club, programa da marca gerido pela
Inbazz (a mesma plataforma da Let's Eat It). Existem a página `/cupons/insider` e um cluster de
três artigos, publicados em 05/10/2026 (release `2887c4c`).

Regras do programa: [FAQ oficial do Insider Creators Club](https://insiderstore.notion.site/Insider-Creators-Club-3bbdd85cf5ca80679830c47d5925e8b0),
consultado em 2026-10-05.

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom de creator `EMCASACOMCECILIA`: 15% OFF | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `insider`) | 2026-10-07 | 2026-11-07 | Loja online, exceto lançamentos e lojas físicas; um cupom por pedido, sem somar com outro cupom; sem valor mínimo | Alta |
| Link de parceria | condicao_comercial_volatil | `offerUrl` em `src/lib/couponsData.ts` | 2026-10-05 | 2026-11-05 | Leva ao Outlet com o cupom aplicado (cookie `discount_code` e parâmetro `cupom=`); usar exatamente como veio | Alta |
| Comissão a partir de 10% das vendas atribuídas ao cupom ou ao link | condicao_comercial_volatil | FAQ oficial, seção 5 | 2026-10-05 | 2026-11-05 | Pode subir em ações e períodos promocionais; acompanhamento pela Inbazz | Alta |
| Frete grátis acima de R$ 399, calculado depois do desconto | condicao_comercial_volatil | Política de frete do site e aviso "Faltam R$ X pra ganhar Frete Grátis" no carrinho | 2026-10-05 | 2026-11-05 | Os termos de uso ainda dizem R$ 349; valem a política e o carrinho | Alta |
| Indicação (Member Get Member): cupom de R$ 150 para quem nunca comprou | condicao_comercial_volatil | Termos de uso | 2026-10-05 | 2026-11-05 | Compras acima de R$ 399; um cupom por pedido, sem somar com o EMCASACOMCECILIA | Alta |
| Cupom de boas-vindas da própria loja na primeira compra online | condicao_comercial_volatil | Central de ajuda, "A INSIDER - Informações sobre a Empresa" (17/09/2026); pop-up do site, lido pelo Chrome em 05/11 ("ATIVE 15% OFF AGORA") | 2026-11-05 | 2026-12-05 | Liberado ao cadastrar o e-mail no pop-up do site: 15%, o mesmo do EMCASACOMCECILIA, sem somar. Exceção do Bruno (05/11): o FAQ de /cupons/insider cita os 15% para comparar (#601). Fora dele, não citar o percentual nos textos | Alta |
| Pagamento: Pix à vista, Pix parcelado em até 4x sem juros (Pagaleve), cartão em até 3x sem juros ou de 4x em diante com juros, boleto | condicao_comercial_volatil | Termos de uso | 2026-10-05 | 2026-11-05 | Na loja física: Pix, dinheiro e cartão em até 3x | Alta |
| O EMCASACOMCECILIA soma com os preços da Black Friday e com o Pix e vale com todas as formas de pagamento, salvo quando a promoção disser o contrário | condicao_comercial_volatil | Bruno, 09/10/2026, confirmado em 12/10/2026 | 2026-10-12 | 2026-11-09 | A promoção de 10/10 (R$ 100 OFF em selecionados) avisava na página do produto que não acumulava com cupons; nos outros itens do carrinho, o cupom seguia valendo | Alta |
| Pix com 10% OFF na barra do site, na coleção da Black Friday e nos banners da semana 10.10 | condicao_comercial_volatil | Home e `/collections/black-friday-insider` | 2026-10-09 | 2026-11-09 | Um banner fala em "+10% OFF no Pix na semana 10.10": reconferir o percentual a cada rodada. Não vale na compra de gift card (termos, seção 6). Não confirmado se vale no Pix parcelado | Alta |
| Coleção "Black Friday Insider 2026" no ar com 129 produtos e "Brindes + 10% Pix + até 40% OFF", sem datas de início e fim | condicao_comercial_volatil | `/collections/black-friday-insider` | 2026-10-09 | 2026-11-09 | O texto alternativo da imagem da coleção diz "Black November Insider"; as regras dos brindes não estão publicadas | Alta |
| Preços em 09/10/2026: Tech T-Shirt R$ 129 (de R$ 169) na masculina, feminina e gola V; Manga Longa R$ 199 (de 239); Core R$ 179–189 (de 189); kit 3 Tech gola U R$ 456 (de 507), mais caro que três avulsas (R$ 387); kit 5 Core R$ 805,50 (de 945); cueca Comfort R$ 79 (de 85), kit 3 R$ 229,89 (de 255), kit 5 R$ 375,25 (de 425); cueca Performance R$ 89 (de 95); calcinha Brief R$ 49 (de 69), kit 3 R$ 139,90 (de 207) | condicao_comercial_volatil | `products.json` e `/products/<handle>.js` (Shopify) | 2026-10-09 | 2026-11-09 | Itens com o selo "PROMO 10/10" (Performance T-Shirt 2.0, kits de 2 Tech) ficaram fora do guia, porque o preço pode ser o da promoção de um dia. O "Kit Leve 3 Pague 2" é de Manga Longa (R$ 507) | Alta |
| Simulação no carrinho em 09/10/2026 com quatro Tech T-Shirts (R$ 516) e o CEP do centro: frete grátis em 5 dias úteis em SP; 6 em Curitiba, Porto Alegre e Goiânia; 7 no RJ e em BH; 8 em Brasília; 9 em Salvador; 11 em Fortaleza; 12 em Belém; 13 em Recife; 19 em Manaus. Opção paga: R$ 19,90 e 2 dias úteis em SP e 3 no RJ, BH, Curitiba, Porto Alegre, Salvador, Recife e Fortaleza; Belém e Manaus com 10 e 9 dias por mais de R$ 60 | condicao_comercial_volatil | `/cart/shipping_rates.json` (Shopify), sem login e sem pedido (OK do Bruno) | 2026-10-09 | 2026-11-09 | Base da data limite para o Natal no guia de Black Friday. O prazo conta a partir da aprovação do pagamento (termos, 2.3) | Média |
| Prazos de entrega podem mudar em alta demanda, "como Black Friday ou lançamentos" | fato_oficial | Central de ajuda, "Opções de frete e Prazo de entrega" (19/11/2025) | 2026-10-09 | 2027-01-09 | — | Alta |
| Black Friday de anos anteriores: 2024 "Loucos por conforto", com a Narcisa Tamborindeguy (Nosso Meio, 28/11/2024, com declarações do CEO Yuri Gricheno); 2025 "Black November Insider" só pela imprensa (TecMundo, lido por resumo de busca) | dado_externo | nossomeio.com.br | 2026-10-09 | 2027-01-09 | Percentuais da imprensa e de sites de cupom ficam fora dos artigos | Média |
| Mercado Livre: loja oficial `lista.mercadolivre.com.br/loja/insider/` (111 anúncios em 27/10); link de afiliado convertido pelo Bruno: `https://meli.la/12dWwH8` | condicao_comercial_volatil | Bruno, 27/10/2026; listagem lida no Chrome em 27/10 | 2026-10-27 | 2026-11-27 | O cupom não vale no Mercado Livre; lá vale o preço do anúncio. Com o cupom, o site ganha na maioria das peças; a Daily (sem cupom no site) e a Light (só no ML) saem mais baratas no ML. Ver [[insider-mercado-livre-ou-site]] | Alta |

Testes de carrinho em 2026-10-05:

- **Com desconto:** Core T-Shirt de preço cheio (teste do Bruno no checkout), regata do Outlet,
  kit com preço promocional, Tech T-Shirt, Undershirt Antissuor Moderado, Kit 3 Tech T-Shirt
  Feminina e uma meia SneakIN sozinha no carrinho (não há valor mínimo).
- **Sem desconto:** Vestido T-Shirt FutureForm, que tem a tag `lançamento` no catálogo, e um item
  de teste da própria loja.
- **Teste de 08/11/2026:** a tag `lançamento` não barrou o cupom em calças e sutiãs (FutureForm, Wide Leg UltraBold, Director, NakedFeel): 15% em todas no carrinho. A regra geral da loja continua, e cada peça se confere no carrinho.
- **A tag `lançamento` não serve de critério:** Tech T-Shirt e Core T-Shirt têm a tag e receberam o
  desconto. Nos textos, orientar a conferir a linha "Código de desconto EMCASACOMCECILIA" de cada
  item no resumo do checkout.
- **Checkout:** campo "Cupom de desconto ou Gift Card" e botão "Aplicar". Aceito o código, aparecem
  "Melhor desconto ativado" e uma etiqueta com o código e um ×; cada item mostra preço original,
  preço com desconto e a linha do código, e o resumo mostra "ECONOMIA TOTAL".

Testes de carrinho em 2026-10-12 (Bruno), com o EMCASACOMCECILIA:

- **Com desconto:** Cueca Boxer Seamless Touch, Marinho/P, item com a tag `lançamento`: linha
  "Código de desconto EMCASACOMCECILIA (-R$ 8,25)"; preço original R$ 55,00, com desconto R$ 46,75
  (15%).
- **Sem desconto:** Camiseta Básica Tech Daily, Mineral Orange/G: R$ 79,00, sem a linha do código.
  Coerente com o aviso da página ("este item já está com desconto máximo aplicado. Não é cumulativo
  com cupons").
- **Pix:** o cupom soma com o Pix e vale com todas as formas de pagamento (Bruno, 12/10/2026, confirmando
  a decisão de 09/10). Nos textos, dizer isso em uma frase, sem a conta do valor final.
- **A tag `lançamento` continua sem servir de critério:** a Seamless Touch também tem a tag e recebeu
  o desconto. A regra publicada segue "exceto lançamentos"; orientar a conferir a linha do código de
  cada item.

O desconto é de 15% sobre o preço de cada item, confirmado nos testes de 05/10 e 07/10/2026. Exemplo
do teste do Bruno: Core T-Shirt de R$ 189,00 por R$ 160,65 (R$ 28,35 de economia).

O FAQ prevê outro tipo de cupom, o de afiliado, válido só para a lista "Promo Afiliados". O
cupom da Cecília é de creator e não tem essa restrição.

O redirecionamento da Insider descarta o `utm_source=influmkt` do link, porque ele fica dentro
do parâmetro `redirect`. `utm_medium`, `utm_campaign` e `cupom` chegam à loja. O link foi mantido
como a parceria entregou, porque o FAQ proíbe editar o link.

Pagamento e frete publicados pela loja, lidos no site dela em 2026-11-12 pela sessão de cupons (estão em `/cupons` desde o #924; reler na rodada mensal):

- Frete: grátis em compras acima de R$ 399; com cupom, o envio é cobrado se o valor ficar abaixo disso (`/policies/shipping-policy`).

---

## 2. Fatos Oficiais & Catálogo (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Marca de roupas com tecnologia têxtil; peças "criadas e desenvolvidas" em São Paulo | fato_oficial | Central de ajuda, "A INSIDER - Informações sobre a Empresa" (17/09/2026) | 2026-10-05 | 2027-01-05 | A atividade registrada no CNPJ é comércio varejista (seção 3) |
| "Desde 2017", "+800 mil clientes", histórico com Shark Tank, Y Combinator e Forbes | afirmacao_da_marca | Central de ajuda, página de vagas | 2026-10-05 | 2027-01-05 | Citar sempre atribuído à marca |
| Tech T-Shirt avulsa a R$ 129 no dia da checagem, também vendida em kits; versões masculina e feminina | fato_oficial | Página do produto | 2026-10-05 | 2026-11-05 | Preço volátil. Antiodor e "desamassa no corpo" são promessas da marca |
| Garantia de 2 anos contra desbotamento da Tech T-Shirt, para compras desde 06/09/2024 | fato_oficial | Termos de uso; nota do produto na página da Tech T-Shirt (2026-10-12) | 2026-10-05 | 2027-01-05 | Condição: seguir a etiqueta (ciclo delicado até 30 °C, entre outros cuidados), "considerando uma lavagem por semana" (nota do produto, 12/10/2026) |
| Undershirt Antissuor nas versões Leve, Moderado e Block; camada dupla nas axilas só no Moderado, reforço impermeável nas axilas no Block, e a Leve não declara reforço | fato_oficial | Páginas dos produtos | 2026-10-20 | 2027-01-20 | Feita para usar por baixo da camisa social; corrigido em 20/10 (antes dizia camada dupla nas três) |
| Cuecas das linhas Comfort e Performance, avulsas ou em kits | fato_oficial | Catálogo | 2026-10-05 | 2027-01-05 | Não existe cueca "Daily". A Tech Daily é camiseta (ver linha abaixo) |
| Tech Daily (camiseta): tecido DAYON™, 94% viscose e 6% elastano, pode encolher até 2 cm no comprimento na primeira lavagem; R$ 79 (de R$ 139) em 12/10/2026, com o aviso "este item já está com desconto máximo aplicado. Não é cumulativo com cupons"; fora das coleções do catálogo, estoque baixo | fato_oficial | `/products/daily-t-shirt` e `.js` | 2026-10-12 | 2026-11-12 | No teste do Bruno no checkout em 12/10/2026 o cupom não se aplicou à Daily (seção 1). Preço e estoque voláteis |
| Linha feminina com tops (The Perfect Top), leggings, saias e vestidos | fato_oficial | Catálogo | 2026-10-05 | 2027-01-05 | — |
| Performance T-Shirt 2.0 com tecnologia Outlast de regulação térmica | afirmacao_da_marca | Página "Nossa Tecnologia" | 2026-10-05 | 2027-01-05 | — |
| Produção 100% nacional; modal e liocel de "origem vegetal certificada"; Tech T-Shirt "carbono negativa" | afirmacao_da_marca | Página "Sustentabilidade" | 2026-10-05 | 2027-01-05 | Não verificado de forma independente. **A marca não cita a Lenzing: não usar** |
| Atendimento oficial só por WhatsApp, de segunda a sexta, das 9h às 18h | fato_oficial | Central de ajuda (`suporte.insiderstore.com.br`) | 2026-10-05 | 2027-01-05 | Sem e-mail de SAC nem chat no site. Número do pedido no formato IN-XXXXX |
| Lojas físicas: MorumbiShopping em São Paulo (Av. Roque Petroni Júnior, 1089, lojas 108/109-S, piso superior; seg–sáb 10h–22h, dom/feriados 14h–20h) e Shopping Leblon no Rio de Janeiro (Av. Afrânio de Melo Franco, 290, loja SLB1106G, 1º piso; seg–sáb 10h–22h, dom/feriados 13h–21h) | fato_oficial | Central de ajuda, "Loja Física - Informações Gerais" (`articles/10373244960788`) e "Como trocar uma compra realizada em Loja Física?" (`articles/55950342515348`) | 2026-11-29 | 2027-01-29 | Pix, dinheiro e cartão em até 3x sem juros. Cupons e cashback só no site; compras presenciais acumulam pontos de fidelidade (resgate no site); pedidos feitos no site continuam sem retirada nem troca nas lojas físicas; compras presenciais abrem solicitação pelo Portal de Trocas online com os prazos comerciais de 21 dias corridos por insatisfação e 180 dias por defeito, contados da data da compra. A loja também exibe link `"Baixe o App"` no cabeçalho (teste do código no app pendente na Fila) |
| Insider Business: vendas para empresas (uniformes, kits de boas-vindas para funcionários, brindes corporativos) | fato_oficial | `/pages/insider-business` | 2026-10-05 | 2027-01-05 | — |
| Vagas na InHire (`insiderstore.inhire.app/vagas`), no LinkedIn e em `jobs.insiderstore.com.br` | fato_oficial | Central de ajuda e página da InHire | 2026-10-05 | 2026-11-05 | — |

Banners, kits e preços do Outlet mudam com frequência e não devem ser repetidos em conteúdo sem
nova consulta.

---

## 3. Reputação & Dados Públicos

| Dado / Indicador | Valor / Situação | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Razão social | Insider Comércio e Confecção de Peças do Vestuário Ltda. | BrasilAPI (dados da Receita Federal) e rodapé do site | 2026-10-05 | 2027-01-05 | — |
| CNPJ matriz | 26.520.188/0001-92, situação ativa | BrasilAPI e rodapé do site | 2026-10-05 | 2027-01-05 | Início em 10/11/2016; sede em São Paulo (Bela Vista); atividade principal: comércio varejista de artigos do vestuário |
| Reclame Aqui, 6 meses (01/04 a 30/09/2026) | RA1000, nota 9,0; 1.593 reclamações; 99,4% respondidas (10 aguardando); 92,6% resolvidas; 86% voltariam (994 avaliadas); nota do consumidor 8,27; resposta em 2 dias e 3 horas | Perfil `reclameaqui.com.br/empresa/insider-store/` | 2026-10-05 | 2026-11-05 | Empresa verificada, 9 anos no Reclame Aqui, 9º lugar em e-commerce de moda |
| Reclame Aqui, 12 meses (01/10/2025 a 30/09/2026) | RA1000, nota 8,7; 5.013 reclamações; 99,8% respondidas; 91,4% resolvidas; 82,4% voltariam; nota do consumidor 7,87; 3 dias e 17 horas | Perfil, aba de 12 meses | 2026-10-05 | 2026-11-05 | Cerca de 3.400 das reclamações são do semestre out/2025–mar/2026 (Black Friday e Natal) |
| Reclame Aqui, 2025 / 2024 / geral | 2025: 9,0, 5.637 reclamações, 94,3% resolvidas, 86,1% voltariam. 2024: 9,0, 3.826, 94,1%, 85,4%. Geral: 8,9, 13.388, 93,2%, 84,6% | Perfil, abas por ano e geral | 2026-10-05 | 2027-01-05 | RA1000 em todas as abas |
| Fórmula da nota | (resposta × 2 + nota do consumidor × 10 × 3 + solução × 3 + voltaria × 2) / 100 | Conferida com as abas de 6 e 12 meses | 2026-10-05 | 2027-01-05 | Dá 8,97 (exibido 9,0) e 8,747 (exibido 8,7) |
| Principais problemas (até 3 anos) | Não recebido 2.745; atraso 1.933; má qualidade 1.649; troca ou devolução 1.307; propaganda enganosa 888; defeito 812; estorno 799; mau atendimento 438; desbotou 9 | "Principais problemas" do perfil | 2026-10-05 | 2026-11-05 | Produtos: camisetas 4.866, blusas 1.116, cuecas 718 |
| Padrão das respostas | Assinadas por uma pessoa da Customer Happiness Team, com a solução enviada por e-mail | Reclamações recentes | 2026-10-05 | 2026-11-05 | Em peças rasgadas, a equipe citou os 90 dias do CDC, prazo menor que os 180 dias da política da loja |
| Cupom pessoal vazado | Pedidos feitos com um cupom pessoal de R$ 250 que vazou em sites de cupons foram cancelados e estornados | Respostas da Insider no Reclame Aqui | 2026-10-05 | 2026-11-05 | Segundo a marca, promoções oficiais só saem nos canais dela |
| Mensagens de golpe | Relatos de mensagens suspeitas em nome da marca | Reclame Aqui | 2026-10-05 | 2026-11-05 | A Insider diz que só se comunica pelos domínios verificados e não pede pagamentos inesperados |
| Prazos de troca e devolução (compra online) | Arrependimento: 7 dias corridos; insatisfação: 21 dias corridos (sem uso, com etiqueta, sem lavagem); defeito: 180 dias corridos (com fotos) | Central de ajuda, "Qual é o prazo para trocar ou devolver um produto?" (`articles/55950891980820`) | 2026-11-29 | 2027-01-29 | Pedido pelo Portal de Trocas, feito pelo titular, com pelo menos 2 fotos; a redação antiga de "7 dias úteis" saiu do ar |
| Custo e modalidades da troca | Toda troca e devolução é gratuita, não só a primeira: Correios, armário inteligente ou coleta em casa | Central de ajuda | 2026-10-05 | 2027-01-05 | Troca direta só pelo mesmo modelo; reembolso em até 12 dias úteis; cupom no lugar do estorno vale 6 meses e é de uso único |
| Restrições | Underwear e beachwear só têm troca ou devolução por defeito; brindes não são trocados separadamente | Política de troca e central de ajuda | 2026-11-29 | 2027-01-29 | Meias (`Spectrum`, `SneakIN`, `NoHo`, tag `accessory`) não constam como restritas e seguem a regra geral de 21 dias |
| Troca de presente | Obrigatório marcar `"Esse produto é um presente"` no checkout; presenteado abre pelo Formulário de Troca de Presente (não pelo Portal convencional, sem nota fiscal nem embalagem original; vale também para compra em loja física) e recebe vale-troca válido só no site; até 21 dias corridos da entrega (ou até 1º de janeiro de 2027 nas compras elegíveis à campanha de Natal), com etiqueta, sem uso e sem lavagem | Central de ajuda, "Como solicitar a troca de um presente?" (`articles/55950436954004`) e checkout | 2026-11-29 | 2027-01-29 | Leituras detalhadas em [[insider-reforco-fatos-2911]] |

---

## 4. Alertas Editoriais

> [!WARNING]
> **Desde 07/10/2026 o site publica os 15% OFF**, por decisão do Bruno. O FAQ oficial (seções 4
> e 11) pede que os participantes não divulguem o percentual e prevê a saída do programa para
> quem descumprir; outras criadoras do programa publicam o percentual em sites próprios. Se a
> Insider cobrar ou tirar o perfil, a saída é trocar o cupom pelos links de afiliado de
> marketplace (Amazon, Mercado Livre, Shopee), onde a marca também vende.

Com o percentual liberado, o desconto em reais também pode aparecer (preço original, preço com
cupom e economia). Continua valendo não citar o percentual do cupom de boas-vindas da loja nem
códigos de terceiros. A única exceção é o FAQ "vale na primeira compra?" de /cupons/insider (Bruno, 05/11/2026).

Outras regras do programa que valem para o site e para as redes:

- divulgar cupom e link só nos canais próprios, nunca em comentários de posts da Insider ou de
  outros criadores;
- usar cupom e link juntos, sem editar o link nem usar encurtador;
- sinalizar a publicidade (#publi ou equivalente);
- testar cupom e link antes de publicar e conferir se a condição citada continua ativa;
- em conteúdo de redes, mostrar a peça em uso, sem filtro que mude a cor e sem logo aparente de
  outra marca.

Suporte: cupom, link, rastreamento e comissão com `suporte@inbazz.com.br`; regras, campanhas e
alteração de cupom com `influ-suporte@insiderstore.com.br`.

Os artigos usam `affiliate: "insider"` e link relativo para `/cupons/insider`, conforme
`docs/CONTRATO-ARTIGO-AFILIADO.md`. O código entrou em `COUPON_HIGHLIGHT_TERMS`
(`src/components/review/HighlightCoupon.tsx`) no commit `31fff06`; o destaque agora pega só o
código inteiro, então `100EMCASACOMCECILIA` (Magalu) e `CECI` dentro de outro código não acendem
pela metade.

Não afirmar experiência de uso das roupas: os artigos são feitos com fontes públicas e com o teste
do cupom no checkout.

- **Exceção (06/11/2026): a Blusa de Alça The Perfect Top.** A Cecília comprou e usou a peça branca, e o short
  dela mostra a lavagem sem sabão (o amarelo da axila e o cheiro de suor saíram). Decisão do Bruno na R7
  ([[camiseta-insider-encolhe-como-lavar]]). Só essa peça: as outras seguem sem experiência de uso, e o
  encolhimento dela não foi medido. As notas do `camiseta-feminina-insider-qual-escolher` e do
  `insider-vale-a-pena` citam a peça.
- **Aviso de 2 cm (06/11/2026):** a página da Daily (masculina e feminina) diz que o tecido "pode apresentar
  encolhimento de até 2cm no comprimento"; a da Core, que o tamanho "já considera 2cm a mais no comprimento".

- **Troca na Tech T-Shirt:** a página do produto diz "A primeira troca é grátis", enquanto a central
  de ajuda (09/10/2026) diz que toda troca é gratuita. Os textos usam a central de ajuda.

### Decisões do Bruno que valem para todos os artigos da Insider (20/10/2026)

- **Underwear só troca por defeito, e as undershirts entram nessa regra.** A central ("Trocas e
  Devoluções: Como fazer, Prazos e Condições", lida em 20/10) exclui as linhas Underwear e Beachwear
  da troca por tamanho; as três undershirts estão na coleção `underwear` da loja. A troca de presente
  segue a mesma regra. O selo "Troca fácil e gratuita · 21 dias para devolução" das páginas de
  produto é bloco genérico do tema e não entra nos textos.
- **A cueca boxer é o item da Insider que mais vendemos pelo cupom:** prioridade em CTAs e exemplos,
  sem número para o leitor.
- **Preço:** o dos produtos do catálogo, datado. O seletor de quantidade da página (desconto
  progressivo no avulso) entra só como "a página dá desconto por quantidade".
- **Pix:** em 20/10 a barra diz "+2% OFF no Pix" e um banner "+10% PIX": não citar o percentual.
- **Avaliações:** o widget de avaliações mostra 0 avaliação de 1 a 3 estrelas em todos os produtos;
  a nota, se citada, vai atribuída à página da loja e não serve de prova.
- **Gift card:** cupom não entra em pedido pago com gift card (página do produto). Não há fonte sobre
  o cupom na compra do gift card: os textos não falam disso.
- **Fora dos textos:** Shark Tank (fontes conflitantes) e produtos internos da loja (TESTE, Cópia,
  brinde a R$ 0, `excluir-collection-all`).

---

## 5. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/insider.png` | Logotipo SVG do cabeçalho de insiderstore.com.br (`newlogo.svg`), baixado em 2026-10-05 e exportado em PNG transparente 600×90 | Parceiros comerciais no `/sobre` | Identificação da marca parceira, no contexto da parceria |
| `/images/about/partners/insider-icon.png` | Favicon oficial (símbolo "I" sobre cinza-claro) de insiderstore.com.br, baixado em 2026-10-05, achatado sobre branco e com margem até 256×256 | Chip do hero, página de cupom e imagem de compartilhamento | Identificação da marca parceira, no contexto da parceria |
| `/images/logos/bolinhas/insider.png` | Logo escrito "INSIDER" em SVG (`https://www.insiderstore.com.br/cdn/shop/files/newlogo.svg`), baixado em 2026-11-11. Preto, em 512 × 512 transparente (100% da largura) | Bolinha da home e de /reviews | Identificação da marca parceira, no contexto da parceria |
| `/images/reviews/insider/insider-cupom-hero-oficial.webp` e `insider-kit-cuecas-oficial.webp` | Fotos oficiais de produto do site | Artigo do cupom (capa e seção de produtos) | Fotos oficiais, no contexto da parceria |
| `/images/reviews/insider/insider-passo-2-checkout.webp`, `insider-passo-3-digite-cupom.webp`, `insider-passo-4-desconto-ativado.webp` | Prints do checkout feitos pelo Bruno em 05/10/2026; passos 3 e 4 com faixa branca de 100 px no rodapé por causa do botão Ampliar | Timeline do artigo do cupom | Prints próprios, sem valor de desconto à vista |
| `/images/reviews/insider/insider-confiavel-hero-oficial.webp` e `insider-tech-t-shirt-vinho-oficial.webp` | Fotos oficiais de produto do site | Artigo de confiança (capa e seção de produtos) | Fotos oficiais, no contexto da parceria |
| `/images/reviews/insider/insider-reclame-aqui-hero-perfil.webp`, `insider-reclame-aqui-reputacao-6-meses-2026-09.webp`, `insider-reclame-aqui-principais-problemas.webp` | Prints do perfil no Reclame Aqui em 05/10/2026, layout de 800 px | Artigo do Reclame Aqui | Prints de página pública, com a data da consulta no texto |

O `Logo-Mark_BlackWhite.png` do site não é o símbolo da Insider: é um "e" em círculo, provavelmente
do selo eureciclo que aparece no rodapé. Não usar como marca.

Logos e imagens dos artigos estão no CDN e no mapa de entrega. Para trocar uma imagem, criar
arquivo com nome novo, conforme `docs/GUIA-MIDIA-EDITORIAL.md`. As capas geradas por IA do
rascunho não foram publicadas e não devem ser usadas.

---

## 6. Dores Mapeadas

- **Errar o tamanho comprando online:** guia de medidas no produto, 21 dias para troca por
  insatisfação e troca sempre gratuita; underwear e beachwear só trocam por defeito.
- **Camisetas que desbotam:** garantia de 2 anos da Tech T-Shirt, condicionada à etiqueta; só 9
  reclamações de "desbotou" em 3 anos no Reclame Aqui.
- **Suor marcando a camisa social:** Undershirt Antissuor, com a versão escolhida pelo nível de
  transpiração.
- **Medo de o pedido não chegar:** é a queixa mais comum no Reclame Aqui; orientar a acompanhar o
  rastreio e chamar o WhatsApp assim que o prazo vencer.
- **Cupons que não funcionam ou são cancelados:** códigos de sites agregadores podem ser
  cancelados depois do pagamento; o EMCASACOMCECILIA é do programa oficial de criadores e entra
  um cupom por pedido.
- **Querer ver a peça antes:** Concept Store no MorumbiShopping, sem cupom.

Intenções de busca cobertas pelo cluster: cupom e primeira compra, "é confiável", Reclame Aqui,
loja física, CNPJ, Insider Business e vagas.

---

## 7. Artigos do Cluster

- [[cupom-emcasacomcecilia-insider-store-como-usar]] — Cupom no checkout, onde vale, frete, boas-vindas e indicação (`status: publicado`, `2887c4c`)
- [[insider-store-e-confiavel]] — CNPJ, loja física, atendimento, trocas, garantia e reputação (`status: publicado`, `2887c4c`)
- [[insider-store-reclame-aqui-nota-reputacao]] — Abas do Reclame Aqui, principais problemas, respostas e alertas (`status: publicado`, `2887c4c`)
- [[black-friday-insider]] — Guia de Black Friday 2026: coleção no ar, preços de outubro, cupom com o Pix, troca de presente e prazo para o Natal (publicado em 10/10/2026, PR #50)
- [[insider-vale-a-pena]] — briefing em pauta-aprovada (12/10/2026, commit 79b6f25)
- [[tabela-de-medidas-insider]] — briefing em pauta-aprovada (12/10/2026, commit 79b6f25)
- [[cueca-insider-comfort-ou-performance]] — publicado em 20/10/2026 (PR #188, `d240601`)
- [[undershirt-insider-qual-escolher-funciona]] — publicado em 20/10/2026 (PR #188, `d240601`)
- [[presente-de-natal-insider-kits-gift-card]] — publicado em 20/10/2026 (PR #188, `d240601`)
- [[presente-amigo-secreto-masculino]] — IL2, artigo de quatro lojas (Insider, Max Titanium, Dr. Peanut e Let's Eat It), publicado em 11/11/2026 (PR #883, `9708fbf0`); a Insider sai com o preço com o código antes do frete
- [[como-evitar-mancha-de-suor-na-camisa-social]] — IL1, publicado em 12/11/2026 (PR #887, `16b69ffa`); undershirts Leve e Moderado e o kit de 3, com card de estilo
- [[cueca-para-academia]] — IL5, publicado em 12/11/2026 (PR #892, `df05618c`); Performance avulsa e em kit, com a Mizuno e a Polo London Club pela Amazon
- [[meia-insider-qual-escolher]] — I13, guia das cinco meias e kits de 5 (revisão Claude + ChatGPT aplicada em 29/11/2026; 8 links Inbazz novos inseridos: `sDtbMvP`, `Vb4DQDf`, `8M9Hs6K`, `HhUrQcA`, `BCEHxA8`, `coWKEzq`, `FyEarPF`, `pTcTg3Q`; GO visual e upload ao CDN verificados em 29/11/2026)
- [[bermuda-insider-masculina-qual-escolher]] — I14, Future Shorts, Endorphine e Sail-IN (revisão Claude + ChatGPT aplicada em 29/11/2026; `wyeAL43` mantido + 4 links Inbazz novos inseridos: `nY5vMDM`, `J8hSDEa`, `xiksjNH`, `AA69zv3`; antigo `WoER4yJ` substituído por `nY5vMDM` em Lote 1, `camiseta-insider-qual-escolher` e `insider-ou-minimal-club`; GO visual e upload ao CDN verificados em 29/11/2026)
- [[polo-insider-e-boa]] — I15, Polo Game Changer e kits (revisão Claude + ChatGPT aplicada em 29/11/2026; links `BWXVfsC`, `pZrazLS`, `cjwHRey` e `nY5vMDM` inseridos + 2 `pairsWith`; GO visual e upload ao CDN verificados em 29/11/2026)
- [[vestido-insider-qual-escolher]] — I16, onze vestidos em cinco tecidos (revisão Claude + ChatGPT aplicada em 29/11/2026; `kcSV5pQ` e `5evyhUD` mantidos + 9 links Inbazz novos inseridos: `kaphAR9`, `nTKhrS7`, `N8jaxFS`, `w5grrYU`, `HwUUYhX`, `HbTsxjT`, `RASuGxU`, `7WxcMAQ`, `edB7PNR`; GO visual e upload ao CDN verificados em 29/11/2026)
- [[regata-insider-feminina-qual-escolher]] — I8, oito regatas femininas em três grupos (revisão Claude + ChatGPT aplicada em 29/11/2026; `2LrFuhV`, `dazRj26` e `3tQNigp` mantidos + 8 links Inbazz novos inseridos: `64qmN7Z`, `xM7NW6g`, `kgTEfcY`, `GtqqYJe`, `SRLt8wN`, `ihQ5cmP`, `qH6b2jW`, `tKB3mmX`; GO visual e upload ao CDN verificados em 29/11/2026)

### Links de criador já convertidos para o Lote 2 (`29/11/2026`)
- `Cueca Slip` (`/products/cueca-slip`): `https://creators.insiderstore.com.br/UPe9k7h`
- `Kit 3 Cuecas Performance` (`/products/kit-3-cuecas-boxer-performance`): `https://creators.insiderstore.com.br/Fa6k2S6`
- `Kit 5 Cuecas Performance` (`/products/kit-5-cuecas-performance`): `https://creators.insiderstore.com.br/r8g4yrt`
- `Kit 5 Cuecas Slip` (`/products/kit-5-cuecas-slip`): `https://creators.insiderstore.com.br/c5pjQnv`
- `Kit 3 Tech T-Shirt masculina` (`/products/kit-3-tech-t-shirt`): `https://creators.insiderstore.com.br/LdfzRNs`
- `Kit 5 Tech T-Shirt masculina` (`/products/kit-5-tech-t-shirt-1`): `https://creators.insiderstore.com.br/zXaqn3D`
