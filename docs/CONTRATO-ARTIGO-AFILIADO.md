# Contrato de artigo de cluster de afiliado

O que todo artigo novo de uma marca parceira carrega ao nascer. Vale para os artigos que
ainda não existem — reviews de máquinas, de bebidas, comparativos, guias — e é o que faz o
acervo compor sozinho em vez de virar backlog de link faltando.

Escrito em 11/08/2026. Atualizado em 13/08/2026 com a classe editorial. Caminhos relativos a
`emcasacomcecilia/`.

Por que como contrato e não como tarefa: a linkagem retroativa de hoje não move a posição
de nenhuma página sozinha. O que ela faz é **estabelecer o padrão antes do volume chegar**.
Cada artigo publicado fora do contrato é um link que alguém vai ter que reconstituir depois,
e o custo cresce com o acervo.

---

## 1. Campos obrigatórios no JSON

Em `content/reviews/<slug>.json`:

| Campo | Valor | Para quê |
|---|---|---|
| `category` | uma das quatro classes de Guias & Análises | navegação, filtro e posição editorial; escolher pelo guia geral |
| `coupon` | o código, ex. `"CECI"` | renderiza o bloco de cópia inline e o da sidebar |
| `affiliate` | o **slug do cupom**, ex. `"dolce-gusto"` | marca a relação comercial; deve bater com o `slug` em `src/lib/couponsData.ts` |
| `editorialNote` | frase de divulgação | junto com `coupon`, liga `hasCommercialRelationship` |

⚠️ `affiliate` tem que usar o slug do cupom, não o nome comercial, e o `validate:content` barra
slug que não existe em `couponsData.ts`. Até 10/2026 a loja Nestlé Nutre tinha o slug `nutren` e
dois artigos usavam `nestle-nutre`; hoje a loja e os artigos usam `nestle-nutre`, e
`/cupons/nutren` redireciona para `/cupons/nestle-nutre`.

O `brand` dos eventos é derivado do destino do link, não deste campo, então uma divergência
aqui não quebra a medição — mas quebra a coerência do resto.

Escolher `category` conforme `GUIA-EDITORIAL-GUIAS-ANALISES.md`. Parceria, CTA ou cupom não
transformam automaticamente a peça em review de produto. O Aliv Head Gel IWS é guia porque
explica/promove com fontes públicas sem experiência própria declarada; o Cobertor IWS Igloo é
produto/experiência porque registra recebimento, primeiras impressões, vídeo e uso noturno.

## 2. Link interno para a página de cupom

Numa seção com relação editorial direta, dentro de `contentSections[].links[]`:

```json
"links": [
  { "label": "Ver regras e validade do cupom CECI", "href": "/cupons/dolce-gusto" }
]
```

**Caminho relativo, nunca URL absoluta.** `isCouponPageLink` reconhece o destino e
`ReviewSectionContent` renderiza por `TrackedCouponPageLink`, que dispara
`coupon_page_click` com `brand` derivado do href, `content_slug`, `link_label` e
`placement: 'review_inline'`. URL absoluta funciona, mas é normalizada em tempo de render —
é ruído desnecessário.

Link externo para a loja usa `"sponsored": true` no mesmo array e sai por `CouponStoreLink`,
que aplica `rel="sponsored"` e dispara `coupon_store_click`.

**Não criar renderizador novo de link.** Um caminho de render novo nasce sem medição — foi
exatamente o defeito que a primeira revisão do commit 1a encontrou, com dois de três caminhos
fora do funil.

### Onde colocar

No máximo três pontos por artigo, e só onde houver justificativa editorial:

1. perto da menção ao código, na resposta rápida;
2. numa seção sobre preço, promoção, validade ou regras;
3. no CTA final, junto do botão da loja.

Não linkar por autoridade. Receita popular que cita "café recém-coado" não ganha link para o
cupom da Dolce Gusto — é o link forçado que o Guia Mestre proíbe.

### Âncora

Variada por artigo. `link_label` é medido, então dá para saber qual formulação funciona —
mas só se as formulações forem diferentes. Não repetir a mesma frase no acervo inteiro, e
evitar "clique aqui" e "saiba mais".

## 3. Title da SERP quando o artigo disputa "cupom \<marca\>"

Se o artigo é instrucional — slug terminando em `como-usar`, por exemplo — o título não deve
abrir com `Cupom <Marca> <CÓDIGO>`, que é o mesmo início da página de cupom. As duas URLs
disputam a mesma intenção e dividem sinal.

Use `seoTitle` (`src/lib/content/types.ts:384`) para recuar **só o título da SERP**;
`ReviewPageContainer` faz `seoTitle || title` na metadata, e o H1 continua vindo de `title`.
Um campo, sem tocar em slug nem em cabeçalho visível.

Ver a regra de sequência no `HANDOFF-CUPONS-FASE-1A.md`: só recuar o artigo quando a página
de cupom estiver a até ~3 posições dele.

### Artigo de primeira compra (`cupom-<marca>-primeira-compra`)

O `seoTitle` abre pelo código, que é o que a pessoa precisa ler no resultado mesmo sem clicar:
`Use <CÓDIGO> na 1ª compra da <Marca>`. O percentual entra depois do código quando cabe
(`Use CECILIA15: 10% OFF na 1ª compra da BOLD Snacks`), e o `Use ` sai quando o código é longo
(`MAX10EMCASACOMCECILIA na 1ª compra da Max Titanium`).

Duas medidas:

- **43 caracteres ou mais, obrigatório nos idiomas de alfabeto latino.** Com 42 ou menos, o
  `getReviewDocumentTitle` (`src/lib/reviewDocumentTitle.ts`) anexa ` - Em Casa com Cecília` ao
  `<title>`, e o título estoura a largura.
- **Cerca de 50 caracteres em português, como referência.** O Google corta o título pelo espaço
  que tem no resultado (por volta de 600 px em Google Sans 22 px), não por número de caracteres,
  e pode montar o título com outras fontes da página, o H1 inclusive. Com código longo em
  maiúsculas, 50 caracteres já chegam perto desse espaço. Título com código curto pode passar:
  o de primeira compra da YesStyle tem 53. O que não pode é o código ficar no trecho cortado.

Só o `seoTitle` muda: `title` (H1), slug, datas e `metaDescription` ficam como estão. O guia
de aplicação (`como-usar`) continua com "Como usar…", pela regra acima.

### Fora do português

A referência de 50 caracteres vale para o português, em que o código costuma ser longo e em
maiúsculas. Nas famílias em outros idiomas, o que manda é o código na abertura: se o resultado
cortar, o corte come o fim do título, e o código continua à vista. As faixas abaixo são as que
a série de primeira compra usou, e servem de referência para as próximas:

- **en, es, fr, de e it:** de 43 a 57 caracteres.
- **ko, ja, zh-hant e zh-hans:** de 18 a 28 caracteres. Ideograma e hangul ocupam o dobro da
  largura de uma letra latina, e o título curto não ganha o sufixo da marca nesses idiomas.
  Título com muito texto latino (o código, o nome da loja) pode passar de 28: o da YesStyle em
  coreano tem 36, com 9 em hangul.
- **ar:** até 52 caracteres, também sem o sufixo.

O CECILIA010 da YesStyle e o 4CW5Y da SHEIN não são cupons: nenhuma palavra de cupom ou de
desconto fica colada neles no título, em nenhum idioma. A palavra só aparece longe do código,
falando do cupom da própria loja. No título da SHEIN não entra percentual nem país.

## 4. FAQ com a pergunta literal

Incluir a pergunta como a pessoa — e a IA — formula: "Qual é o cupom da Damie?", "Qual o
código de desconto do Dolce Gusto?", com resposta factual em uma frase. É o formato que os
extratores de IA citam, e citação em resposta de IA é entrega de código, que é o produto.

Uma seção cujos bullets seguem `Pergunta? Resposta` é renderizada como FAQ pelo template.

## 5. Divulgação

Produto recebido em parceria e link comissionado são obrigações distintas. Declarar as duas
quando as duas existirem. `editorialNote` é o campo.

### Advertência legal de nutrição infantil (`notice`)

Leite, composto lácteo, fórmula de primeira infância e cereal infantil estão sob a NBCAL
(Lei 11.265/2006, regulamentada pelo Decreto 9.579/2018, arts. 3º a 6º). Divulgar esses
produtos com preço, link ou cupom é promoção comercial e exige o destaque do Ministério da
Saúde **em moldura, em caixa alta e negrito, perto dos produtos**. O campo da seção é
`notice`: o template o renderiza logo depois de imagem e tabela, sem animação, com borda.

| Produto | Texto do `notice` |
|---|---|
| fórmula de seguimento para crianças de 1 a 3 anos; leite em pó, fluido ou modificado | O Ministério da Saúde informa: o aleitamento materno evita infecções e alergias e é recomendado até os 2 (dois) anos de idade ou mais. |
| alimento de transição ou à base de cereais (ex.: Mucilon) | O Ministério da Saúde informa: após os 6 (seis) meses de idade, continue amamentando seu filho e ofereça novos alimentos. |

Colocar o `notice` na seção que apresenta o produto e na seção da tabela de preços. Fórmula
para menores de 1 ano (linha NAN de 0 a 12 meses), fórmula para recém-nascido de alto risco,
mamadeira, bico e chupeta **não podem ter promoção comercial nenhuma** — nada de preço, cupom
ou link de afiliado para eles (Decreto 9.579/2018, art. 5º). Exemplo em uso:
`content/reviews/guia-linha-ninho-nestle-leite-vs-composto-lacteo.json`.

## 6. O que nunca fazer

- esconder o código atrás de "revelar cupom" — piora a experiência para inflar cópia, que
  nem é métrica de sucesso;
- prometer código ativo sem confirmação da validade;
- linkar para página de cupom pausada (hoje: Kopenhagen; `/cupons/kopenhagen` devolve 404).

A DAMIE seguia uma exceção até 07/10/2026: o artigo não linkava `/cupons/damie`, só o
subdomínio. Desde 08/10/2026 (decisão do Bruno), `/cupons/damie` entra pelas regras da seção 2,
como as outras lojas, porque a página tem tráfego e é usada pelo Google nas respostas de IA. O
link ao subdomínio (`cupom-cecilia12` com a UTM do dossiê) continua valendo.

## 7. Receitas

Receitas ainda **não têm mecanismo** — `Recipe` não tem `contentSections` nem `links[]`, e
`RecipeNotebookTemplate` não renderiza nenhum dos dois. O campo `couponCallout` está
especificado e entra junto com a primeira receita Dolce Gusto que o consumir. Até lá, receita
não participa deste contrato.

## Verificação

```bash
npm run typecheck
npm run validate:content
npm run test:internal-links
npm run build
```

Para artigo com link novo, conferir no HTML gerado que o destino interno **não** tem
`target="_blank"` e que o evento sai com `brand` derivado do destino.

Ver também `FORMA-DE-CONTEUDO-POR-MARCA.md` — o contrato diz como escrever; aquele diz
**o que** escrever para cada marca.
