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

## Pendências

- **29/11 a 01/12, releitura pós-campanha** (Fila, seção 4):
  - verificar se as 8x voltaram no lugar das 3x;
  - reler os preços dos kits e das cores do BBS;
  - conferir se o frete de R$ 9,99 acima de R$ 199 continua;
  - corrigir a data de fim no FAQ do guia de Black Friday.
  
  Mudança no parcelamento ou no frete da página `/cupons/biobio` vai à sessão de cupons, com o OK do Bruno.
- **01/12:** retestar o código pelo caminho do cliente e reler o Reclame Aqui da BI5.
- **Próxima rodada:** a BI11, pós faciais com FPS. A BI10, bases em bastão, fica em pesquisa até haver produtos comparáveis.
