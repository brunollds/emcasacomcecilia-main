---
parceiro: "Hostinger"
slug_cupom: "hostinger"
fonte_dados_comerciais: "src/lib/couponsData.ts"
status_parceria: "ativo"
revisao_geral_ate: "2027-01-19"
---

# Dossiê Factual: Hostinger

Indicação iniciada em 19/10/2026 com a página `/cupons/hostinger`. Em 19/10/2026 entraram os quatro artigos de onboarding, cada um nos 10 idiomas: [[hostinger-e-confiavel]], [[hostinger-reclame-aqui-nota-reputacao]], [[cupom-hostinger-indicacao]] e [[black-friday-hostinger]]. Não é parceria de
marca: o site está hospedado na Hostinger. Até 29/10/2026 era o programa de indicação, com o código
`SONARDEOFERTAS` dentro do link. Em 29/10/2026 o Bruno entrou no programa de agências e a Hostinger
passou a loja de código: **cupom `SONAR20`** (20%), digitado no carrinho ou pelo link
`?REFERRALCODE=SONAR20`. Fica fora do `/sobre` (decisão do Bruno, 19/10/2026).

---

## 1. Dados Comerciais (Voláteis)

| Fato / Condição Comercial | Tipo | Fonte Canônica | Consultado Em | Rever Até | Escopo / Regras | Confiança |
|---|---|---|---|---|---|---|
| Cupom `SONAR20`: 20% no primeiro período, digitado no carrinho ("Tem um cupom de desconto?" no /br; "Have a coupon code?" no global) ou pelo link | condicao_comercial_volatil | `src/lib/couponsData.ts` (slug: `hostinger`, `offerMode: 'discount-code'`, desde o #352) e `couponTranslations.ts` nos 9 idiomas | 2026-10-29 | 2026-11-29 | Programa de agências (Bruno, 29/10/2026) | Alta |
| O SONAR20 vale em compra nova, em plano mensal ou anual, também para quem já é cliente e compra um produto que ainda não tem | condicao_comercial_volatil | Bruno, 29/10/2026; termos do programa (rev. 02/09/2026); teste do Bruno em 05/11 (Reach 500 numa conta antiga: −20%) | 2026-11-05 | 2026-12-05 | Escrever "na compra nova". VPS e WordPress sim; domínio não | Alta |
| Teste no /br (29/10/2026): plano Startup de 48 meses R$ 1.919,52 → R$ 1.535,62; de 1 mês R$ 139,99 → R$ 111,99 | condicao_comercial_volatil | Chrome, sessão de cupons | 2026-10-29 | 2026-11-29 | Os 20% saíram do preço da Black Friday; o código valeu sozinho, sem o link. Só no PT | Alta |
| Teste no global (29/10/2026): Startup de 48 meses US$ 383,52 → US$ 306,82 | condicao_comercial_volatil | Prints do Bruno | 2026-10-29 | 2026-11-29 | O único teste citado fora do PT | Alta |
| Teste no global (14/11/2026): Startup de 48 meses US$ 383,52 → US$ 306,82, linha "Coupon savings applied" de US$ 76,70 e etiqueta "Coupon applied: SONAR20" | condicao_comercial_volatil | Chrome, sessão de cupons, `hostinger.com` em inglês, sem login, em dólar | 2026-11-14 | 2026-12-14 | Os 20% saíram do preço de Black Friday que o carrinho já mostrava. O resumo do pedido desse teste é o print das páginas dos nove idiomas (`/images/reviews/hostinger/cupom-hostinger-carrinho-com-cupom-en.webp`), e a única linha de "O que acumula" fora do PT (promoções: sim). Parcelas e meios de pagamento do site global não foram lidos: "Vantagens além do cupom" segue só no PT | Alta |
| Testes de 30/10/2026: e-mail profissional Premium Business (48 meses, R$ 383,52 → R$ 306,82) e Reach 500 (24 meses, R$ 215,76 → R$ 172,61) | condicao_comercial_volatil | Prints do Bruno | 2026-10-30 | 2026-11-30 | Ver [[hostinger-reach-ou-mailchimp-brevo]] | Alta |
| Renovação sem desconto: os 20% valem só em compra nova; renovação, upgrade e venda cruzada dão comissão ao parceiro, não desconto ao cliente | condicao_comercial_volatil | `hostinger.com/br/legal/referral-program-agreement` (rev. 02/09/2026), lido pelo Bruno em 05/11/2026 | 2026-11-05 | 2026-12-05 | "A renovação sai pelo preço da tabela" (#578 e #580). Sem teste: agentes de IA e soma com outros cupons; nunca dizer que soma nem "um cupom por pedido" | Alta |
| Link PT `https://www.hostinger.com/br?REFERRALCODE=SONAR20`; global `https://www.hostinger.com/?REFERRALCODE=SONAR20` | condicao_comercial_volatil | `offerUrl` em `couponsData.ts` e `couponTranslations.ts` | 2026-10-29 | 2026-11-29 | Link profundo mantém o caminho e troca só o código; no PT, sempre com `/br` | Alta |
| Compras pelo código ou pelo link podem gerar comissão para o Bruno | condicao_comercial_volatil | Bruno, 29/10/2026 | 2026-10-29 | 2026-11-29 | Nota: "Compras com o código SONAR20 ou pelo link podem gerar comissão para o Bruno, sem custo extra para você." Saiu o "crédito na Hostinger" | Alta |
| Até 29/10/2026: indicação por link `?REFERRALCODE=SONARDEOFERTAS`, sem cupom, 12 meses ou mais, cliente novo, não somava, crédito para quem indica | historico | página de indicação da Hostinger | 2026-10-19 | — | Código antigo: o `test:review-i18n` barra `SONARDEOFERTAS` em qualquer artigo | Alta |

Pagamento e frete publicados pela loja, lidos no site dela em 2026-11-12 pela sessão de cupons (estão em `/cupons` desde o #924; reler na rodada mensal):

- Parcelamento: o total do plano pode ser dividido em até 12 parcelas no cartão (`hostinger.com/br`); a página não diz "sem juros".

---

## 2. Fatos Oficiais (Estáveis)

| Fato / Especificação | Tipo | Fonte | Consultado Em | Rever Até | Notas |
|---|---|---|---|---|---|
| Empresa de hospedagem de sites: hospedagem, criador de sites, VPS, domínios e e-mail | fato_oficial | hostinger.com/br | 2026-10-19 | 2027-01-19 | |
| O Em Casa com Cecília roda na Hostinger, como Node.js Web App | fato_oficial | `docs/DEPLOY-GUIDE.md` | 2026-10-19 | 2027-01-19 | É a experiência própria que a página pode citar |

---

## 3. Alertas Editoriais

**Desde 29/10/2026 (SONAR20).** O SONAR20 é cupom: o texto manda colar o código no campo do carrinho ou
entrar pelo link. Nunca citar o `SONARDEOFERTAS` nem dizer "não há código", "nada para digitar" ou
"só no link": o `test:review-i18n` barra essas frases nos artigos da Hostinger, nos 10 idiomas (pedido
do Redesenho, #353). Nunca dizer que soma com outros cupons nem "um cupom por pedido" (não testado).
Nunca citar código de terceiros. Renovação sem desconto: "a renovação sai pelo preço da tabela" (termos,
05/11). Fora do PT, só o teste do site global, com o nome do campo em inglês. Artigo só por decisão
do Bruno: as buscas por cupom de hospedagem são muito disputadas.

**Até 29/10/2026 (histórico).** Era indicação por link: nunca mandar digitar o `SONARDEOFERTAS`, nem
chamar de cupom; 20% só no primeiro período e sem somar com outros cupons.

**Termos da indicação (revisão de 02/09/2026, lidos em 21/10/2026).**
- O link "não deve ser publicado ou distribuído em sites comerciais, em blogs ou em canais/vídeos do YouTube", só nas redes sociais pessoais.
- Decisão do Bruno (21/10/2026): seguir com a indicação enquanto pede a entrada no programa de afiliados da Hostinger. Se for aceito, o link de todos os artigos e da página da loja muda num PR próprio.
- **29/10/2026:** aceito no programa de agências. A página da loja passou ao SONAR20 no #352 e os 110 artigos (11 famílias × 10 idiomas) no #353, num deploy só (release `7eb13d89`). Os termos da indicação acima deixam de reger o texto.
- Os mesmos termos dão como elegíveis: hospedagem, VPS, e-mail, Reach, Criador com IA, "aplicativos de automação com IA" e "Agentes da Hostinger", sempre em assinaturas de 12 meses ou mais. O texto nunca promete o desconto em plano mensal.

**Agentes de IA (21/10/2026).** São quatro briefings em 10 idiomas: [[openclaw-hostinger-gerenciado-ou-vps]], [[melhor-vps-para-openclaw]], [[openclaw-ou-hermes-agent]] e [[paperclip-ai-hostinger]].

**Hostinger ou GoDaddy (06/11/2026).** [[hostinger-ou-godaddy]] sai nos 11 idiomas (`translationKey` `hostinger-ou-godaddy`). Fora do PT, os preços da comparação com a GoDaddy são os do mercado internacional em dólar (com quadros `-barras-` próprios em `US$`) e usam o Premium, porque o Single não existe no site internacional.

**Vitrines regionais, renovação de 12 meses e cancelamento (reforço de 29/11/2026, [[hostinger-reforco-fatos-2911]]).**
- **Escada de moeda por idioma:** vitrines regionais oficiais em `/br` (`BRL`), global (`USD`), `/es` (`EUR`) + `/mx` (`MXN`), `/fr` (`EUR`), `/de` (`EUR`), `/it/hosting` e `/it/vps` (`EUR` — `/it/hosting-web` dá erro e `/it/hosting-vps` dá `404`), `/jp` (`JPY`, sem banner de Black Friday na home), `/kr` (`KRW`), `/hk` (`zh-CN` em `CNY`; `/tw` e `/cn` dão `404`, então `zh-hant` usa o global em `USD`) e `/eg` (`E£`) + `/ma` (`MAD`) como referências árabes ao lado do global em `USD`.
- **Ciclo real da renovação no carrinho:** o card da vitrine fala em "pelo mesmo período", mas em todas as vitrines testadas em `29/11/2026` o `Single` e o `Premium` de 48 meses renovaram **a cada 12 meses** (`R$ 23,99/mês` e `R$ 38,99/mês` no `/br`; `$10.99/mo` no global), enquanto o `Unlimited` de 48 meses renovou por 48 meses e o `VPS KVM 2` de 24 meses por 24 meses. Nunca multiplicar mensalidade por `12` ou `48` (regra de 19/11).
- **Cancelamento da renovação automática:** pela ajuda oficial em inglês (`support/1583234`, atualizada em nov/2026), o caminho é `Perfil → Faturamento → Assinaturas → Gerenciar → Cancelar assinatura` (`Manage → Cancel subscription`). A página em português (`br/support/1583234`) seguia defasada havia 7 meses (mostrando `Faturas → Serviços → três pontinhos`).
- Ninguém do site usa OpenClaw, Hermes ou Paperclip.
- O OpenClaw e o Hermes gerenciados trazem créditos de IA. O Paperclip gerenciado não traz: o cliente usa as próprias chaves.

---

## 4. Mídia da Marca

| Arquivo | Origem | Uso | Licença |
|---|---|---|---|
| `/images/about/partners/hostinger-icon.png` | Símbolo "H" do SVG do logotipo do site oficial, em branco sobre o roxo da marca (`#673DE6`), baixado em 2026-10-19 | Página da loja, cards e imagem de compartilhamento | Identificação da marca |
| `/images/logos/watermarks/hostinger.webp` | Silhueta do logotipo completo do mesmo SVG | Marca-d'água da página e dos cards | Identificação da marca |
| `/images/logos/bolinhas/hostinger.png` | O "H" do SVG inline do cabeçalho de `https://www.hostinger.com/` (`span[data-icon-name="ic-logo-hostinger-24"] > svg`), salvo em 2026-11-11. Pintado de branco, em 512 × 512 transparente (72% do lado), sobre o roxo da marca no `background` (`#673DE6`) | Bolinha da home e de /reviews | Identificação da marca |

Os logos estão no CDN e no mapa de entrega. Para trocar um logo, criar arquivo com nome novo,
conforme `docs/GUIA-MIDIA-EDITORIAL.md`.

## Pagamento e uso (Bruno, 10/11/2026)

- **Tela de pagamento:** cartão, Google Pay, PayPal, Apple Pay, Pix por QR Code, boleto, NuPay e Coingate.
- **Uso real:** usamos a hospedagem, o e-mail e o VPS da Hostinger, e este site roda lá. Não precisa perguntar de novo nos briefings. Sem números de velocidade ou tempo no ar, que não medimos.
- **Nota fiscal (ajuda da Hostinger, 10/11):** "tax-compliant invoices" só na UE e Irlanda do Norte, na Índia e na Indonésia.

## Testes de 29/11/2026 (SONAR20 digitado no carrinho, sem link e sem login)

Preços de Black Friday; os 20% saíram do preço que o carrinho já mostrava.

| Site | Plano | Antes | Depois |
|---|---|---|---|
| /br (coleta passada pelo Bruno) | Single 48 meses | R$ 287,52 | R$ 230,02 |
| /br | Single 12 meses | R$ 143,88 | R$ 115,10 |
| /br | Premium 48 meses | R$ 479,52 | R$ 383,62 |
| /br | VPS KVM 2, 24 meses | R$ 1.031,76 | R$ 825,41 |
| /br | VPS KVM 2, 12 meses | R$ 599,88 | R$ 479,90 |
| /br | VPS KVM 2, 1 mês | R$ 56,99 | R$ 45,59 |
| /br | Cloud Startup 1 mês | R$ 139,99 | R$ 111,99 |
| /br | Single e Premium 1 mês | R$ 29,99 e R$ 48,99 | "O cupom é inválido" |
| global, USD (coleta passada pelo Bruno) | Premium 48 meses | $95.52 | $76.42 |
| global, USD | Unlimited 48 meses | $133.92 | $107.14 |
| global, USD | VPS KVM 2, 24 meses | $210.96 | $168.77 |
| global, USD | VPS KVM 2, 1 mês | $13.99 | $11.19 |
| /es, EUR (sessão de cupons, Chrome) | Premium 48 meses | 85,92 € | 68,74 € |
| /fr, /de e /it, EUR | Premium 48 meses | 95,52 € | 76,42 € |
| /jp, JPY | Premium 48 meses | 14.352 ienes | 11.482 ienes |
| /kr, KRW | Premium 48 meses | ₩133.392 | ₩106.714 |
| /br (sessão H20/H21) | VPS KVM 1, 24 meses | R$ 719,76 | R$ 575,81 (R$ 23,99/mês); renova R$ 59,99/mês |
| /br (sessão H20/H21) | Aplicativos gerenciados APP 1 (n8n e OpenClaw), 24 meses | R$ 647,76 (R$ 26,99/mês; renova R$ 49,99/mês) | "O cupom é inválido" |
| /br (sessão H20/H21) | APP 1 12 meses e 1 mês; APP 2 24 meses | R$ 359,88, R$ 44,99 e R$ 935,76 | "O cupom é inválido" |

- **Gerenciado sem o SONAR20:** os Aplicativos gerenciados (APP 1 a APP 4, os mesmos do OpenClaw, do Hermes Agent, do Paperclip e do n8n) recusaram o código em todo período testado. Corrigido nas famílias `openclaw-hostinger-gerenciado-ou-vps` e `melhor-vps-para-openclaw`, que diziam R$ 19,99/mês com o cupom (teste de 21/10). Reler fora da Black Friday.

- Regionais: a moeda sai do cookie `currency_code` (o seletor "Moneda" do /es oferece EUR e USD); visto do Brasil, a linha de impostos ficou em zero. O /es em dólar mostrava o Premium a US$ 100,32, acima do global.
- Sem site regional para chinês tradicional nem árabe (/tw, /cn e /ae-ar não existem; /ar é a Argentina, em espanhol; /hk existe em chinês simplificado): essas páginas seguem com o dólar do global.
- `metaTitle` e `metaDescription` não mudam (pedido do Bruno: /en/coupons/hostinger subiu em "hostinger 20% off referral").

## VPS do Bruno e o agente do WhatsApp (Bruno, 05/12/2026)

- **Plano:** VPS KVM 2 (2 vCPU, 8 GB, 100 GB), em uso desde fevereiro de 2026. Nela rodam o n8n e, desde agosto, o agente de IA do WhatsApp do Sonar de Ofertas. Pode ser dito nos artigos, com o nome do Sonar. Sem número de WhatsApp, IP nem print de painel.
- **Custo da IA:** sem valor nos artigos (o Bruno não tem um gasto separado do agente).
- **A Hostinger vende WAHA e Evolution API em um clique** (`/br/vps/docker/waha`, com o motor NOWEB, e `/br/vps/docker/evolution-api`; lidos em 05/12). O Bruno instalou o WAHA à mão, com o motor GOWS: nunca dizer que usou o modelo pronto.
- **Data center de VPS em São Paulo:** blog da Hostinger, texto de 14/12/2022. Só como disponibilidade da região.
- **WhatsApp não oficial:** todo artigo que cite WAHA ou Evolution diz que a conexão não é a oficial e que o número pode ser bloqueado. A regra da Meta para provedores de IA tem exceção por país (o Brasil entre eles) e fica fora dos artigos até leitura própria.
- **Cartão de destaque (`emphasis`):** assina "Cecília Mauad" fixo. Em artigo só do Bruno, sem destaque em primeira pessoa até o PR do Redesenho pedido em 05/12.
- Briefing: [[agente-ia-whatsapp-vps-hostinger]].
