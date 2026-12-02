---
titulo_provisorio: "Alternativas à Donna Carioca: mudança para incluir a Arm Fitness (motivo pagar menos)"
slug_sugerido: "alternativas-a-donna-carioca"
tipo_de_entrega: "Mudança em artigo no ar (não é artigo novo)"
parceiro: "[[Arm-Fitness]] (entra), [[Insider]], [[Toda-Up]], [[SHEIN]]"
artigo_no_ar: "content/reviews/alternativas-a-donna-carioca.json (updatedAt 2026-11-29)"
category: "guias-praticos-utilidade"
reviewKind: "guia"
type: "Comparativo de Moda Fitness"
status: "pronta"
responsavel: "Job-1"
proxima_acao: "merge do PR (feat/arm-fitness-af7-dc1) e adição de arm-fitness-ou-donna-carioca em relatedArticles após publicação"
bloqueado_por: "só o link em relatedArticles espera a AF7 no ar; a loja já está na main (#1624)"
data_criacao: "2026-12-01"
pauta_id: "DC1 (série Alternativas a <marca>; GO de 18/11/2026 para o artigo; proposta de 01/12 para a Arm Fitness)"
modo_i18n: "somente-pt"
idioma_fonte: "pt"
idiomas_alvo: []
status_i18n: "nao-aplicavel"
affiliate_hoje: ["insider", "toda-up", "shein"]
affiliate_proposto: ["insider", "toda-up", "shein", "arm-fitness"]
coupon: null
---

# Briefing de mudança: Alternativas à Donna Carioca, com a Arm Fitness (DC1, seção 4)

Este briefing não é artigo novo. Diz o que muda no `alternativas-a-donna-carioca` que está no ar, por que a Arm Fitness entra
e onde ela entra. Pedido do Bruno em 01/12, junto com o AF7 (`arm-fitness-ou-donna-carioca`, GO de 01/12). Os números são os de
hoje, da leitura de [[arm-fitness-ou-donna-carioca]] (seção "Leituras no dia") e os de 18/11 do artigo.

## O que muda, em uma linha

A Arm Fitness vira a quarta loja (`affiliate` passa de três para quatro), entra **só no motivo "pagar menos"**, ao lado da SHEIN,
com legging e conjunto por preço com o código EMCASARM; e ganha uma linha na tabela, uma frase na resposta rápida, uma frase no
quadro `decision` e um código no bloco "Os códigos das quatro lojas". O resto do artigo não muda.

## Por que a Arm Fitness entra, e só no pagar menos

- **Pagar menos: entra.** Com o código de 5%, a legging lisa Darkness sai por R$ 75,90 (teste de carrinho de 01/12, dossiê), contra a
  legging mais vendida da Donna Carioca, R$ 139,90 de tabela e R$ 99,95 em promoção (leitura de hoje). O conjunto de legging e top
  terracota sai por R$ 113,05 (conta), contra o conjunto Sem Costura Bold da Donna, R$ 159,90 (de R$ 219,80). No top, a Arm Fitness
  não ganha: o top Básico Elite sai por R$ 56,90 com o código, mas o top Bold da Donna está em R$ 59,95 de promoção; o texto não
  diz que a Arm Fitness é mais barata no top.
- **Tamanho: não entra.** A grade lida da Arm Fitness é P, M e G (13 páginas). A Donna Carioca vai do P ao GG (leitura de 18/11). A
  Arm Fitness só entraria no motivo "tamanho" se a grade dela passasse do GG; não passa.
- **Uma peça só: não entra.** A Arm Fitness dá 7 dias para troca, a Donna Carioca também, e o kit ou conjunto tem de voltar inteiro
  na troca. Não há ganho de prazo para a peça avulsa. Fica fora do motivo 3.
- **Quando ficar na Donna Carioca: não muda.** Continua valendo para três peças ou mais com o selo de promoção (ver "Conflitos").

## O que muda, campo a campo

| Campo do JSON | Hoje | Depois |
|---|---|---|
| `affiliate` | `["insider", "toda-up", "shein"]` | `["insider", "toda-up", "shein", "arm-fitness"]` (quatro lojas: o máximo da regra de várias lojas) |
| `contentSections[0]` "Resposta rápida", `paragraphs[0]` | 60 palavras, sem a Arm Fitness | Ver texto abaixo: a frase da Arm entra e o total continua em 60 palavras (59 na contagem da proposta) |
| `contentSections[2]` "Para pagar menos: SHEIN", título | "Para pagar menos: SHEIN" | "Para pagar menos: SHEIN e Arm Fitness" |
| `contentSections[2]`, `paragraphs[0]` | Fala só da SHEIN e da Donna | Acrescenta a Arm Fitness com o código, no legging e no conjunto |
| `contentSections[2]`, `comparisonTable` (caption e rows) | Cinco linhas de SHEIN | Cinco linhas de SHEIN + duas da Arm Fitness (ver tabela abaixo) |
| `contentSections[2]`, `postParagraphs[0]` | "Três das quatro leggings da tabela são de poliamida..." | Acrescenta: "A Arm Fitness é de poliéster nas leggings (85% e 15% de elastano)" |
| `contentSections[6]` "Os códigos das três lojas", título | "Os códigos das três lojas" | "Os códigos das quatro lojas" |
| `contentSections[6]`, `bullets` | Três bullets (Insider, Toda Up, SHEIN) | Quatro bullets: acrescenta a Arm Fitness (texto abaixo) |
| `contentSections[6]`, `links` | Três links | Acrescenta "Cupom Arm Fitness: EMCASARM" para `/cupons/arm-fitness` |
| `contentSections[7]` "Qual escolher", `paragraphs[0]` | "Para pagar o mínimo por peça, a SHEIN..." | Acrescenta a Arm Fitness no legging e no conjunto de P a G |
| `contentSections[8]` "Perguntas frequentes", `bullets` | Seis perguntas | Acrescenta a pergunta sobre o GG da Arm Fitness; ajusta a de "parecida e mais barata" (texto abaixo) |
| `decision.takeIf` | Três itens | Continua com três (o validador aceita até três): o item da SHEIN sobre preço passa a reunir SHEIN e Arm Fitness (ver abaixo) |
| `decision.skipIf` | Dois itens | Três itens: acrescenta "Passe a Arm Fitness se precisa de GG" |
| `relatedArticles` | Seis slugs | Acrescenta `arm-fitness-ou-donna-carioca` (só depois de a AF7 estar no ar) |
| `metaDescription` | "Alternativas à Donna Carioca: onde a legging custa menos, quem faz do PP ao XGG e quem dá 30 dias para trocar. E quando compensa ficar na própria marca." | Ver texto abaixo (cita as quatro lojas, como pede a regra de várias lojas) |
| `updatedAt` | 2026-11-29 | Data da aplicação (Job 2) |
| `image`, `imageAlt` | Capa com três fotos (Insider, Toda Up, SHEIN) | **Não muda sem o Bruno** (ver Perguntas) |

| `seoTitle` | "Alternativas à Donna Carioca: 3 lojas de moda fitness" | "Alternativas à Donna Carioca: 4 lojas de moda fitness" |
| Parágrafo de beach tennis | "nenhuma das três lojas tem essa linha" | A Arm Fitness anuncia o vestido Verdant (90% poliamida, R$ 219) para beach tennis e tênis, e o conjunto de top nadador e short com bolsos para tênis (84% poliamida): reescrever sem "nenhuma", pela ficha, sem dizer que é linha de beach tennis completa |
| Leve 3 Pague 2 (abertura, capítulos, veredito, `decision`) | Recomendação apoiada na promoção | Só fica se o Job 2 provar, numa peça comparada, que ela leva o selo. Sem prova, sai de todos os trechos, inclusive o `skipIf` da Insider |

Campos que **não** mudam: `title`, `description`, `type`, `category`, `reviewKind`, `author`, `publishedAt`,
`publishedAtISO`, `isNew`, `editorialNote` (já diz "podemos receber comissão pelos códigos e pelos links", que cobre a Arm Fitness),
`pros`, `cons`, as seções de motivo 2 (tamanho) e 3 (uma peça), e os `styling` de Insider e Toda Up.

## Texto proposto (rascunho para o Job 2)

**Resposta rápida, `paragraphs[0]`** (contar 40 a 60 palavras; a versão atual já fica perto do limite):

> Para pagar menos, a SHEIN tem legging perto da metade do preço da Donna Carioca; a Arm Fitness, com o código, fica abaixo dela em legging e conjunto. Para outro tamanho, a Insider vai do PP ao XGG. A Toda Up dá 30 dias para trocar top e calcinha. Para três peças ou mais, a Donna sai mais barata.

São 59 palavras na contagem da proposta. O Job 2 conta de novo antes de gravar.

**Seção "Para pagar menos: SHEIN e Arm Fitness", `paragraphs[0]` (acréscimo):**

> A Arm Fitness, com o código EMCASARM de 5%, vende a Legging Darkness preta por R$ 75,90 e o conjunto de legging e top terracota
> por R$ 113,05, na conta sobre o preço de hoje (a legging tem teste de carrinho de 01/12). A legging da Donna Carioca mais vendida
> custa R$ 139,90 na tabela e R$ 99,95 em promoção. No top a Arm Fitness não ganha: o top Básico Elite sai por R$ 56,90 com o código,
> e o top Bold da Donna está em R$ 59,95.

**Linhas acrescidas à `comparisonTable` da seção "Para pagar menos"** (cabeçalho: Peça da SHEIN, Composição, Tamanhos, Preço; o
cabeçalho fica, e a caption passa a dizer "e da Arm Fitness, com o código EMCASARM"):

| Peça | Composição | Tamanhos | Preço |
|---|---|---|---|
| Arm Fitness, Legging Darkness preta (sem link de peça; ver Perguntas) | 85% poliéster, 15% elastano | P a G | R$ 75,90 com o código (de R$ 79,90) |
| Arm Fitness, Conjunto Feminino Fitness Legging + Top Básico Terracota | 85% poliéster, 15% elastano | P a G | R$ 113,05 com o código (de R$ 119,00) |

Nota: a caption da tabela hoje diz "Preço da página no dia da leitura, já com o desconto da SHEIN"; com a Arm Fitness, diz "e com o
código da Arm Fitness, na conta sobre o preço da página".

**Bullet acrescido em "Os códigos das quatro lojas":**

> Arm Fitness: o [cupom Arm Fitness](/cupons/arm-fitness) EMCASARM dá 5% OFF, para cliente novo e antigo. No teste de carrinho de
> 01/12, valeu na Legging Darkness preta, sem login. A página da loja diz o resto das regras.

**Pergunta de FAQ acrescida:** "A Arm Fitness tem GG? Não: a grade dela vai do P ao G, e a Donna Carioca vai do P ao GG. Quem usa GG
fica na Donna Carioca ou na Insider, conforme o modelo."

**Pergunta "Qual loja é parecida com a Donna Carioca e mais barata?"** (acrescenta uma frase): "... A Arm Fitness, com o código, fica
abaixo da Donna Carioca em legging e conjunto, mas não no top."

**`decision` (frases novas, sem R$ e sem markdown):**

- `takeIf`, o item da SHEIN vira um só para as duas (até três itens no validador): "Leve a SHEIN ou a Arm Fitness se a conta é o preço: a SHEIN pela peça mais barata, lendo a composição de cada anúncio; a Arm Fitness pela legging ou pelo conjunto de P a G com o código, em poliéster." (o Job 2 enxuga para caber no tom das outras frases)
- `skipIf`, novo item: "Passe a Arm Fitness se precisa de GG: nos modelos lidos, a grade dela para no G."

**`metaDescription` proposta** (149 caracteres): "Alternativas à Donna Carioca: Insider, Toda Up, SHEIN e Arm Fitness. Onde a
legging custa menos, quem faz do PP ao XGG e quem dá 30 dias para trocar." Cita as quatro lojas, como pede a regra de várias lojas.
A versão atual tem 157 caracteres e não cita as lojas.

## Gates que a mudança aciona

Esta mudança é de artigo de várias lojas (`affiliate` em lista). Regra do CLAUDE.md: no máximo 4 lojas (aqui são quatro, no limite);
loja de código comum vale (a Arm Fitness tem código comum, EMCASARM); toda loja da lista precisa valer no idioma do artigo (é só PT,
então nenhuma tradução). Antes do PR:

- `node scripts/content/build-index.mjs` (o JSON foi editado à mão; o `npm run dev` não regenera o índice).
- `npm run validate:content` (multi-store, `relatedArticles` com slug publicado, `decision` com até três itens em `takeIf`).
- `npm run test:review-stores` (lojas da lista: a Arm Fitness é loja de código com página no PT; o bloco do artigo sai com o
  `store` de cada link).
- `npm run test:partner-hosts` (se houver link para `armfitness.com.br`, o domínio precisa estar em `PARTNER_HOSTS`; vem com a loja
  nova do PR #1624).
- `npm run test:build-output` (sitemap, bloco da loja no artigo, trilha, JSON-LD de lista, o link de sponsored).
- `npm run test:styling-required` (não se acrescenta card de estilo da Arm Fitness no motivo 1; a lista de capítulos fica como está).
- `npm run typecheck` e `npm run lint` se o Job 2 mexer em código (não se mexe: é só JSON e texto).
- `npm run build` no fim, no clone limpo, como manda o `docs/DEPLOY-GUIDE.md` (não deploy: só a conferência local).

## Perguntas para o Bruno

1. **GO:** confirma a entrada da Arm Fitness como quarta loja, só no motivo "pagar menos"? É a pergunta 3 da AF7.
2. **Capa:** a capa atual mostra três lojas (Insider, Toda Up, SHEIN). Com a Arm Fitness, ela fica desatualizada. Nas fontes lidas
   não há foto de produto da Arm Fitness, só o logo e o print do carrinho do dossiê. Manter a capa, ou refazer no Job 6 com o logo?
   Capa nova passa pelo Job 6 antes do PR.
3. **Links da Arm Fitness no artigo:** a tabela e o texto usam o cupom (`/cupons/arm-fitness`), e não a página de peça (ver pergunta 2
   da AF7). Confirma?
4. **Ordem:** a AF7 vai ao ar antes da mudança desta DC1 (obrigatório, por causa de `relatedArticles`)?

## Conflitos e lacunas

- **GO:** do Bruno em 01/12, registrado na Fila (seção 4).
- **Revisão de 01/12 (ChatGPT, colada pelo Bruno), já aplicada:** `seoTitle` com 4 lojas, `takeIf` com três itens, parágrafo de beach tennis com a peça da Arm Fitness, Leve 3 Pague 2 fora de todos os trechos sem prova, comparação de conjunto com conjunto (o kit fica fora).
- **Preço do top na Donna Carioca:** o top Bold em R$ 59,95 é promoção de hoje. Em 18/11, o top estava na mediana de R$ 89,90. Se
  a promoção acabar, o top da Arm Fitness (R$ 56,90 com o código) continua abaixo, mas a leitura do motivo muda: reler no dia do Job 2.
- **Donna Carioca: Leve 3 Pague 2 e progressivo:** não apareceram no HTML lido em 01/12 (ver AF7). O texto de "Quando ficar na Donna
  Carioca" depende disso. Se a página não confirmar, a frase "o Leve 3 Pague 2 e o progressivo deixam a conta menor" sai do artigo,
  e o quadro `skipIf` da Insider fica com a frase sem o selo. [PENDENTE: navegador].
- **Reembolso da Arm Fitness:** o dossiê diz 7 dias depois de a loja receber; o portal diz 10 dias úteis. A mudança não cita o prazo
  de reembolso da Arm Fitness; só a troca (7 dias). Se o Bruno quiser o reembolso no texto, a fonte é a política, não o portal.
- **Kit de 4 peças da Arm Fitness:** fica fora do texto (é linha própria, o artigo compara conjunto com conjunto). Pode entrar no FAQ
  se o Bruno pedir.
- **Campanha da Arm Fitness:** o top Faixa Premium está em `/sale50off`. Não entra no artigo.
- **Sem estoque:** nada sobre peça disponível ou faltando em tamanho.
- **Store page:** `/cupons/arm-fitness` já está no ar (PR #1624).

## O que NÃO muda (lista para o Job 2 não mexer)

- Motivos 2 (tamanho: Insider e SHEIN) e 3 (peça só: Insider e Toda Up) e seus textos e tabelas.
- Os blocos `styling` de Insider e Toda Up.
- A descrição e o título do artigo.
- O texto do "Quando ficar na Donna Carioca", salvo a checagem do Leve 3 Pague 2 acima.
- Links de Insider e Toda Up (com o código de cada uma, como estão).
- Nenhum link de afiliado novo: a Arm Fitness aparece com o cupom e o link interno de `/cupons/arm-fitness`. Sem `cta`, sem `coupon`
  no artigo (é de várias lojas, sem loja principal).
- Nada da Donna Carioca: sem link, foto, print, cupom nem reputação, e a negativa de afiliação não entra no texto.

---

## Execução em 01/12/2026 (`id: 1074`, branch `feat/arm-fitness-af7-dc1`, aprovada pelo Bruno)

- **`affiliate` atualizado para 4 lojas:** `["insider", "toda-up", "shein", "arm-fitness"]`, com revisão ChatGPT (`01/12`) aplicada (`title`, abertura concreta sem sugerir conjunto na SHEIN, título do capítulo `Para ter mais tempo para trocar: Insider e Toda Up`, comparativo exato `R$ 143,65` vs `R$ 139,90` tabela / `R$ 99,95` oferta, `em até 21 dias corridos após o recebimento`, `8 de 57 combinações de cor e tamanho`).
- **Capa `-v3` (origem: peças oficiais Insider/Toda Up/SHEIN/Arm Fitness):** `/images/reviews/insider/alternativas-a-donna-carioca-capa-v3.webp` (`1600×900`, `ar=1.778`, `89.616 B`, 4 colunas com logos em destaque). Capa anterior `-v2.webp` não desce para o corpo.
- **Regra de `Leve 3 Pague 2` / progressivo:** zero selos ativos nas peças comparadas em `01/12/2026` → promoção removida de todo o JSON.
- **`relatedArticles`:** mantido com os 6 slugs originais; `arm-fitness-ou-donna-carioca` entra apenas depois que `AF7` for publicada.
