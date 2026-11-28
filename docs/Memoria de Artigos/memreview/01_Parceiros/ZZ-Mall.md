# ZZ Mall

Loja online das marcas do grupo da Arezzo (Arezzo, Schutz, Anacapri, Vans, Vicenza). Parceria pelo programa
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

- Destaque "Até 20% OFF" enquanto durar a Black Friday (Bruno, 28/11/2026); depois, voltar a 10% (`discount`, `discountNumber`, título, descrição, abertura, FAQ do desconto, destaque do mês e a linha da trava em `scripts/test-coupon-offer-modes.ts`).
- Vale para clientes novos e antigos, sem diferença de percentual (Bruno, 28/11/2026).

## Pendências

- Reteste depois da campanha: percentual e produto remarcado; trocar o print.
- Artigos (como usar, primeira compra, "é boa?"): sessão de artigos, por handoff.
