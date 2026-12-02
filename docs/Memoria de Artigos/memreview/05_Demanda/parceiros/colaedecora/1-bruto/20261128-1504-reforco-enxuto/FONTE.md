# Proveniência da coleta — `20261128-1504-reforco-enxuto`

| Campo | Valor |
|---|---|
| Parceiro | `colaedecora` |
| Etapa | Modo de reforço de parceira com pacote no ar (`PROGRAMA.md`, seção 2.3 — Etapas 2, 3 e 4 enxutas) |
| Coleta | `20261128-1504-reforco-enxuto` |
| Início e fim | `2026-11-28T15:04:00-03:00` a `2026-11-28T15:54:00-03:00` |
| Sessão responsável | Sessão Gemini (GSC mesmo conjunto de páginas com/sem marca, Bing, Autocompletar, Trends com âncoras fixas `casatema` e `cama montessoriana`, Meta Ads Library, vitrine/fichas e simulações reais de carrinho/CEP em `lojacolaedecora.com.br`) |
| Fonte | Google Search Console, Bing Webmaster Tools, Google Autocompletar, Google Trends, Meta Ads Library (parcial até bloqueio `1675004`) e `lojacolaedecora.com.br` |
| Endereço ou relatório | `sc-domain:emcasacomcecilia.com` (Desempenho + Inspeção de URL); `bing.com/webmasters` (`emcasacomcecilia.com`); `trends.google.com.br/trends/explore?geo=BR`; `facebook.com/ads/library/?active_status=active&ad_type=all&country=BR&q=cola%20e%20decora` (`page_id=104279924968092`); `lojacolaedecora.com.br/{live,moveis,prateleiras-e-organizadores,quadros-infantis,pagina/frete-gratis.html,pagina/cama-montessoriana-infantil.html,carrinho}` |
| Método | Navegador supervisionado sem login em lojas e sem preenchimento de e-mail/CPF no checkout + cotações de CEP pelo endpoint nativo `/store/cart/zipcode` + API pública de sugestões (`suggestqueries.google.com/complete/search?client=firefox&hl=pt-BR&gl=BR`) |
| Propriedade ou loja | `sc-domain:emcasacomcecilia.com`; `www.lojacolaedecora.com.br` |
| País, idioma, moeda | `BR`, `pt-BR`, `BRL` |
| Período dos dados | GSC: últimos 28d (`2026-10-30` a `2026-11-26`); Bing: 30d e 3M até `2026-11-26`; Trends: `today 12-m` e `today 3-m` até `2026-11-28`; vitrine, fichas e simulações de carrinho em `2026-11-28` |
| Filtros | GSC: Recorte A (`&page=*colaedecora` sem query), Recorte B (`&page=*colaedecora` + `&query=*cola` e teste complementar `Consulta NÃO contém cola`), Recorte C (`&query=*cola e decora`, `&query=*colaedecora`, `&query=*montessoriana`); Trends: âncora `casatema` nos Grupos 2A/2B e âncora `cama montessoriana` nos Grupos 3A/3B |
| Paginação | GSC: todas as 9 páginas e todas as 24 consultas visíveis (`0` omitidas); Vitrine `lojacolaedecora.com.br`: Top 12 de `moveis`, `prateleiras-e-organizadores` e `quadros-infantis` |
| Cobertura | `parcial` (rodada enxuta de reforço; consolidação completa em `02_Artigos/colaedecora-reforco-fatos-2811.md`) |
| Modalidade | `trecho-literal`, `captura` e `resumo-coletor` |
| Export | `@nao-se-aplica` (trechos literais e capturas WebP do carrinho nesta pasta) |
| Cadastro lido | `0862a5070` (`src/lib/couponsData.ts`, `slug: 'colaedecora'`) |
| Bloqueio | Na Meta Ads Library, após extrair os 21 primeiros criativos ativos da busca `q=cola%20e%20decora`, a abertura de `view_all_page_id=104279924968092` retornou `GraphQL error 1675004: Rate limit exceeded`; parada imediata sem nova tentativa |

## Arquivos

| Arquivo | Tamanho (bytes) | SHA-256 | Conteúdo |
|---|---:|---|---|
| `leituras.txt` | `8748` | `311aa1a5895a60655801600d6855603c955b8f930cdff029a10974a522009683` | Trechos literais de `/pagina/frete-gratis.html`, cotações `/store/cart/zipcode` (SP `01310-100` e BA `40020-000`) antes/depois do código, barra `Faltam R$ 50,18 para o frete grátis`, combo `Mesa + 2 Cadeiras Theo` (`R$ 659,90 -> R$ 593,91`), `Brinquedo Mesa Musical` (`- R$ 36,99`) e altura do colchão auxiliar (`14 cm` × `15 cm`) |
| `carrinho-piso-frete-sp-54882.webp` | `46502` | `fd66a06db7eeea61d943f83c0b9f13a47f6f5eb6f676406424a70ead52d9f85b` | Carrinho lateral com `Estante Montessori Nichos + Prateleira Dupla` (`R$ 609,80 -> R$ 548,82` com `EMCASACOMCECILIA`), CEP `01310-100` (SP) e barra `Faltam R$ 50,18 para o frete grátis` |
| `carrinho-piso-frete-ba-54882.webp` | `46682` | `94d1c4768ecd9642e01a6d533b3dcfad3affd1441da33adab4510c4d3f2fe496` | Carrinho lateral com `Estante Montessori Nichos + Prateleira Dupla` (`R$ 609,80 -> R$ 548,82` com `EMCASACOMCECILIA`), CEP `40020-000` (Salvador/BA) e barra `Faltam R$ 50,18 para o frete grátis` |
| `carrinho-combo-mesa-cadeiras-59391.webp` | `42850` | `bb1cb312460bf3eb518ad59a6dfb7e1dc63ee833eb58228ed52dd2d8fc478d11` | Carrinho lateral com combo `Mesa e 2 Cadeiras Branca - Theo` (`R$ 659,90 -> R$ 593,91` com `EMCASACOMCECILIA`), CEP `01310-100` (SP) e barra `Faltam R$ 5,09 para o frete grátis` |
| `carrinho-mesa-musical-33291.webp` | `60584` | `6195958780b1693ad931cf37f8c2a07f74dcb17d891e1aff8697dd3ce8a3aa36` | Carrinho lateral com `Brinquedo Mesa Musical` (`R$ 369,90 -> R$ 332,91`, `- R$ 36,99` com `EMCASACOMCECILIA`, destravando a `NT9`) |

Os dados consolidados de Search Console, Bing, Autocompletar, Trends, Meta Ads e fichas de produto estão versionados em `docs/Memoria de Artigos/memreview/02_Artigos/colaedecora-reforco-fatos-2811.md` (complementando `02_Artigos/colaedecora-fatos-1911.md` e `01_Parceiros/Cola-e-Decora.md`). `DIARIO.md`, `0-orientacao.md` e `decisoes.json` ficam a cargo da coordenação.

## Conferência dos arquivos

Lista conferida byte a byte contra `1-bruto/20261128-1504-reforco-enxuto/` na branch `feat/colaedecora-reforco-2811` (`parceiros/*/1-bruto/** -text` ativo em `05_Demanda/.gitattributes`, nenhum arquivo barrado por `.gitignore`).

## Falhas e lacunas

1. **Meta Ads Library (paginação completa da página oficial):** a busca inicial retornou `~120` resultados e 21 criativos ativos da `Loja Cola e Decora` (`page_id=104279924968092`), mas o carregamento exclusivo por `view_all_page_id` foi interrompido pelo erro `1675004: Rate limit exceeded` da Meta.
2. **Espessura das chapas e manual PDF online:** nenhuma ficha técnica de móvel informa a espessura em mm do MDF/Pinus nem disponibiliza link de PDF do manual de montagem (o manual vai impresso na caixa), restando aberta a divergência interna da loja para a altura máxima do colchão auxiliar da `Bicama Theo` (`14 cm` em `/pagina/cama-montessoriana-infantil.html` vs. `15 cm` em `/bicama-infantil-pinus-theo`).
3. **Condições pós-campanha (`29/11+`):** em `28/11`, a loja mantinha o selo `"Só hoje · 28/11"` em `/live`; os preços regulares fora da campanha devem ser relidos na data da redação de cada artigo.
