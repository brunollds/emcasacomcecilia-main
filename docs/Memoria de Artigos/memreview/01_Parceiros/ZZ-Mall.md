# ZZ Mall

Loja online das marcas operadas pela Azzas 2154 (marcas próprias como Arezzo, Schutz, Anacapri e Vicenza, além da Vans distribuída no Brasil). Parceria pelo programa
ZZInflu, aprovada em 28/11/2026.

## Parceria

- **Código:** `ZZCUPOM43177`. A mensagem de aprovação diz: 10% OFF em produtos não remarcados.
- **Link:** `https://zzmall.com.br/?influ=zzcecilia&utm_source=flipnet&utm_content=zzcecilia`, como veio. Não abrir em
  teste; testar no site sem os parâmetros.
- **Página:** `/cupons/zz-mall`.
- **Códigos da própria loja** (boas-vindas, campanha, app): existem e aparecem no site e nos agregadores. Não citar.

## Teste de 28/11/2026 (Black Friday)

Caminho do cliente, sem login: produto → tamanho → "Adicionar à sacola" → `/cart` → "Possui voucher?" → Aplicar.
Parei antes de "Concluir compra".

| Sacola | Antes | Depois | Desconto |
|---|---|---|---|
| Sandália Arezzo Tamanco Thong Monique, sem remarcação | R$ 199,90 | R$ 169,92 | 15% |
| A sandália + Bolsa Schutz Tote Mini Riley (de R$ 1.490 por R$ 745) | R$ 199,90 e R$ 745,00 | R$ 159,92 e R$ 596,00 | 20% em cada |
| Só a bolsa remarcada | R$ 745,00 | R$ 633,25 | 15% |

- A sacola mostra "Voucher aplicado: ZZCUPOM43177", a linha "Desconto Influ - ZZ'Mall" e, em cada peça, o aviso
  "Você ganhou 15% off com o meu cupom" (20% com duas peças).
- O percentual acompanhou a campanha de Black Friday do site (15% com um item, 20% com dois ou mais, em todo o site).
  **Fora da campanha, a regra é 10% em produto sem remarcação:** retestar na rodada de dezembro, num produto de preço
  cheio e num remarcado, e ajustar a página (soma com promoções, pergunta do desconto e nota do teste).
- Não testado: cliente antigo, aplicativo, dois vouchers no mesmo pedido, cashback do ZZPay junto com o código.

## Políticas lidas (28/11/2026)

- **Frete:** faixa do site: grátis nas compras acima de R$ 399,99. Abaixo disso, pelo CEP na sacola. Não li se o
  mínimo conta antes ou depois do voucher.
- **Pagamento:** cartão (Visa, Mastercard, Diners, American Express, Hipercard, Elo) e Pix. A faixa do site e a sacola
  mostram até 10x sem juros; a central de ajuda ainda fala em 6x. Parcela mínima de R$ 60 (bate com as sacolas do
  teste).
- **Trocas:** aviso de 25/11/2026 na central: troca só por defeito, em até 90 dias; por desistência ou numeração,
  devolução em até 7 dias corridos, com reembolso ou crédito na loja.
- **Voucher:** a central diz que voucher não vale em produto remarcado.

## Concorrência (28/11/2026)

Títulos dos agregadores e de outro criador com código ZZInflu: todos destacam o percentual e o mês; a restrição de
produto remarcado não vai ao título, no máximo em asterisco no cartão. Os agregadores anunciam códigos da própria
loja de 10% a 20%.

## Mídia da Marca

| Arquivo | Origem | Ajuste |
|---|---|---|
| `about/partners/zz-mall.png`, `logos/bolinhas/zz-mall.png`, `logos/watermarks/zz-mall.webp` | `https://www.zzmall.com.br/images/zzmall/logo.svg`, lido em 28/11/2026 | Letreiro branco sobre preto (256 × 256); bolinha com o ZZ' recortado do letreiro, branco, 512 × 512 transparente, disco preto; marca-d'água do letreiro em grafite |
| `reviews/zz-mall/cupom-zz-mall-sacola-com-voucher.webp` | Print da sacola do teste de 28/11/2026, sem login | Recorte da sacola; mostra os 15% da Black Friday: trocar quando o percentual mudar |

## Página

- Destaque "Até 15% OFF" desde 01/12/2026, pelo reteste da sacola sem login: 15% em cada uma de três bolsas Arezzo (R$ 489,90 por R$ 416,42; R$ 599,90 por R$ 509,92; tiracolo remarcada de R$ 1.179,90 para R$ 819,90, por R$ 696,92), com a mensagem "Você ganhou 15% off com o meu cupom". O degrau de 20% com duas peças, da Black Friday, não apareceu mais. Na Black Friday o destaque foi "Até 20% OFF" (Bruno, 28/11/2026). Se o percentual mudar, ajustar (`discount`, `discountNumber`, título, descrição, abertura, FAQ do desconto, destaque do mês e a linha da trava em `scripts/test-coupon-offer-modes.ts`).
- Vale para clientes novos e antigos, sem diferença de percentual (Bruno, 28/11/2026).

## Reforço de 30/11/2026 ([[zz-mall-reforco-fatos-3011]])

- **Marcas e voucher (`/zzinflus` e sacola `/cart`):** em `zzmall.com.br/zzinflus`, a loja informa que diversas marcas parceiras oferecem desconto pelo voucher e que a lista pode variar. No teste de `30/11` (campanha de Black Friday ainda ativa, sem data geral de fim publicada; contador regressivo apenas no bloco `"Bolsas com 50% OFF"` e faixa de `10% de cashback` até `30/11`), o `ZZCUPOM43177` entrou em `Arezzo`, `Vans` e `Vicenza` (com degrau maior em duas peças elegíveis), mas não deu desconto nas peças sem remarcação testadas de `Anacapri` e `Hering` (`Reserva` ficou sem teste válido porque os itens exibiram indisponibilidade ao entrar na sacola).
- **Menu de marcas (`/marcas`):** exibiu apenas marcas operadas pela Azzas 2154 (marcas próprias como `Alexandre Birman`, `Anacapri`, `Arezzo`, `Brizza`, `Hering` e subdivisões, `Reserva`, `Schutz` e `Vicenza`, mais a `Vans` distribuída pelo grupo no Brasil), embora o RI mencione `Vivara` e `LIVE!`.
- **Entrega na sacola:** peça `"Vendido e entregue por Hering"` gerou entrega e frete separados (`Entrega 1 de 2`, `R$ 12,99` mesmo em sacola de `R$ 1.315,89`), enquanto `Vans` (`Vendido e entregue por Vans` na ficha) saiu agrupada na mesma entrega (`Entrega 2 de 2`) de `Vicenza` e `Anacapri`. Nos artigos, retirou-se a promessa geral de `R$ 399,99` (que não aparecia na home em `30/11`), orientando a calcular pelo CEP na sacola; confirmar em `01/12` (com CEP fora da capital) se há piso fora da campanha.
- **ZZPay (central `atendimento.zzmall.com.br`):** taxa base de 8% (podendo variar em campanhas) sobre o valor pago depois dos vouchers e sem o frete, validade de 90 dias corridos e resgate limitado a 20% do valor total do pedido em produto sem remarcação das marcas participantes (`Arezzo, Brizza, Schutz, Alexandre Birman, Anacapri, Vans e Vicenza`), salvo exceções como vouchers promocionais que não permitam cashback (não testado com o `ZZCUPOM43177`).

## Pendências

- Reteste depois da campanha (`01/12`): percentual, produto remarcado, elegibilidade por marca (`Vans`, `Vicenza`, `Anacapri`, `Hering` e `Brizza`), piso de frete de `R$ 399,99` fora da capital, ajustes em `/cupons/zz-mall` e troca do print.
- Artigos iniciais (`ZM1–ZM5`): publicados em `28/11/2026` e reforçados em `30/11/2026`.
