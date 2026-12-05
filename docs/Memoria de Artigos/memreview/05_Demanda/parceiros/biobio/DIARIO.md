# Diário — BioBio

## 2026-11-27 · Rodada enxuta de reforço (seção 2.3 do `PROGRAMA.md`)

- **Papéis:** coleta, Frente A e briefings pela sessão Gemini. Revisão em duas passadas: primeiro o diagnóstico (Claude e
  ChatGPT, consolidados pela coordenação e repassados pelo Bruno ao Gemini), depois o PR `#1533` (Claude). O Bruno repassou as
  duas revisões ("Sim, repasso").
- **Coletas (`1-bruto/20261127-1435-reforco-enxuto/FONTE.md`, das 14:34 às 19:23):**
  1. Search Console com o mesmo conjunto de páginas (`&page=*biobio`) com e sem `&query=*biobio`: 126 impressões, 14 com a
     marca junta, 108 em consultas omitidas; parte das consultas escreve "bio bio" separado. Inspeção de 5 URLs e Bing (sem
     impressões nem citações em *AI Performance* até 25/11).
  2. Autocompletar (26 consultas) e Google Trends com a âncora fixa `pink cheeks`. O único duelo literal foi `biobio ou ollie`,
     nos dois sentidos.
  3. Vitrine "Mais Vendidos", Termos de Serviço e página de cashback, fichas do BBS e do pó, fichas dos protetores faciais da
     Ollie e duas simulações no `seguro.biobio.com.br`, paradas antes da identificação.
- **Bloqueios respeitados:** a Biblioteca de Anúncios da Meta devolveu `1675004: Rate limit exceeded` (parada sem nova
  tentativa). O checkout pede nome, e-mail e CPF antes de calcular o frete, por isso a base do piso de R$ 279 segue sem
  conferir.
- **O que o carrinho respondeu:**
  - Trio Essencial: R$ 269,70 para R$ 242,73 com o código, com o cashback mantido.
  - Na Dupla Make Prática, o BBS Amora inverteu a conta: avulsos R$ 169,84 contra o kit a R$ 184,90.
  - Os Termos remetem à página de cashback (45 dias, saldo com cupom): a divergência de 30 dias saiu.
- **O que a revisão do `#1533` mudou antes do merge:**
  - `title`, `seoTitle` e `metaDescription` do guia de Black Friday ficaram sem o percentual, que vencia antes do deploy.
  - A campanha passou ao passado na Resposta rápida e no FAQ.
  - Entrou o `leituras.txt` com duas capturas do checkout.
  - Saíram a contagem de cores e o "Bio Bio" escrito para o buscador.
- **Saídas:** `#1533` (Frente A e briefings, merge às 22:59), `#1535` (conferência do Job 1 da BI9 e da BI8) e `#1538` (BI9 e
  BI8 publicados, merge às 01:25 de 28/11).

## 2026-11-28 · Publicação e prorrogação

- No ar e conferidos com HTTP 200: `bbs-biobio-blush-batom-sombra-fps-63` (BI9) e `biobio-ou-ollie` (BI8).
- A loja prorrogou a Black Friday até o fim de 28/11, com os mesmos preços e as 3x sem juros (leitura do meio-dia,
  `02_Artigos/biobio-bbs-fatos-2811.md`). O arquivo `content/campanhas/biobio-black-month-2026.json` segue com
  `endsAt` em 27/11: o banner do artigo saiu um dia antes da campanha.
- O FAQ do `black-friday-biobio` diz que a promoção "terminou às 23h59 da sexta-feira". Com a prorrogação, a frase fica errada:
  corrigir na releitura.
- A coordenação tirou BI7, BI8 e BI9 da seção 1 da Fila (no ar) e registrou as decisões em `4-saida/decisoes.json`.

## 2026-12-04 · Releitura pós-Black Friday, Cyber Week (1 a 10/12), Frente A nos 11 artigos e briefing BI11

- **Papéis:** coleta completa (`GSC`, `Bing`, `Trends`, `Autocomplete`, `Meta Ads`, vitrine, fichas, 3 simulações de checkout, `Ollie`/`Adcos`/`Episol` e `Reclame Aqui`), diagnóstico revisado por ChatGPT e Claude e consolidado pelo Bruno com GO nas 4 decisões.
- **Achados principais (`1-bruto/20261204-reforco/FONTE.md` e `02_Artigos/biobio-reforco-fatos-0412.md`):**
  1. **Campanha e condições:** a loja abriu a `Cyber Week até 70% OFF` anunciada de `1 a 10/12/2026` em `/collections/cyber-week` -> aberto `content/campanhas/biobio-cyber-week-2026.json` (`endsAt` em `10/12 23:59:59-03:00`, reconferência em `11/12`). Parcelamento seguiu em **até `3x` sem juros** (não voltou às `8x`), e o frete fixo de `R$ 9,99` acima de `R$ 199` saiu do ar (fica só o frete grátis Sul e Sudeste acima de `R$ 279`).
  2. **Checkout (`EMCASABIOBIO`, `10% OFF` + `10%` cashback mantido nos 3 testes):** `Trio Essencial` `R$ 299,70 -> R$ 269,73`; `Sunnature Facial FPS 30 Leve 2` `R$ 219,80 -> R$ 197,82` (`R$ 1,98/g` comprovado com acúmulo no `Leve 2`); `Dupla Make Prática` com `Romã` `R$ 199,80 -> R$ 179,82` (enquanto `Base R$ 119,90 + BBS Romã R$ 74,90` avulsos somam `R$ 194,80` antes do código). Tons `#700 Tâmara` e `#800 Baru` da Base seguiam esgotados em `04/12`.
  3. **Reclame Aqui:** `12 meses` (`dez/2025–nov/2026`) subiu para **`Boa, 7,4/10`** (`32` queixas, `100%` respondidas com tempo médio de `1 dia e 19 horas`, `68,4%` resolvidas, consumidor `7,0`); `6 meses` segue `Sem Reputação` (`15` queixas, `5` avaliadas).
  4. **Busca e títulos:** `black-friday-biobio` encurtado de `628 px` para `582 px` (`Black Friday BioBio 2026: o que valeu com EMCASABIOBIO`, removido de `review-title-width-baseline.json`); handoff preparado para `/cupons/biobio` (`metaTitle: 'Cupom BioBio: EMCASABIOBIO 10% OFF'`, `518 px` com mês, + `3x sem juros` + teste de `04/12`). `BI8` e `BI9` seguem `Detectada, mas não indexada` no GSC: adicionados links contextuais e listadas para pedido manual de indexação.
  5. **Frente B:** `BI11` aprovada na opção `4A` (`02_Artigos/po-translucido-biobio-fps-42.md`, `seoTitle` `Pó translúcido BioBio FPS 42 é bom? Substitui o protetor?`, `570 px`), com quadro comparativo contra os dois pós da Ollie. `BI10` e skincare mantidos em espera.

## Pendências ativas após 04/12

- **Sessão de cupons (`/cupons/biobio` em `src/lib/couponsData.ts`):** aplicar o handoff de `04/12` (`metaTitle` de `518 px`, `Até 3x sem juros no cartão de crédito` e teste de `04/12`).
- **Search Console (Bruno):** pedir indexação manual de `/reviews/bbs-biobio-blush-batom-sombra-fps-63` (`BI9`) e `/reviews/biobio-ou-ollie` (`BI8`).
- **Job 2–6 (`BI11`):** redigir `po-translucido-biobio-fps-42` a partir de `02_Artigos/po-translucido-biobio-fps-42.md`.
- **11/12/2026:** reconferir encerramento/prorrogação de `biobio-cyber-week-2026.json` e reler preços fora de campanha nos artigos com nota datada de `04/12`.
