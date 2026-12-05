---
parceiro: "Toda Up"
slug_cupom: "toda-up"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-26"
---

# Dossiê Factual: Toda Up

Parceria iniciada em 26/10/2026 com a página `/cupons/toda-up`, ainda sem artigo. Fica na
prateleira de moda de `/cupons`.

---

## 1. Dados Comerciais & Cupons (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `MAUAD`: 10% OFF em todo o site | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `toda-up`) | 2026-12-05 | 2027-01-05 | Vale em produto já com desconto (Oferta Relâmpago / Natal) e nos kits elegíveis (testes de checkout em 28/11 e 05/12). Não vale em cópias de canais privados (`Black VIP`, `Todalovers`, `Influ`, `Oferta Exclusiva`). O mesmo código é o da Let's Eat It e o da Belive: o texto sempre diz de qual loja fala | Alta |
| Oferta Especial de Natal / Oferta Relâmpago (desde `03/12/2026`, sem data final publicada; substituiu a escada da Black Week): até `50% OFF` aplicados direto em peças selecionadas + 6 kits presenteáveis (`R$ 94,90` a `R$ 399,90`) | condicao_comercial_volatil | `todaup.com/pages/regras-black-week-todos-os-produtos` e checkout em 05/12/2026 (`[[toda-up-reforco-fatos-0512]]`) | 2026-12-05 | 2026-12-26 | Sem escada progressiva de carrinho. Os 10% do `MAUAD` saem sobre o valor promocional (`Comfort Up` `R$ 189,90 → R$ 170,91`; `Fita Up` `R$ 111,92 → R$ 100,73`; `Kit Comfort Up + Calcinha` `R$ 205,53 → R$ 184,98`). Brindes nas peças elegíveis após cupom: `Botão Mágico` a partir de `R$ 199,00` e `Botão Mágico + Protetor` acima de `R$ 299,00` | Alta |
| Frete grátis para todo o Brasil na modalidade gratuita da oferta de dezembro e 5% de cashback | condicao_comercial_volatil | Faixa do topo, regulamento vigente desde 03/12 e sacola em 05/12/2026 (`[[toda-up-reforco-fatos-0512]]`) | 2026-12-05 | 2026-12-26 | Sem aviso de `3x sem juros` nem desconto extra no Pix; pagamento em cartão (até 12x), Pix ou boleto | Alta |
| Frete pelo CEP fora de campanha, por Sedex, Loggi ou Jadlog; despacho em até 3 dias úteis depois da confirmação do pagamento | condicao_comercial_volatil | todaup.com/policies/shipping-policy | 2026-11-28 | 2027-01-26 | — | Alta |
| Troca de modelo, tamanho ou cor (1ª grátis) e devolução por arrependimento em até 30 dias corridos depois do recebimento | condicao_comercial_volatil | todaup.com/policies/refund-policy (atualizada em 17/11/2026) | 2026-11-28 | 2027-01-26 | Pelo portal todaup.troque.app.br, com CPF e número do pedido; peças íntimas com etiquetas e adesivo íntimo sem violação | Alta |
| Cupom de primeira compra por e-mail / raspadinha e códigos próprios da loja | condicao_comercial_volatil | Rodapé e páginas do site oficial | 2026-11-28 | 2027-01-26 | Nunca citar em artigos nem em `/cupons/toda-up` | Alta |
| Link de afiliado: `https://todaup.com/discount/MAUAD?redirect=/collections/squad-toda-up&utm_campaign=fluxoinfluenciadoras&utm_content=mensagem1&utm_medium=influs&utm_source=influs&utm_term=comissao` | condicao_comercial_volatil | Bruno, 26/10/2026; `offerUrl` em `src/lib/couponsData.ts` | 2026-11-28 | 2027-01-26 | Vai exatamente como veio (nunca abrir em navegador/script). Abre o site com o MAUAD já aplicado | Alta |

Teste de carrinho em 2026-10-26, pela API pública do carrinho da Shopify no Chrome (sem dados
pessoais e sem finalizar): Sutiã Comfort Up, de R$ 199,90 por R$ 170,91; com o MAUAD, R$ 153,82
(−R$ 17,09). Com o Sutiã Comfort Line (R$ 189,90) junto, o carrinho de R$ 360,81 teve os 12% da
promoção progressiva (−R$ 43,28) e mais 10% do MAUAD (−R$ 31,75): R$ 285,78. O carrinho ficou vazio.

---

## 2. Fatos Oficiais & Catálogo (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Moda íntima feminina: sutiãs Comfort (Up, Line e Slim), tops e calcinhas SkinUp e Cotton Up (segunda pele), sutiã de silicone, fita adesiva Fita Up, protetores e acessórios | fato_oficial | Site oficial todaup.com | 2026-10-26 | 2027-01-26 | — |
| A marca começou com as fitas adesivas para decote (Fita UP) e passou à moda íntima | fato_oficial | todaup.com/pages/sobre-a-toda-up | 2026-10-26 | 2027-01-26 | O FAQ da página fala da mudança de Fita UP para Toda Up |
| CNPJ 40.159.443/0001-44, R. Edgard Hoffmann, 222, Biguaçu/SC | fato_oficial | Rodapé do site oficial | 2026-10-26 | 2027-01-26 | — |
| Loja na Shopify; o rodapé mostra American Express, Elo, Hipercard, Mastercard e Visa | fato_oficial | Rodapé do site oficial | 2026-10-26 | 2027-01-26 | Pix e boleto não conferidos no checkout |

---

## 3. Alertas Editoriais

- **Fita Up e kits (26/10/2026):** o produto Fita Up segue no catálogo (R$ 119,90, de R$ 179,90; larguras P até 44, M até 48, G até 54 pelo guia da página). A página não diz se a fita é reutilizável. Kits "Leve 2" e "Leve 3": a página diz "Cupons não acumulam com o kit: vale sempre o maior desconto, salvo cupons de influenciadoras", e o MAUAD somou com os dois no teste do Bruno (26/10). www.fitaup.com redireciona para o todaup.com; a loja não lista revendedor nem loja em marketplace. As buscas usam o nome antigo: "Fita Up" no título dos artigos. Briefing [[fita-up-como-usar]].

- **Empresa e reputação (lidas no Chrome em 26/10/2026):** FITA UP LTDA, CNPJ 40.159.443/0001-44, desde 18/12/2020, ativa, Biguaçu/SC (BrasilAPI); "Toda Up" é a marca nova da mesma empresa (FAQ da loja). Reclame Aqui `empresa/toda-up` com o mesmo CNPJ: RA1000, nota 8,5 (01/04 a 30/09/2026), 93,1% resolvidas. Campanha no ar: "Black Antecipada" (até 20% OFF, frete grátis, 3x sem juros), sem datas publicadas. O /products.json traz cópias por canal ("- Todalovers", "- Influ", "- Oferta Exclusiva"): preço só pelas coleções públicas. Termos de uso e privacidade da loja ficam fora dos textos. Briefings [[toda-up-e-confiavel]], [[toda-up-reclame-aqui-nota-reputacao]], [[cupom-toda-up-como-usar]] e [[black-friday-toda-up]].

- Nos artigos deste parceiro, usar `affiliate: "toda-up"` e link relativo para `/cupons/toda-up`,
  conforme `docs/CONTRATO-ARTIGO-AFILIADO.md`. Os artigos de onboarding passam primeiro pela pauta
  (Job 1) e depois pela sessão de artigos.
- MAUAD é o sobrenome da Cecília: não explicar o nome do código nem destacá-lo.
- Nunca citar o cupom de primeira compra nem outro código da loja (reafirmado pelo Bruno em 12/11, também para o
  artigo de primeira compra).
- Ainda sem link da marca no Mercado Livre.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/toda-up.png` | Logo oficial do cabeçalho do site (PNG de 346 × 243), recortado em 340 × 243 | Parceiros comerciais no `/sobre` | Identificação da marca parceira |
| `/images/about/partners/toda-up-icon.png` | O logo oficial, centralizado em 256 × 256 sobre branco | Bolinha da home, chip e imagem de compartilhamento | Identificação da marca parceira |
| `/images/logos/watermarks/toda-up.webp` | Logo oficial, 340 × 243, sem ampliar | Marca-d'água da página e dos cards | Identificação da marca parceira |
| `/images/logos/bolinhas/toda-up.png` | Logo do cabeçalho do site (`https://todaup.com/cdn/shop/files/logo_favicon_toda_up.png?v=1773068425`, 346 × 243), baixado em 2026-11-11. Recortado rente e ampliado 1,5×, em 512 × 512 transparente (100% da largura) | Bolinha da home e de /reviews | Identificação da marca parceira |

Os logos estão no CDN e no mapa de entrega. Para trocar um logo, criar arquivo com nome novo,
conforme `docs/GUIA-MIDIA-EDITORIAL.md`.

## Leitura de 17/11/2026: MAUAD a 10%

Teste de checkout de 17/11/2026 (sessão Adicionar Cupons, sem finalizar): Fita Up em promoção, de R$ 179,90 por R$ 116,90; o MAUAD tirou R$ 11,69, total R$ 105,21 (10% sobre o preço promocional). O código deu 15% em 11 e 12/11 e voltou a 10% em 16/11; pode mudar de novo, então o texto não crava o percentual como permanente e manda conferir a linha de desconto. Black VIP: com uma peça dela no carrinho, o checkout não aplica cupom de influenciadora em nenhum item (aviso: "Na Black VIP o cupom de influenciadora não soma com a escada de desconto").

MARESSA e BEARAMOS (códigos de outras criadoras, anunciados com 25% e 15%) deram 10% nos dois carrinhos testados: R$ 11,69 na Fita Up de R$ 116,90 e R$ 37,98 num carrinho de R$ 379,80. Exceção do Bruno: citar os dois só para corrigir o dado, na página de cupom e no `cupom-toda-up-como-usar`. Os 22 artigos em português da loja foram corrigidos para 10% em 17/11, com as contas refeitas (preço × 0,90).

## Leitura de 28/11/2026: Black Friday sem data final

Coleta de 28/11 em todaup.com, passada pelo Bruno (sem finalizar compra):

- A campanha segue no ar, com contador diário até a meia-noite e sem data de término na página de regras (`/pages/regras-black-week-todos-os-produtos`). Escada desde 26/11: 30% em 1 ou 2 produtos, 35% em 3 ou 4 e 40% em 5 ou mais; frete grátis em todo o site e 10% de cashback. O banner ficou sem `endsAt`.
- Sutiã Comfort Up (R$ 189,90): escada −R$ 56,97 → R$ 132,93; MAUAD −R$ 13,29 → R$ 119,64, frete grátis nos CEPs 01310-100 e 40020-000.
- Kit Comfort Up + Calcinha Biquíni Segunda Pele: R$ 167,86 depois da escada; MAUAD −R$ 16,78 → R$ 151,08.
- 2 × Sutiã Comfort Up: R$ 265,86 depois da escada, com o Protetor de Silicone Ultrafino de brinde (acima de R$ 249,90); com o MAUAD (−R$ 26,58 → R$ 239,28) o brinde saiu: o mínimo conta depois do cupom.
- Página: `lastVerified` 28/11, nota do teste com os três carrinhos, FAQ da Black Friday com 30%, 35% e 40%, FAQ "O cupom MAUAD vale na Fita Up?" e frete grátis na campanha. Artigos não foram tocados.

## Leitura de 05/12/2026: Fim da Black Week, Oferta de Natal e Reclame Aqui (8,0)

Coleta completa em `05/12/2026` (`[[toda-up-reforco-fatos-0512]]` e `05_Demanda/parceiros/toda-up/1-bruto/20261205-reforco/`):

- **Black Week encerrada:** desde `03/12`, vigora a Oferta Especial de Natal / Oferta Relâmpago (até 50% OFF aplicado nas peças, frete grátis na modalidade padrão, 5% de cashback e brindes de `R$ 199` e `R$ 299` nas peças principais após descontos). Sem banner em `content/campanhas/` (opção `1A`).
- **Preços e checkout:** `Sutiã Top Alça Fina SkinUp` subiu para `R$ 209,90` (preço cheio); `MAUAD` confirmado a 10% OFF em `Comfort Up` (`R$ 189,90 → R$ 170,91`), `Fita Up` (`R$ 111,92 → R$ 100,73`), `Kit Comfort Up + Calcinha` (`R$ 205,53 → R$ 184,98`) e `Compre 2 Comfort Up` (`R$ 303,84 → R$ 273,46`, mantendo Botão Mágico + Calcinha e saindo o Protetor do piso de `R$ 299`).
- **Reclame Aqui (`01/06–30/11/2026`):** Ótima `8,0/10` em 6m (`415` rec., `100%` resp., `85,3%` resolvidas, `68%` recompra, `6,8` consumidor), RA1000 `8,2/10` em 12m e RA1000 `8,4/10` no Geral (`15º` na categoria).
- **Passada única aplicada nos 25 artigos** + malha da `TU25` (`sutia-sem-costura-toda-up-ou-lupo`, já indexada no GSC) + handoff de `/cupons/toda-up`.

## Teste de 05/12/2026

Handoff colado pelo Bruno, aplicado pela sessão de /cupons: MAUAD 10% no Sutiã Comfort Up R$ 189,90 → R$ 170,91 (−R$ 18,99), na Fita Up em Oferta Relâmpago R$ 111,92 → R$ 100,73 (−R$ 11,19) e no Kit Comfort Up + Calcinha SkinUp R$ 205,53 → R$ 184,98. Depois da Black Week: 10% sobre os preços promocionais da vitrine (Oferta Especial de Natal, Oferta Relâmpago) e nos kits, exceto Black VIP, Todalovers, Influ ou Oferta Exclusiva. Campanha de dezembro: frete grátis para todo o Brasil na modalidade padrão, sem mínimo.
