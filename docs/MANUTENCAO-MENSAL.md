# Manutenção mensal editorial e comercial

Rotina do domínio principal `emcasacomcecilia.com` para manter cupons, campanhas,
artigos de marca parceira e dados externos corretos sem simular frescor editorial.

**Criado em:** 11/08/2026  
**Escopo:** editorial e comercial; deploy é governado por `docs/DEPLOY-GUIDE.md`.

> **Regra que não muda:** uma data de verificação só avança quando a oferta ou o dado foi
> realmente reconferido. Trocar o mês por rotina, sem testar ou consultar a fonte, cria uma
> afirmação falsa. O site registra a atualização editorial da página e a verificação da oferta em campos distintos.

> **Este documento governa a rotina.** `docs/CUPONS-DATAS-RASTREAMENTO.md` continua útil
> como inventário histórico de campos e artigos, mas a antiga orientação de definir todos os
> `lastVerified` para o dia 1 não deve ser aplicada sem verificação real.

---

## 1. Calendário do ciclo

### Entre os dias 20 e 25

- levantar campanhas com término antes do próximo mês;
- pedir ou consultar regras atualizadas das marcas;
- localizar conteúdo sazonal, preços e dados externos que envelheceram;
- preparar texto novo sem publicar uma data futura nem dizer que algo foi testado no mês
  seguinte.

### Cupons perenes vs. cupons de ciclo

Nem todo cupom tem uma condição nova para negociar todo mês — a janela de verificação certa
depende do tipo:

- **Perenes (sempre ativos):** `damie` (`CECILIA12`), `i-wanna-sleep` (`CECIEMCASA`) e os códigos
  de creator que valem "enquanto a parceria estiver vigente": `letseatit`, `insider`, `probiotica`,
  `max-titanium`, `dr-peanut`, `black-skull`, `clea-store`, `belive`, `mais-mu`, `skelt`,
  `bagaggio`, `toda-up`, `simple-organic`, `holyfoods`, `petz`, `prohall`, `la-ganexa`, `baw`, `lamazonie`, `rituaria`, `adaptogen`, `barbours`, `bold`, `pinkcheeks`, `gocase`, `colaedecora`, `denavita`, `hostinger`, `biobio`, `oceane`, `zz-mall`, `arm-fitness` e `cicatribem`.
- **Validade, conferência e teste são três coisas (decisão do Bruno, 11/11/2026):** o checkout não é
  condição para mostrar um código perene ativo, e cada registro tem o seu evento. Antes, uma data só
  (`lastVerified`) dizia o teste, o mês do título, o `dateModified` e o sitemap. Em 12/11/2026 o Bruno
  trouxe de volta a rodada mensal de testes, a partir do dia 1 (ver "Rodada mensal de testes", abaixo);
  os três registros seguem separados:
  - **Validade:** o código perene vale enquanto a parceria estiver ativa (`validity`). O topo da página
    da loja e o bloco da loja nos artigos mostram essa frase, sem data. Campanhas seguem com os prazos
    reais (`limitedCodes`, `content/campanhas/`).
  - **Mês do título e da página:** segue o calendário de Brasília no build, com o corte do dia 20
    ("Antecipar o mês", 24/10/2026: do dia 20 em diante, o mês seguinte). Loja com
    `metaTitleMonth: true` ganha `(nov/2026)` no fim do título por `getCouponMetaTitle`
    (`src/lib/offerMonth.ts`); o dado não guarda mês. O quadro do mês e o "válidos em" de `/cupons`
    seguem o mesmo calendário. O mês não afirma teste nenhum.
  - **Último teste no carrinho:** `testedAt` + `testNote`, com a data e o cenário realmente testados
    (o kit, o carrinho), na seção "Como testamos o cupom" e no `lastReviewed` do schema. Refazer
    na rodada mensal e, fora dela, quando mudar a oferta, o percentual ou a elegibilidade, ou quando
    alguém avisar que o código falhou. Só avança quando o código foi aplicado num carrinho: ler a
    política de frete não avança o `testedAt`. O `test:coupon-offer-modes` avisa (sem parar o build)
    depois de 45 dias sem teste, sinal de que a loja ficou de fora de uma rodada; é prazo operacional
    nosso, não regra de SEO.
  - **Última conferência das condições:** `lastVerified`, que pode vir da página da loja, do painel
    do programa ou de um aviso da marca, sem checkout. Ela alimenta o "verificado em" do `llms.txt`
    e só avança com uma conferência real. Nunca é anterior ao `testedAt`. É também a data da
    página: o "Conferido em", o `dateModified` e o `<lastmod>` do sitemap saem dela, sem piso fixo,
    para a página não parecer conferida num dia em que não foi.
  - A `metaDescription` não leva a data do teste (o `test:coupon-offer-modes` barra "testado em
    <data>"): abre com "Cupom <Loja>:", o percentual e o código.
- **De ciclo (têm data de término real):** `dolce-gusto` e `nestle-nutre` (ambos `CECI`). Em
  26/10/2026, o Bruno confirmou o ciclo de novembro de 2026 e os dois foram testados no carrinho. Aqui a
  regra padrão vale sem atalho: só publicar a condição do próximo ciclo quando a marca ou a
  responsável pela parceria confirmar. Sem confirmação, manter a última data verdadeira e
  reduzir a promessa (ver seção 12).
  O mesmo código `CECI` vale nas duas lojas com regras diferentes: 10% na Nestlé Nutre desde
  04/10/2026, sem valor mínimo, e 10% na Dolce Gusto desde o teste de 26/10/2026 (antes 5%),
  em compras a partir de R$ 100. Nunca trocar o percentual ou o mínimo de uma loja pela busca de
  "CECI" sem separar as duas. O mapa para voltar a Nestlé Nutre a 5% está em
  `docs/plans/2026-10-04-cupom-nutre-ceci-10.md`; os 15 artigos da Dolce Gusto que citam o
  percentual estão listados no fim desse mesmo arquivo.

### Rodada mensal de testes (a partir do dia 1)

Decisão do Bruno de 12/11/2026: todas as ofertas voltam a ser testadas todo mês. O Bruno chama a sessão
de cupons no dia 1; não há tarefa agendada. A primeira rodada por esta regra é a de 01/12/2026, e nela
se mede o tempo gasto.

- **Ordem da fila (Bruno, 16/11/2026):** primeiro as lojas que o `npm run test:coupon-offer-modes` aponta
  no aviso de 45 dias sem teste; depois o resto.
- **Começa no dia 1 e não precisa acabar nem ir ao ar no mesmo dia.** Loja testada no dia 3 recebe a
  data do dia 3.
- **A data só avança onde a conferência aconteceu.** Site bloqueado ou carrinho que falhou: a loja fica
  com a data antiga e entra na lista de pendências. Nada de atualização em bloco.
- **Roteiro da loja de código comum (cerca de 20):** o mesmo tipo de produto todo mês; o total antes e
  depois do código; o Pix; a faixa do topo e a campanha vigente; o cashback, onde houver.
- **Frete:** registrar o CEP usado, porque ele prova só aquele cenário. Para o mínimo do frete grátis,
  um carrinho abaixo e um acima dele, anotando se a base é antes ou depois do cupom. Regra de outra
  região só com fonte própria (a política da loja).
- **Pagamento e frete publicados:** reler a política de pagamento e a de frete de cada loja e acertar o
  `paymentPerks`, o `shipping`, a linha `frete` do `stacking` e o FAQ de frete, que dizem o mesmo fato.
  Na linha do Pix, pôr o percentual onde a loja o mostra e tirar a linha onde o pagamento mostrar que a
  loja não dá desconto no Pix.
- **Percentual dos sites de cupom:** refazer a busca das lojas com o FAQ "Existe cupom <loja> de X%?" e
  acertar o percentual da pergunta; loja em que nenhum site anuncia mais que o nosso perde a pergunta.
- **Print do carrinho:** capturar o print em todo reteste. Trocar o `cartPrint` quando o código, o valor, o
  percentual ou a tela da imagem deixar de valer, ou quando o print no ar tiver mais de 90 dias; print
  novo entra pelo fluxo de mídia. Print que só mostra onde digitar o código fica enquanto a tela for a
  mesma.
- **Só o teste vigente na página (Bruno, 25/11/2026):** ao avançar o `testedAt`, reescrever o `testNote`
  só com o teste novo e reler toda FAQ e regra da loja que cita data, mês ou valor de teste: atualiza-se o
  cenário inteiro (data, valores e conclusão), não só a data. Cenário que o teste novo não repetiu
  (carrinho abaixo do mínimo, pré-venda) sai do texto datado: se virou regra, fica nos campos de regra
  sem data; o registro com a data e os valores originais vai para o dossiê `01_Parceiros/<Loja>.md` e
  para o `docs/rodadas/AAAA-MM.md`. O `npm run test:coupon-offer-modes` lista, por loja, toda data ou
  "teste de <mês>" anterior ao mês do `testedAt` (sem `testedAt`, do `lastVerified`); a lista tem de sair
  vazia antes do PR da rodada. Data de leitura de política ("lida em") entra na mesma lista: reler a
  fonte e trocar a data.
- **Mecânica própria, com roteiro próprio:** SHEIN, Magalu, Lejour, Hostinger, YesStyle, Temu e AliExpress. O
  `validate:yesstyle` confere os nossos dados; não prova que a loja aceitou o código.
- **Sem login, sem cadastro e sem finalizar compra.** Site que bloqueia robôs (Petz) vai pelo navegador.
- **Campanhas com prazo** seguem com a revisão no vencimento; a rodada complementa.
- **O que sai de cada rodada:** um arquivo `docs/rodadas/AAAA-MM.md` (Bruno, 16/11/2026), copiado de
  `docs/rodadas/MODELO.md`, com uma linha por loja: data, produto, preço antes e depois do código,
  resultado (aceito ou não), CEP e o que mudou. As pendências ficam no mesmo arquivo. Ele vira o corpo do
  PR da rodada, que leva só os dados conferidos, e fica no repositório como histórico. Mudança de regra que afeta artigo
  vai por handoff à sessão de artigos. Deploy só com o GO do Bruno.
- **O que a rodada não promete:** teste novo não garante a data que o Google ou as IAs mostram. O teste
  é da equipe, e as páginas seguem atribuindo ao site, não à Cecília pessoalmente.

### No último dia útil ou no dia 1

- começar a rodada mensal de testes (acima) e reconferir as condições dos perenes (página da loja,
  painel ou aviso da marca), avançando o `lastVerified` só das conferidas e o `testedAt` só das
  testadas no carrinho;
- registrar a **data real** de cada conferência e de cada teste;
- o mês do título e da página vira no build: fazer um deploy a partir do dia 20 de cada mês (o mês seguinte) e outro no começo do mês, senão o título fica no mês do último deploy; os de ciclo só mudam de condição com o ciclo
  seguinte confirmado;
- expirar ou pausar campanhas encerradas antes de publicar a nova versão;
- tirar o chip “novo” dos artigos do mês que acabou: só os artigos do mês corrente ficam com
  `"isNew": true`. Trocar só essa linha em cada JSON, sem reformatar, e rodar
  `node scripts/content/build-index.mjs`. O `isNew` põe o artigo nas Novidades de `/reviews` e o
  selo “novo” no cartão da grade (a linha do modo lista e as Novidades não têm o selo); a ordem da
  lista não muda. Conferir as Novidades depois. Traduções já saem com `isNew: false`.

### Depois da publicação

- conferir páginas, snippets e arquivos gerados;
- enviar ao IndexNow apenas as URLs realmente alteradas;
- acompanhar posição e impressões no export direto do Search Console.

Não é necessário esperar o dia 1 quando a marca confirmar oficialmente uma condição futura.
Nesse caso, escreva a condição e o período de forma literal, preserve como data de verificação
o dia em que a fonte foi consultada e nunca escreva “testado em setembro” durante agosto.

---

## 2. Fonte principal dos cupons

Arquivo: `src/lib/couponsData.ts`

Para cada oferta ativa, reconferir:

- `code` ou, em oferta por link, o destino principal;
- `discount`, valor mínimo e categorias elegíveis;
- `validity`, `reusable`, `combinable` e restrições;
- `offerUrl` e links de campanhas;
- `lastVerified` com a data real (`YYYY-MM-DD`) da última conferência das condições, com ou sem
  checkout. Vai ao `llms.txt` e entra no cálculo da data pública da página, do schema e do sitemap;
- `stacking`: as linhas da tabela "O que acumula com o cupom" (promoções, retirada na loja, Pix,
  cashback, outro cupom e frete), logo depois das regras, só em português. Uma linha por benefício e só
  com fato já conferido, na página ou no teste: linha sem fato não entra. A exceção é o Pix: o cupom soma
  com o desconto do Pix por padrão (regra do Bruno, 12/11/2026), então toda loja leva a linha, com o
  percentual só onde ele já foi lido; a Hostinger, que não tem desconto no Pix, fica sem ela. A condição é uma frase sem
  ponto final, sem data, sem "até X%" com descontos somados, sem contagem de usos; a de outro cupom diz só
  a regra, sem citar código. Reconferir na rodada mensal, junto com o `combinable` e o `shipping`, que
  dizem o mesmo por extenso. O `label` troca o nome do benefício quando a loja tem nome próprio para
  ele (o "Giftback" da DAMIE);
- `paymentPerks`: o parcelamento que a loja publica (política de pagamento, FAQ ou faixa do site), em até 3 frases
  curtas, sem ponto final e sem data. Com ele a página ganha "Vantagens além do cupom", que repete o Pix, o frete
  grátis e a retirada do `stacking`. Só entra o que foi lido na página da loja; número de parcelas que só aparece
  num produto, ou que diverge entre páginas, fica de fora. Reconferir na rodada mensal, com o `shipping`;
- `cartPrint`: o print do código aplicado no carrinho, no fim de "Como usar". Fora do PT (hoje a SHEIN e a
  Hostinger, em `couponTranslations.ts`), o print é o do site em inglês (arquivo `-en.webp`, um só para os dez
  idiomas, com o alt de cada um e o link do artigo no idioma da página: o do código de indicação na SHEIN e o
  do cupom SONAR20 na Hostinger, que leva o mesmo print na seção "Onde colar o código"), e a tabela "O que acumula" só leva o que foi visto nesse
  site: print ou linha do site brasileiro não passa para outro idioma. É
  demonstração visual (decisão do Bruno, 12/11/2026): não diz data de teste nem promete os valores da
  imagem, e a legenda avisa que os valores mudam. Pode reaproveitar uma imagem do artigo "como usar o
  cupom" da loja (`article`, `src` e o mesmo `alt`; a página ganha o link do passo a passo) ou ser um
  print próprio da página, sem `article`. Só entra print que mostra o código e o percentual de
  hoje: mudou a oferta, troca ou tira (o print do artigo da Dolce Gusto mostra 5%, então a página
  usa um print próprio). Loja sem print
  fica sem o bloco; imagem nova entra pelo fluxo do `docs/GUIA-MIDIA-EDITORIAL.md`;
- `videos`: os vídeos da loja (`platform` youtube, instagram, tiktok ou facebook, `url` e `title`). A
  seção "Vídeos" aparece antes das perguntas, só em português e só quando a loja tem vídeo; cada item
  abre na rede, em nova aba. Player dentro da página carrega script e cookies de terceiros e depende de
  decisão do Bruno (aviso de cookies e `/privacidade`);
- FAQ "Existe cupom <loja> de X%?": só nas lojas em que sites de cupom anunciam um percentual diferente do
  nosso (busca conferida; em 12/11/2026 são 12 lojas). A resposta diz quanto o nosso código dá, que os outros
  percentuais não foram testados por nós e o que o nosso soma, sem citar código nem site de terceiros. Na rodada
  mensal, reconferir o percentual da pergunta; o `test:coupon-offer-modes` barra a pergunta com o nosso próprio
  percentual e a resposta sem o nosso código;
- `testedAt` e `testNote`: o dia e o que a equipe viu no último teste no carrinho, juntos, só com teste
  real, refeito na rodada mensal. Se o percentual, o mínimo ou o exemplo de carrinho mudarem, testar de
  novo e reescrever os dois. A seção "Como testamos o cupom" da página em português fecha com o link
  do método na `/sobre` (`#titulo-como-testamos`; `testFooter`, em `couponStoreCopy.tsx`); o canal de
  aviso no `/contato` fica na seção seguinte, "Por que o cupom não funcionou?" (`failed`, no mesmo
  arquivo), que toda loja de código tem; `test:coupon-offer-modes` falha se uma loja com código ficar sem eles;
- `metaTitle` e `metaDescription` quando contiverem código ou percentual. Desde 02/12/2026 (Bruno) o título das
  lojas de código único segue a ordem loja, código e benefício: `Cupom <Loja>: <CÓDIGO> <benefício>`, sem "com" e
  sem travessão, como em `Cupom Insider: EMCASACOMCECILIA 15% OFF`. Ela troca a ordem de 24/10/2026 (loja,
  percentual, código), em que o Google cortava o título antes do código. Regras:
  - o Google corta pela largura, perto de 610 px em Google Sans de 22 px, e não pelo número de caracteres;
  - o código vem logo depois de `<Loja>: ` e termina até o caractere 42;
  - loja com desconto que varia mantém o "até" (Max Titanium, Probiótica, Skelt, Prohall e ZZ Mall);
  - benefício extra já confirmado (Pix, cashback, retirada) só entra depois do desconto, e só se o título sem
    o mês ficar em até cerca de 585 px;
  - nenhum `metaTitle` passa de 60 caracteres, em nenhuma loja;
  - o mês vem do calendário: o `metaTitle` não leva mês, a loja marca `metaTitleMonth: true` e o
    `getCouponMetaTitle` põe o `(nov/2026)` no fim só quando o título inteiro fica em até 60 caracteres;
  - com o mês, o título pode passar dos 610 px mesmo dentro dos 60 caracteres: Probiótica, Simple Organic e
    Pink Cheeks levam o mês (58 caracteres), porque no computador o Google omite o parêntese e mantém o resto;
  - exceções do mês: a Max Titanium fica com `metaTitleMonth: false`, porque com o mês o título iria a
    60 caracteres e cerca de 708 px, e o corte comeria o percentual; a Cola e Decora também (#1671 -> #1677,
    05/12/2026): com o mês o título ia a cerca de 656 px, e sem ele fica em 545 px, com o código e os 10% juntos;
    a BAW (05/12/2026), 613 px com o mês e 502 px sem;
    e a Simple Organic (05/12/2026), 679 px com o mês e 568 px sem;
  - lojas de mecânica própria (YesStyle, SHEIN, Lejour, Starlink, Magalu, Temu, AliExpress e Proton) têm
    título próprio, fora dessa ordem.

  O `test:coupon-offer-modes` confere os 60 caracteres, o código logo depois da loja e a posição dele. A
  descrição abre com "Cupom <Loja>:", sem a data do teste, e fica em até 155 caracteres;
- `monthlyHighlight`, FAQs e instruções quando repetirem uma regra alterada;
- `status`: `ativo`, `pausado` ou `expirado` conforme a condição real.

### Ofertas mantidas no contrato atual

| Slug | Marca | Benefício principal | Fonte adicional | Observação mensal |
|---|---|---|---|---|
| `damie` | DAMIE | `CECILIA12` | subdomínio Damie | Verificar a oferta. Desde 08/10/2026, artigos e a vitrine da home linkam `/cupons/damie` como nas outras lojas; o menu linka o subdomínio. |
| `dolce-gusto` | Nescafé Dolce Gusto | `CECI` | artigos do cluster | Testar percentual (10% desde 26/10/2026; antes 5%), mínimo de R$ 100 (abaixo, a loja recusa), limite por CPF e acúmulo. A loja é Magento: o carrinho de visitante da API REST (`/rest/V1/guest-carts`) aceita o teste sem dados pessoais. A página tem o FAQ "O CECI dá 5% ou 10%?" (atualizar se o percentual mudar) e cita o teste numa máquina (Mini Me 2.0, 17/11/2026). |
| `yesstyle` | YesStyle | `CECILIA010` | `data/coupons/yesstyle.json` | A fonte factual é separada; `src/lib/yesstyleCoupons.ts` faz a leitura tipada e alimenta os getters em `couponsData.ts`. |
| `nestle-nutre` | Nestlé Nutre | `CECI` | artigos do cluster | Confirmar exceções de produtos e valor do desconto (10% desde 04/10/2026). Fórmulas infantis de 0 a 12 meses, como NAN, ficam fora por lei (Decreto 9.579/2018, art. 5º): nenhum texto pode sugerir o CECI nelas. |
| `i-wanna-sleep` | I Wanna Sleep | `CECIEMCASA` | artigos do cluster | Confirmar percentual, abrangência e acúmulo. |
| `magalu` | Magazine Você | 10 faixas | `tiers` no próprio cupom | Testar as dez faixas, mínimos, navegador e elegibilidade “vendido e entregue pelo Magalu”. |
| `letseatit` | Let's Eat It | `MAUAD` | UTMs da Inbazz em `offerUrl` | Testar os 5% no checkout. A comissão é atribuída pelos quatro UTMs do link; `test:coupon-offer-modes` falha se algum sumir. |
| `insider` | Insider | `EMCASACOMCECILIA` | FAQ do Insider Creators Club e link da Inbazz em `offerUrl` | Testar os 15% no carrinho com um item comum. Lançamentos podem ficar sem desconto, e a tag `lançamento` não é critério confiável. O site publica o percentual desde 07/10/2026, contra a orientação do FAQ do programa (ver alerta no dossiê). Não editar o link. |
| `probiotica` | Probiótica | `PRO10EMCASACOMCECILIA` | UTM do programa de creators em `offerUrl` | O desconto chega a 10% e varia por produto: testar com um carrinho misto e o texto diz "até 10% OFF" e mostra o melhor exemplo testado em reais, sem escrever o percentual menor nem "varia por produto" (Bruno, 25/11/2026); só a FAQ "não funcionou" avisa que alguns itens recebem menos. Não editar o link. |
| `dr-peanut` | Dr. Peanut | `DREMCASACOMCECILIA` | — | Testar os 10% com um item em promoção e conferir a faixa de frete grátis do carrinho (R$ 149,90 com o cupom em 13/10/2026). O site bloqueia acesso automático: conferir pelo navegador. |
| `black-skull` | Black Skull | `CECILIA10` | — | Testar os 10% com um item em promoção. O site é blackskullusa.com.br. |
| `lejour` | Lejour | indicação por link, sem código | tabela de planos no dossiê | Conferir preços, taxas e saques dos planos Basic, Premium e Pro, que a FAQ cita com data. A indicação não dá desconto: nenhum texto pode chamá-la de cupom. Não editar o link. |
| `temu` | Temu | link de afiliado, sem código | — | Reler a página de envio (R$ 15 abaixo de R$ 69, grátis acima, 17 a 30 dias) e a política de devolução (90 dias da compra, 1ª grátis, depois R$ 35), que a FAQ cita com data, e na central de ajuda as formas de pagamento e o imposto do Remessa Conforme (até US$ 50 e acima). O link não dá desconto: nenhum texto promete percentual nem cita cupom da loja. Não abrir nem editar o link. |
| `aliexpress` | AliExpress | link de afiliado, sem código | — | Reler a linha "Brasil" da política de devolução (7 dias por desistência; 30 ou 90 com defeito), que a FAQ cita com data. Frete e prazo são de cada anúncio: a página não cita valor. Reler também a janela "Imposto de importação" de uma página de produto; formas de pagamento só no checkout, com login, e a FAQ não lista nenhuma. O link não dá desconto: nenhum texto promete percentual nem cita cupom da loja. Não abrir nem editar o link. |
| `proton` | Proton | links de afiliado por produto, sem código | — | **Desde 01/12/2026 (fim da Black Friday):** a página diz "até 80% OFF" (escolha do Bruno) e o número de cada produto, nos 11 idiomas, pelo e-mail do programa de afiliados da Proton daquele dia: Mail e Drive até 80% no mensal e 40% no anual; Pass 80% no mensal, 60% em 2 anos e 40% em 1 ano; VPN 70% em 2 anos e 60% em 1 ano; Unlimited 30% e Lumo 23% em 1 ano. Os 80% são do link: em 01/12 a página pública não dava desconto no mensal de Mail, Pass e Drive. Conferir os percentuais com o Bruno (painel ou e-mail), nunca pelo clique no link. Reler a garantia de 30 dias e as exceções (dinheiro e transferência), o plano grátis (VPN: 1 aparelho e 10 países; conta: e-mail e 5 GB no Drive), o VPN Plus (10 aparelhos, mais de 140 países) e as formas de pagamento, que a FAQ cita com data, nos 11 idiomas. Os 5 links (`offerUrl` e `productLinks`) não se editam nem se clicam. Dossiê: `01_Parceiros/Proton.md`. |
| `starlink` | Starlink | indicação por link, sem código | link de indicação da conta do Bruno `starlink.com/?referral=RC-DF-…` em `offerUrl` (nunca abrir nem editar) | R$ 200 para quem assina pela primeira vez (valor do Bruno, 19/11/2026; a central de ajuda diz só que o valor depende do país e aparece na conta), pago depois de 2 meses, por padrão como crédito na fatura; quem indicou recebe o mesmo. Reler a central de ajuda ("A Starlink tem um programa de indicação?", `/br/support/article/eee7e99e-…`): planos elegíveis (Residencial Lite, 100 Mbps, 200 Mbps, Residencial e Máx; Viagem 100 GB, 300 GB e Ilimitado), só cliente novo, só pedido em starlink.com pelo link. Reler o teste de 30 dias com reembolso integral, que a FAQ cita com data. Se o Bruno avisar valor novo, trocar `discount`, abertura, título, snippet, `linkInstructions`, `aboutBrand` e 4 FAQs. A página não cita preço de plano nem promoção da Starlink. **Internacional desde 19/11/2026** (#1265: `COUPON_TRANSLATIONS` e `INTERNATIONAL_STORES`, com o GO do Bruno): o mesmo link nos 11 idiomas; fora do PT o valor muda por país, e o exemplo é o dos EUA (US$ 100, do pedido de Nevada com o link). Fora do PT a página cita o reembolso de 30 dias do kit e do 1º mês: reler junto. Valor novo do Brasil só mexe no PT. Dossiê: `01_Parceiros/Starlink.md`. |
| `max-titanium` | Max Titanium | `MAX10EMCASACOMCECILIA` | — | Como na Probiótica: o desconto chega a 10% e varia por produto; testar com um carrinho misto e o texto diz "até 10% OFF" e mostra o melhor exemplo testado em reais, sem escrever o percentual menor nem "varia por produto" (Bruno, 25/11/2026); só a FAQ "não funcionou" avisa que alguns itens recebem menos. Conferir se os brindes do carrinho continuam com o cupom. |
| `clea-store` | Cléa Store | `CSEMCASACOMCECILIA` | — | Testar os 10% com um item em promoção e conferir que o pedido segue gerando cashback e a faixa de frete grátis (R$ 599 em 14/10/2026; em 29/11/2026 havia frete grátis de um dia, que não é regra: reler a faixa em 01/12). Parcelamento: a página Formas de Pagamento (/p/formas-de-pagamento) diz até 3x sem juros com parcela mínima de R$ 50,00 e os Termos de Uso (/p/termos-de-uso), até 12x com até 4x sem juros e mínima de R$ 10,00; o `paymentPerks` e a FAQ citam as duas e mandam valer o checkout, até a loja alinhar as páginas. |
| `belive` | Belive | `MAUAD` | — | Testar os 10% com um item em oferta e conferir que o total no Pix ainda tira os 5% e as faixas de frete grátis por região em belivebefree.com.br/regras-de-frete (16/10/2026: R$ 170 em SP, MG, RJ, DF e GO, R$ 250 no Sul, R$ 300 nos demais). O MAUAD é o mesmo da Let's Eat It: testar nas duas lojas. |
| `mais-mu` | Mais Mu | `MMEMCASACOMCECILIA` | página de cashback (`lojamaismu.com.br/apps/pulse-b-mu/cashback`) | Testar os 10% com um item em oferta (o cupom fica no checkout, em "Adicionar cupom de desconto"), conferir as faixas de frete grátis do topo do site (20/10/2026: R$ 299 no Sul, Sudeste e Centro-Oeste e R$ 399 no Norte e Nordeste) e as regras do cashback (5% acima de R$ 250, crédito de 90 dias, pedido mínimo a partir de R$ 200). O cupom soma com os 3% do Pix; a loja não acumula cupons. |
| `skelt` | Skelt | `SKEMCASACOMCECILIA` | UTM do programa de creators (Inbazz) em `offerUrl`; política de frete e de brindes (`skelt.com.br/politica-de-frete`, `/politica-de-brindes`) | Testar os 10% com um item a preço cheio e um em promoção (03/12/2026: 10% em todos, com a linha "10% de desconto INBAZZ") e conferir no Pix o desconto a mais (o carrinho da VTEX aceita teste pela API pública, sem dados pessoais). Conferir o frete grátis em `/politica-de-frete` (03/12/2026: R$ 180 para todo o Brasil, sobre o valor final, depois do cupom e do Pix; em 21/10 eram faixas por região) e que o mínimo do brinde segue contando o pedido com os descontos. A loja aceita um cupom por pedido. Não editar o link. |
| `bagaggio` | Bagaggio | `CECILIA10` | UTM do programa de creators (Inbazz) em `offerUrl`; trocas em `bagaggio.com.br/institucional/trocas-e-devolucoes` | Testar os 10% com uma mala do Outlet e outra a preço cheio e conferir no Pix os 5% a mais (o carrinho da VTEX aceita teste pela API pública, sem dados pessoais; o cupom aparece como "Cupom UGC"). Conferir se a promoção de 50% na 2ª peça segue por cupom próprio, sem acumular. O mesmo `CECILIA10` é o código da Black Skull. Não editar o link. |
| `toda-up` | Toda Up | `MAUAD` | UTMs do programa de influenciadoras em `offerUrl` (o link abre o site com o MAUAD aplicado); trocas em `todaup.com/policies/refund-policy` | Testar os 10% com um sutiã em promoção e conferir se o cupom segue somando com a promoção progressiva da loja (26/10/2026: 12% acima de R$ 299, 15% acima de R$ 399 e 20% acima de R$ 499). O percentual do MAUAD já mudou (15% em 11 e 12/11/2026, 10% de novo desde 16/11): conferir no checkout e atualizar a página e o FAQ "O MAUAD dá 15%?". Enquanto houver Black VIP, testar também um carrinho com um produto dela: em 17/11, o checkout não aplicou o cupom em nenhum item. A página cita o MARESSA e o BEARAMOS (10% no teste de 17/11, a pedido do Bruno, para corrigir os 25% e 15% que circulam): retestar os dois no mesmo carrinho. A loja é Shopify: `/cart/add.js`, `/cart/update.js` com `discount` e `/cart/clear.js` aceitam o teste sem dados pessoais. O MAUAD também é o código da Let's Eat It e da Belive: testar em cada loja. Não editar o link. |
| `simple-organic` | Simple Organic | `S-EMCASACOMCECILIA` | link da parceria em `offerUrl` (abre a home com o cupom aplicado; com `redirect` para produto o cupom não entra, teste do Bruno em 03/11/2026); trocas em `simpleorganic.com.br/pages/troca-desistencia-e-devolucao`; regras gerais de cupom em `/pages/politica-de-promocoes-e-cupons` | Testar os 5% com um kit, um item em promoção e um a preço cheio: em 03/11/2026 entrou em todos, embora a política geral da loja diga que cupom não soma com promoção nem vale em kits e duos. Conferir a faixa de frete grátis do topo do site (02/12/2026: a partir de R$ 149,00, contados depois do cupom; em 03/11 era R$ 99,00). O checkout é externo (`checkout.simpleorganic.com.br`, Buda Digital) e nem sempre abre com o cupom: em 02/12 a Linha POP abriu com o código e o kit `Rotina pele sensível`, sem; o campo é "Digite seu código de cupom ou gift card". A loja é Shopify: `/cart/add.js`, `/cart/update.js` com `discount` e `/cart/clear.js` aceitam o teste sem dados pessoais (o `fetch` do tema quebra; usar o de um iframe). Não editar o link. |
| `holyfoods` | HolyFoods | `EMCASA` | UTMs do programa de afiliados (Inbazz) em `offerUrl` (o link não aplica o cupom); garantia de 30 dias no FAQ da home | Testar os 15% com um item em promoção na tela "Finalizar compra" (`seguro.holyfoods.com.br`, "Inserir cupom de desconto"): a API do carrinho da Shopify e o checkout da Shopify não aceitam o cupom, porque a loja usa checkout próprio. Conferir se a loja voltou ao desconto progressivo depois da Black e se o EMCASA soma com ele. Desde 02/12/2026 a página não cita mais a tabela de frete grátis por estado (a loja a desativou e tirou a barra da sacola lateral): o frete sai pelo CEP na etapa Entrega. Conferir também o nome do campo ("Cupom (opcional)") e a linha "Descontos" do resumo. Não editar o link. |
| `petz` | Petz | `EMCASA` | loja da Cecília no programa Parceiro Petz em `offerUrl` (o link marca a compra para a parceria, mas não aplica o cupom) | Testar os 10% na sacola (campo "Digite seu cupom") com um item a preço cheio e um em promoção: o EMCASA não soma com promoção, e a sacola fica com o desconto maior em cada item. Conferir também a soma com os 5% do Retire na Loja (acima de R$ 199, no Centro-Oeste, no Sul e no Sudeste) e o frete grátis da política de entrega. Pendente: testar com uma sacola entre R$ 200 e R$ 221 se o mínimo de R$ 199 da retirada conta antes ou depois do cupom. O site bloqueia acesso automático (403): testar pelo Chrome. Os preços "para assinantes" da loja da Cecília não são o cupom. Não editar o link. |
| `prohall` | Prohall | `CECILIAMC` | site oficial em `offerUrl` (a parceria não tem link próprio) | Como na Probiótica e na Max Titanium: o desconto chega a 10% (nos testes de 12/11, 22/11 e 04/12 deu 7%); refazer o teste no checkout ("Código de desconto" → "Aplicar"), e o texto da página diz "até 10% OFF" e mostra os exemplos testados em reais, sem escrever o percentual menor na abertura, no destaque nem na metaDescription; a prova dos 7% fica na FAQ "Quanto de desconto dá?" e o aviso de item menor na FAQ "não funcionar" (Bruno, 25/11/2026). Reler o frete grátis por região e o parcelamento em `/pages/formas-de-pagamento` e a regra do cashback em `/pages/cashback-prohall` (o cupom de cashback não junta com outros). Informado pelo Bruno em 12/11, sem teste da sessão: o código vale no app e o Pix não mostra desconto extra além do código (desde 04/12/2026 a página diz isso no FAQ do Pix, e "O que acumula" não tem a linha do Pix, como a Hostinger: decisão do Bruno no #1768). O mínimo do frete grátis conta depois do cupom: no teste de 04/12, a sacola de R$ 104,80 caiu para R$ 97,47 e passou a mostrar que faltavam R$ 1,53 para o frete grátis em Ubá (MG). Reconferir os três no teste do mês. A loja é Shopify: o carrinho abre por `/cart/<variante>:1?discount=CECILIAMC`. |
| `la-ganexa` | La Ganexa | `CECILIA` | site oficial em `offerUrl` (a parceria não tem link próprio) | Testar os 10% no checkout (Resumo da compra → "Inserir cupom de desconto" → "Cupom (opcional)" → "Adicionar"), com produto em promoção. Reler o frete grátis (R$ 250 no Sul e no Sudeste, R$ 350 nas demais regiões) em `/pages/politica-de-frete`, os kits não cumulativos em `/pages/regras-das-promocoes` (em 13/11, o de 2 Doce de Leite e o de 2 Brigadeiros de Colher) e o parcelamento em `/pages/perguntas-frequentes`. Em 13/11 o checkout aceitou o cupom no Kit 2 Doce de Leite (R$ 127,99 → R$ 115,19), contra a regra escrita: refazer esse teste todo mês e acertar os textos se a loja passar a barrar. Pendente: testar no Kit 2 Brigadeiros de Colher e no app, ler se há desconto no Pix, a regra do cashback de 5% da faixa do site, se o cupom tem valor mínimo e se o mínimo do frete conta antes ou depois do cupom. A página `/pages/cupons` da loja tem cupons próprios dela: não citar. O botão "Finalizar a compra" leva ao checkout da Yampi (`seguro.lojalaganexa.com.br`), que é onde o teste vale; o link `/cart/<variante>:1?discount=CECILIA` abre o checkout da Shopify, que também aplicou o código. |
| `baw` | BAW Clothing | `BAWEMCASACOMCECILIA` | site oficial em `offerUrl` (a parceria não tem link próprio) | Testar os 10% no carrinho (`/checkout`, campo "Cupom de desconto", confirmar pela seta; aceito, aparece "Cupom aplicado" e a linha Cupom), com uma peça em promoção. Reler o pagamento em `/forma-de-pagamento` (10x sem juros, parcela mínima de R$ 50), a entrega em `/entrega-e-frete` e as trocas em `/trocas-e-devolucoes` (7 dias, 90 por defeito, troca só por crédito, primeira grátis). Reler os 5% do Pix, que somam com o código, e o código no app (Bruno, 16/11). Pendente: a soma com o cashback BAWPOINTS (a página só cita o programa) e o valor mínimo do cupom (em 17/11, num carrinho de R$ 69,00 o código não entrou, sem mensagem; com R$ 208,00, entrou). O FIRSTBAW deu o mesmo desconto no app e no site em 17/11: a página diz isso (Bruno); retestar os dois juntos. O pop-up do app anuncia um cupom próprio da loja: não citar. O tamanho só entra no carrinho clicando no rótulo do tamanho e depois em "Comprar". |
| `lamazonie` | L'Amazonie | `CECILIA` | site oficial em `offerUrl` (a parceria não tem link próprio) | Testar os 12% (5% até 04/12/2026) pelo checkout próprio da loja (`seguro.lamazonie.com.br`), que abre pelo botão "Finalizar compra" do carrinho: campo "Tem um cupom?" no resumo, botão "Adicionar"; aceito, aparece "Desconto" em verde e a linha Descontos. O `/checkout` padrão da Shopify recusa o código ("Insira um código de desconto válido"): não testar por ele. Testar com um kit em promoção. Reler as perguntas frequentes em `/pages/perguntas-frequentes` (6x sem juros, Pix, frete grátis acima de R$ 199 e de R$ 500 no AC, PI, RO e RR), os 3% do Pix no pagamento e as trocas em `/pages/trocas-e-devolucoes` (7 dias, caixa lacrada). Pendente: a soma com o cashback de 15% (o checkout mantém a linha do cashback com o cupom aplicado, sem regra escrita; o Bruno acha que não soma, 16/11) e se o cupom tem valor mínimo. |
| `rituaria` | Rituária | `EMCASA` | site oficial em `offerUrl` (a parceria não tem link próprio) | Testar os 10% no checkout próprio da loja (`seguro.rituaria.com.br`), que abre ao seguir do carrinho: campo "Tem um cupom?" no resumo, botão "Adicionar"; aceito, aparece "Desconto (- R$ …)" em verde e a linha Descontos. Testar com um produto em promoção. Em 17/11 o checkout mostrou "Você ganhou 5% de desconto pagando com Pix" e, com o cupom aplicado, seguiu mostrando o aviso de 10% de cashback, embora os termos (`/policies/terms-of-service`) digam que descontos e cashback não são cumulativos. Reler o frete grátis por região na central de ajuda (`app.goconnect360.com.br/hc/rituaria`, Política de Frete; 04/12/2026: R$ 159,90 no Sudeste, R$ 169,90 no Sul e no Centro-Oeste, R$ 189,90 no Nordeste e no Norte, sem dizer se conta antes ou depois do cupom), as trocas (7 dias de desistência, 30 dias para defeito) e o parcelamento (3x sem juros, faixa da home). O "Leve 3, Pague 2" da Black November não entrou sozinho num carrinho com três suplementos em 17/11, e em 04/12 a coleção seguia no ar com a promoção desativada no checkout: não citar até voltar a funcionar. A IA do Google lista códigos de terceiros e da loja: não citar. Pendente: a soma do Pix com o cupom no pagamento (pede identificação) e se o cupom tem valor mínimo. |
| `adaptogen` | Adaptogen | `CECILIA` | link de afiliado `?parceiro=CECILIA` em `offerUrl` (marca a compra, não aplica o cupom; nunca abrir o link) | Testar os 10% no checkout (`/checkout`, pelo Finalizar Compra da sacola): campo "Cupom de desconto", botão "Aplicar"; aceito, aparece "Cupom aplicado" em verde e a linha Cupom. Testar com um produto em promoção. Em 18/11 o carrinho sem cupom mostrava uma linha Desconto de R$ 0,10, que sumiu com o código. Reler o Pix e o boleto (5%), o parcelamento (6x sem juros, parcela mínima de R$ 50; Pix em 4x) em `/institucional/formas-pagamento`, o frete grátis por região em `/institucional/politica-de-entrega` e as trocas em `/institucional/trocas-e-devolucoes`. Pendente: a soma do Pix com o cupom no pagamento (pede login) e se o cupom soma com o Adapto Cash (3% de cashback, `/institucional/adapto-cash-o-programa-de-cashback-da-adaptogen/`, que não fala de cupom). |
| `barbours` | Barbour's Beauty | `CECILIALINHARES` | link de afiliado da GoGroup `barbours.gogroup.com.br/emcasacomcecilia` em `offerUrl` (nunca abrir o link) | Testar os 10% pelo caminho do cliente: botão COMPRAR do produto, carrinho, Finalizar a compra, que abre o checkout próprio em `seguro.thebarboursbeauty.com.br`. Ali, "Inserir cupom de desconto", campo "Cupom (opcional)", botão "Adicionar"; aceito, aparece a linha Descontos. **Não** testar pelo `/checkout` do www: ele cai no checkout padrão do Shopify, que recusa o código ("Insira um código de desconto válido", 18/11). Testar com um kit em promoção e um produto pelo preço cheio; o site abre popups de roleta e de presentes, que podem engolir o clique no COMPRAR. Reler o frete grátis por região na central de ajuda (`app.goconnect360.com.br/hc/barbours-beauty`, Política de Frete), a troca em `/policies/refund-policy` e o parcelamento (até 4x na home). Pendente: se o Pix tem desconto no pagamento (pede nome, e-mail e CPF). |
| `bold` | BOLD Snacks | `CECILIA15` | link `https://www.boldsnacks.com.br/discount/CECILIA15` em `offerUrl` (o `/discount/` do Shopify leva o código ao carrinho; nunca abrir o link) | **Em 02/12/2026, fora de campanha, o código deu 10%** (Caixa Mista de R$ 179,00 por R$ 161,10; assinatura mensal de R$ 152,00 por R$ 136,80), e a página passou a "10% OFF" por decisão do Bruno. Na Black Friday chegou a 20% e a 25%. No mesmo dia, um pedido de R$ 268,00 que caiu para R$ 241,20 com o código manteve o frete grátis anunciado na faixa do site (acima de R$ 249) num CEP de São Paulo, sinal de que o mínimo conta antes do cupom; reconferir, a página só relata o teste. Na próxima rodada, conferir se segue em 10% e, se mudar, ajustar `discount`, `discountNumber`, título, descrições, `stacking`, FAQs, `testNote` e a trava em `scripts/test-coupon-offer-modes.ts`. Histórico: o nome tem 15, mas o desconto seguiu em 20% no teste de 18/11 (Pré-Black) e no reteste de 25/11 (Black Friday oficial, em compra avulsa promocional e na assinatura BOLD Club): o regulamento (`/pages/politicas-promocoes`, item 4) fala em cupons de 20% de influenciadores e de 30% de anúncios, um cupom por pedido. Retestar na rodada de 01/12 (pós-Black Friday) e, se o percentual voltar a 15%, trocar `discount`, `discountNumber`, título, FAQs, `testNote` e os artigos da BOLD (decisão do Bruno em 18/11: a página não cita os cupons da loja nem diz que o nosso é o maior desconto). Testar pelo caminho do cliente: ADICIONAR no produto, gaveta, FINALIZAR; no checkout, campo "Código de desconto ou cartão-presente", botão "Aplicar"; aceito, o código aparece embaixo de cada produto com o valor. O carrinho inclui brindes da campanha a R$ 0,01, que contam pelo valor já com os descontos. Reler o parcelamento (3x na vitrine), a troca em `/pages/politica-de-trocas-e-devolucoes` e o cashback em `/pages/politica-de-cashback`. Assinatura (BOLD Club): no teste de 18/11 o código entrou sobre o preço de assinatura (R$ 152,00 → R$ 121,60), embora a política de assinatura diga que as condições não se acumulam automaticamente com cupons; retestar a assinatura junto (linha e FAQ da página dizem "no nosso teste"). Pendente: desconto no Pix (o pagamento pede dados pessoais). |
| `pinkcheeks` | Pink Cheeks | `PNK-EMCASACOMCECILIA` | site oficial em `offerUrl` (a parceria não tem link próprio) | Testar os 10% pelo caminho do cliente: "Adicionar ao carrinho" no produto, gaveta, "Finalizar pedido"; no checkout (Shopify), campo "Código de desconto ou cartão-presente", botão "Aplicar"; aceito, o resumo mostra a linha "Desconto no pedido" (10% do pedido inteiro, promoções incluídas). Reler o frete grátis da Entrega Normal (R$ 199 em `/pages/regras-de-frete`, contados depois do cupom: 03/12/2026, R$ 209,80 com o código caíram para R$ 188,82 e pagaram frete), o parcelamento (5x em `/pages/formas-de-pagamento`), a troca em `/pages/trocas-e-devolucoes` e se o Pix ganhou desconto próprio (no teste de 19/11, não tinha). |
| `gocase` | Gocase | `CECILIAA` | link de afiliado da GoGroup `gocase.gogroup.com.br/emcasacomcecilia` em `offerUrl` (nunca abrir o link) | **Desde 02/12/2026 a página é "12% OFF" em compras a partir de R$ 99,90**, pelo painel da parceria e pelo teste de 01/12 (R$ 20,36 de um carrinho de R$ 169,70); na próxima rodada, testar um carrinho abaixo de R$ 99,90 e conferir se o mínimo vale. O `cartPrint` saiu em 02/12 (Bruno), porque o print antigo mostrava 5% (R$ 18,99 de R$ 379,70); ele volta quando houver um print do checkout com os 12%, pelo fluxo de mídia. Histórico: a página de entrada da GoGroup anunciava "15%" em faixas (R$ 15 acima de R$ 100, R$ 30 acima de R$ 200, R$ 45 acima de R$ 300), mas nos três testes de 19/11 o CECILIAA deu 5%, pelo link e direto no site (decisão do Bruno: publicar 5%; se as faixas passarem a valer no checkout, trocar para `tiers` depois de novo teste). Testar pelo caminho do cliente: "Adicionar ao carrinho", gaveta, "Finalizar compra"; o checkout (`gocheckout.gocase.com.br`) só aplica o cupom depois da identificação com e-mail e CPF, então o teste é do Bruno; campo "Tem um cupom?", "Aplicar", aviso "Cupom CECILIAA aplicado" e linha "Desconto (CECILIAA)". O "Você economizou" sem cupom é o preço da GoBlack, aberto a todos (a Tote Mini custa o mesmo no site normal). Reler o frete grátis na Central de Ajuda (Promoções e Cupons → "Como funciona o frete grátis?"; a faixa do site mostrou R$ 229,90 para MG) e a troca (personalizado não se troca por arrependimento). |
| `colaedecora` | Cola e Decora | `EMCASACOMCECILIA` | site oficial em `offerUrl` (a parceria não tem link próprio) | Testar os 10% pelo caminho do cliente (Loja Integrada): "comprar" no produto, o carrinho abre ao lado; "aplicar" ao lado de "Tem um cupom?", digitar e "aplicar"; aceito, aparece "Cupom aplicado: EMCASACOMCECILIA (10% OFF)" e, no checkout, "Cupom ativo" no resumo (o checkout pede e-mail logo em seguida: parar ali). Reler o frete grátis (R$ 599 em `/pagina/frete-gratis.html`, que diz "todo o Brasil"; a gaveta do carrinho disse "Para as regiões Sul e Sudeste" em 19/11; em 28/11, os R$ 599 contaram depois do cupom, em SP e em Salvador: R$ 609,80 caiu para R$ 548,82 e perdeu o frete grátis), o parcelamento (10x sem juros na faixa do site) e a troca em `/pagina/trocas-e-devolucoes`. A loja anuncia um cupom próprio de primeira compra no topo do site: não citar. Pix lido no 2º teste de 19/11 (Bruno, 5 cadeiras a R$ 799,50 → R$ 719,55 no Pix, frete grátis): o cupom segue no Pix, sem desconto próprio. |
| `denavita` | Denavita | `EMCASA` | link de afiliado da GoGroup `denavita.gogroup.com.br/emcasacomcecilia` em `offerUrl` (nunca abrir o link) | Testar os 10% pelo caminho do cliente no site oficial (Shopify): "Adicionar ao carrinho" no produto, gaveta, "Finalizar compra"; o checkout próprio (`seguro.denavita.com.br`) aplica o cupom no resumo antes da identificação: campo "Tem um cupom?", "Adicionar", linha "Cupom de desconto" em Descontos. A extensão lê o texto do checkout, mas não tira print dele. Parar no pedido de nome, e-mail e CPF. O teste do Bruno de 19/11 confirmou o Pix (o print do resumo é dele); o "Leve 3, Pague 2" não apareceu junto com o cupom no resumo. Pendente: a página de regras do frete grátis (R$ 139 com asterisco desde 04/12, antes R$ 199,90; `/pages/regras-de-frete-gratis` caiu num erro em 19/11). Parcelamento: faixa e checkout "até 12x", produto "até 10x", vitrine 3x sem juros (a página diz até 12x, sem juros nem taxa). A loja tem cupom próprio de primeira compra e roleta: não citar. Troca pela central de ajuda (goconnect360): 7 dias para desistência, caixa fechada; 30 para defeito. |
| `biobio` | BioBio | `EMCASABIOBIO` | site oficial `biobio.com.br` em `offerUrl` (a parceria não tem link próprio) | Testar os 10% pelo caminho do cliente: "Adicionar ao carrinho" no produto, gaveta, "Finalizar compra"; o checkout próprio (`seguro.biobio.com.br`) aplica o cupom no Resumo da compra antes da identificação: "Inserir cupom de desconto", campo "Cupom (opcional)", "Adicionar", linha "Cupom de desconto" em Descontos. A extensão lê o texto do checkout, mas não tira print dele (o da página é do Bruno). Parar no pedido de nome, e-mail, CPF e WhatsApp. Reler a página Cashback (10% a partir de R$ 99,90, "Vale com cupom"), o frete grátis Sul/Sudeste acima de R$ 279 e o parcelamento (3x sem juros desde 04/12; era 8x) na faixa da home, a troca em Trocas e Devoluções (7 dias). O cupom vale no Pix (regra das parcerias; percentual do Pix é da loja e não entra na página). A loja tem cupom próprio de primeira compra (pop-up e faixa do checkout): não citar. Dossiê: `01_Parceiros/BioBio.md`. |
| `oceane` | Océane | `EMCASA` | `https://www.oceane.com.br/?utmi_pc=emcasa` em `offerUrl`, como veio | Testar os 10% pelo caminho do cliente: "Adicionar à sacola" no produto, gaveta da sacola, botão no fim da gaveta; a sacola do checkout (`/checkout/#/cart`, VTEX) tem o campo "Cupom de desconto" e o botão "Adicionar" antes da identificação, e o desconto sai na linha Descontos. Parar em "Continuar pagamento". O app tem o cupom na Sacola (teste e print do Bruno, 23/11/2026), com preços especiais só do app. Reler a política de pagamento (6x sem juros, parcela mínima de R$ 30), a de entrega (frete grátis acima de um mínimo que varia por estado e região, sem valor fixo na página; o mínimo e os brindes contam depois dos descontos, e a página não publica piso nem faixas de brinde; 03/12/2026: em SP, R$ 307,35 tinham frete grátis e, com o EMCASA, R$ 276,62 pagaram R$ 14,92). Conferir se o cupom soma com o desconto progressivo da campanha do mês (03/12/2026: somou com os 10% de 3 itens no site; os 15% de 4 itens no app não foram testados) e Trocas e devoluções (7 dias; defeito, 30; vale-compras). A loja tem cupons próprios (primeira compra no site e no app, faixa do topo): não citar. Dossiê: `01_Parceiros/Oceane.md`. |
| `zz-mall` | ZZ Mall | `ZZCUPOM43177` | `https://zzmall.com.br/?influ=zzcecilia&utm_source=flipnet&utm_content=zzcecilia` em `offerUrl`, como veio | Testar pelo caminho do cliente, no site sem os parâmetros: tamanho, "Adicionar à sacola", `/cart`, "Possui voucher?" e Aplicar; parar antes de "Concluir compra". A mensagem de aprovação do programa fala em 10% em produto sem remarcação; em 28/11/2026, na Black Friday, o código deu 15% com uma peça e 20% com duas, também em peça remarcada. Em 01/12/2026, o reteste deu 15% em cada uma de três bolsas Arezzo, uma delas remarcada, sem o degrau de 20%, e a página passou a "Até 15% OFF". Nem toda marca dá desconto pelo voucher (FAQ de zzmall.com.br/zzinflus: "diversas marcas parceiras", "a lista pode variar"): em 30/11/2026 entrou em Arezzo, Vans e Vicenza (Schutz em 28/11) e não entrou em duas peças da Anacapri nem numa polo da Hering; o degrau de 20% da campanha pede duas ou mais peças elegíveis. Na próxima rodada, conferir se os 15% continuam ou se o código voltou aos 10%, testar um produto de preço cheio e um remarcado e as marcas (Vans, Vicenza, Anacapri, Hering e Brizza) e, se o percentual mudar, ajustar o destaque, o print da sacola, a soma com promoções, a pergunta do desconto, a nota do teste e a trava em `scripts/test-coupon-offer-modes.ts`. Frete: a página manda simular pelo CEP na sacola, sem prometer R$ 399,99 (a faixa não estava na home em 30/11, e um pedido pode ter entregas com valores diferentes por vendedor); reler com CEP fora da capital. ZZPay pela central: taxa base de 8% sobre o pago sem frete, 90 dias, teto de 20% do pedido em produto sem remarcação; não testado com o código. Reler o parcelamento (10x, parcela mínima de R$ 60; a central ainda fala em 6x) e o aviso de trocas (devolução em 7 dias; troca só por defeito). A loja tem códigos próprios (boas-vindas, campanha, app): não citar. Dossiê: `01_Parceiros/ZZ-Mall.md`. |
| `arm-fitness` | Arm Fitness | `EMCASARM` | site oficial em `offerUrl`, sem UTM (a parceria veio sem link) | Testar os 5% pelo caminho do cliente: tamanho, "Comprar", "Finalizar compra"; o carrinho (`/checkout/cart`, Magazord) tem o campo "Cupom de desconto" e o botão "Aplicar" em "Resumo da compra", antes do login. Incluir uma peça em promoção e conferir a linha "Descontos" e o frete grátis acima de R$ 199. O cupom da faixa do site é da loja e não é citado |
| `cicatribem` | Cicatribem | `EMCASACOMCECILIA` | `https://cicatribem.com.br/?utm_source=inbazz&utm_medium=EMCASACOMCECILIA&utm_campaign=CAMPANHA` em `offerUrl`, como veio | Testar os 10% pelo caminho do cliente: "Comprar agora" no produto, recusar a oferta extra em "Não quero, seguir sem" e aplicar no campo "Código de desconto" da gaveta "Seu carrinho" (Shopify); o código segue no checkout. Incluir um kit em promoção e 2 itens para ver o desconto por quantidade (6% em 2 unidades, entra depois do cupom). Frete sem grátis (R$ 4,90 ou R$ 9,90 acima do mínimo, depois dos descontos). O cupom de 10% da newsletter é da loja e não é citado |
| `hostinger` | Hostinger | `SONAR20` | link de indicação com o mesmo código em `offerUrl` (`/br` no PT; global `hostinger.com/?REFERRALCODE=SONAR20` nos 10 idiomas de `couponTranslations.ts`) | Programa de agências desde 29/10/2026: 20% em todos os planos, mensais e anuais, para clientes novos e antigos. Testar num carrinho aberto sem o link de indicação e sem login (planos de hoje: Single, Premium, Unlimited e Cloud Startup): conferir que o carrinho mostra o preço da loja sem desconto de cupom antes, digitar o SONAR20 em "Tem um cupom de desconto?" e conferir a linha "Cupom aplicado: SONAR20" depois, nos períodos de 1 e 48 meses no `/br`. Se o carrinho já abrir com desconto ou com o cupom REFERRALDISCOUNT, é a indicação gravada no navegador: limpar os cookies da Hostinger e refazer. O `testNote` das páginas fora do PT usa o teste no site regional do idioma quando ele existir (es, fr, de, it, ja, ko), com moeda local e "antes de impostos"; sem site regional (en, zh-hans, zh-hant, ar), o teste no site global em dólar. O `test:coupon-translations` cobra o total de cada idioma (`HOSTINGER_REGIONAL_TOTALS`): trocar junto com a nota. Nos sites regionais, a moeda sai do cookie `currency_code` (seletor de moeda do site). Testar o redirecionamento: abrir hostinger.com/?REFERRALCODE=SONAR20 e ver se cada país cai no site dele; abrir hostinger.com/<país> (kr, ae, es, fr, hk…) com o REFERRALCODE e conferir se a indicação e o SONAR20 continuam valendo no carrinho. Os links das páginas só mudam depois desse teste e com o OK do Bruno. Regra que mudar, mudar também nos 10 idiomas. Não editar os links. |
| `shein` | SHEIN | oferta por link | `referral` e `campaigns` | Revalidar links, códigos de busca, público e prazo de cada campanha. |
| `kopenhagen` | Kopenhagen | `CECILIA10` | — | Está pausada: não linkar nem reativar sem confirmação da parceria. |

Uma falha em uma marca não autoriza atualizar as demais. Registre datas diferentes quando os
testes acontecerem em dias diferentes.

---

### Loja nova (checklist)

O que uma parceira nova precisa para a página `/cupons/<loja>` nascer completa. Os dados vêm do briefing do
Bruno, do site da loja e de um teste no carrinho; o que não foi lido nem testado fica de fora, sem campo vazio.

**Antes, com o Bruno:** código e percentual, link exatamente como veio (não editar UTM nem caminho), categorias que
entram e que ficam de fora, e se a loja é internacional (aí vale também a checklist seguinte). Regra de loja se lê
nos termos e nas políticas dela antes de virar pergunta.

1. **Entrada em `src/lib/couponsData.ts`**, no modelo de uma loja de código recente (Petz, HolyFoods, Simple
   Organic): `slug`, `brand`, `officialUrl`, `offerUrl`, `code`, `discount` e `discountNumber`, `category` e
   `hubCategory`, textos (`shortDescription`, `longDescription`, `aboutBrand`), regras (`eligibleCategories`,
   `validity`, `reusable`, `shipping`, `combinable`), `metaTitle` sem mês com `metaTitleMonth: true`,
   `metaDescription` abrindo com "Cupom <Loja>:" em até 155 caracteres, `lastVerified` e `status`. O domínio do
   `officialUrl` e do `offerUrl` entra em `PARTNER_HOSTS` (`src/lib/partnerHosts.ts`), para o link da loja no texto
   dos artigos sair com sponsored; o `test:partner-hosts` barra a loja que ficar fora.
2. **Teste no carrinho** (sem login, sem cadastro, sem finalizar compra): `testedAt` e `testNote` com o produto, o
   total antes e depois e o que somou. Sem teste, a loja entra sem os dois e sem a seção "Como testamos o cupom".
   Teste registrado por outra sessão, em artigo ou no vault, vale.
3. **`stacking`** ("O que acumula com o cupom"): promoções, Pix (a linha entra por padrão, com o percentual só se a
   loja mostra), cashback, outro cupom, frete grátis e retirada, cada linha só com fato lido ou testado.
4. **`paymentPerks`** ("Vantagens além do cupom"): o parcelamento da política de pagamento da loja. Sem
   parcelamento lido, a loja fica sem a seção.
5. **`shipping` e FAQ de frete:** a regra de frete grátis da política da loja, com o mínimo por região e se o valor
   conta antes ou depois do cupom. O FAQ diz que o cupom não dá frete grátis e fecha com essa regra.
6. **FAQs:** o código literal na pergunta, primeira compra e cliente antigo (todo código vale para os dois), formas
   de pagamento, frete, e "Existe cupom <loja> de X%?" só se a busca mostrar site de cupom anunciando mais que o
   nosso. Nenhum código nem site de terceiros; o cupom de boas-vindas da própria loja só entra com decisão do Bruno.
7. **`cartPrint`:** o print do código aplicado no carrinho do teste, sem dado pessoal, pelo fluxo do
   `docs/GUIA-MIDIA-EDITORIAL.md`. Pode ficar para depois: sem o campo, o bloco não aparece.
8. **Marca:** logo e ícone em `public/images/about/partners/`, a marca-d'água em `public/images/logos/watermarks/` e a
   bolinha, todos pelo fluxo de mídia; a marca em `src/lib/aboutPage.ts` (marcas parceiras da `/sobre`). Logo AVIF
   pede `socialImage` em JPG, PNG ou WebP.
9. **Documentação:** a linha da loja na tabela "Ofertas mantidas no contrato atual" (abaixo), em
   `docs/CUPONS-DATAS-RASTREAMENTO.md` e em `docs/FORMA-DE-CONTEUDO-POR-MARCA.md`, e o dossiê em
   `docs/Memoria de Artigos/memreview/01_Parceiros/<Loja>.md`.
10. **Travas:** `scripts/test-coupon-offer-modes.ts` lista as lojas conferidas e as exceções (loja sem tabela, regra
    própria de promoção). Rodar `npm run typecheck`, `npm run test:coupon-offer-modes`,
    `npm run test:coupon-translations`, `npm run build` e `npm run test:build-output`.
11. **Revisão e entrega:** PR com `src/` vai à sessão "Redesenho do site". Deploy só com o GO do Bruno; depois dele,
    IndexNow da página nova, de `/cupons`, do sitemap e do `llms.txt`.

**Entra sozinho com a entrada do passo 1:** a página `/cupons/<loja>` com o JSON-LD em `@graph`, o cartão em
`/cupons`, a bolinha e a aba na home e em `/reviews` (com artigo), o recorte e o dock nos artigos da loja, a busca, o
sitemap e o `llms.txt`.

**Fica à parte:** os artigos (como usar o cupom, primeira compra, "é boa?") são da sessão de artigos, por handoff
com os fatos do dossiê; campanhas com prazo vão em `content/campanhas/` (`docs/CAMPANHAS.md`).

### Leituras em aberto (12/11/2026)

Ficaram sem dado, por leitura que não fechou. Reler na rodada de 01/12/2026:

- **YesStyle, teste do código no site:** em 14/11/2026, em `yesstyle.com/en` (sem login, entrega nos Estados Unidos, em
  dólar), a sacola com um item em promoção mostrava a linha "Coupon or Influencer / Rewards Code", mas o campo só
  aceita código com login. Falta, com a conta do Bruno: o `CECILIA010` num item em promoção e com YS Points (as duas
  linhas que a tabela ainda não tem) e um print do site. O passo a passo da página ainda chama o campo de "Reward
  Code"; no app ele se chama "Influencer / Rewards Code", e o nome no site fica para o mesmo teste.
- **Prints em inglês (14/11/2026, Chrome, sem login):** o carrinho global da Hostinger (`hostinger.com`, em dólar,
  plano Startup de 48 meses com o preço de Black Friday: US$ 383,52 → US$ 306,82 com o `SONAR20`, linha "Coupon
  savings applied" de US$ 76,70) e a busca do `us.shein.com` com o `4CW5Y`, que levou a uma página de seleção ("My
  Picks for You") com preços em dólar. São os prints das páginas dos dez idiomas. Na Hostinger fora do PT, a
  tabela só tem a linha das promoções; parcelas e meios de pagamento do site global não foram lidos.
- **SHEIN, busca do 4CW5Y no app:** o print de `/cupons/shein` é o do site no celular, sem login (o mesmo do artigo
  `codigo-de-indicacao-shein`). Falta o print da busca no aplicativo, que pede a conta do Bruno; quando vier, entra
  com nome novo de arquivo e o `lastVerified` só avança se a página do código for relida no mesmo dia.
- **FAQ de Black Friday:** 29 lojas têm, desde 12/11 (a Rituária desde 17/11, a Adaptogen, a Barbour's e a BOLD desde 18/11, a Pink Cheeks, a Gocase, a Cola e Decora e a Denavita desde 19/11), as perguntas "Tem cupom <Loja> na Black Friday?" e
  "O cupom <Loja> vale na Black Friday?" (Lejour, YesStyle e SHEIN ficaram de fora; a Hostinger tem só a segunda,
  porque pergunta nova no PT pede a mesma nas 10 traduções da loja). São sazonais: na rodada de
  01/12, tirar ou reescrever para o que valer depois da campanha. Skelt e Bagaggio seguem sem teste com campanha
  no ar, e Probiótica, Max Titanium, Mais Mu, Black Skull, Toda Up e Dr. Peanut mandam conferir o carrinho:
  testar na semana da Black Friday e trocar a resposta pelo resultado. O guia `black-friday-<loja>` responde a
  mesma coisa pela pergunta com o código; mudou um, conferir o outro.
- **Parcelamento:** Max Titanium (até 6x sem juros, com as parcelas conforme o valor do produto; no `paymentPerks` desde 05/12), Dr. Peanut ("em até 4x",
  sem dizer se é sem juros), Toda Up, Skelt, Dolce Gusto, Insider, Let's Eat It, I Wanna Sleep, HolyFoods e Magalu.
- **Frete:** I Wanna Sleep (R$ 150 na central de ajuda, R$ 399 na home), Toda Up (faixa de campanha com frete grátis
  em todos os pedidos) e Nestlé Nutre (R$ 200 na home, em campanha). Na Belive, a página de regras de frete põe o RJ
  na faixa de R$ 170 e o FAQ da loja, na de R$ 300; a nossa página segue a de regras.
- **FAQ do percentual:** Black Skull e Toda Up ficaram sem a pergunta, porque a busca de 12/11 não confirmou site de
  cupom anunciando mais que o nosso.
- **Sites que bloqueiam leitura automática** (Dolce Gusto, Nestlé Nutre, Petz e Magalu) abrem no navegador.

### Parceiro internacional

Loja nova só em `src/lib/couponsData.ts` fica só em português, sem erro nenhum. Para a loja sair nos 10 outros idiomas, a
entrada em `COUPON_TRANSLATIONS` é obrigatória.

**Antes, com o Bruno:** se o parceiro é mesmo internacional (entrega fora do Brasil, com o programa valendo para quem
compra de fora) e qual link vale fora do português. Sem essa resposta, a loja entra como as outras, só em português.

1. Cadastrar a loja em `src/lib/couponsData.ts`, como qualquer outra.
2. Acrescentar a entrada em `COUPON_TRANSLATIONS` (`src/lib/couponTranslations.ts`), com o `offerMode` igual ao do PT, os
   textos dos 10 idiomas e, se a loja tiver um diferente do brasileiro, o link internacional em `offerUrl`. Loja com faixas
   (`tiers`) não aceita tradução. Na loja de código, a `CODE_FIELD_POLICY` decide o que herda do PT.
3. Textos: a sessão escreve o português, o Sonnet gera os 10 idiomas e a sessão revisa. Nenhum texto fora do PT cita o
   Brasil; alemão com "du" nas páginas de loja, como o resto delas (Bruno, 15/11/2026; os artigos seguem com "Sie"); francês com espaço sem quebra (NBSP) antes de `:`, `;`, `?` e `%`.
4. Só com a confirmação do Bruno de que a loja corrige o link e o código para a região do visitante, nos links que a
   parceria usa (e de que a oferta vale para quem compra de fora), pôr o slug em `INTERNATIONAL_STORES`
   (`src/lib/storeBanners.ts`). Essa lista libera link de um país só nas campanhas dos 11 idiomas, e ter link internacional
   ou vender fora do Brasil não prova isso. Sem a confirmação, a loja não entra na lista: as páginas dos 10 idiomas saem do
   mesmo jeito, e as campanhas dos 11 idiomas levam um link que valha em todos. Na lista, o `test:coupon-translations` barra
   loja ativa sem página nos 10 idiomas.
5. "O que acumula" e o print fora do PT não entram sozinhos: cada um só sai na página do idioma se a tradução trouxer
   o dado (`stacking` na loja de código, `cartPrint` nas duas). Vale só o que foi visto no site que a página do idioma
   abre (o global, não o brasileiro): as linhas da tabela vêm de teste ou regra lida nesse site, e o print é uma captura
   dele em inglês, sem login e sem concluir compra, em arquivo `-en.webp` (um só para os dez idiomas, com o alt de cada
   um; na loja de link, também a legenda própria). Se a loja tem o artigo do passo a passo nos 11 idiomas, pôr o print
   também no artigo e o `article` de cada idioma na tradução, para a página ganhar o link. Os vídeos seguem a mesma regra: a seção sai no idioma
   se a tradução trouxer `videos`, com o título no idioma; os do PT não passam. "Vantagens além do cupom" e "Por que o
   cupom não funcionou?" seguem só em português. Registrar no dossiê a data, o site, a moeda e
   as condições de cada evidência.
6. Rodar `npm run typecheck`, `npm run test:coupon-translations`, `npm run test:locale-home` e o `npm run build`.

**Entra sozinho com a entrada do passo 2:** as páginas `/<idioma>/coupons/<loja>` com hreflang, o cartão no hub
`/<idioma>/coupons`, a bolinha e a aba na home de cada idioma, o nome da loja no FAQ, a busca de cada idioma, o sitemap, o
`llms.txt` e a conferência do host do link novo.

**Fica à parte:**

- Artigos: a bolinha da loja mostra o aviso de loja sem artigo até existir artigo traduzido. Cada família precisa das 11
  versões (`test:review-i18n`). A pauta vai à sessão de artigos, com a tradução já pedida.
- Campanhas: `content/campanhas/` leva só o português ou os 11 idiomas (`docs/CAMPANHAS.md`).
- As perguntas fixas do FAQ dos idiomas e os destaques do hub são escolha editorial: a loja nova não muda nenhum deles.

## 3. YesStyle: fonte factual e campanhas curtas

Fonte factual: `data/coupons/yesstyle.json`  
Adapter tipado e getters: `src/lib/yesstyleCoupons.ts`  
Textos das 11 páginas: `src/components/coupons/yesstyleCopy.ts`

O CECILIA010 é **código de recompensa**, não cupom: vai no campo Reward Code e soma com os
cupons da própria YesStyle (MIDS26 e afins), que vão no campo Coupon Code, vencem e seguem a
política da loja. Nenhum texto pode chamá-lo de cupom nem falar em usá-lo "com outros cupons";
o `npm run test:build-output` falha se isso aparecer numa das páginas da YesStyle.

O código de recompensa e os cupons promocionais têm ciclos diferentes. **Os cupons da YesStyle
trocam a cada 3 dias, mais ou menos** (FINDS26, MIDS26, 1010VIBES, FALL26, COOL26, SIMPLE26 e
BASIC26VIP só em outubro de 2026), então não cabem na rotina mensal: o cupom novo aparece na faixa
roxa do topo de yesstyle.com, e a troca entra no JSON no dia em que o anterior vence, antes das 23h
de Brasília (ver abaixo). Por isso os títulos e descrições das 11 páginas falam dos "cupons ativos"
sem citar código nem mês; o mês e o código ficam só na lista, que sai do JSON. O CECILIA010 segue a
rotina mensal: os percentuais (5% na primeira compra e 2% nas seguintes) estão na página
`yesstyle.com/en/influencers.html` ("How much commission can I earn?"), conferida em 24/10/2026.

Em cada item, revisar:

- `status`: `active`, `scheduled` ou `expired`;
- `startsAt`, `expiresAt` e `recheckBy`, quando existirem;
- `verifiedAt` com a data real;
- `officialSourceUrl`, `affiliateUrl` e `regions`;
- no código de recompensa, os percentuais para cliente novo e recorrente;
- nos cupons, `discount` e `membersOnly`.

Os cupons guardam as condições em campos, e cada página as escreve no próprio idioma:

| Campo | Valores |
|---|---|
| `regions` | `["GLOBAL"]` ou códigos de país de 2 letras, como `["US"]`; `GLOBAL` não se mistura com países. Com mais de um cupom ativo, a página lista primeiro os `GLOBAL` e cita o primeiro deles no passo a passo |
| `discount` | `percentage` (sem valor mínimo), `tiers` (valor mínimo por faixa), `fixed` ou `shipping` |
| `membersOnly` | `true` quando o cupom só vale com login na conta, não na compra como visitante |

Cupom com valor mínimo vai em `tiers`, mesmo com uma faixa só: moeda e faixas em ordem
crescente de valor e de desconto. Modelo, com o MIDS26 de outubro de 2026:

```json
{
  "id": "mids26-promo",
  "code": "MIDS26",
  "type": "coupon",
  "discount": {
    "kind": "tiers",
    "currency": "USD",
    "tiers": [
      { "minSpend": 79, "percent": 8 },
      { "minSpend": 149, "percent": 10 },
      { "minSpend": 199, "percent": 15 }
    ]
  },
  "startsAt": "2026-10-05",
  "expiresAt": "2026-10-08",
  "verifiedAt": "2026-10-05",
  "officialSourceUrl": "https://www.yesstyle.com/en/",
  "affiliateUrl": "https://ystyle.co/rQYQv",
  "membersOnly": true,
  "status": "active",
  "regions": ["GLOBAL"]
}
```

As regras que valem para todos os cupons (quem pode usar, combinação, prazo e frete) não ficam
no JSON: estão em `policyRules`, nos 11 idiomas de `yesstyleCopy.ts`. Se a política da YesStyle
mudar, atualize os 11.

A página em português tem ainda a tabela "O que acumula na YesStyle" (`stacking`) e o print do código aplicado
(`cartPrint`), no PT de `yesstyleCopy.ts`. As quatro linhas da tabela saem dos termos dos cupons da loja (relidos em
14/11/2026 em `help/section.html/hsi.2865`): o cupom vale junto com preços em promoção, Rewards Codes e YS Points, e
é um por pedido. Na rodada mensal, reler os termos do cupom em vigor e acertar a tabela se mudarem. O print é o do
app, de 28/10/2026 (Android, conta em inglês, entrega nos Estados Unidos, em dólar).

O `npm run validate:yesstyle` confere o JSON e roda em todo `npm run build`; o
`npm run test:yesstyle-data` testa o próprio validador. O validador recusa campo desconhecido,
faixa fora de ordem e cupom ativo sem `startsAt` e `expiresAt`, e exige exatamente um código de
recompensa ativo.

Depois do prazo, uma promoção não pode continuar `active`, e o validador para a build quando
isso acontece. A YesStyle conta o prazo no horário GMT e, desde o WITCH15, vira às 02:00 GMT. O validador segue essa
virada (`yesStyleToday`): no dia do `expiresAt`, a build passa a falhar às 23h de Brasília. O reward code permanente não
deve herdar a data de uma promoção curta só para aparentar nova verificação; o helper usa a
maior data das ofertas ativas, portanto o status incorreto também contamina metadata e sitemap
dos hubs YesStyle.

A mesma data entra no texto dos artigos da YesStyle nos 11 idiomas ("a lista foi conferida em…"): o
`node scripts/content/build-index.mjs` troca o `{yesstyle:verifiedAt}` por ela. Cupom novo muda essa
data, então o PR do cupom leva o `src/lib/generated/content-index.ts` regenerado; sem ele, o
`npm run deploy:prepare` para com "mudanças locais" depois do build (foi o caso do YESREADY26, #479 e #480).

Os cupons da YesStyle não são banners. As campanhas da loja nos artigos, como a Black Friday,
seguem o `docs/CAMPANHAS.md`.

Ao alterar essa fonte, conferir a página PT e os dez hubs internacionais (`/en`, `/es`, `/fr`,
`/de`, `/it`, `/ko`, `/ja`, `/zh-hant`, `/zh-hans` e `/ar`). Traduções não podem inventar regras
diferentes da fonte factual.

**Frete e prazo nos artigos.** As famílias `yesstyle-trust` e `yesstyle-reward-code` citam o
frete grátis e o prazo dos países de cada idioma, tirados da tabela
`https://www.yesstyle.com/en/shipping-rates-delivery/help/section.html/hsi.732` (os dados ficam
no HTML da página; não use o seletor de destino). Todo mês, conferir a linha "This Shipping Rate
table is effective starting …": se a data mudou, comparar os países abaixo e atualizar os
11 idiomas das duas famílias e o `updatedAt`.

| Idioma | Países citados |
|---|---|
| en | EUA, Reino Unido, Canadá, Austrália |
| es | Espanha, México, Colômbia, Chile, Peru, Argentina |
| fr | França, Bélgica, Suíça, Canadá |
| de | Alemanha, Áustria, Suíça |
| it | Itália |
| ja, ko | Japão; Coreia |
| zh-hant, zh-hans | Taiwan e Hong Kong; Singapura e Malásia |

O Brasil não está na tabela (pausa de 03/07/2026; os envios voltaram em setembro, pedido do
Bruno). Os artigos em PT mandam conferir frete, mínimo e prazo no checkout. Só entra número para
o Brasil com a tela do checkout ou quando o Brasil aparecer na tabela.

---

## 4. Artigos de marca parceira

Diretório: `content/reviews/*.json`

Antes de editar ou criar artigo, ler:

1. `docs/CONTRATO-ARTIGO-AFILIADO.md` — campos, link rastreado, FAQ e divulgação;
2. `docs/FORMA-DE-CONTEUDO-POR-MARCA.md` — qual forma de conteúdo cabe a cada marca.

### Cobertura que deve ser redescoberta em todo ciclo

Não use uma lista antiga de arquivos como fonte de verdade. Antes de atualizar o mês,
reconte os JSONs por `affiliate`, procure o código e as frases de data em todo o acervo e
liste novamente as rotas de cupom. Artigo novo pode repetir a oferta sem ter sido incluído
neste documento.

Retrato conferido em 24/10/2026:

- 383 artigos com `affiliate` (os números somam as 10 versões das famílias traduzidas): 90 YesStyle,
  80 Hostinger, 40 SHEIN, 25 Dolce Gusto, 21 Nestlé Nutre, 18 DAMIE, 16 I Wanna Sleep, 10 Black Skull,
  10 Cléa Store, 10 Insider, 9 Let's Eat It, 8 Belive, 7 Skelt, 7 Max Titanium, 6 Dr. Peanut,
  6 Lejour, 6 Mais Mu, 6 Probiótica, 5 Bagaggio e 3 Magalu. Contagem: o script de `affiliate` por
  JSON em `content/reviews` (ver seção 9);
- 10 hubs YesStyle: `/cupons/yesstyle` e nove rotas internacionais em `/en`, `/es`, `/fr`,
  `/de`, `/it`, `/ja`, `/ko`, `/zh-hans` e `/zh-hant`; SHEIN e Hostinger também têm páginas nos
  9 idiomas, por `couponTranslations.ts`;
- `/cupons`, as páginas dedicadas de DAMIE e Dolce Gusto e a rota genérica
  `/cupons/[brand]` também consomem a fonte compartilhada;
- três artigos repetem mês ou data de confirmação e exigem alinhamento quando a condição
  mudar: `cupom-ceci-nescafe-dolce-gusto-como-usar.json`,
  `cupom-magalu-em-casa-com-cecilia.json` e
  `dolce-gusto-vs-nespresso-vs-3-coracoes.json`.

As quantidades acima são um retrato, não um limite. Se a auditoria encontrar arquivo novo,
atualize este retrato e verifique se ele repete código, percentual, elegibilidade, mês ou data.

No ciclo mensal:

- localizar menções ao mês anterior, “última verificação”, preço e prazo promocional;
- atualizar somente afirmações que foram reconferidas;
- preservar `publishedAt` e `publishedAtISO` como datas originais;
- alterar `updatedAt` apenas quando houver revisão editorial real do artigo;
- preservar a divulgação de parceria em `editorialNote`;
- manter relativos os links para a página da loja, para que passem por
  `TrackedCouponPageLink`: `/cupons/<marca>` em português e `/<locale>/coupons/<marca>` nas
  traduções;
- não editar `src/lib/generated/content-index.ts`: ele é gerado pelo processo de conteúdo.

Os JSONs e `_manifest.json` são a fonte editorial do site. Se a revisão passar pela Central,
respeitar a janela de publicação e o `sourceHash`; não fazer uma edição local concorrente que
possa ser sobrescrita pela próxima sincronização.

### Regra de ownership

`/cupons/<marca>` é dona da intenção transacional. Artigos ficam com instrução, avaliação,
comparação, reputação e utilidade. Se um artigo disputar “cupom <marca>”, use `seoTitle` para
recuar apenas o title da SERP quando a página de cupom estiver competitiva, conforme
`docs/HANDOFF-CUPONS-FASE-1A.md`.

Damie: o subdomínio vence a consulta comercial e o menu linka para ele. Desde 08/10/2026
(decisão do Bruno), artigos e a vitrine da home também linkam `/cupons/damie`, como as outras
lojas: a página tem tráfego e é usada pelo Google nas respostas de IA.

### Antes de publicar artigo novo

Confirmar no JSON:

- `coupon` com o código correto;
- `affiliate` com o **slug do cupom**;
- `editorialNote` com a relação comercial;
- FAQ com a pergunta literal sobre o código, quando pertinente;
- link interno relativo e editorialmente justificado para a página da loja no idioma do
  artigo;
- `isNew: true` só na versão em português;
- artigo da YesStyle ou da SHEIN: as 11 versões da família, pelo contrato da seção 3 do Job 4
  do vault (`docs/Memoria de Artigos/memreview/00_Sistema/JOBS/Job-4-Conformacao-JSON.md`).

Não incluir `MAUAD` (Let's Eat It) nos termos de `HighlightCoupon` nem de
`ReviewSectionContent`: é o sobrenome da Cecília. O destaque diferencia maiúsculas, então
"Mauad" não seria afetado, mas qualquer assinatura ou título com o nome em caixa alta passaria
a ser marcado como cupom.

Desde 07/10/2026 os artigos da Insider citam os 15% do `EMCASACOMCECILIA`, por decisão do
Bruno, embora o FAQ do programa peça o contrário. Se a parceria acabar, trocar o cupom pelos links
de afiliado de marketplace. As regras do programa estão no dossiê `01_Parceiros/Insider.md`.

Até 10/2026 a loja Nestlé Nutre tinha o slug `nutren`, e dois artigos usavam
`affiliate: "nestle-nutre"`. A loja passou a `nestle-nutre` (`/cupons/nutren` redireciona), os
artigos acompanharam, e o `validate:content` barra `affiliate` que não seja o slug de uma loja.

---

## 5. Promoções e conteúdo sazonal

Campanha com prazo não entra na rotina mensal comum: ela precisa de uma revisão no dia do
término.

| Conteúdo ou fonte | Gatilho | Ação |
|---|---|---|
| promoções em `data/coupons/yesstyle.json` | `expiresAt` | Marcar como expirada ou substituir somente com nova fonte oficial. |
| `referral` e `campaigns` da SHEIN | mudança de link, código ou público | Revalidar cada destino e atualizar `verifiedAt`. |
| `promocao-dolce-gusto-caixas-mini-me-gratis.json` | quantidade de caixas ou fim da ação | Atualizar o número real; se encerrada, remover urgência e explicar o estado. |
| cupons Magalu | mudança de faixa ou valor mínimo | Testar todas as faixas e repetir a mudança no artigo comercial. |
| artigos com ano no title/slug | virada de ano ou nova edição | Não trocar ano mecanicamente; revisar a informação e decidir entre atualizar ou criar edição. |

Se uma promoção acabar, não basta remover o banner: title, description, FAQ, links, imagens,
schema e status também precisam deixar de prometer a condição.

---

## 6. Dados externos que envelhecem

Esses dados não viram no dia 1. Eles mantêm a data original até uma consulta real e devem ser
revistos quando a conclusão puder ter mudado ou, no mínimo, trimestralmente.

| Dado | Onde aparece | Consulta registrada |
|---|---|---|
| Reclame Aqui da DAMIE | `damie-reclame-aqui-o-que-os-dados-mostram.json` | junho/2026 |
| Garantia da poltrona DAMIE | `poltrona-damie-e-boa.json` | 21/07/2026 |
| Reclame Aqui do Magalu e registros da Magazine Você | `magazine-voce-e-confiavel.json` | 16/07/2026 |
| Reclame Aqui da I Wanna Sleep, loja online e físicas | `i-wanna-sleep-reclame-aqui-nota-reputacao.json` | agosto/2026 |
| Política Sleeptest | `sleeptest-i-wanna-sleep-como-funciona.json` | 30/07/2026 |
| Envio ao Brasil e Remessa Conforme da YesStyle | `yesstyle-e-confiavel.json` | julho–agosto/2026 |
| Preços das cápsulas Starbucks Dolce Gusto | `starbucks-dolce-gusto-capsulas-guia.json` | 30/07/2026 |
| Catálogo e preços de referência Nestlé Nutre | `nestle-nutre-produtos-para-que-servem.json` | agosto/2026 |
| Reclame Aqui Sofá na Caixa e DAMIE | `sofa-na-caixa-crise-reclamacoes-procon-sp.json` | agosto/2026 |

Ao reconferir, atualizar número, data e conclusão. Uma variação material pode invalidar o
veredito; trocar apenas a nota preserva uma conclusão possivelmente falsa. Manter atribuição e
separar claramente dado da marca, dado de plataforma pública e experiência da Cecília.

### Trustpilot: rotina mensal

A reputação da YesStyle é acompanhada pelo Trustpilot, não pelo Reclame Aqui: a loja não tem artigo
da série Reclame Aqui e não entra no grupo mensal dele (decisão do Bruno, 25/11/2026).

| Loja | Família (`translationKey`) | Artigo em PT | Versões | Última leitura |
|---|---|---|---|---|
| YesStyle | `yesstyle-reputation` | `yesstyle-trustpilot-nota-reclamacoes.json` | 11 | 23/11/2026: 4,4 com 105.442 avaliações (#1385) |

Em cada rodada:

1. Reler na página da loja no Trustpilot a nota, o total de avaliações, a distribuição por estrelas,
   o total dos últimos 12 meses e a data da leitura: os cinco aparecem no texto.
2. Atualizar as 11 versões juntas, no mesmo PR. O `test:review-i18n` só confere que as 11 existem:
   a igualdade dos números entre elas é conferida à mão, com um `rg` de cada número novo nos 11
   arquivos antes do PR. Fora do PT são `yesstyle-trustpilot-reviews` (en, ja, ko, zh-hans, zh-hant, ar),
   `yesstyle-opiniones-trustpilot` (es), `yesstyle-avis-trustpilot` (fr),
   `yesstyle-recensioni-trustpilot` (it) e `yesstyle-trustpilot-bewertungen` (de).
3. Se a nota mudou a ponto de mexer na conclusão, rever o veredito e a resposta rápida, não só o
   número.
4. Avançar a "Última leitura" da tabela acima.

SHEIN, Hostinger e Starlink também têm família do Trustpilot nos 11 idiomas, mas ainda não estão
nesta rotina: seguem a regra trimestral desta seção até o Bruno decidir. SHEIN e Hostinger têm artigo
da série Reclame Aqui (`shein-reclame-aqui-nota-reputacao.json` e
`hostinger-reclame-aqui-nota-reputacao.json`) e podem entrar no grupo mensal dele.

---

## 7. Vídeos

Vídeo não recebe data nova na virada do mês. `uploadDate`, título, descrição e duração devem
reproduzir o vídeo publicado.

Para vídeo novo ou revisão de metadata, seguir `docs/GUIA-EDITORIAL-VIDEOS.md`:

1. classificar como `primary`, `secondary` ou `decorative`;
2. registrar metadados reais em `src/lib/video-metadata.js`;
3. criar a definição em `src/lib/video-pages.js`, quando houver página de exibição;
4. manter um player visível para cada `VideoObject`;
5. executar `npm run validate:video`.

Vídeo é capacidade editorial, não garantia de resultado rico. Nunca mudar o schema para uma
formulação que diverge do título ou da descrição publicados no YouTube.

---

## 8. `llms.txt` e sitemap

Neste projeto os dois são gerados; não existe lista manual equivalente à do Damie.

- `src/app/(pt)/llms.txt/route.ts` usa uma seleção de receitas, as 20 reviews PT mais recentes
  (na ordem da vitrine: data e, no mesmo dia, o id maior), uma seção por idioma com os 10
  artigos mais novos dele (na ordem de `/<locale>/reviews`), vídeos e cupons ativos;
- `src/app/sitemap.ts` usa as mesmas fontes e propaga `lastVerified` dos cupons para
  `<lastmod>`;
- o sitemap é a descoberta completa; `llms.txt` é uma seleção editorial, não um espelho dele;
- reviews ocultas em listagens ficam fora dos dois;
- os hubs internacionais YesStyle usam a data factual mais recente da marca.

Consequência: não editar um arquivo gerado para corrigir cobertura. Corrija o dado de origem,
o status de publicação ou o agregador. Depois do build/deploy, confira `/llms.txt` e
`/sitemap.xml`.

---

## 9. Comandos de auditoria

### Antes de editar

Troque os termos pelo mês que está saindo:

```powershell
rg -n -i "julho|2026-07|última verificação|verificado em|testado em|válido até" src content
```

Listar as datas de teste e de conferência das lojas (o mês do título vem do calendário desde 11/11/2026):

```powershell
rg -n "testedAt|lastVerified|metaTitleMonth" src/lib/couponsData.ts
```

Listar as datas das ofertas principais:

```powershell
rg -n "lastVerified|verifiedAt|startsAt|expiresAt|recheckBy" src/lib/couponsData.ts data/coupons/yesstyle.json
```

Localizar claims externos datados:

```powershell
rg -n -i "consultado|consultada|verificado|preço|reclame aqui|garantia|suspenso|suspensos" content/reviews
```

Auditar artigos afiliados e detectar slug divergente:

```powershell
rg -n '"(affiliate|coupon|editorialNote)"' content/reviews --glob '*.json'
```

Localizar textos mensais e listar todas as rotas de cupom, inclusive as internacionais:

```powershell
rg -n -i "setembro 2026|2026-09-01|última verificação|confirmado para" src content
rg --files src/app | rg "(coupons|cupons).*(page|route)\.(js|jsx|ts|tsx)$"
```

### Depois de editar

O mês antigo só deve permanecer em datas históricas, consultas externas ainda não repetidas e
conteúdo que descreve legitimamente um período passado:

```powershell
rg -n -i "cupom .* julho 2026|atualizado em julho|testado em julho|última verificação foi.*julho" src content
```

Não faça substituição global de meses ou datas ISO. `publishedAtISO`, `uploadDate`, fontes,
históricos e datas de consulta são evidência, não texto de vitrine.

---

## 10. Validação local

Rode `typecheck` antes do build para receber os erros de uma vez:

```powershell
npm run lint
npm run typecheck
npm run validate:content
npm run validate:video
npm run test:internal-links
npm run test:coupon-offer-modes
npm run test:analytics-gate
npm run build
npm run test:html-lang
```

O `build` repete parte dos validadores, mas não substitui o gate completo acima.

Depois do deploy, conferir:

- `/cupons` e cada `/cupons/<marca>` alterada;
- artigos comerciais e de reputação alterados;
- páginas localizadas da YesStyle, se a fonte factual mudou;
- `/sitemap.xml` e `/llms.txt`;
- checkout ou destino externo em janela anônima e no celular.

---

## 11. Medição mensal

### Fonte operacional

Usar somente o **export direto do Search Console** para diagnóstico de busca. Nunca usar o
export do GA4 como substituto: ele já produziu uma conclusão falsa sobre a demanda Damie.

Agrupar por marca e intenção, registrando:

- impressões;
- posição média ponderada por impressão;
- URL exibida;
- consulta comercial, confiança ou utilidade.

Na página de cupom, posição + impressão com o código legível são o KPI. CTR e `coupon_copy`
não medem sucesso porque a conversão pode acontecer na SERP. Em artigo de utilidade, onde o
código está no corpo, o clique volta a ter valor para entregar o código.

### GA4 como diagnóstico

Usar eventos apenas para comparar caminhos internos e detectar falhas:

- `coupon_page_click` — artigo para página de cupom;
- `coupon_store_click` — saída para loja;
- `coupon_copy` — interação, não venda nem KPI;
- eventos só entram nos hosts permitidos pelo gate de analytics.

Se um CTA ou caminho novo for criado, ele deve usar os componentes rastreados existentes. Não
criar um segundo renderizador de link.

### Verdade econômica

O painel de afiliado é a única fonte de venda e comissão. Cruzar, quando disponível:

1. posição e impressões do Search Console;
2. caminhos relativos do GA4;
3. pedidos e comissão no painel de cada parceiro.

YesStyle é a exceção econômica conhecida: clicar no link de influenciador pode dobrar a
comissão, embora o código visível continue garantindo a comissão base. Nunca esconder o código
para forçar o clique.

---

## 12. Checklist de fechamento

- [ ] Cada oferta foi testada ou recebeu confirmação oficial.
- [ ] Datas registram o dia real da verificação.
- [ ] Campanhas vencidas foram expiradas ou removidas da vitrine.
- [ ] Titles, descriptions, FAQs e artigos repetem a mesma regra.
- [ ] Datas originais de publicação e vídeo foram preservadas.
- [ ] Dados externos antigos mantêm a data antiga quando não foram reconsultados.
- [ ] Artigos novos obedecem ao contrato de afiliado e à forma da marca.
- [ ] Só os artigos do mês corrente têm o chip “novo” (`isNew: true`).
- [ ] Kopenhagen continua sem links enquanto pausada.
- [ ] Damie continua fora da campanha comercial do domínio principal.
- [ ] Validações e build passaram.
- [ ] Sitemap, `llms.txt` e páginas alteradas foram conferidos após a publicação.
- [ ] Relatório mensal usa Search Console direto e painel de afiliado.

Se uma oferta não puder ser confirmada, a ação segura é manter a última data verdadeira e
reduzir a promessa — ou pausar a oferta. Nunca avançar a data para preencher o checklist.

---

## 13. Cadência de publicação entre marcas

O site não lança artigos em lote — nem vários no mesmo dia, nem vários dias seguidos da mesma
marca — diferente do padrão observado na concorrente viroutendencia.com, que publica dezenas
de artigos em poucos dias. A produção aqui é deliberadamente alternada entre os clusters de
marca parceira (DAMIE, Nestlé Nutre, I Wanna Sleep, Nescafé Dolce Gusto e demais), para não
concentrar toda a atenção editorial numa marca só de uma vez.

**Regra:** depois de publicar um artigo de uma marca, o próximo artigo publicado deve ser de
uma marca diferente. Não empilhar dois ou mais artigos seguidos do mesmo parceiro.

### Fila atual (atualizar a cada publicação)

- **Próxima marca:** I Wanna Sleep
- **Depois:** Nescafé Dolce Gusto
- **Registrado em:** 2026-09-04, após publicar em sequência o artigo da Eames (DAMIE, 02/09) e
  o hub de cafeteiras Dolce Gusto vs Nespresso vs 3 Corações (Dolce Gusto, 01/09).

Ao publicar o próximo artigo, mover o ponteiro para a marca seguinte e atualizar a data aqui.
Não é uma ordem fixa de rodízio mecânico marca-a-marca — é um lembrete para não deixar uma
marca dominando o fluxo de publicação por vários dias seguidos.
