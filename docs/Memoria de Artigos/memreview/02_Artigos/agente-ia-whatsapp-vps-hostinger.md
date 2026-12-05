---
titulo_provisorio: "Agente de IA no WhatsApp numa VPS da Hostinger: como montei o meu"
seo_title: "Agente de IA no WhatsApp na VPS Hostinger: como fiz" # 541 px (npm run title:width, 05/12)
meta_description: "Com o SONAR20, 20% OFF na VPS da Hostinger onde rodo meu agente no WhatsApp com WAHA. Veja o que instalei, o que falhou e o risco de banimento." # 143 caracteres; o código termina no 13
slug_sugerido: "agente-ia-whatsapp-vps-hostinger"
parceiro: "[[Hostinger]]"
category: "produtos-experiencias"
reviewKind: "editorial"
type: "Experiência Própria"
anexo_tipo: "nenhum"
status: "pauta-aprovada"
responsavel: "Claude"
proxima_acao: "redacao"
bloqueado_por: null
score_autoridade: 84
score_conversao: 66
score_ponderado_total: 79
data_criacao: "2026-12-05"
i18n_cluster: null
translationKey: "hostinger-agente-ia-whatsapp-vps"
modo_i18n: "paridade-completa"
idioma_fonte: "pt"
idiomas_alvo: [pt, en, es, fr, de, it, ja, ko, zh-hant, zh-hans, ar]
status_i18n: "pendente"
authors: ["bruno-luiz"]
---

# Briefing de Pauta: H23, agente de IA no WhatsApp numa VPS da Hostinger (experiência do Bruno)

Relato de experiência do Bruno: o assistente de compras que atende no WhatsApp do site roda numa VPS da
Hostinger. O artigo conta o que foi instalado, em que ordem, o que falhou e quanto pesa no servidor, e leva
ao link da VPS com o SONAR20.

**Divisão do trabalho (Bruno, 05/12).**
- **Parte técnica do texto:** a outra sessão (revisora técnica). A base de fatos é o
  `REFERENCIA-TECNICA.md` (com `HISTORIA.md` e `ESTADO-ATUAL-NOTAS.md`), na pasta
  `ARTIGO-AGENTE-WA-VPS-HOSTINGER-20261205` da gestão de projetos. Este briefing não repete os fatos
  dela: aponta a seção de onde cada capítulo sai.
- **Aqui (Job 1):** pauta, enquadramento editorial, busca, o que a Hostinger vende, regras do site e o
  que o molde do artigo aceita.
- **Redação:** outro branch, outros agentes. O texto volta pelo Bruno para a revisão técnica.

**Segunda peça (fora deste briefing):** guia impessoal no Sonar, com alternativas gratuitas e pagas, só se
este artigo for bem. A seção 14 da referência técnica já lista o material.

**Busca (autocompletar Google, 05/12).**
- pt-BR "evolution api hostinger": vps, instalar evolution api hostinger, evolution api whatsapp hostinger,
  evolution api n8n hostinger, instalar evolution api vps hostinger.
- pt-BR "waha hostinger": waha hostinger, waha n8n hostinger. "como instalar waha": no docker, no n8n, no portainer.
- pt-BR "waha whatsapp": api, business, n8n, pricing, **ban**, reddit. "waha whatsapp é seguro" existe. "waha ou evolution api" existe.
- pt-BR "como criar um agente de ia para whatsapp": grátis, n8n, para atendimento, no whatsapp business.
- pt-BR "agente ia whatsapp": business, gratuito, github, n8n, meta, oficial. "vps hostinger whatsapp" existe.
- en: "waha vs evolution api" (e reddit), "how to build whatsapp ai agent" (e "in 2026"), "claude whatsapp" (mcp, integration, agent).
- es: "evolution api hostinger" (vps, instalar evolution api en hostinger), "como crear un agente de ia para whatsapp".
- it: "agente ia whatsapp" (meta, gratis, n8n, oficial, **claude**). fr: "agent ia whatsapp" (business, gratuit). de: "whatsapp ki agent" (deaktivieren, business).
- Vazios: "agente de ia whatsapp vps", "chatbot whatsapp vps", "whatsapp ia hostinger", "claude haiku whatsapp"; ja e ko sem sugestão.

**Leitura da busca.** A frase "agente de IA no WhatsApp numa VPS" não é buscada inteira. O que se busca é a
peça: Evolution API ou WAHA na Hostinger, qual das duas, se dá ban, se é grátis, como criar o agente. O
artigo responde a essas peças com a experiência: tentei a Evolution, fiquei no WAHA, o risco de ban é real,
o grátis da IA falhou. Sem export do GSC para o tema (não há página nossa sobre ele).

---

## 1. Portões Obrigatórios (Hard Gates)
- [x] **1. Evidência Factual Suficiente:** referência técnica de 05/12 (estado conferido no código e no
  servidor, história com fonte por fato); páginas da Hostinger e do WAHA e termos da Meta lidos em 05/12
  (seção "Dados do navegador").
- [x] **2. Segurança Regulatória & Ética, com condição:** o WAHA usa o WhatsApp Web, o que os termos do
  WhatsApp não permitem. O artigo só passa se disser isso com clareza, no começo e num capítulo próprio,
  indicar a via oficial e não ensinar disparo em massa nem contato com quem não escreveu primeiro.
- [x] **3. Fronteira Factual vs Experiência:** é experiência real do Bruno, e o dossiê já registra o uso do
  VPS (10/11). O que não foi medido não entra: velocidade, tempo no ar, custo da IA (pendente do Bruno).
  Evolution API e Evolution Go entram só como "tentei e não segui", sem avaliação do produto.
- [x] **4. Anti-Canibalização:** nenhum artigo trata de WhatsApp como tema. Vizinhos:
  `openclaw-hostinger-gerenciado-ou-vps` (capítulo "Telegram e WhatsApp", assistente pessoal pronto),
  `n8n-hostinger-gerenciado-ou-vps` (qual plano de n8n), `melhor-vps-para-openclaw` (qual KVM). Aqui o
  tema é o agente próprio no WhatsApp. Regra do cupom e renovação: uma frase e o link.
- [x] **5. Classe Editorial Válida:** `produtos-experiencias` (uso próprio declarado), `reviewKind:
  "editorial"`, sem nota nem veredito, como `hostinger-e-boa` e o teste do Starlink Mini.
- [x] **6. Fontes Acessíveis & Atuais:** sim. Preço de Black Friday na vitrine: reler no dia.
- [x] **7. Decisão i18n Registrada:** paridade completa, 11 idiomas, pela regra da Hostinger (06/11).

---

## 2. Função da Pauta & Comportamento de Busca
- **Trabalho Principal:** [x] Autoridade/Citação | [x] Visita/Decisão | [ ] Conversão | [ ] Suporte
- **Resiste à compressão por IA?** Sim. O valor está no que só quem fez sabe: a ordem das tentativas, a
  tabela do que deu errado e os números medidos no servidor.
- **O que exige a visita:** o desenho do fluxo, a tabela de erros e correções, a tabela dos modelos de IA
  testados, a lista de checagem de segurança.
- **Como o código chega ao leitor:** recorte do topo, capítulo da VPS (plano e preço com o SONAR20) e
  capítulo final do cupom. O CTA é o link da VPS.
- **Atualiza ou cria:** cria.
- **URL mais próxima:** `/reviews/openclaw-hostinger-gerenciado-ou-vps`.

---

## 3. A Dor do Consumidor & Oportunidade
- **Pergunta literal:** "instalar evolution api vps hostinger", "waha hostinger", "waha ou evolution api",
  "waha whatsapp ban", "waha whatsapp é seguro", "como criar um agente de ia para whatsapp grátis".
- **O que a marca responde:** a Hostinger vende os dois caminhos em um clique (`/br/vps/docker/waha` e
  `/br/vps/docker/evolution-api`) e descreve o WAHA como API "para automação de mensagens, chatbots e
  integrações de CRM".
- **Por que a resposta oficial falha:** a vitrine não fala do risco de banimento, do que acontece no
  reboot ou no logout, de quanto de memória o WAHA ocupa nem de qual IA aguenta o uso real.
- **Valor exclusivo:**
  1. Uso real desde agosto numa VPS de 2 vCPU e 8 GB, com consumo medido.
  2. A troca Evolution → Evolution Go → WAHA, com o motivo de cada uma.
  3. IA gratuita reprovada em teste e o pago na frente com os gratuitos de reserva.
  4. Treze falhas com a correção de cada uma.
  5. A regra de projeto: a IA entende o pedido, o código decide preço e link.

---

## 4. Pontuação Ponderada

| Critério | Peso | Nota | Justificativa |
|---|---|---|---|
| 1. Dor / Dúvida real | 25 | 19 | Peças buscadas (Evolution, WAHA, ban, grátis); a frase inteira não |
| 2. Evidência de demanda | 20 | 13 | Autocompletar em pt, en, es e it; sem GSC |
| 3. Valor exclusivo | 20 | 20 | Experiência longa, medida e documentada |
| 4. Necessidade de visita | 15 | 13 | Tabelas e desenho do fluxo |
| 5. Cluster / links | 10 | 8 | Liga n8n, OpenClaw, VPS ou compartilhada, Hetzner e cupom |
| 6. Viabilidade & manutenção | 10 | 6 | Versões e modelos envelhecem; 11 idiomas; revisão técnica externa |
| **TOTAL** | **100** | **79** | |

- **Score A:** 84/100. **Score B:** 66/100.

---

## 5. Mídia & Planejamento Visual
- **Capa (Job 6, painel verde):** logo da Hostinger, "Agente de IA no WhatsApp" e o SONAR20. Sem logo do
  WhatsApp nem da Anthropic como marca de parceria.
- **Corpo 1 (obrigatória): desenho do fluxo** de uma mensagem (WhatsApp → WAHA → agente → IA → resposta),
  feito por nós a partir da seção 2 da referência. Sem nome de contêiner, porta ou endereço.
- **Corpo 2: conversa de teste com o agente** (busca de oferta e cupom), logo na abertura, identificada
  como teste, sem nome, número nem foto de terceiros. O Bruno faz o print (roteiro nas decisões).
- **Print do painel da VPS:** dispensado. O `metrics` mostra os números sem risco de vazar IP ou nome do servidor.
- **Quadros desenhados:** tabela de erros e tabela de modelos podem virar `comparisonTable`, sem imagem.
- **Proibido em qualquer imagem:** tudo da seção 11 da referência (número, grupos, IP, caminhos, chaves,
  painel do WAHA com sessão aberta, QR ou código de pareamento).
- **Fotos com link de afiliado:** nenhuma.
- **Vídeo:** nenhum previsto. Se o Bruno gravar a conversa de teste, entra como loop mudo (pergunta 5).

---

## 6. Matriz de Claims

| Afirmação planejada | Rótulo no texto | Tipo | Fonte exata | Data | Publicar? |
|---|---|---|---|---|---|
| A VPS tem 2 vCPU, 8 GB e 100 GB, com Ubuntu 24.04 | Usei: | Experiência | Referência, seções 3 e 10 | 05/12 | Sim |
| Esses recursos são os do plano KVM 2 | A loja informa: | Fato oficial | `/br/servidor-vps` (KVM 2: 2 vCPU, 8 GB, 100 GB NVMe, 8 TB) | 05/12 | Sim: o Bruno confirmou o KVM 2 (05/12) |
| Preço do KVM 2 e total com o SONAR20 | A loja informa: / teste nosso | Preço | `/br/servidor-vps`; teste no carrinho do dossiê (29/11) | 05/12 e 29/11 | Sim, relido no dia; preço de Black Friday |
| A Hostinger oferece WAHA e Evolution API em um clique | A loja informa: | Fato oficial | `/br/vps/docker/waha` e `/br/vps/docker/evolution-api` | 05/12 | Sim. Sem dizer que usamos o modelo pronto: instalamos à mão |
| O modelo pronto do WAHA usa o motor NOWEB; o nosso usa o GOWS | A loja informa: / Usei: | Fato | Página da Hostinger; referência, seção 3 | 05/12 | Sim |
| Stack, versões e consumo (agente e WAHA) | Usei: | Experiência | Referência, seções 3 e 10 | 05/12 | Sim, com a data da medição |
| Ordem das tentativas e motivo das trocas | Usei: | Experiência | Referência, seção 8; `HISTORIA.md` | 05/12 | Sim |
| Testes dos modelos gratuitos e do Claude Haiku | Usei: | Experiência | Referência, seção 6 | 05/12 | Sim, dizendo o que cada teste media |
| Falhas e correções (reboot, logout, robô com robô, limpeza do Docker) | Usei: | Experiência | Referência, seções 5, 7 e 8 | 05/12 | Sim |
| O WAHA não é afiliado ao WhatsApp e não garante que o número não seja bloqueado | O WAHA informa: | Fato oficial | `waha.devlike.pro/docs/overview/introduction/` | 05/12 | Sim |
| Os termos do WhatsApp vedam acesso automatizado e não autorizado | Os termos dizem: | Fato oficial | `whatsapp.com/legal/terms-of-service`, "Acceptable use" e "Harm to WhatsApp" | 05/12 | Sim, em paráfrase curta |
| Na plataforma oficial, a cobrança é por mensagem | A Meta informa: | Fato oficial | `developers.facebook.com/docs/whatsapp/pricing` | 05/12 | Sim, sem valor |
| Cota grátis de mensagens de serviço na plataforma oficial | — | Fato volátil | Mesma página (lida em resumo) | 05/12 | **Não**: detalhe volátil demais para 11 idiomas |
| A Hostinger tem data center de VPS em São Paulo | A loja informa: | Fato oficial | `hostinger.com/blog/brazilian-vps-data-center/` (publicado em 14/12/2022) | 05/12 | Sim, só como disponibilidade da região. Sem dizer que a nossa VPS está lá, salvo confirmação do Bruno |
| Regra da Meta para provedores de IA na plataforma oficial | — | Fato oficial, com exceção por país | Termos da WhatsApp Business Platform, 4.7; página de preços para provedores de IA | 05/12 | **Não** neste artigo: o Brasil e o Espaço Econômico Europeu têm regra própria. Fica para a sessão técnica e para o guia do Sonar |
| Requisito do WAHA: 2 CPU e 4 GB | O WAHA informa: | Fato oficial | `waha.devlike.pro/docs/overview/faq/` | 05/12 | Sim |
| Custo mensal da IA | — | — | Sem registro | — | **Não**: sem valor (decisão 3) |
| "Grátis", "sem custo", "fácil", "seguro", "não dá ban" | — | Promessa | — | — | **Não** |
| Velocidade, tempo no ar, comparação de desempenho com outra hospedagem | — | — | Não medido | — | **Não** |
| O SONAR20 soma com outros cupons; desconto na renovação | — | — | Dossiê | — | **Não** |

---

## 7. Estratégia de Links
- **`affiliate`:** `hostinger`. **`coupon`:** `SONAR20` (cupom, 20% na compra nova).
- **CTA (`rel="sponsored"`):** PT `https://www.hostinger.com/br?REFERRALCODE=SONAR20`; fora do PT
  `https://www.hostinger.com/?REFERRALCODE=SONAR20`. Link profundo para a página de VPS mantém o caminho e
  troca só o código (dossiê).
- **Página da loja:** `/cupons/hostinger` (PT), `/<locale>/coupons/hostinger`.
- **Internos (máx 3):** `/reviews/vps-ou-hospedagem-compartilhada-qual-escolher`,
  `/reviews/n8n-hostinger-gerenciado-ou-vps`, `/reviews/hostinger-renovacao-cupom-sonar20`.
- **Relacionados:** os três acima, mais `openclaw-hostinger-gerenciado-ou-vps`, `hostinger-ou-hetzner-vps` e `hostinger-e-boa`.
- **Sem link:** WAHA, Evolution, Anthropic, Google, Mistral, Cloudflare e Meta entram pelo nome. Link
  externo só para a documentação do WAHA e os termos do WhatsApp, sem `sponsored`.
- **`editorialNote`:** "Uso a VPS da Hostinger desde fevereiro. Compras com o SONAR20 ou pelo link podem me
  render comissão, sem custo extra para você." Sem ano nem data numérica.

---

## 8. Decisão Multilíngue
- **`translationKey`:** `hostinger-agente-ia-whatsapp-vps`. 11 idiomas. O Bruno assina todas.
- **Justificativa:** regra da Hostinger (nunca só PT). A experiência é universal: WAHA, Docker e os
  modelos de IA são os mesmos em qualquer país.
- **Fatos universais:** stack, ordem das tentativas, falhas, risco de banimento, política da Meta.
- **Fatos por mercado:** preço do KVM 2, lido na vitrine de cada idioma (tabela da H20 como molde: USD
  global; EUR em /es, /fr, /de, /it; JPY; KRW; CNY em /hk; USD para zh-hant e ar). Reler no dia.
- **Cupom fora do PT:** o SONAR20 no VPS foi testado no global em USD (29/11): pode ser dito.
- **Termos por idioma:** fora do PT, a busca usa "Evolution API" (es) e "WAHA" (en). Os nomes de menu do
  WhatsApp ("Aparelhos conectados", "Conectar com número de telefone") vão no idioma do aplicativo.
- **Nome do projeto:** o artigo nomeia o Sonar de Ofertas (decisão 2), nos 11 idiomas. Sem número nem link para a conversa.

---

## 9. Esqueleto do artigo
*(Tema de cada capítulo e a seção da referência técnica de onde ele sai. Nenhum número aqui.)*

- **Resposta rápida:** dá para rodar na VPS da Hostinger e sobra servidor; o SONAR20 e o desconto dele;
  a conexão não é a oficial do WhatsApp e o número pode ser bloqueado; o que muda a escolha é aceitar ou
  não esse risco.
- **Abertura:** a conversa de teste (imagem) e o que o assistente faz, antes da história.
- **O que o agente faz e por que montei um:** o assistente de compras e a regra "a IA entende, o código
  decide". Referência, seções 1, 2 e 7.
- **Como uma mensagem chega e volta:** o desenho do fluxo, peça por peça. Seção 2.
- **A VPS que eu uso e quanto ela aguenta:** o plano, o que roda junto e o consumo medido; aqui entram o
  preço e o SONAR20. Seções 3 e 10; preço da vitrine. O contraste que fecha a escolha: nos Aplicativos
  gerenciados o SONAR20 não entrou (teste de 29/11) e o plano roda um app só; na VPS o cupom entra e a
  mesma máquina leva WAHA, agente e n8n. Renovação mostrada à parte.
- **Evolution API ou WAHA: o que tentei** (pergunta do banco: "waha ou evolution api"): a ordem das
  tentativas, contada como dois fatos em sequência (a Evolution Go não gerou o QR; depois passei ao
  WAHA), porque a referência trata a causa da troca como dedução. A Hostinger oferece os dois em um
  clique. Seção 8.
- **Instalação, na ordem em que fiz:** os passos como etapas provadas uma a uma, com os nomes das
  configurações do WAHA e nenhum comando copiado do nosso servidor. Seção 4.
- **Como conectei o número:** número dedicado, código no lugar do QR, o que o logout e o reboot fazem. Seção 5.
- **Qual IA responde: do gratuito ao Claude Haiku** (pergunta do banco: "como criar um agente de ia para
  whatsapp grátis"): os testes, por que o pago foi para a frente e os gratuitos viraram reserva. Seção 6.
- **O que deu errado, e o que mudei:** a tabela de falhas e as três causas por trás delas. Seção 8.
- **Dá ban? O risco e a via oficial** (pergunta do banco: "waha whatsapp ban"): o que o WAHA e o WhatsApp
  dizem, os cuidados que tomo e a alternativa oficial, cobrada por mensagem pela tabela da Meta. Sem
  cota grátis e sem a regra de IA da Meta no texto (ver "Dados do navegador"). Seção 9.
- **Vale montar o seu?** perfis e o `emphasis` do Bruno.
- **Cupom SONAR20 e renovação:** onde digitar, compra nova, renovação pelo preço da tabela; link do artigo da renovação.
- **FAQ:** precisa de VPS ou roda em hospedagem comum; qual plano basta; a Hostinger instala o WAHA
  sozinha; é grátis; precisa de número separado; o SONAR20 vale na VPS.

**Estrutura prevista.**
- **`decision`:** Leve se quer um agente próprio, aceita cuidar do servidor e usa um número só para isso.
  Passe se o número é o principal do negócio, se precisa da via oficial ou se não quer manutenção.
- **`emphasis`:** um, no capítulo "Vale montar o seu?": o julgamento do Bruno depois do uso desde agosto.
  **Só depois da correção do site:** hoje o cartão assina "Cecília Mauad" fixo (item 9 da parte técnica).
- **`metrics`:** de 2 a 6 indicadores no capítulo da VPS (recursos do plano, memória do agente, memória
  do WAHA, sessões). Dispensa o print do painel.
- **`comparisonTable`:** modelos de IA testados; falhas e correções; stack e consumo.
- **`checklist`:** cuidados de segurança (API só local, chave, webhook assinado, imagem com versão fixa).
- **Sem `notice`:** o campo sai em caixa alta e negrito (foi feito para a advertência legal de fórmula
  infantil). O aviso de uso não oficial vai na resposta rápida, no `decision` e no capítulo "Dá ban?".
- **`accordionBlock`:** nomes das configurações do WAHA.
- **`section.links[]`:** "Ver os planos VPS com o SONAR20" (`sponsored`) no capítulo da VPS e no do cupom.

---

## Lista de produtos citados (BR, 05/12, 24 meses, preço de Black Friday)

| Produto | Preço do dia | Riscado | Total 24 m | Renova | URL |
|---|---|---|---|---|---|
| VPS KVM 1 (1 vCPU, 4 GB, 50 GB) | R$ 29,99/mês | R$ 87,99 | R$ 719,76 | R$ 59,99 | `/br/servidor-vps` |
| VPS KVM 2 (2 vCPU, 8 GB, 100 GB) | R$ 42,99/mês | R$ 108,99 | R$ 1.031,76 | R$ 77,99 | `/br/servidor-vps` |
| VPS KVM 4 (4 vCPU, 16 GB, 200 GB) | R$ 59,99/mês | R$ 196,99 | R$ 1.439,76 | R$ 149,99 | `/br/servidor-vps` |

Com o SONAR20 (teste de 29/11, dossiê): KVM 2 de 24 meses R$ 1.031,76 → R$ 825,41; de 12 meses
R$ 599,88 → R$ 479,90; de 1 mês R$ 56,99 → R$ 45,59. Os preços de 05/12 são os mesmos de 29/11. Nunca
multiplicar a mensalidade: usar o total do carrinho.

---

## Dados do navegador (05/12/2026, leitura direta, sem link de afiliado)

**Hostinger.**
- `/br/servidor-vps`: os quatro planos acima; "Backups semanais grátis"; "Gerenciamento de firewall";
  "Garantia de 30 dias para reembolso"; "10 data centers em 4 continentes"; a campanha de Black Friday
  segue na página, sem data de fim no texto lido.
- `/br/vps/docker/waha`: "Implante WAHA no seu VPS com um clique com Docker. API HTTP do WhatsApp para
  automação de mensagens, chatbots e integrações de CRM"; "usa o motor NOWEB"; painel web e Swagger; o
  selo "MAIS POPULAR" fica no KVM 2; nenhum plano mínimo indicado.
- `/br/vps/docker/evolution-api`: API "construída na biblioteca Baileys", com "PostgreSQL e o cache Redis
  incluídos" e conectores para Typebot, Chatwoot e OpenAI; "Compatível com n8n".
- `/br/vps/docker`: "Escolha entre mais de 1.000 apps"; o catálogo também lista Evolution Go, GoWA, n8n e OpenClaw.
- Data center no Brasil: confirmado pelo blog da Hostinger ("newly-launched data center in São Paulo,
  Brazil", 14/12/2022).
- `[PENDENTE: navegador]` tutoriais da Hostinger sobre WhatsApp (`/br/tutoriais/?s=whatsapp` devolveu 403: não insistir).

**WAHA (`waha.devlike.pro`).**
- Introdução: o projeto "is not affiliated, associated, authorized, endorsed by" o WhatsApp e não garante
  que o número não seja bloqueado; recomenda os meios oficiais.
- "How to avoid blocking": nunca iniciar a conversa, não mandar conteúdo não pedido, variar texto e intervalo.
- **Mudança que a referência técnica não traz:** desde a versão 2026.6.1, o WAHA Plus foi incorporado ao
  Core, com sessões e mídia sem limite, de graça. "Core gratuita" continua certo, mas "Core × Plus" (seção
  14 da referência) deixou de existir. Avisar a revisora técnica.
- Requisito: mínimo de 2 CPU e 4 GB. Motores: WEBJS (navegador), NOWEB e GOWS ("new generation engine").
- Pareamento por QR ou por código; webhook com HMAC SHA-512; `WHATSAPP_RESTART_ALL_SESSIONS` religa as
  sessões paradas depois de reiniciar (padrão: desligado). Parte da página de configuração veio em resumo:
  a revisora técnica confere os nomes na versão citada.

**Meta e WhatsApp.**
- Termos de serviço do WhatsApp: vedam envio automático e em massa e o acesso "through automated or other
  means" não autorizado.
- Termos da WhatsApp Business Platform (atualizados em 23/09/2026), 4.7: provedores de IA de uso geral não
  podem usar a plataforma quando essa é a função principal, salvo "em determinados países". A página de
  preços para provedores de IA lista o Brasil (desde 11/03/2026, cobrado pela tabela), a Itália, os
  demais países do Espaço Econômico Europeu e a Turquia. Por isso a regra fica fora do artigo.
- Preços da plataforma oficial: cobrança por mensagem desde 01/07/2025. A cota grátis de mensagens de
  serviço e a cobrança retomada em 01/10/2026 vieram de resumo e ficam fora do artigo.

---

## 10. O que só o site dá
- **Perfis:** quem tem um site ou canal e quer um assistente próprio (serve); quem só quer um assistente
  pessoal pronto (o OpenClaw gerenciado resolve, link); quem atende clientes no número principal da
  empresa (não: via oficial).
- **Conta própria:** quanto da VPS o conjunto ocupa (agente e WAHA contra a memória do plano) e o que
  sobra para o n8n e o resto. Pressuposto: uma sessão de WhatsApp, medição de 05/12.
- **Armadilha:** achar que funcionou porque a primeira mensagem saiu. O que derruba é o reinício (reboot,
  logout, contêiner recriado) e a IA gratuita no horário de pico.

---

## Parte técnica do site (o que o molde do artigo aceita)
1. **Não há bloco de código nem código em linha.** A seção aceita parágrafo, lista, tabela, `notice`,
   `checklist`, `accordionBlock`, imagem e vídeo; o markdown do texto só tem link e negrito
   (`src/lib/inlineMarkdown.ts`). Comando de terminal e arquivo de configuração não têm onde entrar.
   - **Como o artigo sai hoje:** sem comandos. Nome de configuração (`WHATSAPP_RESTART_ALL_SESSIONS`)
     entra em texto corrido ou em negrito. Combina com a referência, que manda não copiar comando do
     servidor.
   - **Se o Bruno quiser comandos:** é recurso novo em `src/` (bloco de código com botão de copiar, nos 11
     idiomas). Vai para a sessão do Redesenho, antes da redação (pergunta 6).
9. **Cartão do `emphasis` assina "Cecília Mauad" fixo** (`ReviewSectionContent.tsx`, linha 125). Num
   artigo só do Bruno, a fala dele sai com o nome dela; já acontece no `hostinger-e-boa`. A correção é
   em `src/` e vai ao Redesenho: usar o nome do autor quando o artigo tem um autor só. Até lá, sem
   `emphasis` em primeira pessoa.
2. **Assinatura:** `author` e `authors` só com `bruno-luiz`. A caixa do Bruno sai depois da da Cecília
   pelo template; com ele como único autor, conferir no preview como ficam as duas caixas.
3. **Datas:** o relato tem muitas datas. O limite é de 2 no corpo (8 com `bodyDatesReason`, que só aceita
   `campanha`, `prazo-entrega` ou `reclame-aqui`). O texto conta por ordem e por mês ("em agosto", "dois
   meses depois"), com a data da medição uma vez, na legenda da tabela de consumo.
4. **Resposta rápida:** um parágrafo de 2 ou 3 frases, 40 a 60 palavras.
5. **Subtítulo (`description`):** 150 a 180 caracteres. **Snippet:** já proposto no topo, dentro da regra.
6. **Família:** `test:review-i18n` exige as 11 versões, o mesmo `affiliate` e `coupon`, o `decision` com o
   mesmo número de frases e o FAQ em todas. Artigo novo entra no `_manifest.json`.
7. **Hostinger:** o teste barra `SONARDEOFERTAS`, "não há código" e "só no link". Fora do PT, o campo do
   cupom vai com o nome em inglês ("Have a coupon code?").
8. **Capa:** Job 6 antes do PR, uma por idioma.

---

## Pareceres externos (05/12)
ChatGPT e Gemini leram o briefing. Entrou: `metrics`, saída do `notice`, o defeito do `emphasis`, o
SONAR20 na resposta rápida, a conversa de teste na abertura, o contraste com os Aplicativos gerenciados,
o data center de São Paulo, a regra da Meta fora do texto e "VPS" no título de busca. Não entrou: o H1
"Como montei meu agente…" (a regra pede a marca ou a tarefa na frente; fica como opção na pergunta 9) e a
afirmação de que a H11 cita o KVM 2 (não achei no `hostinger-e-boa.json`).

---

## Perguntas para o Bruno (respondidas em 05/12; ver as decisões no fim)
1. **Idiomas:** sai nos 11 de uma vez, pela regra da Hostinger, ou o PT primeiro e a família depois de ver
   o resultado? A regra hoje é os 11 juntos.
2. **Plano e tempo de uso:** a VPS é o KVM 2? Desde que mês? Entra na nota editorial e no capítulo da VPS.
3. **Custo da IA:** você traz o valor do painel da Anthropic, ou o artigo fica sem número e diz só que o
   uso é pequeno e tem teto diário?
4. **Nome e identidade:** o artigo diz que o agente é o do Sonar de Ofertas / Dicas, com nome, ou fala só
   "o assistente de compras do site"? Não entra número nem link para a conversa, salvo decisão sua.
5. **Imagens:** você faz o print (ou vídeo curto) de uma conversa de teste e o do painel da VPS sem IP?
6. **Comandos:** artigo sem bloco de código (sai agora), ou pedimos o bloco de código ao Redesenho antes?
7. **Código escrito com agentes de IA** (Claude Code, Codex, Muse): entra como parte da história? É
   verdade e ajuda o gancho.
8. **Tom sobre o risco:** aviso de uso não oficial na resposta rápida, no `decision` e num capítulo
   próprio. Algum limite seu sobre como falar disso num artigo que vende a VPS?
9. **Título de busca:** "Agente de IA no WhatsApp na VPS Hostinger: como fiz" (mantém a experiência) ou
   "Agente de IA no WhatsApp com VPS Hostinger e WAHA" (pega quem busca WAHA)? O H1 fica como está, ou
   vira "Como montei meu agente de IA no WhatsApp com uma VPS da Hostinger"?
10. **Correção do `emphasis`:** o Redesenho abre o PR pequeno (autor único assina o cartão)? Corrige
    também o `hostinger-e-boa`.

---

## Decisões do Bruno (05/12/2026)
1. **Plano e tempo de uso:** a VPS é o KVM 2, em uso desde fevereiro de 2026. O agente roda nela desde agosto (referência técnica). O texto separa as duas coisas.
2. **Identidade:** pode nomear o Sonar de Ofertas.
3. **Custo da IA:** sem valor no artigo. Nas palavras do Bruno: usa a camada gratuita, e a chave paga da Anthropic faz parte do benefício do plano mensal, que não é gasto só do agente do WhatsApp. O texto diz que o modelo pago tem teto diário e que os gratuitos ficam de reserva; a frase sobre o plano passa pela revisão técnica antes de sair.
4. **Print da conversa:** o Bruno faz. Roteiro: conversa nova, do número dele com o agente; um pedido de busca com teto de preço ("air fryer até 300 reais"), a resposta com o card, e um pedido de cupom de uma loja. Print em pé, com o topo cortado (sem nome, número, foto ou hora de terceiros) e sem outras conversas à vista. Legenda: "Conversa de teste".
5. **Títulos:** H1 e título de busca como estão no topo deste briefing.
6. **Cartão de destaque:** sim ao PR no Redesenho (pedido enviado à sessão em 05/12). Até entrar, sem `emphasis` em primeira pessoa.
7. **Idiomas:** os 11 juntos; o PT é redigido e revisado primeiro.
8. **Comandos:** sem bloco de código.
9. **Código escrito com agentes de IA:** entra na história, mostrando no que os agentes ajudaram e o que ficou com o Bruno (decisões e testes).
10. **Tom do risco:** aviso na resposta rápida, no `decision` e no capítulo "Dá ban?".

---

## Prints da conversa de teste (recebidos do Bruno em 05/12/2026)

Originais em `DownloadsLocalSend`, 1080 × 2340, conversa do Bruno com o agente (contato "Dica", avatar do urso). Sem número, nome ou foto de terceiros. A preparação (corte, EXIF, WebP) é do agente de mídia, pelo `docs/GUIA-MIDIA-EDITORIAL.md`.

| Arquivo | O que mostra | Uso | Corte |
|---|---|---|---|
| `Screenshot_20261205_162048_WhatsApp.jpg` | Pergunta "Tem air fryer até 300 reais?" e a lista de opções, todas abaixo do teto | **Abertura do artigo** | Tirar a barra de status do celular e o campo de mensagem; terminar no fim da lista, antes da foto cortada |
| `Screenshot_20261205_162058_WhatsApp.jpg` | O card do item escolhido, com foto, título e preço | Capítulo "O que o agente faz", opcional | Borrar o código na linha "Cupom: IMPERDIVEL30" (cupom de outra origem não aparece no site). O link curto pode ficar: é link nosso (Bruno, 05/12) |
| `Screenshot_20261205_162103_WhatsApp.jpg` | O pedido "Quero cupom na Amazon" e a resposta | **Não usar** | A resposta tratou o pedido como busca de produto. Substituído pelo print das 16:32 |
| `Screenshot_20261205_163221_WhatsApp.jpg` | "Tem cupom da Amazon?" e a resposta da função de cupons, com o link da página de cupons do Dicas | Capítulo "O que o agente faz" | Começar em "Tem cupom da Amazon?", deixando de fora as tentativas de cima. **Borrar o nome do cupom** (NATALPRIME20). O link `link.amazon` fica: é o nosso link convertido (Bruno, 05/12) |

- **Legenda:** "Conversa de teste com o assistente do Sonar de Ofertas." Os preços da lista são da hora do teste; a legenda diz isso sem data com dia (legenda de foto não leva data).
- **Texto alternativo:** descreve a pergunta e a lista, sem repetir os preços.
- **Para a revisora técnica, fora do artigo:** "Quero cupom na Amazon" e "Quero cupom Amazon" caíram na busca de produto ("Encontrei 1 opção para…"); "Tem cupom da Amazon?" foi para os cupons. O agente também mandou sozinho um lembrete cinco minutos depois da última resposta ("Ainda posso ajudar com essa busca").
- **Regra para os prints (Bruno, 05/12):** nome de cupom de outra loja sai borrado; link nosso convertido pode aparecer.
- **Cartão de destaque:** a correção do nome está pronta no Redesenho e espera o "pode" do Bruno para o PR. Depois do merge e do deploy, o destaque da H23 pode sair em primeira pessoa do Bruno.
