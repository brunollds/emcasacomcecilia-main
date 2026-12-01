---
titulo_provisorio: "Kits de presente YesStyle para o fim de ano: o que chega ao seu país"
seo_title: "" # só depois da decisão de família e do envio confirmado por destino
meta_description: "" # não propor agora: o envio dos kits a cada país não foi confirmado com destino escolhido
slug_sugerido: "yesstyle-kits-presente-fim-de-ano"
parceiro: "[[YesStyle]]"
category: "guias-praticos-utilidade"
reviewKind: "guia"
type: "Guia de Presente"
anexo_tipo: "Anexo-Beleza"
status: "aguardando-decisao"
responsavel: "Job-1"
proxima_acao: "decisao-do-bruno"
bloqueado_por: "Entrega por país. A lista de exclusão do sorteio do calendário (hsi.2832, lida em 01/12/2026) tira do envio o Brasil, a Espanha, o México, a França, o Japão, Taiwan, Hong Kong, os Emirados e a Arábia Saudita, entre outros. Os kits de presente (fichas de 3 a 6 produtos) não mostram o destino na leitura sem login; a ficha de 2 deles tem mensagem de indisponibilidade para o destino. Sem o envio confirmado com destino Brasil no navegador, a família não segue."
data_criacao: "2026-12-01"
score_autoridade: 30
score_conversao: 35
score_ponderado_total: 33
i18n_cluster: "yesstyle"
translationKey: "yesstyle-kits-presente-fim-de-ano"
modo_i18n: "paridade-completa"
idioma_fonte: "pt"
idiomas_alvo: [pt, en, es, fr, de, it, ko, ja, zh-hant, zh-hans, ar]
status_i18n: "nao-aplicavel"
---

# Briefing de Pauta: Kits de presente YesStyle para o fim de ano (YS1), AGUARDANDO DECISÃO

GO do Bruno em 01/12/2026 (Onda 2 de dezembro). A pauta foi lida como pedida, e o ponto central falhou: a família de 11 idiomas não tem um país comum que receba o mesmo kit. Antes de redigir, o Bruno decide a alternativa.

## Por que a família quebra como está

O artigo de presente é para 11 idiomas com uma versão por país de idioma. A própria YesStyle exclui vários desses países do seu produto de fim de ano:

- **Lista de exclusão do sorteio do calendário** (`yesstyle.com/en/yesstyle-s-y-so-cereal-beauty-advent-calendar-2026-lucky-draw-terms/help/section.html/hsi.2832`, lida em 01/12/2026): "countries or regions to which YesStyle does not ship the Advent Calendar, including but not limited to ...". Estão na lista, entre outros: **Brasil**, **Espanha**, **México**, **França**, **Japão**, **Taiwan**, **Hong Kong**, **Emirados Árabes Unidos**, **Arábia Saudita**, Peru, Argentina, Chile e Colômbia.
- Não estão na lista: Estados Unidos, Reino Unido, Austrália, Canadá, Alemanha, Itália, Coreia do Sul, China, Portugal, Singapura e Áustria. A lista diz "including but not limited to", então a ausência não prova envio. Ela também é do calendário, não de cada kit.
- **Ficha do calendário** (`pid.1137984061`, lida em 24/11/2026 sem destino): "This item cannot be shipped to your selected shipping destination." Repetida na leitura de 01/12 (ver abaixo).

Consequência: a família de 11 idiomas quebra para o calendário. Para os kits, o envio por país ainda não foi confirmado (ver Conflitos e lacunas).

## O que a leitura de 01/12 trouxe

| Produto | URL lida | Resultado | Leitura |
|---|---|---|---|
| Calendário "Y So Cereal" 2026 (pid.1137984061) | `https://www.yesstyle.com/en/yesstyle-beauty-box-y-so-cereal-beauty-advent-calendar-2026-1-set/info.html/pid.1137984061` | 200 (leitura de 24/11) | Ficha com "cannot be shipped to your selected shipping destination" |
| SIORIS Holiday Gift Set (pid.1112598581) | `https://www.yesstyle.com/en/sioris-holiday-gift-set-1-set/info.html/pid.1112598581` | 200 | Sem mensagem de indisponibilidade no HTML estático. Preço não aparece no HTML (carregado por script): `[PENDENTE: navegador]` |
| COSRX All I Want From COSRX Holiday Special Set (pid.1095169538) | `https://www.yesstyle.com/en/cosrx-all-i-want-from-cosrx-holiday-special-set-2-pcs/info.html/pid.1095169538` | 200 | "This item is no longer available." e "This item is currently not available to ship to your shipping destination". Fora de venda: não entra |
| YesStyle Gift, 2026 K-Beauty Festival Keychain (pid.1137293771) | `https://www.yesstyle.com/en/yesstyle-gift-2026-k-beauty-festival-yesstyle-keychain-limited-edition/info.html/pid.1137293771` | 200 | Brinde (chaveiro), não é kit. Fora do escopo |
| Termos do sorteio do calendário (hsi.2832) | URL acima | 200 | Lista de exclusão (acima) |
| Página de frete (hsi.732) | `https://www.yesstyle.com/en/help/section.html/hsi.732` | 200 | Destino Brasil aparece no seletor ("Brazil / USD"). Regra de courier: "Health & Beauty Supplements cannot be shipped to this country or territory due to courier restrictions" e "When purchasing beauty items, only the standard shipping option is available". A tabela por país não veio na leitura: `[PENDENTE: navegador]` |
| Blog de pré-venda (28/09/2026) | `https://www.yesstyle.com/blog/2026-09-28/preorder-for-yesstyles-advent-calendar-2026-beginning-soon/` | 403 (Cloudflare, "Enable JavaScript and cookies") | Bloqueio: não insisti. `[PENDENTE: navegador]`. Histórico de 24/11 (US$ 164,90; 35 produtos; "over US$ 450" como número da loja) segue atribuído à loja |
| Página inicial `https://www.yesstyle.com/en/` | URL acima | Redireciona a `/pt/home.html` (Brasil/USD) | A leitura sem destino escolhido sai com o destino do IP. Nenhum link de kit de fim de ano na home (lista de links sem "gift", "holiday" ou "sale") |
| Páginas `/en/gift-sets.html`, `/en/holiday.html`, `/en/year-end-sale.html` | as três | 404 | Não existem com esses nomes |

**Rodapé das fichas:** "We deliver to United States, United Kingdom, Australia, Brazil and beyond" aparece também na ficha do COSRX fora de venda. Texto padrão, não prova de envio. Não usar como fato.

**Prazo de Natal (busca, não leitura direta):** um resultado de busca citou o anúncio de envio de fim de ano da loja, com prazo padrão nos EUA em 10/12/2026 e expresso em 17/12/2026, e a aviso de que o prazo vale só para item em estoque. É trecho de busca, não leitura do blog (que deu 403). `[PENDENTE: navegador]` antes de citar. Sem promessa de entrega até o Natal, de qualquer forma.

## Year-End Sale

- Não há página de year-end sale de 2026 nas leituras. A busca achou só bandeiras recicladas de "Year-End Treats & Year-End Countdown Sale" (hsi.2605, de dezembro de 2024 a janeiro de 2025, cupom BYE2024) e promoções de meio de 2026 que já acabaram (EOFY26, BDAY26).
- O autocompletar em inglês "yesstyle year end sale" não devolveu nada.
- Conclusão: não citar year-end sale como fato. Se o Bruno quiser o tema, a data sai da home da loja no dia, `[PENDENTE: navegador]`.

## Busca (autocompletar, 01/12/2026, en/us)

- "yesstyle gift sets": "does yesstyle have gift cards", "is yesstyle good quality". Nada de kit em si.
- "yesstyle holiday set": "yesstyle gift set", "how often does yesstyle have sales", "does yesstyle always have sales", "is yesstyle a good brand".
- Os termos de 01/12 do acervo (Pesquisas-de-Pauta, Onda 2): "yesstyle gift set" com gift sets, makeup, skincare, full size, black friday; "yesstyle holiday": advent calendar, holidays, holiday set. Os dois conjuntos mostram que a busca em inglês é de kit de fim de ano e de sets de marca, não de presente para o Brasil.
- Sem consulta em português no acervo para kit da YesStyle.

## Canibalização

- `yesstyle-advent-calendar-2026` (NT7, parado): mesmo produto de fim de ano. Não ressuscitar sem a decisão de família. O calendário já tem o bloqueio de entrega ao Brasil.
- `yesstyle-entrega-no-brasil-e-portugal` (no ar, PT): guia de entrega e frete. Este artigo cobre o frete e o imposto; o kit de presente não deve repetir a tabela.
- `black-friday-yesstyle` (no ar): cobre o cupom de faixa e a Black Friday. Sem sobreposição de tema.
- `/cupons/yesstyle`: página de código; o kit remete a ela, não duplica.

## O que só este artigo daria

- Quais kits de fim de ano a loja vende e o que chega a cada país de idioma, com a tabela de envio lida no destino. Hoje nenhum artigo do acervo faz isso.

## Esqueleto (só se o Bruno escolher uma alternativa)

1. Resposta rápida: kits que a loja vende nesta época, para quais países são enviados (a data da leitura), e o código CECILIA010 como código de recompensa (5% na primeira compra, 2% em compras recorrentes, no campo Reward Code, soma com cupom da loja).
2. Quais kits chegam ao país, por destino lido no navegador (3 a 6 fichas, com o destino escolhido em cada leitura).
3. O que a loja informa sobre cada kit (conteúdo, preço no dia exibido, estoque sem número). Nada de "é bom" ou "funciona" como fato nosso.
4. Entrega: regra de courier para beleza, prazo de Natal só se o banner da loja confirmar, imposto pelo artigo de entrega.
5. Código: CECILIA010 como código de recompensa; não chamar de cupom; sem dizer que desconta o kit antes de testar no carrinho com o destino.
6. FAQ: "esse kit chega ao Brasil?" (com a resposta da leitura do dia), "tem no app?" (`[PENDENTE: navegador]`).

## Leituras no dia (Job 2, 01/12 a 15/12)

- Repetir o destino Brasil, a Espanha, o México e a França no navegador, em cada kit escolhido.
- Preço exibido no dia (a Black Friday ainda pode afetar o preço; o "de" riscado não conta).
- Banner de prazo de Natal (blog de 17/11 e anúncio de envio), quando o bloqueio da Cloudflare sair.

## Metadados sugeridos

- seo_title, meta_description e description: vazios. A família e o envio por país não foram confirmados, e o snippet não pode prometer entrega nem desconto.
- Resposta rápida: não redigida. Ficaria presa a kit ainda não confirmado.
- Contagens: seo_title 0, metaDescription 0, description 0, resposta rápida 0.

## Perguntas para o Bruno

1. Quer a pauta mesmo com a família quebrada? Três alternativas:
   - **A:** só os idiomas cujos países recebem os kits confirmados (pela leitura de destino de cada kit). Pelo que existe hoje, sobram en (EUA, Reino Unido, Austrália, Canadá), de (Alemanha), it (Itália) e ko (Coreia do Sul), se os kits chegarem a esses países. O pt (Brasil) e o es, o fr, o ja, o zh-hant e o ar ficam de fora.
   - **B:** artigo só em PT, sobre o que chega ao Brasil, com a leitura de destino Brasil de 3 a 6 kits. Não tem família.
   - **C:** parar YS1 até a leitura de destino dos kits sair.
2. Autoriza a leitura no navegador com destino Brasil (sem finalizar compra, sem login, sem código de afiliado)? Sem ela, nenhuma alternativa fecha.
3. Estou certo em não usar o year-end sale como tema sem página de 2026?

## Conflitos e lacunas

- **Calendário excluído do Brasil e a entrega ao Brasil "de volta" (24/11):** a memória do Bruno e o dossiê dizem que o envio ao Brasil voltou (tabela de frete, hsi.732, lida em 24/11). A lista do sorteio do calendário, lida hoje, exclui o Brasil. Não é contradição de fato: a lista é do calendário, não da loja inteira. Mas a família de kit não pode afirmar envio ao Brasil antes da leitura do produto.
- **Ficha de kit sem destino:** a ficha do COSRX mostra indisponibilidade sem destino escolhido. Não dá para saber se o SIORIS chega ao Brasil. `[PENDENTE: navegador]`.
- **Regra de courier de beleza:** o texto diz que suplementos e beleza têm restrição por país; a tabela por país não foi lida. `[PENDENTE: navegador]`, em hsi.732.
- **Blog de 28/09 e guia de presentes de 17/11:** o blog deu 403. O guia "Best Beauty Gift Sets for Every Budget" (17/11/2026) só apareceu como título na busca. `[PENDENTE: navegador]` para os dois.
- **Preço do dia:** o HTML não traz preço (script). `[PENDENTE: navegador]`.
- **Estoque:** o COSRX está fora de venda. Sem número de estoque em nenhuma hipótese.
- **localeArticleSlugs em content/home-events.json (linha 25):** hoje lista `black-friday-yesstyle`. A família, se sair, substituiria a posição da YesStyle só nos idiomas em que os kits chegam. Nota, sem mexer em código.

## Matriz de claims

| Claim | Fonte | Estado |
|---|---|---|
| O calendário não é enviado ao Brasil | hsi.2832, lido em 01/12/2026 | Confirmado pela loja, para o calendário |
| Espanha, México, França, Japão, Taiwan, Hong Kong, Emirados e Arábia Saudita não recebem o calendário | hsi.2832 | Confirmado pela loja, para o calendário |
| EUA, Reino Unido, Austrália, Canadá, Alemanha, Itália e Coreia do Sul não estão na lista do calendário | hsi.2832 | Não é prova de envio (lista "including but not limited to") |
| COSRX Holiday Special Set está fora de venda | ficha pid.1095169538, 01/12 | Confirmado (fora de venda) |
| SIORIS Holiday Gift Set chega ao Brasil | ficha pid.1112598581 | Não confirmado: `[PENDENTE: navegador]` |
| "We deliver to ... Brazil and beyond" | rodapé de todas as fichas | Texto padrão, não usar como fato |
| CECILIA010: 5% na primeira compra, 2% recorrente | data/coupons/yesstyle.json (verifiedAt 23/11/2026) | Código de recompensa, nunca cupom |
| Prazo de Natal (10/12 e 17/12) | trecho de busca | Não confirmado: `[PENDENTE: navegador]` |
| Year-end sale de 2026 | nenhuma página | Não confirmado; não citar |

## Fontes lidas em 01/12/2026

- `https://www.yesstyle.com/en/yesstyle-s-y-so-cereal-beauty-advent-calendar-2026-lucky-draw-terms/help/section.html/hsi.2832`
- `https://www.yesstyle.com/en/help/section.html/hsi.732`
- `https://www.yesstyle.com/en/sioris-holiday-gift-set-1-set/info.html/pid.1112598581`
- `https://www.yesstyle.com/en/cosrx-all-i-want-from-cosrx-holiday-special-set-2-pcs/info.html/pid.1095169538`
- `https://www.yesstyle.com/en/yesstyle-gift-2026-k-beauty-festival-yesstyle-keychain-limited-edition/info.html/pid.1137293771`
- `https://www.yesstyle.com/en/` (redirecionou a `/pt/home.html`)
- Bloqueado (403): `https://www.yesstyle.com/blog/2026-09-28/preorder-for-yesstyles-advent-calendar-2026-beginning-soon/`
- Sem página (404): `/en/gift-sets.html`, `/en/holiday.html`, `/en/year-end-sale.html`
- Autocompletar (en/us): "yesstyle gift sets", "yesstyle holiday set", "yesstyle year end sale"
- Dossiê e dados: `01_Parceiros/YesStyle.md`, `data/coupons/yesstyle.json`, `02_Artigos/yesstyle-advent-calendar-2026.md` (NT7), `02_Artigos/yesstyle-advent-calendar-2026-leituras-2411.md`, `02_Artigos/yesstyle-entrega-no-brasil-e-portugal.md`, `02_Artigos/yesstyle-entrega-por-pais.md`
