# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Dev server on http://localhost:3000
npm run build    # Production build (run before deploy)
npm run start    # Production server (PORT env var or 3000)
npm run lint     # ESLint
```

Além disso há verificações versionadas — a afirmação anterior de que "não há suíte de testes"
estava desatualizada:

```bash
npm run typecheck            # tsc --noEmit — gate mais rápido que o build
npm run validate:content     # modelo de conteúdo e o texto dos artigos em PT (roda no build); chave repetida no mesmo objeto de content/reviews e content/receitas, com o caminho; relacionados (relatedArticles) de todo artigo no ar: só { slug }, sem title, com o slug de um artigo publicado no mesmo idioma (rascunho não tem página); título de busca até 600 px no Google nos artigos publicados de pt, en, es, fr, de e it (catraca em scripts/review-title-width.ts)
npm run test:title-width     # a largura do título em Google Sans 22 px (src/lib/googleTitleWidth.ts), o nome do site no <title> e a catraca de 600 px
npm run title:width -- "<título>"  # mede um título para quem escreve; com --pendentes, imprime a lista de pendentes do dia
npm run validate:video       # metadados e páginas de exibição de vídeo
npm run test:internal-links  # domínio, normalização e derivação de marca
npm run test:coupon-offer-modes
npm run test:coupon-translations  # lojas em outros idiomas: texto traduzido, códigos e links do PT; loja ativa de INTERNATIONAL_STORES com página nos 10 idiomas
npm run validate:yesstyle    # data/coupons/yesstyle.json; falha com oferta ativa vencida (o dia vira às 02:00 GMT, 23h de Brasília)
npm run test:yesstyle-article-date  # {yesstyle:verifiedAt} nos artigos: o build-index troca pela data da página /cupons/yesstyle no idioma do artigo; marcação que sobra para o build
npm run test:analytics-gate  # allowlist de hosts do GA4 e do Clarity; loader do Clarity só em Clarity.js, sem id="clarity"; consentimento (store, valor inválido, armazenamento bloqueado, os dois loaders atrás de isTrackingAllowed, textos do aviso nos 11 idiomas)
npm run test:language-suggestion  # faixa de sugestão de idioma: idioma do navegador → do site (chinês pela escrita), escolha pelo hreflang da página, inglês sem idioma do site, textos dos 11 idiomas e nada de redirecionamento
npm run test:home-stores     # vitrine da home, "Acabou de sair" e subpáginas /reviews/loja/<slug>
npm run test:reviews-hub     # estante de /reviews e das subpáginas: busca sem acento, ordem, URL, Novidades, bolinhas (com a Outros) e a página /reviews/outros, páginas de 12 e 24, medição e os componentes
npm run test:review-stores   # artigo de várias lojas (`affiliate` em lista, src/lib/reviewStores.ts) nas listagens: abas e ordem das bolinhas da home, /reviews e subpáginas, Outros, rótulo do cartão, busca, relacionados, data comercial, vídeo e snippet; as regras da lista (loja de link e afiliado sem página inclusive; fora do PT, só loja com página no idioma), os blocos e as linhas do artigo nos 11 idiomas e a família nas listagens de cada idioma
npm run test:affiliate-stores  # afiliados sem página (src/lib/affiliateStores.ts): slug fora de couponsData.ts e de `outros`, link https, idiomas do site e os helpers
npm run test:videos-hub      # /videos e as páginas de vídeo: destaque e ordem pela data, chips de loja e ?loja=, duração, origem e botão da loja, Mais vídeos, canal, medição e os componentes
npm run test:home-events     # datas comerciais: content/home-events.json, a faixa e a página da data
npm run test:home-lower-sections  # receitas, Explore a casa (com o carrossel de ofertas do feed) e vídeos da home, e que o page.js passa as ofertas ao Explore a casa e monta os Vídeos
npm run test:locale-home     # home de cada idioma (/en, /ja…): textos de interface dos 10 idiomas (16 chaves, sem igual ao PT, Sie e espaço fino), abas das lojas (ordem pelo artigo mais novo, o até da YesStyle), painel, Acabou de sair, validade do certificado da YesStyle e o JSON-LD (só a Person)
npm run test:home-route-tracking  # placements do home_route_click e o link das abas da vitrine (<a> comum)
npm run test:not-found       # o 404: título, busca, caminhos, artigos, os 10 idiomas e dynamicParams = false em toda rota dinâmica
npm run test:institutional  # a /sobre: números dos dados (redes, artigos em PT, lojas ativas, receitas), selo da YesStyle só no prazo, marcas parceiras, trilha = BreadcrumbList, Person e textos proibidos; o /faqs (perguntas, FAQPage = página, atalhos), o /contato (assuntos = rota, escape do e-mail), a /privacidade (14 seções, Clarity, GA com 2 meses, o assistente DICA com a Anthropic, os 90 dias e o registro sem IP, consentimento, sumário, links externos em https, sem [VERIFICAR) e o /buscar (resultados com link e capa, aviso de nada encontrado, noindex)
npm run test:styling-required  # capítulos de scripts/styling-required.json com o card de estilo: tirar o card de um deles quebra; artigo fora da lista segue sem exigência
npm run test:recipes         # receitas: o tempo num formato só (formatRecipeTime), a foto só a própria (sem foto: a capa desenhada no cartão de /receitas, da home e do /buscar, e nada de imagem no topo, no JSON-LD nem no og:image), o topo de /receitas e nenhum arquivo cliente importando valores de @/lib/data
npm run test:covers          # gerador de capas (scripts/media/covers/): faixas, MAUAD e CECILIA010 barrados, a conferência das páginas e, fora do CI, a captura em 1600x900
npm run covers:render -- <spec.json>   # capas do Discover; modelos no Job 6 do vault (Job-6-Capa-e-Imagens.md)
npm run covers:check -- <base> content/reviews/<slug>.json   # og:image, capa e alt das páginas que trocaram de capa
npm run test:html-lang       # depois do build: <html lang> de cada rota
npm run test:store-banners   # banners de campanha das lojas nos artigos: prazo (fuso de Brasília), lugar (depois da 1ª seção e antes do FAQ) e dados (loja, link que vale nos 11 idiomas, textos dos 11 idiomas sem o código da loja)
npm run test:dica           # antes do build: o assistente DICA (catálogo leve de data/afiliados/ só com parceiras ativas e sem preço, vocabulário, busca local, cartões com o código de couponsData.ts, limites, cache, log sem dado pessoal e a rota /api/dica); desenho em docs/superpowers/specs/2026-11-24-dica-no-site-design.md
npm run test:article-media   # a mídia que os componentes do artigo recebem pronta: foto em texto e em objeto, lista, vídeo do topo e da seção e galeria, no mapa de mídia e fora dele, com os outros campos preservados
npm run test:article-d2      # antes do build: cores antigas fora do corpo e do topo dos artigos, relacionados, regras do bloco da loja, dock e sidebar
npm run test:partner-hosts   # antes do build: o sponsored do link no texto só para loja parceira (src/lib/partnerHosts.ts); toda loja de couponsData.ts e affiliateStores.ts na lista; todo domínio citado no texto classificado como parceiro ou em scripts/non-partner-hosts.json
npm run test:retired-media   # antes do build: nenhuma mídia de scripts/media/retired-media.json (o caminho cru, com %20 ou a chave do CDN) citada em content/, src/, data/, public/ ou no next.config.mjs; a aposentada saiu do CDN e do archive, e a página iria ao ar com a imagem quebrada
npm run test:rtl             # antes do build: nenhum utilitário físico de direção (ml-, pr-, left-, text-right, border-l…) nos componentes das páginas fora do PT, salvo par simétrico, centralização e scripts/rtl-physical-baseline.json (que só encolhe); lang com dir; dir em todo idioma de LOCALES
npm run test:build-output    # depois do build: o header marca a seção atual (uma vez no computador e uma na gaveta, nenhuma na home; fora do PT, Coupons no hub e nenhum link de loja, e o rodapé com FAQ, contato e mídia kit; textos do PT só no PT, movimento `.header-` só com o movimento liberado), CSS de CJK e da gaveta, sitemap, llms.txt, <head> das lojas traduzidas e dos artigos de família, SEO das 11 páginas da YesStyle, dock, sidebar e interface dos artigos no idioma de cada um, as peças novas do artigo (recorte do topo e bloco da loja só em artigo com loja, bloco do link de afiliado com o `cta.url` em artigo com `cta` e sem loja, 6 relacionados da mesma loja primeiro e logo depois os do `relatedArticles`, galeria sem item repetido, código da loja copiável no texto, corpo e topo sem as cores antigas nem o fundo de caderno), a trilha de todo artigo (home do idioma, lista, subpágina da loja em PT quando existe e artigo, igual ao JSON-LD, com o nome para o leitor de tela no idioma), títulos de seção sem repetição, cada nota editorial da review uma vez, dentro da seção em que está ancorada e no idioma do artigo, o nome da trilha das receitas, textos que citam o CECILIA010, a home, a estante de /reviews e das subpáginas de loja (os 12 primeiros artigos, a busca, as Novidades, as bolinhas, a trilha das subpáginas igual ao BreadcrumbList, as categorias da loja e Outras lojas, com imagem e JSON-LD de lista), a /reviews/outros (a bolinha da casa por último em /reviews e em Outras lojas, os cartões, nenhum link de cupom e o sitemap), as páginas de data (imagem e JSON-LD), /videos (o destaque, a grade na ordem, os chips, o JSON-LD de lista e nenhum nome de transição no HTML), as páginas de vídeo (trilha igual ao BreadcrumbList, h1 igual ao VideoObject, o player logo depois do h1 no formato do vídeo, a origem, o botão da loja e Mais vídeos), o "Ver todos os vídeos" da home, o tamanho do player no CSS, a imagem de compartilhamento das páginas de loja e o noindex do /categorias, o marca-texto dos títulos da home, os cards revelados na rolagem e nada escondido por ela no HTML, o CSS da rolagem só com o movimento liberado (sem @media not … and …), o movimento de /cupons e das páginas de loja (o .recorte só nas caixas com botão de copiar, a tesoura que corre, o verde fora do bloco de movimento, a etiqueta e o recorte que assentam sem opacity e as prateleiras em cascata com o ímã à direita) o selo da Hostinger em cada uma das 11 homes, e as homes de cada idioma (hreflang, JSON-LD, sem texto em português, links de loja só os da própria home com sponsored, menu e rodapé inclusive)
```

`npm run typecheck` antes do `build`: enumera tudo de uma vez e é muito mais rápido.

Teste que roda na cadeia do `build` (os `test:*` e `validate:*` de antes do `next build`) roda também no build da
Hostinger, a partir do archive, que não leva as imagens de artigo e de loja de `public/images`: para conferir uma
imagem, usar o `src/lib/generated/media-delivery-map.json`, nunca o arquivo no disco (`docs/DEPLOY-GUIDE.md`).
Loja nova em `/cupons`: a checklist "Loja nova" do `docs/MANUTENCAO-MENSAL.md`, seção 2.

⚠️ **Editou `content/reviews/*.json` ou `content/receitas/*.json` à mão?** O app não lê esses
arquivos direto em dev — ele lê `src/lib/generated/content-index.ts`, um índice gerado. Rode
`node scripts/content/build-index.mjs` antes de conferir a mudança no `localhost:3000` (o
`npm run build` já roda isso sozinho; só o `npm run dev` não regenera automaticamente).

## Architecture

**Next.js 16.1.4 App Router + SSR** — do NOT add `output: 'export'` to `next.config.mjs`; Hostinger Node.js Web App requires SSR.

### File mix: JS vs TSX
- `src/app/**` — JavaScript (`.js`) in the older routes; newer ones such as `cupons/` and `[locale]/` are TypeScript (`.tsx`/`.ts`)
- `src/components/sections/**` — TypeScript (`.tsx`)
- `src/components/ui/**` — TypeScript (`.tsx`)
- `src/lib/data.ts` — TypeScript (adaptador legado do conteúdo; ver Data layer)

### Path alias
`@/*` resolves to `src/*` (configured in `jsconfig.json`).

### Data layer

⚠️ **`src/lib/data.ts` não é mais a fonte de verdade do conteúdo.** A migração para JSON já
aconteceu:

| Conteúdo | Onde vive |
|---|---|
| Receitas e reviews | `content/receitas/*.json`, `content/reviews/*.json` + `_manifest.json` |
| Tipos do conteúdo | `src/lib/content/types.ts` |
| Cupons | `src/lib/couponsData.ts` (união `discount-code \| affiliate-link`) |
| Afiliados sem página (hoje a Shopee) | `src/lib/affiliateStores.ts`: loja só com o link de afiliado, sem página em `/cupons` nem bolinha; só o artigo de várias lojas lê (o slug só entra em `affiliate` em lista, e a linha da loja é só o nome e o "Ir à loja"). Loja que ganha página vai para `couponsData.ts` |
| Cupons em outros idiomas (hoje a SHEIN, a Hostinger, a Temu e o AliExpress) | `src/lib/couponTranslations.ts`: só texto e, quando a loja tem, o link internacional (`offerUrl`); códigos, datas e campanhas vêm do cupom em PT. Aceita loja de link e de código (a de código segue a `CODE_FIELD_POLICY`, e texto sem tradução some da página do idioma). Textos da interface da página de loja em `src/components/coupons/couponStoreCopy.tsx` |
| YesStyle: código de recompensa e cupons da loja | `data/coupons/yesstyle.json`, lido por `src/lib/yesstyleCoupons.ts`. Textos dos 11 idiomas em `src/components/coupons/yesstyleCopy.ts`, juntados aos dados em `yesstylePage.ts`. Manutenção na seção 3 de `docs/MANUTENCAO-MENSAL.md` |
| Locales e clusters i18n | `src/lib/i18n/locales.ts` e `src/lib/i18n/clusters/` |
| Vídeos | `src/lib/video-metadata.js` e `src/lib/video-pages.js` (com o `aspect` de cada vídeo); `/videos` e as páginas de vídeo montadas por `src/lib/videosHub.ts`, regras do navegador em `src/lib/videosShelf.ts` |
| Links da marca e redes sociais | `src/lib/brandLinks.ts` |

`src/lib/data.ts` ainda existe como adaptador legado: expõe `recipes`, `reviews` e
`publishedReviews` a partir do índice gerado, os tipos legados e helpers de receita e review.
Não acrescentar conteúdo editorial ali.

⚠️ **Arquivo `'use client'` não importa valores de `@/lib/data`** (`import type` é apagado na
compilação e não conta). O módulo carrega `src/lib/generated/content-index.ts` — todas as receitas
e reviews, ~2 MB minificado — e o webpack não separa o índice dos helpers: um único import
num componente cliente põe o índice inteiro no bundle de toda página que usa o componente (até
05/10/2026 o Navbar e o Footer faziam isso e cada página baixava ~2,8 MB de JS). O prefetch dos
`<Link>` espalha o efeito: ele baixa os chunks cliente da rota de destino, então o índice também
vai, em segundo plano, para toda página com link visível para uma página afetada. O cliente recebe
dados por props de um componente servidor ou de módulos sem o índice, como `src/lib/brandLinks.ts`.
Logo depois do `next build`, o `npm run build` roda `scripts/test-client-bundle.mjs`
(`npm run test:client-bundle`), que falha se algum chunk do navegador trouxer o índice.

O mesmo vale para o mapa de mídia (`src/lib/generated/media-delivery-map.json`, ~380 KB): `@/lib/resolve-media.mjs` só
entra no grafo do servidor. O componente cliente recebe a URL pronta por prop (nos artigos, `withDeliveredArticleMedia`,
de `src/lib/sectionMedia.ts`), e arquivo sem `'use client'` importado por um componente cliente conta como cliente, como
o `StoreLayout` e o `ReviewSectionVideo`. Basta um import para o mapa ir a muitas páginas: os componentes cliente
compartilhados herdam os chunks da primeira rota que os usa. O `test:client-bundle` também barra o mapa, pelos hashes
das URLs, e confere isso sem depender do nome do chunk.

Filtro que só muda a query string da mesma página (ex.: `/receitas`, `/reviews`) não usa
`router.replace`/`push`: o router baixa de novo o payload RSC da página — com todos os cards — a
cada clique. `/receitas` usa `window.history.replaceState`, que o Next sincroniza com o
`useSearchParams` sem ida ao servidor. A estante de `/reviews` e das subpáginas de loja
(`ReviewsBrowser`) usa `pushState` para categoria e ordem e `replaceState` para a busca, e lê a URL
com `useSyncExternalStore`; o `useSearchParams` fica num componente vazio com Suspense próprio, só
para avisar das mudanças, e assim o prerender não para no Suspense e o HTML estático traz os cards.
A busca grava na URL por um caminho só, com atraso de 120 ms depois da última tecla (campo vazio grava
na hora). O Voltar e o Avançar dentro da lista trocam o texto do campo pelo `q` da entrada aberta, e
uma gravação pendente nunca cai em outra entrada nem em outra rota: se a URL já saiu da lista, a
gravação some.
A grade de `/videos` (`VideosBrowser`) guarda a loja escolhida em `?loja=` do mesmo jeito. A leitura e
a gravação da URL das duas ficam em `src/components/ui/useListUrl.tsx` (`isOnList` e `urlSearchOf` em
`src/lib/listUrl.ts`), e a troca animada, em `src/components/ui/shelfTransition.ts`, fora do
`src/lib/viewTransition.ts`, que componentes servidor importam: o `flushSync` só existe no cliente.

### Busca (a lupa do header)

A lupa existe nos 11 idiomas e o campo é o `OmniSearch` (cliente), com os textos em
`src/components/search/searchCopy.ts` e os rótulos da lupa no `ShellCopy`. O PT busca em
`public/search-index.json` (receitas e artigos) e leva ao `/buscar`. Cada um dos 10 idiomas busca em
`public/search-index-<locale>.json`, só com as páginas de loja dele e os artigos da lista dele
(`createLocaleSearchIndex`, em `src/lib/siteSearch.mjs`), sem o `/buscar`: Enter abre o resultado. Os
índices saem do `node scripts/content/build-index.mjs`, que lê os textos das lojas (TS) com o tsx num
processo à parte (`scripts/content/locale-search-stores.mjs` e `src/lib/localeSearchStores.ts`); o
`npm run test:site-search` confere os gerados contra os dados.

### Sugestão de idioma

O site nunca redireciona pelo idioma do navegador: o robô do Google visita sem idioma e seria mandado para fora
do PT. Em vez disso, o `LanguageSuggestion` (`src/components/language/`, no `RootLayoutShell`) mostra uma faixa
quando o idioma do visitante é outro e a página declara a versão dele no hreflang. A regra fica em
`src/lib/languageSuggestion.ts`: o primeiro idioma do navegador que o site tem decide; sem nenhum, o inglês; site com
o idioma mas página sem a versão, nada. A faixa lê os `<link rel="alternate" hreflang>` do `<head>` (o mesmo dado do
SEO), fala no idioma que sugere (`languageSuggestionCopy.ts`, importado direto para os 11 textos não irem ao HTML),
só monta no navegador, espera o aviso de cookies e some para sempre ao fechar ou seguir (`ecc-lang-suggestion-v1`).

### Analytics e aviso de cookies (LGPD)

O GA4 (`src/components/Analytics.js`) e o Clarity (`src/components/Clarity.js`) só carregam com as duas
condições de `isTrackingAllowed` (`src/lib/consent.ts`): o host liberado (`shouldEnableAnalytics` e
`shouldEnableClarity`, de `src/lib/analytics.js`) e o aceite no aviso de cookies. É o que a
`/privacidade` promete (`src/lib/privacyPage.ts`); mexeu num, confira o outro.

- A escolha fica no `localStorage` (`ecc-consent-v1`: `granted` ou `denied`; outro valor vale como
  sem escolha), não em cookie. `src/lib/consent.ts` não importa React nem `@/lib/data`.
- O `ConsentBanner` (`src/components/`), no `RootLayoutShell` de todo idioma, só monta no navegador:
  o HTML do servidor nunca o traz, e o `test:build-output` confere isso nas homes de cada idioma.
  Aparece sem escolha guardada ou quando o botão "Preferências de cookies" do rodapé o reabre
  (`openConsentPreferences`). Recusar e Aceitar têm o mesmo tamanho e o mesmo peso. Quem troca o
  aceite pela recusa recebe a página de novo, porque os scripts não descarregam.
- Os textos do aviso e do botão do rodapé, nos 11 idiomas, ficam em
  `src/components/consent/consentCopy.ts`. A política só existe em português, e fora do PT o link
  avisa o idioma dela.

### Mídia (imagens e vídeos) — biblioteca CDN em migração

Existe uma frente em andamento (`docs/GUIA-MIDIA-EDITORIAL.md` e
`docs/plans/2026-09-06-biblioteca-midia-deploy.md`) migrando `public/images` e `public/videos`
para `https://cdn.emcasacomcecilia.com`, resolvido só na entrega. **Regra que não muda para
quem escreve conteúdo:** continue usando caminhos locais nos JSONs (`/images/reviews/marca/...`).
Não reescrever artigos com URL de CDN nem alterar chaves de `localVideoMetadata`/`video-pages` —
o resolvedor aplica o mapa exato (`src/lib/generated/media-delivery-map.json`) só na entrega, sem
tocar no conteúdo. Upload, verificação e deploy de mídia são scripts próprios em `scripts/media/`
(ver o guia) e não devem ser executados a partir de uma tarefa editorial comum.

### Classificação de Guias & Análises

Antes de criar ou revisar `content/reviews/*.json`, ler
`docs/GUIA-EDITORIAL-GUIAS-ANALISES.md`.

| Campo | Autoridade |
|---|---|
| `category` | classe editorial e navegação; enum de quatro valores |
| `reviewKind` | capacidades estruturais do template |
| `type` | rótulo público granular e livre |

Não inferir `category` de `type`, `reviewKind`, marca ou `pros/cons`, e não criar um campo
paralelo `editorialClass`. O Aliv Head Gel IWS é guia porque usa fontes públicas sem experiência
própria declarada; o Cobertor IWS Igloo é produto/experiência porque registra produto recebido,
vídeo, primeiras impressões e uso noturno.

### Artigos em outros idiomas

O árabe (`ar`, rota `/ar`) é o 11º idioma e escreve da direita para a esquerda. A base de direção (utilitários lógicos do Tailwind, `src/components/ui/direction.ts`, códigos com `dir="ltr"`, `npm run test:rtl`) está em `docs/superpowers/specs/2026-11-21-arabe-rtl-design.md`; o passo a passo de um idioma novo, em `docs/NOVO-IDIOMA.md`.

- Uma família é o conjunto de JSONs com a mesma `translationKey`, um por idioma, cada um com
  `locale` explícito. A URL sai sozinha: `/reviews/<slug>` em português e `/<locale>/reviews/<slug>`
  nos outros idiomas. Não se cria rota, hreflang nem entrada em `src/lib/i18n/clusters/` para isso.
- `npm run test:review-i18n`, que roda na build, exige as 11 versões de toda família, com o mesmo
  `affiliate` (no artigo de várias lojas, a mesma lista, na mesma ordem, e o mesmo `store` em cada botão de
  seção, foto e peça do card de estilo) e o mesmo `coupon`, e o link da
  página da loja no idioma do artigo: `/cupons/<marca>` em português e `/<locale>/coupons/<marca>` nos outros.
- SHEIN, YesStyle, Hostinger, Proton e Starlink são lojas internacionais (`INTERNATIONAL_STORES`, em `storeBanners.ts`; para pôr um parceiro novo, a checklist "Parceiro internacional" em `docs/MANUTENCAO-MENSAL.md`): o link e o
  código levam o visitante à loja da região dele, então valem em todo idioma, `br.shein.com` inclusive. Nenhum texto
  fora do PT diz que um código ou uma campanha da SHEIN é "da SHEIN Brasil": não existe programa da SHEIN por país.
- A interface do artigo que não é conteúdo (selo do tipo, veredito e nota, ficha do produto, bloco de
  vídeo, galeria, barra de compartilhar, nome da trilha para o leitor de tela, rótulo e fechar da nota
  editorial) tem o texto nos 11 idiomas em `articleCopy.ts`, `galleryCopy.ts` (ambos em
  `src/components/review/`) e `shared/shareCopy.ts`; o dock e a sidebar seguem em `sidebarCopy.ts`.
  Texto novo no artigo vai nesses arquivos, nunca solto no JSX. A nota editorial
  (`EditorialNotePill`, nos componentes de `src/components/editorial/`) é componente de cliente: o
  template, no servidor, passa os rótulos prontos de `getEditorialNoteLabels`, obrigatórios (as
  receitas passam os do PT). O nome da trilha é o mesmo das páginas de loja
  (`couponStoreCopy.tsx`), e o `test:review-i18n` confere. O `test:review-i18n` barra campo igual ao
  português (salvo a lista de palavras iguais nas duas línguas) e o `test:build-output` barra texto
  em português nas páginas fora do PT e confere o veredito da sidebar e o `<head>` (canonical e
  hreflang dos 11 idiomas, x-default no inglês) de todo artigo de família. O `type` da review
  (rótulo do tipo no cabeçalho, na vitrine por idioma e nos relacionados) é conteúdo, mas sai no
  idioma da versão: o `test:review-i18n` barra `type` igual ao do PT, salvo "Editorial" em en e es
  (`TYPE_SAME_AS_PORTUGUESE`), e, em ja, ko e zh, `type` só em letras latinas; em ar, em escrita árabe. Os termos de cada
  idioma estão na tabela do Job 4 do vault (seção 3, item 4). Os cards de artigos relacionados
  seguem fora dessa conferência.
- A vitrine em português (`/reviews`, home e busca) só mostra artigos em português, pelo `locale`.
  As versões em outros idiomas seguem com `hideFromPortugueseListings: true`, que o
  `validate:content` cobra nas famílias registradas em `clusters/yesstyle.ts`.
- Toda seção de FAQ vira o acordeão do artigo e entra no `FAQPage` do schema pelo título, que precisa
  estar em `isFaqHeading`; o Job 4 do vault traz o título de cada idioma. Os dois tiram os itens da
  mesma função, `getFaqItems`, que deixa de fora o item sem "pergunta? resposta". As duas ficam em
  `src/lib/faq.ts`, sem imports porque o acordeão é componente de cliente. O `test:review-i18n`
  confere o formato de cada item e exige a seção em todas as versões quando a família tem FAQ.
- O markdown curto do texto dos artigos (`[texto](/caminho ou https://…)` e `**negrito**`) é lido por
  `src/lib/inlineMarkdown.ts`, o mesmo código na página (`AnimatedTextHighlight`) e no `FAQPage`: a
  pergunta sai em texto puro e a resposta em HTML, com `<a>` de href absoluto e `<strong>`. O texto
  do áudio e do tempo de leitura (`plainTextBody`, de `contentSectionsToPlainText`) passa por ele nos
  mesmos campos que a página: parágrafos, parágrafos finais (`postParagraphs`), bullets, acordeão
  (`accordionBlock`) e o destaque; o título e o aviso da seção a página mostra crus, e não levam marcação. Formato novo de marcação entra nesse módulo, nunca num regex à
  parte. O `test:build-output` compara as perguntas e as respostas do acordeão com o `FAQPage` de cada
  artigo, e o `validate:content` barra `](` e `**` no `plainTextBody` de todo artigo.
- Texto sem cara de prontuário nos artigos em português (`validate:content`, que roda no build; regras em
  `scripts/review-prose-checks.ts`): no máximo 2 datas no corpo (8 com
  `bodyDatesReason`: `campanha`, `prazo-entrega` ou `reclame-aqui`; o `editorialNote` não conta), nenhuma data em
  título de seção, legenda de foto ou FAQ e nenhuma seção "Nota de transparência" (a nota sai no cabeçalho). Os
  artigos de antes da regra (31/10/2026) estão em `scripts/review-prose-baseline.json`, que só encolhe: artigo fora
  dela que fura a regra, ou artigo dela que piora, quebra o build, e quem corrige um artigo baixa ou tira a entrada
  dele, como o erro pede.
- Snippet com o código (`metaDescription`) em todo artigo em português com `coupon` (`checkSnippet`, em
  `scripts/review-prose-checks.ts`; o `validate:content` barra): código exato e % na primeira frase, o código terminando
  até o caractere 100, no máximo 155 caracteres, sem data com dia, sem R$ (salvo o preço da promoção em artigo com `bodyDatesReason: "campanha"` e o valor de regra da loja, como "acima de R$ 99" ou "pedido mínimo de R$ 100")
  e sem abrir com "Cupom <loja>"; na YesStyle, nunca "cupom CECILIA010"; na SHEIN, sem % e sem "SHEIN Brasil". As
  exceções (a Magalu e alguns slugs) ficam em `SNIPPET_EXCEPTION_*`, com o motivo. Os artigos de antes da regra (04/11/2026)
  estão em `scripts/review-snippet-baseline.json` (slug → problemas), que só encolhe: quem corrige um artigo tira a entrada.
- Título de busca (`seoTitle`, ou o `title` sem ele) até 600 px no Google em pt, en, es, fr, de e it (`scripts/review-title-width.ts`;
  o `validate:content` barra): a largura vem da tabela de `src/lib/googleTitleWidth.ts`, e quem escreve mira 590 px com o
  `npm run title:width -- "<título>"`. O nome do site (` - Em Casa com Cecília`, 227 px) entra no `<title>` só quando o título com ele
  cabe em 590 px (`getReviewDocumentTitle`), e nunca em ar, ja, ko e zh. Os artigos acima de 600 px em 02/12/2026 estão em
  `scripts/review-title-width-baseline.json` (slug → título registrado), que só encolhe: título que passa a caber pede para tirar
  a entrada, e título editado tem de caber. A lista guarda o texto, não a largura, para uma mudança na tabela não derrubar o build.
- Subtítulo (`description`) com no máximo 180 caracteres em todo idioma (`MAX_DESCRIPTION_LENGTH`, em
  `scripts/review-prose-checks.ts`; o `validate:content` barra): uma ou duas frases, de 150 a 180, nunca o sumário do
  artigo. Ele sai embaixo do título, no JSON-LD e no começo do "Ouvir"; o snippet do Google e o `llms.txt`
  usam o `metaDescription` (com fallback para o `description`).
- O processo editorial (pauta, redação, revisão, JSON e gates) está no vault
  `docs/Memoria de Artigos/memreview`, a partir de `00_Sistema/AI-PRIMING-INDEX.md`.

### Component layers
- `src/components/ui/` — Shared building blocks: `focusRing.ts` (`FOCUS_RING`, `FOCUS_RING_ON_DARK`), `ScrollRow`, `RevealSection`, `CategoryIcon`, `cardDecor.ts` (the fridge-magnet cards; `couponCardDecorAt` keeps the magnet on the right and makes the yellow one navy on the coupon cards, whose price band is yellow), `useBubbleTilt.ts` (the store bubbles' mouse tilt), `useRowScroll.ts` (the row with arrows), `CampaignWindow.tsx` (shows its children only inside a time window, after the build state on hydration, and checks the window again every minute and when the tab becomes visible: the store banners and the coupon codes with a deadline) and `StoreMark.tsx` (what goes inside the store disc, shared by the home and `/reviews`: the store's own bubble mark, the optional `bubble` of `couponsData.ts` (`{ src, background? }`, a transparent 512 × 512 mark that carries its own optical margin (rule in `docs/GUIA-MIDIA-EDITORIAL.md`), in a square of 64% of the disc, over the cream or over the brand colour with a 2px cream gap to the ring), else the `brandLogo`, else the initials; `getStoreMark`, in `homeStores.ts`, builds the data for both; a server component, so keep `'use client'` out of it).
- `src/components/sections/` — Page sections: the D2 home (`HomeStoreStories`, `HomeStoreStrip` (the store bubbles), `HomeCeciliaPanel`, `HomeLatest`, `HomeEvent`, `PopularRecipes`, `MyLinks` (with `OfferCarousel`), `CTA`, the last two wrapped in `HomeSection`) and `EventHubPage`, which reads the data and wraps `EventHubView` (the date page itself, rendered by `test:home-events`; it must not import `next/font`, which does not run under tsx). `Navbar` and `Footer` live in `src/components/`; the `Navbar` mounts the header from `src/components/header/` (`DesktopNav`, `MobileHeader`, `SiteName`, `LanguageSwitcher` and `useActiveNav`, which reads the URL). The menu data and the "you are here" rule (`getShellMenu`, `getActiveNav`, `getAriaCurrent`) live in `src/lib/i18n/shellMenu.ts`, the Dicas labels included (PT only); outside PT the menu is Guias and Coupons (`/<locale>/coupons`, active on the hub and on everything under it, the YesStyle and the translated stores included), with no store links in the header; the effects live in `globals.css` with the `header-` prefix, all of them inside `prefers-reduced-motion: no-preference`.
- `src/components/reviews/` — a estante de `/reviews` e das subpáginas de loja: `ReviewsBrowser` (busca, categorias, ordem, grade ou lista, "Carregar mais", a URL e a troca animada), `ReviewShelfCard` e `ReviewShelfRow`, `ReviewsNewRow` (Novidades), `ReviewsStoreStrip` e `StoreBubbleLink` (bolinhas) e `TrackedReviewsLink` (`reviews_route_click`). As regras que o navegador usa ficam em `src/lib/reviewsShelf.ts`; os dados, montados no servidor, em `src/lib/reviewsHub.ts`. A bolinha "Outros" (a casa, `ShelfStoreMark`) é sempre a última de "Por loja" e de "Outras lojas", e leva a `/reviews/outros`: os artigos sem `affiliate` ou de loja pausada, com o mesmo mínimo de 3 das lojas (`getOthersShelfContent`; `outros` não pode ser slug de artigo nem de loja, o `test:reviews-hub` barra). O ímã dos cartões (`cardDecor.ts`), a inclinação das bolinhas (`useBubbleTilt.ts`) e a fila com setas (`useRowScroll.ts`) ficam em `src/components/ui/`, usados também pela home.
- `src/components/videos/` — `/videos` e as páginas de vídeo: `VideoCard` (o cartão vertical, também nos Últimos vídeos da home), `VideoRow` (as filas: os Últimos vídeos da home, o canal e Mais vídeos), `VideoFeatured` (o destaque), `VideosBrowser` (os chips das lojas, a grade e o `?loja=`), `VideoChannelRow` e `VideoChannelStrip` (o canal e o "Inscrever-se no canal"), `VideoPlayer` (o player no formato do `aspect`), `VideoSourceCard` (a origem e o botão da loja) e `TrackedVideosLink`/`VideoPageLink` (`videos_route_click`). Os dados, montados no servidor, ficam em `src/lib/videosHub.ts`; as regras que o navegador usa, em `src/lib/videosShelf.ts`. A trilha visível das páginas de lista e de vídeo é o `PageTrail` (`src/components/ui/`).
- `src/components/sections/CeciliaProfile.tsx` (the photo card, the follower numbers and the social icons) is shared by the PT home panel and by the home of every other language, so editing it changes both. The other-language home reuses `HomeStoreStories`, `HomeCeciliaPanel` and `HomeLatest`; there are no `LocaleHome*` sections any more.
- `src/components/Footer.js` is the footer in columns (Explorar, Em Casa, Parceiros in PT; outside PT, Explorar with Guias and Coupons, and Help (Ajuda, Help, Aide… in each language) with the FAQ, Contato as a `mailto:` and the Media Kit in a new tab). It reads the links from `getShellMenu` (`footerLabels` PT only, `footerFaq`, `mediaKitLabel`), the same source as the header; `ShellCopy.footerExploreLabel` and `footerHelpLabel` have the titles in the 10 languages (the PT one stays "Em Casa"). `test:build-output` checks the last `<footer>` of the PT home and `/en/reviews`.
- Each route group has its own root layout (`src/app/(pt)/layout.js`, `src/app/(en)/layout.tsx`… and `src/app/[locale]/layout.tsx`). All of them render `RootLayoutShell` (`src/components/RootLayoutShell.tsx`): `Navbar → {children} → Footer`. The event route group `src/app/(festival)/layout.tsx` (`/blackfriday` and `/blackfriday/[slug]`, `noindex, nofollow`, ISR `revalidate = 300`) also renders `RootLayoutShell` with `chrome={false}` (dark stage `#090614` without `Navbar`/`Footer`), reads live partners, campaigns and published guides via `src/lib/festivalBlackFriday.ts` (`inferCouponPercentValue` counts only fixed `%` discount codes), tracks clicks/copies with `placement: 'festival_blackfriday'`, and switches copy from `"Black Friday"` to `"Festival de Cupons"` after `30/11`. `test:build-output` verifies `/blackfriday` and all `/blackfriday/[slug]` pages.

### Artigos: sumário no celular

- `ReviewNotebookTemplate` monta o artigo. A seção atual e o progresso de leitura vêm de
  `useReadingPosition`, que alimenta o `ReviewSidebar` (desktop) e o `ReviewMobileBottomBar`
  (celular: dock `sticky` e gaveta do sumário num `<dialog>` aberto com `showModal()`).
- Os textos dos dois, nos 11 idiomas, ficam em `src/components/review/sidebarCopy.ts`; o rótulo de
  cópia do código vem de `couponCopyLocale.ts`, e o botão de copiar é o `CopyCodeButton` de
  `CouponActions.tsx` nos dois. `npm run test:build-output` confere a sidebar de cada artigo no
  idioma dele.
- Os relacionados da sidebar e da gaveta (`relatedArticles` do JSON) mostram o título atual do artigo de
  destino, pelo `resolveRelatedArticleLinks` (`src/lib/review-template-props.js`): o item é só
  `{ "slug" }`, e o `validate:content` barra o `title`. Sem destino, o que só acontece no `/preview`, o link
  mostra o slug.
- O dock e a gaveta ficam direto no `<body>`: dentro do fundo editorial, `.editorial-ambient-bg > *`
  troca o `sticky` por `relative`. `npm run test:build-output` confere isso em todos os artigos.
- Com a gaveta aberta, o resto da página fica inerte. O que precisa de foco nesse momento vai
  dentro do `<dialog>`, como o fallback de cópia de `clipboardUtils.ts`.
- As peças do visual da D2 ficam em `src/components/review/article/`; o `ReviewNotebookTemplate` só as
  monta. `ArticleHeader`: trilha ("Guias & Análises" e, no artigo em PT de uma loja com subpágina `/reviews/loja/<marca>`,
  o nome da marca na trilha e no `BreadcrumbList`) com o selo do tipo em linha logo depois da `<nav>`, título (`37px` no
  celular, `60px` no computador), subtítulo (`13px` no celular, `16px` no computador), linha de dados (autor, datas de
  publicação e atualização abreviadas no celular, nota quando há e tempo de leitura, em `12px` no celular para caber
  numa linha, onde o artigo atualizado mostra só a data da atualização; o "Ouvir" fica no título da primeira seção do corpo, pelo `headingAction` do `ReviewContentSections`,
  com o rótulo curto `listenShort` no celular), seletor de idiomas (`LanguageSwitcher`) recolhido em uma linha no celular
  (`aria-expanded`) e aberto em linha no computador com uma única lista de `<a hreflang>` no HTML inicial, transparência
  numa linha (`<details>`), o recorte do topo e a foto. A foto antes
  do título ficou no ar de 03/11 (#518) até a volta, a pedido do Bruno.
  `ArticleCouponCutout` tem três variantes, `top` (abaixo da introdução, acima da foto), `end` (bloco da
  loja) e `sidebar`; o copiar é o `CopyCodeButton`, com a tesoura e o verde de `/cupons`. No celular, o `top` enxuga o
  cartão (`compactMobile` em `CutoutCode` com `<bdi dir="ltr">`, título e desconto na mesma linha e botões de `40px` lado
  a lado quando cabem); o `sidebar` usa os botões compactos (`PRIMARY_ACTION_COMPACT` e `SECONDARY_ACTION_COMPACT`, de
  `CouponBlocks.tsx`: 44px no celular); `/cupons`, as páginas de loja e o `end` seguem com os de sempre. Na loja com código com prazo (o
  `limitedCodes` de `couponsData.ts`, hoje o CECIEMCASA15 da I Wanna Sleep), o artigo em PT que usa o código de sempre
  leva no fim dos três recortes e no card da gaveta uma faixa amarela que copia o código com prazo
  (`ArticleLimitedCodeLines`, com o `limitedCodes` do bloco e a frase pronta de `limitedCodeLine`, `articleCopy.ts`). Ela
  só monta no navegador e dentro do prazo (`CampaignWindow` com `hiddenInHtml`): o HTML visível leva só o invólucro
  vazio com o `data-nosnippet`, que o Google respeita no texto que o navegador põe. O payload do React (as tags
  `<script>`) leva o código e as datas dos prazos até o próximo deploy, porque os artigos são estáticos; o navegador
  esconde o que venceu. Ao montar, a faixa não mexe no código nem nos botões do recorte, mas desce o que vem abaixo (no
  topo, a foto). Copiar pela faixa também deixa o recorte verde e mostra a dica de onde colar. O `test:article-d2`
  confere a escolha com datas fixas e, nos dados, que todo artigo em PT da loja com o código de sempre leva o prazo e
  nenhum outro o leva. O `test:build-output`, na hora do build (o mtime do HTML, não o relógio), confere um invólucro
  vazio em cada um dos três recortes, depois do link da loja e antes da dica de copiado, e um na gaveta; o código e as
  datas de cada prazo só no payload (nem no HTML, nem no `<head>`, nem no JSON-LD); e, no artigo sem a faixa, nenhum
  código com prazo dos dados, vencido ou não. Os artigos fora do sitemap passam pela mesma conferência. O fim
  (`ArticleEnd`, dentro da coluna do artigo) vai nesta ordem: vídeo, galeria, veredito (só produto), bloco da
  loja (`ArticleStoreBlock`, `id="loja"`) ou, sem loja mas com `cta`, `ArticleAffiliateBlock` ("Ver na
  <loja>", sempre com o `cta.url` de afiliado e `rel` sponsored), caixa da Cecília (`ArticleAuthorBox`),
  a barra de compartilhar e `ArticleRelated` (6 cartões da estante). O "Ir para a loja" dos recortes vai ao
  link de afiliado da loja: um `cta.url` interno (a página de cupons do site) cede ao `offerUrl`, e o
  `storeSponsored` do bloco dá o `rel` sponsored. Nos artigos com `bruno-luiz` em `review.authors`, a caixa do
  Bruno (`ArticleBrunoBox`, `data-article="autor-bruno"`) vem logo depois da da Cecília; em PT leva o link
  externo do Sonar de Ofertas (sem sponsored), nos outros idiomas não tem link.
- Os dados vêm de dois módulos de servidor: `src/lib/articleStore.ts` (`getArticleStoreBlock`: código, tipo
  do código, desconto, `cutoutNote`, `productLinks` — como os 5 produtos da Proton nos 11 idiomas, desenhados em `#loja` como `data-article="produtos-loja"` — e as regras da loja; na YesStyle, os textos do código de recompensa da página; sem
  loja devolve `null`) e `src/lib/relatedReviews.ts` (`pickRelatedReviews`: mesma loja primeiro, na ordem de sempre;
  depois os do `relatedArticles` do JSON, na ordem dele; depois categoria e tipo, no idioma do artigo). Nada `'use client'` importa o primeiro.
- O código da própria loja citado no corpo (`HighlightCoupon`) copia ao toque, com o mesmo
  `CopyCodeButton` (`review_inline`); os outros códigos destacados no texto ficam sem botão.
- O dock do celular aparece depois que o recorte `#cupom-artigo` sai pela parte de cima e some enquanto o
  `#loja` está na tela. Os ids ficam em `articleAnchors.ts` e a regra em `dockVisibility.ts`; sem recorte
  (artigo sem loja), o dock aparece na primeira seção. À direita do sumário, o dock leva o link da loja da gaveta
  (`review_mobile_dock`): com código e link externo (cupom, recompensa ou indicação), é o código à vista, que copia e
  abre a loja em nova aba ("copiar e ir"); sem código (loja só de link, como a Proton, ou artigo só com `cta`), o
  próprio link, com o mesmo rótulo. Com link interno, fica só no copiar. Na sidebar, o sumário tem altura máxima e rola
  por dentro para o recorte continuar à vista.
- "Copiar e ir para a loja" (`CopyAndOpenStoreLink`, de `CouponActions.tsx`): nos recortes do artigo com código e link
  externo (topo, lateral e fim, inclusive no código de indicação da SHEIN, cujo `goHint` orienta pesquisar no app ou no
  site; em PT o link já leva o `4CW5Y` na busca, e nos outros 10 idiomas abre o `onelink.shein.com`), no dock dos
  artigos e no recorte do topo das páginas de loja, o botão principal copia o código e abre a loja em nova aba, com
  "Só copiar o código" embaixo (no dock dos artigos, na gaveta; no `CouponDock` das páginas de loja, o botão do código
  só copia ao lado do botão "Ir para a loja") e a linha de que o código fica copiado (`goHint`). Sem código (loja só de
  link, como Proton, Starlink, AliExpress, Temu e Lejour), os recortes do artigo mostram o `cutoutNote` localizado antes
  do botão da loja. A cópia e o clique na loja são dois eventos, com o placement de cada lugar. Quem volta da
  aba da loja encontra um aviso verde fixo no topo, com o código e onde colar (`copiedHint`, de `articleCopy.ts`), até
  fechar. O aviso é um só por página (o do último código), num portal no `<body>`: dentro do dock, o `translate` prenderia o
  `fixed` a ele, e o `inert` o esconderia. Os rótulos ficam em `couponCopyLocale.ts`, que o `couponStoreCopy.tsx` lê; o `test:build-output` confere o
  par de botões em cada recorte e o "copiar e ir" do dock contra o link da gaveta.
- `placement` dos eventos `coupon_copy` e `coupon_store_click` dos artigos: `review_top`, `review_inline`,
  `review_sidebar`, `review_mobile_dock`, `review_mobile_drawer` e `review_end`, mais `review_banner_top`,
  `review_banner_mid`, `review_banner_end` e `review_styling` (só `coupon_store_click`, sem `coupon_code`). `review_final_cta` e
  `review_verdict` saíram; componente novo do artigo passa sempre um desses. A faixa do código com prazo usa o
  `placement` do recorte ou da gaveta em que está, e o `coupon_code` separa os dois códigos no `coupon_copy`; o "Ir para
  a loja" do recorte manda sempre o código de sempre no `coupon_store_click`, mesmo depois de copiar o com prazo.
- Card de estilo dos artigos de roupa ("Como usar / Ocasião / Combina com"): o campo `styling` da seção
  (`{ layout?: 'tabs' | 'tags', items: [...] }`, tipos em `src/lib/content/types.ts`), desenhado por
  `ArticleStyling` (`src/components/review/article/`) no fim da seção. Cada seção escolhe o modelo: `tabs` (o padrão),
  um card por peça com uma aba por campo, ou `tags`, as peças como etiquetas lado a lado, com tudo à vista. Por peça:
  `piece` e ao menos um de `howTo`, `occasion` e `pairsWith` (1 a 4 itens; com `url` é peça da loja, link de
  afiliado com sponsored e `note` opcional; sem `url`, básico do armário), mais `url` da peça e `variants` (cor,
  `swatch` em #rrggbb, `pairsWith` e `avoid`) opcionais; de 1 a 3 peças por seção, sem markdown e sem preço. Os
  rótulos, nos 11 idiomas, ficam em `src/components/review/stylingCopy.ts`. O `validate:content` confere o dado e o
  `test:build-output`, o card no HTML (modelo, texto das abas fechadas, rótulos do idioma e sponsored). Numa família,
  o `test:review-i18n` exige em toda versão os cards do português, na mesma ordem, com o mesmo modelo, as mesmas
  peças, links, campos e cores, e o como usar, a ocasião e a nota do link traduzidos (nome da peça e básico do
  armário podem repetir o PT); os rótulos entram na conferência de interface igual ao português.
  Nos artigos de `scripts/styling-required.json`, o card é obrigatório nos capítulos listados: o `validate:content` barra a falta dele. A lista é explícita, sem regra por slug ou loja, porque reputação e cupom não levam card; o Job 4 acrescenta a entrada de cada artigo novo de moda.
- Quadro "Leve se / Passe se" dos guias e comparativos: o campo `decision` do artigo (`{ takeIf: [...], skipIf: [...] }`, de
  1 a 3 frases cada, sem markdown e sem "R$"), desenhado por `ArticleDecision` (`src/components/review/article/`, com as
  listas `ProsConsList` dos prós e contras) logo antes do FAQ, acima do banner do meio; sem FAQ, depois da última seção.
  Sem estrelas, nota nem schema de Review; o review de produto não leva o campo (tem os prós e contras), e o
  `validate:content` barra. Rótulos nos 11 idiomas em `articleCopy.ts` (`decisionLabel`, `decisionTakeIf`, `decisionSkipIf`).
  Numa família, o `test:review-i18n` exige o quadro em toda versão quando o PT tem, com o mesmo número de frases e nenhuma
  igual à do PT; o `test:build-output` confere o lugar, os rótulos, as frases e que nenhuma vai ao JSON-LD.
- Blocos interativos do caderno nas seções (`ContentSection`, tipos em `src/lib/content/types.ts`, rótulos nos 11 idiomas em
  `src/components/review/notebookCopy.ts`, desenhados em `src/components/review/article/`):
  1. `metrics` (`ArticleMetrics`, `data-article="metrics"`): faixa de 2 a 6 indicadores (`items: [{ label, value, unit?, note? }]`)
     com rodapé opcional (`summary: { badge?, text }`), generalizando os painéis de reputação (Reclame Aqui/Trustpilot) e medições técnicas.
  2. `comparisonTable.filters` (`ComparisonTableBlock`, `data-article="table-filters"`): de 2 a 6 pílulas por perfil acima da tabela
     (`filters: [{ label, rows: [0, 2, ...] }]`). No HTML inicial todas as linhas saem visíveis sem `hidden` (indexação integral por Google/Bing/IAs).
  3. `checklist` (`ArticleChecklist`, `data-article="checklist"`): lista clicável de 2 a 8 passos (`{ title?, items: [...] }`)
     para conferência antes do pagamento, usando `role="checkbox"` separado do texto para conviver sem `<button>` aninhado com o `HighlightCoupon`.
  4. `simulator` (`ArticleSimulator`, `data-article="simulator"`): simulador em abas de 2 a 4 cenários reais verificados no carrinho
     (`{ title?, scenarios: [{ label, lines: [{ label, value, highlight? }], totalLabel?, totalValue, note? }] }`), com todos os cenários presentes no HTML inicial.
  O `validate:content` valida limites e marcação, `contentSectionsToPlainText` inclui os quatro no áudio/tempo de leitura, `test:review-i18n`
  cobra paridade estrutural nas famílias e idioma fora do PT, e `test:build-output` confere o HTML gerado.
- Link no texto dos artigos e das receitas (`[texto](https://…)`, inclusive em tabela e FAQ, pelo `AnimatedTextHighlight`): sai com
  `rel="sponsored"` só quando o domínio é de loja parceira ou de programa de afiliado (`PARTNER_HOSTS`, em `src/lib/partnerHosts.ts`, que vale
  para os subdomínios); gov.br, Reclame Aqui, imprensa e fabricante que não é parceiro saem só com `noopener`. Domínio novo no texto
  entra numa das duas listas (a outra é `scripts/non-partner-hosts.json`), ou o `test:partner-hosts` barra o build. Loja nova em
  `couponsData.ts` leva o domínio para `PARTNER_HOSTS`.
- Botões dos links de seção (`section.links`, `ReviewSectionContent`): o link externo com `sponsored` fica laranja, como os
  botões do artigo que levam à loja; os outros, inclusive os internos para `/cupons`, ficam brancos. O `test:build-output` confere.
- Artigo de várias lojas (`"affiliate": [...]`, 2 a 4 lojas, sem `coupon` nem `cta`; plano em
  `docs/superpowers/plans/2026-11-09-artigo-varias-lojas.md`): não tem loja principal. Na lista valem a loja de código
  comum, a loja só de link (com ou sem código de indicação, como a SHEIN e o 4CW5Y) e o afiliado sem página
  (`affiliateStores.ts`); código de recompensa (YesStyle) e loja com faixas ficam de fora. Vale em qualquer idioma e em
  família, mas toda loja da lista tem de valer no idioma do artigo, e nenhuma linha some num idioma: fora do PT, a loja
  de `couponsData.ts` precisa de página de loja no idioma (`hasTranslatedStorePage`, de `articleStore.ts`: hoje SHEIN,
  Temu, AliExpress e Hostinger), porque as regras e os textos das outras só existem em português, e o afiliado sem
  página vale só nos `locales` dele. Numa família, portanto, a lista só leva lojas que valem nos 11 idiomas. Fora do
  PT, o bloco de cada loja sai da tradução dela (desconto, regras, link e `/<locale>/coupons/<loja>`), e o cartão do
  artigo nas listagens leva "A e B" ou "N lojas parceiras" no idioma dele (`STORE_LABELS`, em `reviewStores.ts`). As lojas se leem só por
  `src/lib/reviewStores.ts` (`getSingleStoreSlug` dá vazio para a lista: nada usa a primeira). O artigo entra na estante
  de todas; no topo, na lateral e no fim, `ArticleStoreCodes` mostra uma linha por loja (`getArticleStoreBlocks`), sem
  banners de campanha; no celular, o dock mostra "Ver códigos (N)" e abre a gaveta nas linhas. Os blocos saem na ordem
  da lista; o do afiliado sem página é só o nome e o link, e fora das listagens ele não existe (sem bolinha, aba,
  subpágina nem nome no cartão: o artigo conta para as lojas de `couponsData.ts`). Com alguma loja sem código, o título
  e o botão do dock falam de lojas ("Lojas deste artigo", "Ver lojas (N)"), por `getStoreListTitle` (`articleCopy.ts`)
  e `getViewStoresLabel` (`sidebarCopy.ts`), sobre `everyStoreHasCode`. Link de seção, foto com
  link e peça do card de estilo levam `store`, uma das lojas; o de loja pausada sai sem link. O
  `validate:content` (`scripts/multi-store-checks.ts`) barra o que foge disso; `MULTI_STORE_CONTENT_ALLOWED`, ligado desde
  10/11/2026, desligado barra qualquer artigo com lista. O `test:review-stores` e o `test:build-output` conferem.
- Foto de produto com link: o `href` opcional da imagem da seção (`image` em forma de objeto ou item de `images`,
  `ContentSectionImage`) faz da foto o link de afiliado do produto (`CouponStoreLink`, sponsored, nova aba,
  `review_image`), com o selo "Ver na <loja>" na foto e no lightbox e o nome do link "Ver na <loja>: <alt>" avisando a
  nova aba (`viewProduct` e `viewProductNamed` de `galleryCopy.ts`, nos 11 idiomas). O "Ampliar" vira um botão à
  parte, logo depois do link e fora dele; foto sem `href` segue sendo o botão que amplia. A loja chega ao
  `ReviewInlineImage` pelo `storeBrand` que o template passa às seções. O `validate:content` exige https, o
  `test:review-i18n` o mesmo `href`, foto a foto, em toda versão da família, e o `test:build-output`, o link sponsored
  com o nome do idioma e o botão fora dele.
- Banners de campanha da loja ("Publicidade"): a rotina (onde procurar, calendário, regras e checklists) está no
  `docs/CAMPANHAS.md`. Cada campanha é um arquivo em `content/campanhas/<id>.json` (o nome é o `id`), com a fonte (`source`) e a data em que foi vista (`verifiedAt`). O `build-index` junta os arquivos em
  `src/lib/generated/store-banners.ts`, tipado pelo `StoreBanner`, e o `src/lib/storeBanners.ts` guarda só o tipo e
  as regras. Chaveadas pelo `affiliate`, entram sozinhas em todo artigo da loja. A campanha leva só o texto em
  português (sai só nos artigos em PT e pode levar à loja brasileira, `.com.br` inclusive) ou os 11 idiomas (sai em
  todas as versões, com um link que vale em todas, nunca de um país só, salvo nas lojas internacionais); o
  `test:store-banners` barra o meio-termo. O
  `top` vai logo depois da 1ª seção do corpo, o `mid` logo antes do FAQ (sem FAQ, da última) e o `end` logo depois
  da última seção (do FAQ, quando ele fecha o corpo; abaixo do quadro de decisão), só em artigo de 4 seções ou mais,
  pela prop `slots` do `ReviewContentSections`. O banner
  (`ArticlePromoBanner`, de `src/components/review/article/`) fala só da campanha: nunca cita o código da loja nem diz
  que soma com ele. O selo vem de `adLabel` (`articleCopy.ts`). Datas com `-03:00`; o artigo é gerado no build, então
  a campanha que começa ou vence entre dois deploys aparece ou some no navegador (`CampaignWindow`): a que ainda não
  começou vai no payload e fica fora do HTML. Cada lugar leva uma fila (`getArticleStoreBanners`): campanhas da mesma
  loja e do mesmo lugar podem esperar uma depois da outra (o esquenta e a Black Friday), desde que os prazos não se
  sobreponham (`storeBannersOverlap`), e entram no ar no deploy antes do início. O `test:store-banners` barra a
  sobreposição e avisa para apagar o arquivo da vencida e para reconferir a campanha sem `endsAt` conferida há 7 dias
  ou mais (avançar o `verifiedAt`; o aviso não derruba o build). Campanha
  que só vale com o código da loja leva ao nosso artigo sobre ela (`href` `/reviews/<slug>` da mesma loja, com
  `endsAt`), link interno sem sponsored e fora do próprio artigo. O `test:build-output` confere o lugar, o link, o
  `rel` e os textos em todo artigo. Ele confere as campanhas e os códigos com prazo (da página da loja e da vitrine da
  home) pela hora em que o build gerou cada página, o mtime do HTML, e não pela hora do teste: o build que cruza o
  início ou o fim de um prazo não quebra.
  A campanha pode levar o `code` da própria loja (o 37S3442 da SHEIN), nunca o nosso: o banner o mostra com a frase de
  pesquisar no app (`bannerCodeHint`, `articleCopy.ts`). As mesmas campanhas vão à página da loja (`StorePageBanners`,
  de `src/components/coupons/`, por `getStorePageBanners`): em `/cupons/<loja>`, nas traduzidas e nas 11 da YesStyle,
  todas as da loja que não acabaram e têm o texto do idioma, logo antes das regras ("Regras sem letra miúda"; na
  YesStyle, "como-funcionam"), medidas como `coupon_page_banner`. A antiga seção "Campanhas ativas" (`coupon.campaigns`)
  saiu: campanha da loja é sempre um arquivo de `content/campanhas/`.
- Texto que é item flex (bullets, prós e contras) precisa de `min-w-0` para quebrar endereços
  longos; o contêiner do artigo já tem `wrap-break-word`.

### Home (D2)

- `src/app/(pt)/page.js` monta, nesta ordem:
  - a vitrine (`HomeStoreStories`, com o painel da Cecília e uma aba por loja ativa de
    `couponsData.ts`);
  - o "Acabou de sair" (`HomeLatest`);
  - a data comercial (`HomeEvent`, só em campanha). O topo da faixa é só o título e a contagem ("faltam 3 dias"), em
    todo idioma; a descrição e o dia ficam na página da data. Na reta final (`boost`), a home em PT mostra todos os guias num
    carrossel de capas (`EventGuidesCarousel`), na ordem das bolinhas da vitrine (`toGuides`, de `homeEvents.ts`): a
    bolinha escolhida traz os guias da loja ao centro e os marca, e arrastar o carrossel não troca a bolinha. O
    carrossel lê a aba pelo hash, como a vitrine, e escuta o mesmo evento (`home-store-tab-change`). As homes dos
    outros idiomas seguem com a grade de cards compactos;
  - receitas, Explore a casa (com as ofertas do dia no card do Dicas & Ofertas) e vídeos.

  O `page.js` dá o espaço de baixo das seções de cima; as de baixo trazem o delas: a faixa de
  receitas no próprio `<section>`, as outras pelo `HomeSection`.
- Os dados saem do servidor:
  - `src/lib/homeStores.ts`: abas, artigos da loja pelo `affiliate`, "Acabou de sair" e as
    subpáginas `/reviews/loja/<slug>` das lojas com 3 artigos ou mais;
  - `src/lib/homeEvents.ts` com `content/home-events.json`: as datas comerciais. Como pôr uma data
    no ar está em "Para pôr a Black Friday no ar", no fim de
    `docs/superpowers/plans/2026-10-08-home-d2-fase-4.md`;
  - `dicasOffers.ts` e `youtube.ts`: sem oferta com foto, o card do Dicas & Ofertas volta a ser só o
    link; sem vídeo, a seção some. Não há ofertas reserva. O vídeo do canal que tem página no site
    (`/videos/<slug>`) abre a página (`getChannelRow`, de `videosHub.ts`), e a seção tem o "Ver todos
    os vídeos".
- As bolinhas da vitrine: a da Cecília fica sempre a primeira, e as lojas vêm pelo artigo PT listado mais novo
  (`sortStoresByNewestArticle`, de `homeStores.ts`; empate e loja sem artigo mantêm a ordem de `couponsData.ts`, as
  sem artigo no fim). `/reviews`, "Outras lojas" e a Outros usam a mesma função (a Outros segue por último). A faixa
  é uma linha só que rola, no celular e no computador, com setas nas pontas a partir de `md` (`useRowScroll`). A
  home abre na primeira loja da faixa (`getDefaultTabId`), a do artigo mais novo; até 16/10 abria na DAMIE.
  A aba lista até 6 artigos (`VISIBLE_ARTICLES`, a altura do card de destaque no computador); no celular, os
  4 primeiros (`MOBILE_VISIBLE_ARTICLES`).
- A loja com `hideFromPortugueseHome: true` em `couponsData.ts` fica fora da vitrine da home em PT (sem bolinha e sem
  painel; o filtro é o `getHomeVitrineStores`, dentro de `getHomeStoreTabs`) e segue em todo o resto: `/cupons` e a
  página dela, as bolinhas de `/reviews` e a subpágina `/reviews/loja/<slug>`, o "Acabou de sair", as homes dos outros
  idiomas, o sitemap, a busca e o bloco da loja nos artigos; na faixa da data comercial e na `/black-friday`, o
  "Ver o código" do cartão do artigo dela leva a `/cupons/<slug>`, e não à aba da vitrine.
- Fila de cards que rola na horizontal usa o `ScrollRow` (`src/components/ui/ScrollRow.tsx`): com o
  foco do teclado, o card meio escondido entra inteiro na tela. As bolinhas da vitrine ficam de
  fora: elas já centralizam a loja escolhida.
- A capa do artigo nos cartões (a estante de `/reviews` e das subpáginas de loja, o hub de
  `/<locale>/reviews`, a foto e as miniaturas da vitrine, o "Acabou de sair", que também serve a home de
  cada idioma, e a faixa da data comercial e a `/black-friday`) segue uma regra só, `src/lib/cardImage.ts`:
  o `imageFit` e o `imagePosition` do JSON do artigo. Sem `imageFit`, a foto de produto com nota fica
  inteira. Capa com texto ou print de site pede `"imageFit": "contain"`; a capa do topo do artigo, larga,
  ignora o campo.
- Onde um artigo aparece na home está na seção 10 do `docs/GUIA-EDITORIAL-GUIAS-ANALISES.md`.
- A subpágina de loja e a página da data compartilham com imagem (a da página de cupom da loja; na
  data, a capa do artigo mais novo) e levam JSON-LD de lista (`CollectionPage` e `BreadcrumbList`),
  tudo por `src/lib/pageSeo.ts`, que a página de cupom também usa para a imagem da loja.
- Movimento (D2.1, `docs/superpowers/specs/2026-10-09-home-d2-1-design.md`): as classes ficam no
  `globals.css`, e todo movimento (transição, animação e o esconder da rolagem) fica dentro de
  `prefers-reduced-motion: no-preference`; o marca-texto fica sempre pintado e só a animação
  depende do movimento liberado:
  - `.bolinha`, `.bolinha-disco` e `.bolinha-logo` (inclinação pelo mouse em `--rx`, `--ry`, `--lx`
    e `--ly`, gravadas pelo hook `useBubbleTilt` de `src/components/ui/`, que o `StoreBubble` da home
    e o `StoreBubbleLink` de `/reviews` usam; entrada pela direita no celular por `--i`);
  - `.painel-entra` e `.carimbo` (troca de loja pelo lado da bolinha, em `--painel-de`, por
    `@starting-style`);
  - `.marca-texto` e `.revela` (rolagem). Seção de baixo nova usa o `HomeSection`, que já monta o
    `RevealSection` e o título com o marca-texto; seção de baixo que não usa o `HomeSection` (hoje
    `HomeLatest`, `HomeEvent` e `PopularRecipes`) usa o `RevealSection` no lugar da `<section>` e põe
    o título num `<span className="marca-texto">`. Cada card leva
    `revela` e `--i`. O `RevealSection` só esconde depois de montar e só abaixo da tela; o
    `test:build-output` barra `data-reveal` no HTML do servidor.

### Receitas: foto e tempo

- A foto da receita é só a dela (`image` do JSON), por `getRecipeOwnImage` (`src/lib/data.ts`); sem ela, é
  `undefined` em todo dado que a interface recebe. O cartão (`/receitas`, a faixa da home e o `/buscar`)
  desenha a capa (`RecipeCover`, de `src/components/recipe/`: o ícone da categoria sobre uma cor lisa do D2,
  `aria-hidden`), a página da receita fica sem foto no topo, e o `Recipe` do JSON-LD, o `og:image` e o cartão
  do X ficam sem imagem. Nunca a foto de outro prato: as fotos de categoria antigas (`recipePlaceholderImages`)
  ficam só para o `test:recipes` barrar. O Google pede `image` para o resultado rico de receita; a receita sem
  foto sai dele até ganhar a foto dela.
- Tempo de receita na tela passa por `formatRecipeTime` (`src/lib/recipeTime.ts`, sem imports): "25 min",
  "2h", "1h15", "1h05". O filtro de tempo de `/receitas` segue lendo o `totalTime` cru.

### Home em outros idiomas

- `/<locale>` (`src/app/[locale]/page.tsx`) é a home dos 10 idiomas fora do PT e tem o desenho da home em PT, na mesma ordem: a vitrine (`HomeStoreStories`, com o painel da Cecília e uma aba por loja) e "Acabou de sair" (`HomeLatest`). Receitas, Explore a casa, vídeos e data comercial são só do PT. A home abre no painel da Cecília (`defaultTabId`), e não na primeira loja, pela ideia de "confiança primeiro": quem chega de fora cai no artigo e só abre a home para ver quem está por trás do site. O logo, o rodapé, o início da trilha e o seletor de idioma levam a ela (`getShellHomeHref`); `/<locale>/reviews` segue como a lista completa.
- `src/lib/localeHome.ts` monta tudo no servidor: `getLocaleHomeStoreTabs` (a YesStyle e as lojas de `couponTranslations.ts`, na ordem de `getCouponHubEntries`; as bolinhas seguem a regra do PT, a loja do artigo mais novo do idioma primeiro; loja nova traduzida entra sozinha), `getLocaleHomeLatest`, o painel (`CeciliaPanelCopy`, com o bloco `profile`) e `getLocaleHomeJsonLd`. Os textos de interface vêm de `HomeCopy` (`getHomeCopy`, em `src/components/sections/homeCopy.ts`, com o PT) e do bloco `chrome` de `localeHomeCopy.ts`; quem é a Cecília e o certificado, de `ceciliaCredentials.ts`. A vitrine recebe tudo por props: nenhum texto grande vai para o cliente.
- Link de afiliado na home dos idiomas está liberado. A aba da loja tem "copiar código" e "Ir para a loja" com o link de afiliado da loja no idioma (`offerUrl` localizado; na YesStyle, o mesmo link da página dela) e `rel` sponsored. Os links de loja da home são só os das lojas da própria home: `test:build-output` barra qualquer outro e exige sponsored em cada um. Continuam proibidos o texto em português e o link para página que só existe em PT. O link "Ver a página da loja" vai à página da loja no idioma (`/<locale>/coupons/<slug>`, ou a página da YesStyle).
- Na aba da YesStyle, o desconto sai com o "até" do idioma (`upTo` de `couponHubCopy.ts`): "up to 5% OFF" em inglês. O código é o de recompensa, CECILIA010, chamado de código e nunca de cupom.
- O painel da Cecília (`HomeCeciliaPanel`, compartilhado com o PT) muda pelo `copy`: no PT traz "Mais sobre mim" e o grupo de WhatsApp; nos idiomas traz nome, de onde é, desde quando, o e-mail e o selo de Superstar Influencer da YesStyle (`CertificateDialog`, com `validFrom` a `validUntil` de `ceciliaCredentials.ts`). Nos dois, o selo da Hostinger (`HostingerPartnerBadge`, SVG inline, sem link, nome acessível "Hostinger Partner") aparece uma vez: no PT no lugar do selo da YesStyle, nos idiomas ao lado dele. `test:build-output` confere as 11 homes e `test:locale-home` o painel.
- O JSON-LD da home dos idiomas é só a Person (`@id` da Cecília e as quatro redes em `sameAs`). O FAQPage saiu da home: as perguntas estão em `/<locale>/faq`. O hreflang da raiz e das 10 homes sai de `getHomeLanguageLinks`, com x-default em inglês.
- O alemão usa "Sie" em toda a interface. Os textos novos nos 10 idiomas são escritos em português e traduzidos (ver a regra no seu relatório de cada fase); `test:locale-home` confere que os 16 textos de interface existem em cada idioma, que nenhum é igual ao do PT e que o francês tem espaço fino antes do dois-pontos.

### Páginas de loja (cupons)

- O hub `/cupons` (`src/app/(pt)/cupons/page.tsx`) traz no topo o `CouponHubControls` (`src/components/coupons/CouponHubControls.tsx`):
  busca instantânea por loja/código no navegador sobre o HTML já completo do servidor (escondendo os Destaques enquanto há
  texto digitado para não duplicar loja) e pílulas de categoria com âncoras curtas compartilháveis (`#moda`, `#beleza`,
  `#alimentacao`, `#saude`, `#casa`, `#diversos`) na própria `<RevealSection>`, preservando os `id="prateleira-<id>"` nos
  títulos. O `RevealSection` (`src/components/ui/RevealSection.tsx`) revela imediatamente qualquer seção alvo do `#hash`
  inicial ou de `hashchange`, sem esperar rolagem.
- Loja com código tem `testedAt` e `testNote` em `couponsData.ts`, o último teste no carrinho: a página
  ganha a seção "Como testamos o cupom" com essa data, e o `WebPage` leva `lastReviewed` (o `testedAt`) e
  `reviewedBy` (o site, porque o teste é da equipe). O recorte do topo e o bloco da loja nos artigos mostram a
  validade da parceria (`validity`), sem data. O `lastVerified` é a última conferência das condições (com ou
  sem checkout) e vai ao `dateModified`, ao sitemap e ao `llms.txt`. As duas datas só avançam com conferência
  ou teste real; a rodada de testes é mensal, a partir do dia 1, e o `test:coupon-offer-modes` avisa depois de 45 dias sem teste. O mês do título
  (`metaTitleMonth`), do quadro do mês e de `/cupons` segue o calendário no build (`src/lib/offerMonth.ts`).
  SHEIN e YesStyle seguem com "Conferido em". Regras em `docs/MANUTENCAO-MENSAL.md`, seção 1.
- "O que acumula com o cupom" (`#o-que-acumula`, logo depois das regras: a tabela do `stacking` da loja, uma linha
  por benefício e só com fato conferido) e o print do código no carrinho (`cartPrint`, no fim de "Como usar": uma
  imagem mostrada pelo `ReviewInlineImage`, com o "Ampliar", como exemplo e sem data de teste) saem em todo idioma
  em que a loja tem o dado. Os rótulos estão nos 11 idiomas de `couponStoreCopy.tsx`. Fora do PT os dois campos
  são `translate` na `CODE_FIELD_POLICY`: a tradução traz só as linhas vistas no site que a página do idioma abre
  (na Hostinger, o global) e o print desse site em inglês (`-en.webp`), com o alt do idioma; o `article` da tradução dá o link do passo a
  passo no idioma da página (na Hostinger o print é uma imagem desse artigo, com o mesmo alt);
  sem eles, a página do idioma fica sem a tabela e sem o print. O print do PT nunca passa para outro idioma.
- "Vídeos" (`#videos`, antes das perguntas, só quando a loja tem `videos`; cada um abre na rede, sem player nem
  script de terceiros) sai em todo idioma: fora do PT, só com os `videos` da tradução, com o título no idioma (os do
  PT nunca passam). "Por que o cupom não funcionou?" (`#nao-funcionou`, depois de "Como testamos o cupom", em toda
  loja de código, com o canal de aviso no `/contato`) só existe em português. O `test:coupon-offer-modes` confere os dados do PT, o
  `test:coupon-translations`, os dos outros idiomas, e o `test:build-output`, a presença e o lugar de cada seção.
- "Vantagens além do cupom" (`#vantagens`, entre "Por que o cupom não funcionou?" e "Sobre a loja"), também só em
  português: aparece na loja com `paymentPerks` (o parcelamento que a loja publica) e junta a ele o Pix, o frete
  grátis e a retirada do `stacking`, a mesma fonte da tabela. Fato de frete novo entra no `shipping` e na linha
  `frete` do `stacking`, não num campo à parte.
- O JSON-LD da página de loja (`getJsonLd`, em `CouponStorePage.tsx`) é um `@graph` só, com os nós ligados por `@id`:
  `WebPage` (`isPartOf` e `publisher` apontam para o `WebSite` e o `Organization` do layout, `SITE_WEBSITE_ID` e
  `SITE_ORGANIZATION_ID` de `pageSeo.ts`), `Offer`, a loja, `FAQPage` e `BreadcrumbList`. O `Offer` leva só o que o
  schema.org define para ele: o código e o desconto vão em `additionalProperty`, nunca em `couponCode` ou `discount`, e
  a data fica no `WebPage`. Todo JSON-LD sai por `serializeJsonLd` (`src/lib/jsonLd.ts`). O `test:build-output`
  confere os nós, as referências e o que não pode voltar. As páginas da YesStyle têm JSON-LD próprio, ainda em blocos.
- A imagem de compartilhamento da loja vem de `getStoreSocialImage` (`src/lib/pageSeo.ts`): a
  `socialImage` de `couponsData.ts`, senão o `brandLogo`. O cartão do X não mostra AVIF, então loja
  com logo AVIF leva `socialImage` em JPG, PNG ou WebP; o `test:build-output` barra o contrário. A
  Dolce Gusto e a I Wanna Sleep usam a capa do guia do cupom, que já está no CDN: imagem nova em
  `public/images` só entra pelo fluxo do `docs/GUIA-MIDIA-EDITORIAL.md`, e o hook recusa o commit
  sem ele. O `primaryImageOfPage` do JSON-LD é o mesmo endereço do `og:image`, e as páginas da
  YesStyle usam o logo da loja.
- Código da parceria com prazo, ao lado do de sempre (o CECIEMCASA15 da I Wanna Sleep, até 08/11 e em 26 e 27/11): o
  `limitedCodes` da loja em `couponsData.ts` (início e fim com -03:00, dia e nota do teste). Só em PT, numa caixa
  `.recorte` no começo do conteúdo (`LimitedCodeNotice.tsx`, `id="codigo-com-prazo"`), com uma linha no recorte do
  topo que leva a ela (o `footer` do `StoreCutout`). O `CampaignWindow` mostra as duas só dentro do prazo: o que vence
  ou começa entre dois deploys some ou aparece no navegador. Na vitrine da home, o recorte da loja troca o código e o
  desconto de sempre pelos do prazo, com "Por tempo limitado: até <dia>" (`limitedCodes` da aba, em `homeStores.ts`;
  o de sempre fica no `OutsideCampaignWindows`). Nos artigos em PT que usam o código de sempre da loja, uma faixa no
  fim dos recortes e da gaveta copia o código com prazo (ver "Artigos: sumário no celular"). O código de sempre, o
  título e o hub não mudam. O `test:coupon-offer-modes` confere os prazos e avisa do vencido (tirar do array); o
  `getPendingLimitedCodes` é testado num cupom montado no teste, porque os dados reais perdem os itens vencidos.
- `src/components/coupons/CouponStorePage.tsx` (lojas de `couponsData.ts`) e
  `src/components/YesStyleCouponPage.tsx` usam a mesma moldura,
  `src/components/coupons/StoreLayout.tsx`, e o `CouponDock` de `CouponActions.tsx`: no celular,
  o dock aparece depois que o recorte `#cupom` sobe e sai da tela. A tabela "O que acumula" (`StackingTable`) e o
  print do código aplicado (`CartPrintFigure`) são os mesmos nas duas, de `src/components/coupons/StoreEvidence.tsx`.
  Na YesStyle, as linhas e o print vêm do `stacking` e do `cartPrint` de cada idioma de `yesstyleCopy.ts` (as mesmas
  quatro combinações nos 11; o print é o do app, em inglês, com o alt e o link do artigo do app no idioma da página):
  linha nova só com fonte (os termos dos cupons da loja ou um teste nosso), e a legenda do print diz que é o código
  de recompensa, sem data nem valor. Loja de link não tem código no carrinho: o `cartPrint` dela leva `caption` própria (a SHEIN,
  com o 4CW5Y na busca), e o `test:coupon-offer-modes` cobra. A seção "Leia antes de comprar" (`#leia-antes`) de
  `CouponStorePage.tsx` usa `resolveStoreRelatedContent` (`src/lib/couponRelatedContent.ts`): preserva o
  `relatedContent` curado da loja quando existe (o item sem `title` mostra o H1 atual do artigo em português da `url`,
  como os relacionados dos artigos; `title` só para rótulo próprio, e a `url` que não é de artigo publicado em PT para
  o build) e, sem ele (inclusive nas páginas traduzidas `/<locale>/coupons/<marca>`),
  lista até 6 artigos publicados da loja no idioma da página (exclusivos da loja antes de comparativos de várias lojas),
  mais o link "Todos os N artigos" para `/reviews/loja/<marca>` em PT quando a loja tem 3+ artigos; a `YesStyleCouponPage`
  mantém a seção própria dela.
- O recorte do topo (`StoreCutout`) recebe `copyable`. Com botão de copiar, ele é um `.recorte`: fica verde e
  se solta ao copiar, e a tesoura dele corre pela linha. Sem botão (faixas ou só link), a tesoura fica parada.
  A caixa de indicação, os cupons da lista da YesStyle e as caixas de código dos "Outros cupons" também são
  `.recorte`, sem tesoura. As regras estão em Styling.
- O CECILIA010 é código de recompensa, não cupom: vai no campo Reward Code e soma com os cupons
  da própria YesStyle. Nenhum texto ou `aria-label` pode chamá-lo de cupom nem falar em usá-lo
  "com outros cupons". Os rótulos de cópia compartilhados dizem "código" (`couponCopyLocale.ts`); o
  que nomeia o tipo do código lê da loja em `couponsData.ts`: o `codeKind: 'reward'` no dock dos
  artigos, nos 11 idiomas, e o `offerTypeLabel` nos cards e na ItemList de `/cupons`.
  `npm run test:build-output` confere toda página que cita o código, inclusive o nome dos cards que
  o mostram e a home, que mostra o código no painel da YesStyle.
- O aviso de temporada (`src/lib/codeSeasonNotice.ts`, componente `CodeSeasonNotice`) é a linha "Na Black Friday,
  lojas podem alterar a porcentagem do desconto sem aviso" no fim do recorte do código: o do topo e o do fim dos
  artigos e o do topo das páginas de loja, só em PT e só em loja de cupom (fora a loja de link, o 4CW5Y da SHEIN e o
  CECILIA010 da YesStyle). Uma janela só para o site, com `-03:00`, pelo `CampaignWindow`: some no navegador quando
  vence. Para outra data comercial, troque o texto e as datas. O `test:build-output` confere os recortes.
- O 4CW5Y da SHEIN é código de indicação: pesquisa-se no aplicativo, não se cola no
  checkout, e também não é cupom. `getStoreCodeKind` (`couponsData.ts`) dá o tipo do código de um
  artigo (`reward`, `referral` ou nenhum); o dock, a sidebar e os recortes do artigo o usam por
  `getCodeTitle` e `getCodeHints` (`sidebarCopy.ts`) e `copiedHint` (`articleCopy.ts`),
  com o termo que a página da loja já usa em cada idioma, sem país. O `test:review-i18n` confere os rótulos nos 11
  idiomas (e barra "SHEIN Brasil" e as traduções fora do PT; o `test:coupon-translations`, na página traduzida da
  loja) e o `test:build-output`,
  em toda página, o tipo no dock e na sidebar.

### Styling
Tailwind CSS v4 via `@import "tailwindcss"` in `globals.css`. Custom tokens defined in `@theme inline {}` block — use these instead of arbitrary values:

| Token | Value | Use |
|-------|-------|-----|
| `verde-escuro` | `#1a4d2e` | Primary / headings |
| `laranja` | `#ff6b35` | Secondary / CTAs |
| `amarelo` | `#ffd700` | Accent |
| `creme` | `#fef9f3` | Light backgrounds |
| `shadow-soft/medium/large` | — | Card shadows |

Font is Montserrat loaded via `next/font/local` in `RootLayoutShell.tsx` as `--font-montserrat`. Use `font-sans` or `font-heading` Tailwind utilities.
Todas as fontes (Montserrat, Lora, Caveat e Kalam no `RootLayoutShell.tsx`; Archivo e JetBrains Mono no `CouponBlocks.tsx`) são
arquivos em `src/fonts/` (subset latino do Google Fonts, OFL), lidos por `next/font/local`: o build não baixa fonte, porque uma
falha de rede no servidor da Hostinger ao buscar o Google Fonts derrubava o deploy. Não voltar para `next/font/google`.
A fonte do árabe (Noto Sans Arabic, em `src/fonts/`) só carrega em `/ar`; o `--font-arabic` vem primeiro nas pilhas de fontes, limitado pelo `unicode-range`.

Código de cupom que pode quebrar linha usa `break-all text-balance`: as linhas saem do mesmo
tamanho, sem sobrar uma ou duas letras sozinhas. O `text-balance` não age sobre `wrap-anywhere`.

Direção (RTL): nos componentes das páginas que existem fora do PT, margem, padding, posição, alinhamento, borda e canto
usam os utilitários lógicos (`ms-`/`me-`, `ps-`/`pe-`, `start-`/`end-`, `text-start`/`text-end`, `border-s`/`border-e`,
`rounded-s`/`rounded-e`, `float-start`/`float-end`), que em LTR geram o mesmo CSS e espelham sozinhos em RTL. Ficam
físicos só o par simétrico na mesma string (`left-0 right-0`), a centralização (`left-1/2 -translate-x-1/2`) e a marca
d'água centrada (`-left-[N%]` com `w-[(100+2N)%]`); o resto vai, com motivo, em `scripts/rtl-physical-baseline.json`.
Elemento com `lang={…}` leva `dir` do mesmo idioma (`LOCALES[locale].dir`). O `test:rtl` barra os três casos e pega
pelos imports todo componente que as rotas fora do PT alcançam.

Animação que respeita "reduzir movimento" leva `motion-safe:`. As classes soltas do `globals.css`
(`.animate-slide-up`, `.animate-float`…) não são utilitários do Tailwind 4 e não aceitam variante:
`motion-safe:animate-slide-up` não gera CSS. Use o valor arbitrário com o `@keyframes` delas, como
`motion-safe:animate-[slide-up_0.5s_ease-out_backwards]` (o `backwards` segura o card escondido durante o
`animation-delay`).

Em `/cupons` e nas páginas de loja (D2.2, `docs/superpowers/specs/2026-10-11-cupons-movimento-design.md`) o
movimento é CSS do `globals.css` sobre classes soltas; nos cartões das prateleiras, utilitários `motion-safe:`:
- `.recorte` é toda caixa tracejada com botão de copiar dentro, e só ela: o `:has([data-copied="true"])` reage
  ao `useCopyCode`. Botão que é ele mesmo tracejado (o do dock e o das faixas, e o dock dos artigos) troca de
  cor por `data-[copied=true]:` e não leva `.recorte`: o `:has()` não casa com o próprio elemento. A tesoura
  que corre é a `.recorte-tesoura`; no hub, ela leva também a `.recorte-tesoura-papel`.
- O número do topo carimba com `.etiqueta-entra`. No hub, os Destaques passam `--etiqueta-escala`,
  `--etiqueta-rotacao` e `--etiqueta-atraso`, mais contidos que nas lojas para o cartão não cortar o número.
  O recorte do topo das lojas assenta com `.recorte-entra`; os recortes do hub ficam parados.
- O verde do copiado fica fora do bloco de movimento e de `@layer`, para vencer as classes de borda e de fundo
  do Tailwind, e o HTML do hub não leva `has-[[data-copied=true]]`. A corrida, o soltar, o `container-type` e
  a chegada ficam dentro dos blocos de movimento, e nenhum `@keyframes` da chegada mexe em `opacity`.
- Os cartões das prateleiras de categoria do hub e dos "Outros cupons" usam o `CouponShelfItem` (cascata, ímã
  do `couponCardDecorAt` e hover) com o `SHELF_CARD` no cartão. O meio leva `min-w-0`, senão o cartão passa
  da coluna. Os Destaques ficam de fora: carimbam, sem cascata nem ímã.

O `test:build-output` confere cada um, contra os dados de cada página.

Na estante de `/reviews`, o `ReviewsBrowser` anima a troca da lista com a View Transitions API: o
`data-trocando` no contêiner liga o `view-transition-name` de cada item (a variável `--vt`) só durante
a troca, e a foto do cartão só ganha o nome da transição para o artigo (`data-vt-name`) no clique,
pelo `ViewTransitionLink`. O HTML do servidor não leva nenhum `view-transition-name`, só a variável
`--vt` e o `data-vt-name`, que ficam inertes até a troca ou o clique; o `test:build-output` confere.
Durante a troca, o `:root` perde o nome de transição e o `::view-transition` não recebe clique
(`:root:has([data-trocando])` no `globals.css`): sem isso, um clique dado nos ~450 ms da troca caía no
`<html>`, que segura a camada da transição, e se perdia. Fora da troca, o morph da foto para o artigo
continua capturando a página inteira.
A grade de `/videos` troca de loja do mesmo jeito, e os cartões de vídeo levam
`data-vt-name="video-player-<slug>"` na miniatura: a moldura do player da página do vídeo tem o mesmo
nome no HTML, e a miniatura voa até ela. O HTML de `/videos` não leva nenhum nome.

### Pages
| Route | File |
|-------|------|
| `/` | `src/app/(pt)/page.js` |
| `/<locale>` | `src/app/[locale]/page.tsx` (home de cada idioma: `LocaleHomePage`, dados em `src/lib/localeHome.ts`) |
| `/receitas` | `src/app/(pt)/receitas/page.js` (o topo é o `PageHeader`, servidor, fora do Suspense; os cartões e os filtros em `ReceitasClientPage.js`, com os dados de `src/lib/recipeList.ts`) |
| `/receitas/[slug]` | `src/app/(pt)/receitas/[slug]/page.js` |
| `/reviews` | `src/app/(pt)/reviews/page.tsx` (Novidades, bolinhas e a estante `ReviewsBrowser`; dados em `src/lib/reviewsHub.ts`) |
| `/reviews/outros` | `src/app/(pt)/reviews/outros/page.tsx` (rota estática, 404 com menos de 3 artigos fora das lojas ativas; modelo da subpágina de loja, sem o botão do código; dados em `getOthersShelfContent`) |
| `/reviews/loja/[brand]` | `src/app/(pt)/reviews/loja/[brand]/page.tsx` (só lojas ativas com 3 artigos ou mais; a estante de `/reviews`, com busca acima de 12 artigos) |
| `/videos` | `src/app/(pt)/videos/page.tsx` (o destaque, a grade com os chips das lojas e os últimos do canal; dados em `src/lib/videosHub.ts`) |
| `/videos/[slug]` | `src/app/(pt)/videos/[slug]/page.tsx` (a página de exibição: o player no formato do `aspect` logo depois do h1, o painel e Mais vídeos; o `VideoObject` e o sitemap de vídeo não mudam) |
| `/black-friday` | `src/app/(pt)/black-friday/page.tsx` (`EventHubPage`; 404 enquanto não houver edição em `content/home-events.json`) |
| `/cupons` | `src/app/(pt)/cupons/page.tsx` |
| `/cupons/[brand]` | `src/app/(pt)/cupons/[brand]/page.tsx` (YesStyle has its own page in `cupons/yesstyle/`) |
| `/<locale>/coupons/[brand]` | `src/app/[locale]/coupons/[brand]/page.tsx`, only for stores in `couponTranslations.ts`; the static YesStyle routes win |
| `/cupons/yesstyle`, `/<locale>/coupons/yesstyle` | `src/app/(pt)/cupons/yesstyle/page.tsx` and one static route per language in `src/app/(<locale>)/<locale>/coupons/yesstyle/page.tsx`; all render `src/components/YesStyleCouponPage.tsx` |
| `/sobre` | `src/app/(pt)/sobre/page.tsx` (`AboutView`, dados em `src/lib/aboutPage.ts`; o topo é o `PageHeader` de `src/components/ui/`, que as outras institucionais usam) |
| `/contato` | `src/app/(pt)/contato/page.tsx` (`ContactView`; só o formulário, `ContactForm`, é cliente; os assuntos em `src/lib/contactPage.ts`, os mesmos da rota `/api/contact`) |
| `/faqs` | `src/app/(pt)/faqs/page.tsx` (`FaqView`, sem JavaScript; perguntas em `src/lib/faqPage.ts`, a mesma lista do `FAQPage`) |
| `/privacidade` | `src/app/(pt)/privacidade/page.tsx` (`PrivacyView`, sem JavaScript; o texto da política em `src/lib/privacyPage.ts`) |
| `/buscar` | `src/app/(pt)/buscar/page.tsx` (`SearchView`, noindex; o campo é o `OmniSearch` com o termo em `defaultValue`; resultados e capas em `src/lib/searchPage.ts`, sobre a busca de `src/lib/siteSearch.mjs`) |
| 404 | `src/app/global-not-found.js` (uma página só para o site todo: PT em destaque e os 10 idiomas embaixo; `NotFoundView` e `src/lib/notFoundPage.ts`) |

**404 e rotas dinâmicas.** `notFound()` chamado durante a requisição devolve um HTML vazio
(`<html id="__next_error__">`, bug vercel/next.js#99793), e a página só aparece depois do JavaScript.
Por isso toda página sob um segmento dinâmico (`[slug]`, `[brand]`, `[locale]`) lista os endereços na build
com `export const dynamicParams = false`: o endereço fora da lista cai no `global-not-found.js`
(`experimental.globalNotFound`), que o Next gera na build com o HTML inteiro. O `test:not-found` barra rota
dinâmica sem essa linha. Conteúdo novo só entra no ar com deploy, então a lista da build é sempre a do ar.

## Deploy (Hostinger)

A fonte de verdade é o `docs/DEPLOY-GUIDE.md`, que deve ser relido antes de cada deploy. Desde
13/08/2026 o único fluxo é o build gerenciado da Hostinger, supervisionado:

1. Deploy só com decisão explícita do Bruno, um por vez.
2. Num clone limpo da `main`, pelo PowerShell: `npm run deploy:prepare`. Ele confere o `tar` (tem
   de ser o bsdtar do Windows), a branch e o worktree, faz um build local de verificação e gera o
   archive atestado.
3. Recalcular o SHA-256 do archive, enviá-lo pelo MCP da Hostinger e esperar o build `completed`.
4. `npm run deploy:finish -- --target-sha … --deploy-uuid … --build-uuid …`; depois a captura
   `CAPTURE_ONLY` (`hostinger-wire-probe.yml`), o smoke e o IndexNow.

O site roda como Node.js Web App com SSR, não como hospedagem estática. O build que vai ao ar é
sempre o da Hostinger: nunca subir build feito no Windows. O `DEPLOY-HOSTINGER-NODEJS.md` (Git
Deploy e build por SSH) e o fluxo SSH por CI estão suspensos e só valem como histórico.
