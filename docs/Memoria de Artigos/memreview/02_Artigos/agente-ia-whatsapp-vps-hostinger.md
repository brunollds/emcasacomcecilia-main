---
titulo_provisorio: "Agente de IA no WhatsApp numa VPS da Hostinger: como montei o meu"
seo_title: "Agente de IA no WhatsApp na VPS Hostinger: como fiz" # 541 px (npm run title:width, 05/12)
meta_description: "Com o SONAR20, 20% OFF na VPS da Hostinger onde rodo meu agente no WhatsApp com WAHA. Veja o que instalei, o que falhou e o risco de banimento." # 143 caracteres; o código termina no 13
slug_sugerido: "agente-ia-whatsapp-vps-hostinger"
parceiro: "[[Hostinger]]"
category: "produtos-experiencias"
reviewKind: "editorial"
type: "Editorial" # no JSON; "Experiência Própria" não tem tradução fixa nos 11 idiomas
anexo_tipo: "Anexo-Tecnologia"
status: "pronto-para-pr"
responsavel: "Job-5"
proxima_acao: "pr"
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
status_i18n: "completo"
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
| VPS KVM 4 (4 vCPU, 16 GB, 200 GB) | R$ 69,99/mês (relido em 05/12; era R$ 59,99) | R$ 196,99 | R$ 1.679,76 | R$ 149,99 | `/br/servidor-vps` |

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

---

## Rascunho do Job 2 (05/12/2026, sessão de artigos)

Texto em português, fonte canônica da família. Revisado em 05/12 pela revisão técnica (`REVISAO-TECNICA-H23-PT-20261205.md`, na pasta do artigo), pelo ChatGPT (prosa e oferta) e pelo Gemini, e depois pelo Job 3 (Fable, 05/12); o que entrou e o que ficou de fora está no fim. Segue para o Job 6.

**Ficha.**
- **H1:** Agente de IA no WhatsApp numa VPS da Hostinger: como montei o meu
- **seoTitle:** Agente de IA no WhatsApp na VPS Hostinger: como fiz (541 px)
- **description (175 caracteres):** Montei um agente de IA que atende no WhatsApp numa VPS KVM 2 da Hostinger. Conto o que instalei, o que falhou, quanto ele pesa no servidor e o risco de ter o número bloqueado.
- **metaDescription (143 caracteres):** Com o SONAR20, 20% OFF na VPS da Hostinger onde rodo meu agente no WhatsApp com WAHA. Veja o que instalei, o que falhou e o risco de banimento.
- **editorialNote:** Uso a VPS da Hostinger desde fevereiro. Compras com o SONAR20 ou pelo link podem me render comissão, sem custo extra para você.
- **author/authors:** bruno-luiz · **affiliate:** hostinger · **coupon:** SONAR20 · **category:** produtos-experiencias · **reviewKind:** editorial · **type:** Experiência Própria
- **`emphasis`** no capítulo "Para quem vale montar um agente desses", em primeira pessoa do Bruno: o #1801 (cartão assinado pelo autor único) está na main desde 05/12 e vai ao ar no próximo deploy, antes deste artigo. Texto do revisor do Job 3, aprovado pelo Bruno em 05/12.

---

# Agente de IA no WhatsApp numa VPS da Hostinger: como montei o meu

## Resposta rápida

Dá para rodar: o assistente do Sonar de Ofertas roda desde agosto numa VPS KVM 2 da Hostinger e atende no WhatsApp. Com os 20% do SONAR20, os 24 meses saem por R$ 825,41 no carrinho. A conexão pelo WAHA não é a oficial do WhatsApp, e o número pode ser bloqueado: o capítulo "Dá ban?" pesa esse risco.

*(57 palavras, sem link e sem negrito.)*

## Uma conversa com o agente

Numa conversa de teste, escrevi "Tem air fryer até 300 reais?" e o agente mostrou dez opções dentro do orçamento, com a loja e o desconto de cada uma. Respondi "1" e recebi o card da primeira, com foto, preço e link.

**[Imagem: print _162048, a pergunta e a lista]**

**[Imagem: print _162058, o card da air fryer, com o nome do cupom borrado]**

Quem responde é o assistente de compras do Sonar de Ofertas, o meu site de ofertas e cupons. É um agente de IA que eu montei e que roda numa VPS da Hostinger, um servidor virtual alugado, com processador e memória reservados para mim, ao lado do n8n, a ferramenta de automação do site.

## O que o agente faz

O agente faz no WhatsApp o que o site faz na busca: acha a oferta, mostra o cupom e avisa quando o preço cai. São 25 funções. As principais:

- buscar oferta, com teto de preço, e mostrar o card do item escolhido;
- mostrar o histórico de preço de um produto;
- criar alerta de preço e lista de desejos;
- mostrar os cupons de uma loja e os cupons novos;
- converter o link de uma loja (Amazon, Mercado Livre, KaBuM, Shopee, Magalu e outras) em link de afiliado, inclusive link curto;
- entender áudio: a pessoa fala, ele transcreve e responde como se fosse texto.

**[Imagem: print _163221, a partir de "Tem cupom da Amazon?", com o nome do cupom borrado]**

A IA entende o pedido, e o código busca preço e link no catálogo do site. Quando alguém escreve "quero uma air fryer até 300 reais", a IA só separa o produto e o teto; o preço, o link e o estoque da resposta saem do catálogo.

O código e os testes automáticos foram escritos com agentes de IA de programação (Claude Code, Codex e Muse), e um segundo agente revisava as mudanças. Comigo ficaram as decisões: o que o agente pode fazer, em que ordem cada peça entra e o OK para cada versão ir ao ar. Os testes no WhatsApp de verdade também foram meus. Em quase quatro meses foram 709 alterações salvas no código (commits), cerca de 70 mil linhas sem nenhuma biblioteca do npm e 356 arquivos de teste. Se for montar o seu assim, guarde para você o teste final no seu WhatsApp.

## Como uma mensagem chega e volta

São quatro passos, e só o WAHA, o programa gratuito que liga um número de WhatsApp ao seu código, fala com o WhatsApp.

**[Imagem: desenho do fluxo de uma mensagem]**

1. **O número.** Um WhatsApp Business, com o WAHA entrando como "dispositivo conectado", do mesmo jeito que o WhatsApp Web entra na sua conta.
2. **O WAHA.** Recebe a mensagem e avisa o agente por um webhook (um aviso automático entre os dois programas), assinado e pela rede interna do servidor.
3. **O agente.** Confere se o aviso veio mesmo do WAHA, passa pelas travas (robô conversando com robô, consentimento, comandos como "cancelar" e "menu") e, quando é frase livre, pergunta à IA o que a pessoa quer. A IA devolve os campos num formato fixo, conferido por um schema (o molde que diz quais campos a resposta precisa ter). Só então o código faz a busca, o cupom ou o alerta e monta a resposta, com texto e card.
4. **A volta.** O WAHA envia a resposta para a pessoa.

As peças que você não escreve são o WAHA e a IA. O resto é seu: as travas, a conversa com a IA e o que o agente faz com a resposta.

## A VPS que eu uso e quanto ela aguenta

No meu KVM 2, com uma sessão de WhatsApp conectada, o agente e o WAHA usam juntos menos de 1 GB dos 8 GB de memória.

Usei: a VPS é minha desde fevereiro, e o agente roda nela desde agosto. Criei a máquina com o modelo de Ubuntu 24.04 com n8n, que já traz o Docker, o programa que roda cada serviço numa caixa separada, o contêiner. Além do agente e do WAHA, rodam nela o n8n, um painel e os coletores de ofertas.

**[metrics]**
- VPS KVM 2: 2 vCPU, 8 GB de memória, 100 GB de disco
- Agente: cerca de 70 MB de memória (limite de 256 MB)
- WAHA: cerca de 800 MB (limite de 1 GB)
- Mínimo que o WAHA recomenda: 2 CPU e 4 GB
- *Resumo:* memória medida com uma sessão de WhatsApp, no mesmo dia da leitura de preço.

A peça pesada é o WAHA: o agente usa menos de um décimo da memória dele. Pelo mínimo que o próprio WAHA recomenda, o KVM 1, com 1 vCPU, fica abaixo; o KVM 2 é o primeiro plano que cumpre. Se a sua automação vai morar no n8n, o [n8n na Hostinger](/reviews/n8n-hostinger-gerenciado-ou-vps) compara o plano gerenciado com a VPS.

**[comparisonTable: VPS da Hostinger, 24 meses]**

| Plano | Recursos | Equivalente mensal | Total de 24 meses | Renova por mês |
|---|---|---|---|---|
| KVM 1 | 1 vCPU, 4 GB, 50 GB | R$ 29,99 | R$ 719,76 | R$ 59,99 |
| KVM 2 | 2 vCPU, 8 GB, 100 GB | R$ 42,99 | R$ 1.031,76 | R$ 77,99 |
| KVM 4 | 4 vCPU, 16 GB, 200 GB | R$ 69,99 | R$ 1.679,76 | R$ 149,99 |

*Legenda:* Preço da vitrine em 05/12, antes do cupom.

No carrinho, o SONAR20 tirou R$ 206,35 do KVM 2, e o total dos primeiros 24 meses ficou em R$ 825,41. É preço de Black Friday, que a Hostinger mantém até 14/12.

**[botão sponsored: "Ver os planos VPS com o SONAR20"]**

Escolhi a VPS porque consigo rodar o WAHA, o agente e o n8n na mesma máquina. Nos Aplicativos gerenciados da Hostinger, o plano roda um app só, e o SONAR20 não entrou no carrinho. A Hostinger também tem data center de VPS em São Paulo, para quem quer o servidor perto do público daqui. Se você ainda está decidindo entre servidor próprio e hospedagem comum, o [VPS ou hospedagem compartilhada](/reviews/vps-ou-hospedagem-compartilhada-qual-escolher) faz essa conta por cenário.

## Evolution API ou WAHA: o que tentei

Comecei pela Evolution API e terminei no WAHA, que é o que roda até hoje.

Em julho, o plano era a Evolution API em Docker na VPS. Cheguei a prepará-la, com a versão fixada, e não segui com ela. Em agosto, testei duas versões da Evolution Go. Uma deixava conexões abertas no banco de dados. A anterior ficou estável por 15 minutos, mas na hora de parear o número deu erro de cliente desatualizado e não gerou o QR. No mesmo dia, passei para o WAHA, na edição Core, que é gratuita, com o motor GOWS (o motor é a parte do WAHA que conversa com o WhatsApp, e o GOWS é o mais leve deles).

A Hostinger oferece os dois caminhos em um clique, no catálogo de aplicativos da VPS: o WAHA, com o motor NOWEB, e a Evolution API, que já vem com banco de dados e cache e conversa com o n8n. Eu instalei o WAHA à mão, com o GOWS. Se for começar hoje, o modelo pronto poupa a instalação; a lição do meu caso é parear um número de teste antes de escrever qualquer linha do agente.

## Instalação, na ordem em que fiz

Instalei uma peça de cada vez e só passava para a próxima depois de ver a anterior funcionar, antes de liberar o agente para o público.

1. **A VPS,** com o modelo que já traz o Docker e o proxy com HTTPS. O proxy é o único serviço web aberto para a internet; o WAHA e o agente ficam só dentro do servidor.
2. **O WAHA, ainda sem número.** Um contêiner com o motor GOWS e a imagem presa a uma versão, a porta aberta só dentro do servidor, limite de 1 GB de memória e religamento automático. Rodou mais de uma hora sem sessão nenhuma.
3. **A configuração do WAHA.** Os nomes estão no quadro abaixo.
4. **O pareamento.** Um QR só, a sessão (a conexão do número com o WAHA) ativa por meia hora e nenhuma mensagem enviada.
5. **O primeiro envio,** para um grupo de testes: um card com imagem, conferido no celular.
6. **O agente,** num contêiner próprio, sem porta aberta. O WAHA avisa o agente pelo webhook assinado, e o agente só aceita aviso que vem de dentro do servidor. Antes de ligar o agente ao WhatsApp, simulei a troca de mensagens.
7. **A liberação aos poucos:** primeiro o grupo de testes e um usuário, depois todos.

**[accordionBlock: Configurações do WAHA que uso]**
- **WHATSAPP_DEFAULT_ENGINE:** o motor do WhatsApp. O meu é o GOWS. Sem essa linha, o WAHA usa o WEBJS, que abre um navegador e pesa mais.
- **WAHA_API_KEY:** a chave que protege a API do WAHA.
- **WAHA_WORKER_RESTART_SESSIONS:** religa as sessões que estavam rodando quando o WAHA reinicia. Já vem ligado.
- **WHATSAPP_RESTART_ALL_SESSIONS:** quando o contêiner volta, liga também as sessões que tinham ficado paradas. Vem desligado; foi o que resolveu o meu reboot.
- **WAHA_PRINT_QR, WAHA_DASHBOARD_ENABLED e WHATSAPP_SWAGGER_ENABLED:** ligam ou desligam o QR no registro, o painel e a documentação da API. Deixo os três desligados.
- **TZ:** o fuso horário do contêiner. Sem ele, vale o UTC.

Hoje, cada versão nova do agente é montada na própria VPS. Um script guarda a configuração, troca a versão, confere se ela subiu e, se algo falha, volta sozinho para a anterior. O agente fica cerca de 10 segundos fora do ar.

Antes de liberar o agente para o público, confira estes pontos, que valem para qualquer instalação:

**[checklist: Segurança mínima antes de abrir o agente]**
- A API do WAHA responde só de dentro do servidor?
- A chave da API do WAHA está guardada já embaralhada (SHA-512), como a documentação recomenda?
- O webhook entre o WAHA e o agente está assinado?
- As imagens do Docker estão presas a uma versão?
- Nenhuma chave ficou escrita no código?

## Como conectei o número

Use um número só para o agente: se ele for bloqueado, o seu WhatsApp do dia a dia continua.

O meu é um WhatsApp Business num celular. O WAHA entra como mais um dispositivo conectado desse número, e o celular precisa continuar com o número ativo. Hoje pareio por código, e não pelo QR: quando troquei de número, o QR venceu antes da leitura, e o código de 8 caracteres funcionou de primeira. No celular: Dispositivos conectados, Conectar dispositivo e, na tela da câmera, Conectar com número de telefone. O código é pedido ao WAHA pela API, ou pelo painel, para quem o deixa ligado.

O logout e o reinício do servidor derrubam a conexão. Hoje só o reinício se resolve sozinho.

- **Logout.** Quando troquei de celular, a sessão caiu, e só um pareamento novo resolveu. Religar o WAHA não basta.
- **Reinício do servidor.** A Hostinger reiniciou a máquina numa manutenção, e o WAHA voltou com a sessão parada: ficou 1h53 sem responder até alguém notar. A correção foi uma linha de configuração, **WHATSAPP_RESTART_ALL_SESSIONS**, que religa as sessões quando o servidor volta.

Desde então, um vigia confere a sessão a cada minuto e, se ela cair sem logout, religa sozinho, até três vezes por dia. Logout ainda pede uma pessoa.

## Qual IA entende a mensagem: do gratuito ao Claude Haiku

Hoje quem lê primeiro cada frase livre é um modelo pago, o Claude Haiku 5.5. Os gratuitos ficam de reserva e seguem com as tarefas menores, como ordenar a busca e transcrever o áudio. Comecei só com os gratuitos, e nos meus testes eles ora batiam na cota, ora devolviam a resposta num formato que o agente não conseguia usar.

O que eu olhava em cada teste era se a resposta voltava no formato que o código entende. O agente precisa disso sempre, porque o código só executa o que passa na conferência. Mistral e Cloudflare passaram pelo mesmo lote de 47 pedidos.

**[comparisonTable: Modelos que testei]**

| Modelo | Tipo | O que aconteceu | Onde ficou |
|---|---|---|---|
| Gemini (Google) | gratuito | 30 falhas seguidas pelo limite de pedidos por minuto; teto de 500 pedidos por dia por modelo, em cada conta | reserva, e transcreve os áudios |
| Mistral | gratuito | 47 de 47 pedidos com erro de cota; com o Ministral 3B, 15 de 47 respostas fora do formato; depois, saldo esgotado duas vezes | reserva |
| Cloudflare Workers AI | gratuito | com o modelo Granite, 39 de 47 respostas fora do formato | reserva, com o Llama 3.1 8B |
| Claude Haiku 5.5 (Anthropic) | pago | num teste de classificar produtos, formato certo em todas as 85 respostas e categoria certa em 72 de 74 | primeiro da fila |

O teste do Haiku foi de classificar produtos, não de conversa. Vale aqui porque também cobra o formato. Por isso os gratuitos viraram reserva: entram quando o pago falha. OpenRouter e Groq, que também testei na camada gratuita, ficaram de fora por instabilidade, e o gratuito dos modelos grandes do OpenRouter acabou em julho.

Pus um teto no pago: 30 pedidos por minuto e 900 por dia. A API da Anthropic é cobrada à parte da assinatura do Claude. O meu plano, o Ultra, inclui um crédito mensal de API, e o uso do agente sai dele, junto com o de outros projetos. Sem esse crédito, a API é paga por uso, no Console da Anthropic.

As conversas passam pelos provedores de IA: a Anthropic, que entende cada mensagem, e o Google, que transcreve os áudios e ajuda a ordenar a busca. A Mistral e a Cloudflare entram como reserva. O texto de quem conversa não vai para os registros do agente, onde o contato aparece só como código embaralhado (hash). O banco do agente guarda o identificador do WhatsApp de cada pessoa, por onde o alerta de preço chega depois, e o nome do perfil. Ele só guarda esses dados depois que a pessoa concorda, e um comando na própria conversa apaga tudo.

Dá para começar na camada gratuita para testar. Para atender o público, conte com um modelo pago na frente e com um teto diário nele.

## O que deu errado, e o que mudei

Quase tudo o que deu errado veio de três coisas: achar que funcionava sem testar com dado real, o reinício do servidor e duas peças escrevendo no mesmo lugar ao mesmo tempo.

**[comparisonTable: O que deu errado]**

| O que aconteceu | O que mudei |
|---|---|
| O áudio quebrava: o contêiner não tinha o ffmpeg, o programa que converte o áudio | ffmpeg na imagem, com versão fixa |
| O WAHA entregou a mensagem, mas demorou mais de 30 segundos para confirmar, e o sistema achou que tinha falhado e parou os envios | demora virou "incerto", e não "falhou" |
| A limpeza automática do Docker apagou a versão de reserva, a que serve para voltar atrás | a limpeza poupa as imagens do projeto |
| Duas partes gravavam no banco ao mesmo tempo, uma linha travou e disparou um falso alarme | o banco espera a outra escrita terminar |
| Outro robô começou a conversar com o meu: 210 mensagens num dia | trava por contato: 20 respostas em 5 minutos, ou o mesmo texto 3 vezes em 10 minutos, dão 2 horas de silêncio para aquele contato |
| A API da Anthropic recusava o molde de resposta, e cada conversa caía na reserva sem aviso | molde corrigido |
| No teste com palavras curtas, "tv lg" achava 21 ofertas e mostrava 2: a busca não ligava "tv" a "Smart TV" | "tv" passou a valer também para "Smart TV" |

A lista de reservas parecia funcionar porque a primeira IA escondia os defeitos das outras; só o teste de cada uma, sozinha e com mensagem real, mostrou o problema. Antes de abrir para o público, reinicie o servidor e veja se o agente volta sozinho.

## Dá ban? O risco e a via oficial

Pode dar: o WAHA se conecta pelo mesmo caminho do WhatsApp Web, e os termos do WhatsApp não permitem esse uso.

O próprio WAHA avisa que não tem ligação com o WhatsApp e que não garante que o número não seja bloqueado ([documentação do WAHA](https://waha.devlike.pro/docs/overview/introduction/)). Os [termos do WhatsApp](https://www.whatsapp.com/legal/terms-of-service) proíbem acessar o serviço por meios automáticos sem autorização. A Evolution e as outras ferramentas do tipo seguem o mesmo caminho.

Os cuidados que valem para qualquer agente desses:

- número só para o agente, com um plano B se ele cair;
- número aquecido antes, com uso normal;
- nunca escrever para quem não escreveu primeiro;
- variar o texto e o intervalo das mensagens.

Os dois últimos são os que o próprio WAHA recomenda.

A via oficial é a WhatsApp Business Platform, da Meta, cobrada por mensagem, com tarifa que muda conforme o país e o tipo de mensagem. Se o número for o principal de uma empresa, que atende cliente todo dia, é por ela que eu iria.

## Para quem vale montar um agente desses

Vale se você quer um assistente próprio e aceita cuidar do servidor; se o WhatsApp é o canal principal da sua empresa, não.

- **Tem um site ou um canal e quer um assistente próprio:** serve, e o KVM 2 é o plano que eu uso.
- **Só quer um assistente pessoal pronto:** o OpenClaw, um assistente de IA que a Hostinger entrega já instalado no plano gerenciado, resolve sem servidor para cuidar.
- **Atende clientes no número principal da empresa:** fique na via oficial.

O primeiro envio é só o começo. O que derruba um agente desses é o reinício (do servidor ou do contêiner), o logout no celular e a IA gratuita no horário de pico: teste os três antes de divulgar o número.

**[emphasis]** Para mim valeu. Quando alguma coisa quebra, eu sei onde mexer, e isso eu não teria num serviço pronto. Em troca, a manutenção é minha, e o risco de perder o número também.

## Cupom SONAR20 e renovação

O SONAR20 dá 20% no primeiro período de uma compra nova de VPS. Digite o código no carrinho, no campo "Tem um cupom de desconto?", ou entre pelo link dos planos, e confira o total antes de pagar.

A renovação sai pelo preço da tabela, que está no quadro, e no carrinho do KVM 2 ela vem cobrada a cada 24 meses. O [cupom Hostinger](/cupons/hostinger) tem o passo a passo do código, e a [renovação da Hostinger](/reviews/hostinger-renovacao-cupom-sonar20) explica o que acontece quando o plano vence.

**[botão sponsored: "Ir aos planos VPS com o SONAR20"]**

## Perguntas frequentes

- Precisa de VPS ou roda em hospedagem comum? Precisa de VPS: o WAHA roda em contêiner Docker, que pede acesso de administrador ao servidor. O capítulo da VPS mostra quanto ele ocupa.
- Qual plano de VPS basta para um agente no WhatsApp? O KVM 2 cumpre o mínimo recomendado pelo WAHA e é o plano que uso; o capítulo da VPS compara os planos.
- Dá para criar um agente de IA no WhatsApp de graça? O WAHA é gratuito, e a VPS tem custo. No meu caso, o Haiku, que é pago, lê as mensagens primeiro, e os gratuitos ficam de reserva.
- Precisa de um número de WhatsApp separado? Não é obrigatório, mas eu recomendo: o número pode ser bloqueado, e o agente entra como dispositivo conectado de um celular que fica com o número ativo.
- Qual é o cupom da Hostinger? O SONAR20, com 20% no primeiro período da compra nova, inclusive na VPS.

## Leve se / Passe se (`decision`)

- **Leve se:** você quer um assistente próprio no WhatsApp e aceita cuidar do servidor. · Você usa um número só para o agente e aceita que ele pode ser bloqueado.
- **Passe se:** o número é o principal do seu negócio: aí o caminho é a via oficial do WhatsApp. · Você não quer manutenção: um logout pede alguém por perto, e o servidor pede atualização e vigilância.

---

### Plano de imagens

| Onde | O que mostra | Origem | Alt (sugestão) | Legenda |
|---|---|---|---|---|
| Capa | Logo da Hostinger, "Agente de IA no WhatsApp" e o SONAR20, painel verde | Job 6, uma por idioma | Capa com o logo da Hostinger e o código SONAR20 | — |
| "Uma conversa com o agente" | Print _162048: a pergunta "Tem air fryer até 300 reais?" e a lista | Print do Bruno; cortar a barra de status, o campo de mensagem e a foto cortada no fim; manter a linha "Encontrei 10 opções" (o texto diz "dez opções") | Conversa no WhatsApp em que o assistente responde a um pedido de air fryer com uma lista de opções e preços | Conversa de teste com o assistente do Sonar de Ofertas. Os preços são os da hora do teste. |
| "Uma conversa com o agente" (obrigatório: o texto cita o card) | Print _162058: o card da air fryer | Print do Bruno; borrar IMPERDIVEL30; cortar antes de "Quero cupom na Amazon" | Card de oferta no WhatsApp com foto, preço e link do produto | Conversa de teste com o assistente do Sonar de Ofertas. |
| "O que o agente faz" | Print _163221 a partir de "Tem cupom da Amazon?" | Print do Bruno; borrar NATALPRIME20; o `link.amazon` fica | Pedido de cupom da Amazon no WhatsApp e a resposta com o link da página de cupons | Conversa de teste com o assistente do Sonar de Ofertas. |
| "A VPS que eu uso" (logo acima do primeiro botão) | Carrinho do KVM 2 de 24 meses com o SONAR20 aplicado e a renovação a cada 24 meses | `05_Demanda/parceiros/hostinger/1-bruto/20261129-0125-reforco/carrinho-br-vps-kvm2-24m-sonar20-82541-renova-24m.webp`; cortar a tarja preta e o seletor da base, o e-mail, o nome da conta, o pagamento salvo e qualquer número de pedido ou de cliente: fica só o plano, o cupom e os totais | Carrinho da Hostinger com o VPS KVM 2 de 24 meses e o cupom SONAR20 aplicado | Carrinho do KVM 2 com o SONAR20. |
| "Como uma mensagem chega e volta" | Desenho do fluxo: WhatsApp → WAHA → agente → IA → resposta | Feito por nós, sem nome de contêiner, porta ou endereço | Desenho do caminho de uma mensagem do WhatsApp até a IA e de volta | Caminho de uma mensagem no agente. |

Nenhuma foto com link de afiliado. Preparo dos prints (corte, borrão, EXIF, WebP) pelo agente de mídia e pelo `docs/GUIA-MIDIA-EDITORIAL.md`.

### Datas no corpo

Duas: "05/12" na legenda da tabela de preço e "14/12" no fim da Black Friday (campanha). O resto vai por mês ("em julho", "em agosto", "desde fevereiro").

### Universal ou por mercado (para o Job 4)

- **Por mercado:** a tabela de preço, o total com o SONAR20 e a economia em reais, o fim da Black Friday, o data center de São Paulo (fora do PT, dizer só que há data center em várias regiões, ou omitir), o nome do campo do cupom ("Have a coupon code?" fora do PT) e os nomes do menu do WhatsApp (no idioma do aplicativo); a conta da renovação; os prints em português e em reais (alt e legenda das traduções dizem isso); a lista de lojas da conversão de link (brasileiras); o teste dos Aplicativos gerenciados (feito só no carrinho do Brasil); o link dos termos do WhatsApp no idioma de cada versão.
- **Universal:** a stack, a ordem das tentativas, os testes de IA, as falhas, o plano Ultra e o crédito de API, o risco de ban e a via oficial.

### Matriz de claims do rascunho

| Afirmação | Rótulo | Fonte | Status |
|---|---|---|---|
| VPS KVM 2 desde fevereiro; agente nela desde agosto (atende o público desde 14/09; por isso "roda desde agosto") | Usei: | Decisões do Bruno 1; referência, seção 1; HISTORIA (Fase 1) | ok |
| Renovação do KVM 2 pelo preço da tabela, cobrada a cada 24 meses (sem total multiplicado: regra de 19/11 do Hostinger.md) | Visto no carrinho | Print do carrinho de 29/11; artigo da renovação | ok |
| 2 vCPU, 8 GB, 100 GB; modelo Ubuntu 24.04 com n8n; Docker | Usei: | Referência, seções 3 e 4 | ok |
| Agente ~70 MB (limite 256 MB); WAHA ~800 MB (limite 1 GB) | Usei: | Referência, seção 3; revisão técnica (69 MB em 05/12) | ok |
| WAHA recomenda no mínimo 2 CPU e 4 GB | O WAHA informa | waha.devlike.pro/docs/overview/faq/ ("strongly recommend") | ok |
| Preços KVM 1, 2 e 4; valor mensal = total dividido pelos meses | A loja informa | /br/servidor-vps, relido duas vezes em 05/12 (KVM 4 a R$ 69,99, R$ 1.679,76) | ok |
| KVM 2 24 meses com SONAR20: R$ 825,41 (R$ 206,35 a menos) | Visto no carrinho | Teste de 29/11 (dossiê), mesmo preço de tabela em 05/12 | ok |
| Black Friday até 14/12 | A loja informa | hostinger.com/br/black-friday (content/campanhas/hostinger-black-friday-2026.json) | ok |
| Aplicativos gerenciados: um app só; SONAR20 não entrou | Teste nosso | Briefing, seção 9 (teste de 29/11) | ok |
| Data center de VPS em São Paulo | A loja informa | Blog da Hostinger (14/12/2022); /br/servidor-vps lista o Brasil | ok |
| Evolution API em julho, preparada, abandonada | Usei: | Referência, seção 8 | ok |
| Evolution Go: vazamento numa versão; a outra 15 min estável, erro de cliente desatualizado, sem QR; WAHA no mesmo dia | Usei: | Referência, seção 8 | ok |
| WAHA Core gratuito, motor GOWS | Usei: | Referência, seções 3 e 14 (desde 2026.6.1 o Plus está no Core) | ok |
| Hostinger vende WAHA (NOWEB) e Evolution API em um clique | A loja informa | /br/vps/docker/waha e /br/vps/docker/evolution-api (briefing, 05/12) | ok |
| Passos da instalação, proxy como único serviço web aberto | Usei: | Referência, seções 3 e 4; revisão técnica, item 4 | ok |
| Deploy com rollback, ~10 s fora do ar | Usei: | Referência, seções 4 e 10 | ok |
| Nomes e efeitos das configurações do WAHA, padrões (WEBJS, UTC, worker ligado, restart-all desligado) | O WAHA informa | Documentação do WAHA, conferida pela revisão técnica | ok |
| Os três (QR, painel, Swagger) desligados | Usei: | `docker-waha/.env.example` do agente | ok |
| Chave da API do WAHA em SHA-512 | O WAHA informa | Documentação do WAHA (revisão técnica); o `.env.example` usa `sha512:` | ok |
| Número dedicado, código de 8 caracteres, QR venceu na troca de número | Usei: | Referência, seção 5 | ok |
| Caminho no celular: Dispositivos conectados, Conectar dispositivo, Conectar com número de telefone | Usei: | Conferido pelo Bruno no aparelho (05/12); ajuda do WhatsApp em pt-BR | ok |
| Destaque: valeu para mim; sei onde mexer quando quebra; manutenção e risco do número são meus | Opinião do autor | Aprovado pelo Bruno (05/12) | ok |
| Logout ao trocar de celular; reboot da Hostinger, 1h53 | Usei: | Referência, seções 5 e 10 | ok |
| Vigia a cada minuto; religa até 3 vezes por dia; logout pede pessoa | Usei: | Referência corrigida; timer de 60 s | ok |
| Haiku lê cada mensagem; busca, histórico e áudio nos gratuitos | Usei: | ESTADO-ATUAL-NOTAS (roteamento por capacidade); revisão técnica, item 11 | ok |
| Testes dos gratuitos (30 falhas, 47/47, 39/47, 15/47; 500 por dia por modelo; saldo esgotado duas vezes) | Usei: | Referência, seção 6 (teste de 16/09) | ok |
| Haiku: 85 de 85 no formato, 72 de 74 na categoria | Usei: | Referência, seção 6 | ok |
| OpenRouter e Groq fora; gratuito dos modelos grandes do OpenRouter acabou em julho | Usei: | Referência, seção 8 | ok |
| Teto de 30/min e 900/dia | Usei: | Referência, seção 6 | ok |
| API cobrada à parte; Ultra com crédito mensal; uso do agente sai dele | Usei: / A Anthropic informa | Bruno, 05/12; ajuda da Anthropic (revisão técnica) | ok |
| Anthropic entende cada mensagem; Google transcreve e ordena; Mistral e Cloudflare de reserva | Usei: | Referência, seção 9; revisão técnica, item 2 | ok |
| Texto fora do log, contato em hash no log; banco guarda o identificador e o nome do perfil, com consentimento, e um comando apaga | Usei: | Código (`agent_users`); referência, seções 7 e 9; revisão técnica, item 1 | ok |
| 25 funções; conversão de link (lojas) e áudio | Usei: | Referência, seção 7 | ok |
| Código e testes automáticos com Claude Code, Codex e Muse; segundo agente revisa as mudanças; decisões, OK de cada versão e testes no WhatsApp com o Bruno | Usei: | Bruno, 05/12 (Codex confirmado); revisão técnica, item B e segunda rodada | ok |
| 709 commits em quase 4 meses (15/08 a 04/12); ~70 mil linhas; zero dependências do npm; 356 arquivos de teste | Usei: | Referência, seção 3; revisão técnica | ok |
| Tabela de falhas (linha do "tv" refeita) | Usei: | Referência, seções 6, 7 e 8; revisão técnica, item 9 | ok |
| WAHA não afiliado e sem garantia; recomenda não começar conversa e variar texto e intervalo | O WAHA informa | waha.devlike.pro (introdução e "How to avoid blocking") | ok |
| Número dedicado com plano B e número aquecido | Usei: | Referência, seção 9 (cuidados nossos, não do WAHA) | ok |
| Termos do WhatsApp vedam acesso automatizado sem autorização | Os termos dizem | whatsapp.com/legal/terms-of-service | ok |
| Via oficial cobrada por mensagem, tarifa por país e tipo | A Meta informa | developers.facebook.com/docs/whatsapp/pricing; whatsappbusiness.com/products/platform-pricing | ok |

### Revisões de 05/12: o que entrou e o que ficou de fora

- **Revisão técnica:** as 10 correções obrigatórias e as 6 recomendadas entraram. O Bruno respondeu às duas perguntas: o plano é o Ultra, e o uso do agente sai do crédito; o Codex entrou no projeto e fica na lista.
- **ChatGPT, entrou:** a resposta rápida sem "sobra servidor"; a conversa de abertura como "conversa de teste"; o mecanismo do catálogo no lugar de "evita resposta inventada"; os passos 2 e 6 da instalação em linguagem simples; a escolha da VPS em primeira pessoa; a economia em reais e o botão logo abaixo da tabela; "Equivalente mensal" na coluna (a vitrine diz que o valor mensal é o total dividido pelos meses); o lote de 47 pedidos explicado; a tarifa da Meta por país e tipo; "nunca começar a conversa" sem o "nem mandar o que ninguém pediu", por causa do lembrete de 5 minutos.
- **ChatGPT, ficou de fora:** o KVM 4 a R$ 59,99 é o preço antigo do briefing; a vitrine relida em 05/12 mostra R$ 69,99. A lista de cuidados contra bloqueio ficou, reescrita como cuidados nossos, como a revisão técnica pediu.
- **Gemini, entrou:** o `checklist` de segurança que o briefing previa; a pergunta "de graça?" no FAQ (no lugar de "A Hostinger instala o WAHA sozinha?", que o capítulo da Evolution já responde, para o FAQ ficar em 5); o fim do gratuito do OpenRouter; "Deixo os três desligados"; o print _162058 obrigatório.
- **Gemini, ficou de fora:** tirar "edição Core" (a revisão técnica confirma que o nome continua certo) e deixar o `WAHA_WORKER_RESTART_SESSIONS` fora do quadro (a revisão técnica leu a documentação, que diz o que ele faz).

### Job 3 (Fable, 05/12)

- **Entrou:** os 6 fatos (F1 "roda desde agosto", F2 "As principais", F3 "alterações salvas no código", F4 o teto é nosso, F5 o que eu olhava em cada teste, F6 "reinicie o servidor"); "nunca escrever para quem não escreveu primeiro" (o alerta de preço só vai a quem pediu); o pedido do código pela API, com o painel para quem o deixa ligado; o jargão explicado (WAHA, Sonar, VPS, n8n, sessão, motor, Docker, OpenClaw); as repetições cortadas (linha do reboot na tabela de falhas, número só do agente, Ubuntu, mesma máquina, gratuitos no pico, "gente de verdade"); o checklist em perguntas; as marcas de texto de IA e as frases longas (V1 a V3); a conta da renovação com "Conta nossa:" (anexo de Tecnologia); o nome do perfil no banco; o título "Para quem vale montar um agente desses"; o novo texto do destaque; o `anexo_tipo` e a legenda do primeiro print.
- **Exceção registrada (C14):** "Dá ban? O risco e a via oficial" fica como pergunta, ancorado em "waha whatsapp ban" do banco e fixado no esqueleto (decisão 10 do Bruno).
- **Para o Job 6:** imagens a mais sugeridas no capítulo da VPS (carrinho com o SONAR20) e em "Como conectei o número" (a tela "Conectar com número de telefone", sem o código).
- **Manutenção:** R$ 825,41 e o quadro são preço de Black Friday, até 14/12; reler em 15/12, nos 11 idiomas, se a família ainda não tiver saído.

### Segunda rodada (05/12, depois do Job 3)

- **Bruno:** aprovou o destaque; o menu é "Dispositivos conectados", e "aparelho conectado" virou "dispositivo conectado" nos três lugares.
- **Revisão técnica (segunda rodada), entrou:** "revisava as mudanças" e o OK de cada versão, sem "cada mudança" nem teste antes de toda versão; "Os cuidados que valem para qualquer agente desses" (não há registro de que o agente varie texto e intervalo, e o mesmo número posta nos grupos pelo Repostador, o que o artigo não precisa contar); a VPS como servidor virtual com processador e memória reservados; o "por ele" desfeito na frase do banco.
- **Gemini, entrou:** a renovação sem total multiplicado (regra de 19/11 do `01_Parceiros/Hostinger.md` e briefing: uma frase e o link); consentimento e o comando que apaga os dados na frase do banco; o print do carrinho no capítulo da VPS, com os cortes de privacidade; a tela de pareamento dispensada.
- **ChatGPT, entrou:** o código "busca" preço e link (não "decide"); o consumo medido com uma sessão na primeira frase do capítulo da VPS; a instalação sem "sem mandar mensagem para ninguém", que brigava com o envio ao grupo de testes; "O primeiro envio é só o começo"; o FAQ "de graça?" em primeira pessoa.
- **ChatGPT, ficou de fora:** o destaque alternativo (o Bruno já aprovou o outro); a resposta rápida "desde setembro" (o texto diz "roda desde agosto e atende", que a revisão técnica conferiu); a janela de 24 horas grátis da Meta (o briefing tirou esse detalhe por ser volátil demais para 11 idiomas); a frase do Haiku com 85 respostas (o número já está na tabela).
- **Para o Job 4:** o carrinho é por mercado. Há print do carrinho global em dólar (`carrinho-global-vps-kvm2-24m-sonar20-16877-renova-24m.webp`); nos outros idiomas, sem print de VPS na moeda local, conferir no Job 4 se o `test:review-i18n` aceita a imagem só em parte das versões antes de decidir.

### Capa e imagens (Job 6, 05/12)

Lote `docs/auditoria-capas/lote-20261205-h23/` (folha `FOLHA-H23.jpg`, hashes em `resultados.json`). Arquivos sugeridos em `/images/reviews/hostinger/`:

| Arquivo | Onde | Alt (PT) | Legenda | Origem |
|---|---|---|---|---|
| `agente-ia-whatsapp-vps-hostinger-capa-<locale>.webp` (11) | Capa, `imageFit: "contain"` | Capa com o logo da Hostinger, o texto «Agente de IA no WhatsApp numa VPS», o código SONAR20 e uma ilustração de um servidor na nuvem ligado a um balão de conversa verde, com um robozinho lendo um tablet ao lado. (alts dos 10 idiomas em `textos.json`) | — | Ilustração gerada por IA (ChatGPT, 05/12), sem produto nem marca; logo oficial da Hostinger e painel do gerador do lote |
| `agente-ia-whatsapp-vps-hostinger-print-lista.webp` | "Uma conversa com o agente" | Conversa no WhatsApp em que o assistente responde a um pedido de air fryer com uma lista de opções e preços | Conversa de teste com o assistente do Sonar de Ofertas. Os preços são os da hora do teste. | Print do Bruno (05/12) |
| `agente-ia-whatsapp-vps-hostinger-print-card.webp` | "Uma conversa com o agente" | Card de oferta no WhatsApp com a foto, o preço e o link do produto, com o nome do cupom borrado | O card que chega depois de escolher a opção 1. | Print do Bruno (05/12), IMPERDIVEL30 borrado |
| `agente-ia-whatsapp-vps-hostinger-print-cupom.webp` | "O que o agente faz" | Pedido de cupom da Amazon no WhatsApp e a resposta com o link da página de cupons, com o nome do cupom borrado | A função de cupons responde com o link da página de cupons da loja. | Print do Bruno (05/12), NATALPRIME20 borrado |
| `agente-ia-whatsapp-vps-hostinger-print-carrinho.webp` | "A VPS que eu uso", acima do primeiro botão | Carrinho da Hostinger com o VPS KVM 2 de 24 meses e o cupom SONAR20 aplicado | Carrinho do KVM 2 com o SONAR20, no teste da Black Friday. | Print do carrinho de 29/11 (dossiê da Hostinger) |
| `agente-ia-whatsapp-vps-hostinger-fluxo-<locale>.webp` (11) | "Como uma mensagem chega e volta" | Desenho do caminho de uma mensagem: a pessoa escreve no WhatsApp, o WAHA avisa o agente por um webhook assinado, o agente consulta a IA e o catálogo do site, e a resposta volta pelo mesmo caminho | Caminho de uma mensagem no agente. | Desenho nosso |

- **Decisões do Bruno (05/12):** a capa com o print da conversa foi recusada (perde o sentido fora do PT); ficou a ilustração 1, do ChatGPT. Os três prints da conversa vão em todos os idiomas (alt e legenda das traduções dizem que a conversa está em português); o carrinho fica só no PT.
- Sem capa antiga (artigo novo).
- **Aprovação e upload (05/12):** folha final aprovada pelo Bruno; os 26 arquivos em `public/images/reviews/hostinger/`, enviados ao CDN por FTPS, verificados por HTTPS (26/26 `verified`), no manifesto (só inserções) e no mapa de entrega; `phase5-export --check` e `candidate-proof` verdes. As páginas passam pelo `covers:check` depois do build do Job 4/5.

### Achados da conversa de teste (fora do artigo, respondidos pela revisão técnica)

- "Quero cupom na Amazon" cai na busca de produto; "Tem cupom da Amazon?" vai para os cupons. É defeito do agente, anotado na Frente G; a correção pede o GO do Bruno lá.
- O lembrete cinco minutos depois é de propósito: aviso único depois de uma busca, dentro da conversa que a pessoa abriu.
- Desde a versão 2026.6.1, o WAHA Plus foi incorporado ao Core.

### Job 4 e Job 5 (05/12)

- **Família** (`translationKey` `hostinger-agente-ia-whatsapp-vps`, ids 1701 a 1711): pt `agente-ia-whatsapp-vps-hostinger`, en `ai-whatsapp-agent-hostinger-vps`, es `agente-de-ia-whatsapp-vps-hostinger`, fr `agent-ia-whatsapp-vps-hostinger`, de `ki-agent-whatsapp-vps-hostinger`, it `agente-ai-whatsapp-vps-hostinger`, ja/ko/zh-hant/zh-hans/ar `ai-whatsapp-agent-hostinger-vps-<locale>`. No `_manifest.json` logo depois do PT.
- **Forma no JSON:** o molde desenha cada seção numa ordem fixa (parágrafos, imagem, métricas, tabela, bullets, botões, checklist, sanfona, parágrafos finais). Para manter a ordem do texto aprovado, quatro trechos ficam numa seção sem título, continuação do capítulo: o print do cupom ("O que o agente faz"), a tabela de preços e, depois dela, o print do carrinho com o primeiro botão ("A VPS que eu uso") e o checklist ("Instalação"). A legenda da tabela ("Preço da vitrine em 05/12, antes do cupom.") abre o parágrafo do SONAR20, porque a legenda de tabela só existe para leitor de tela. Em "Para quem vale", os três perfis viraram parágrafos com negrito, para o destaque ficar no fim do capítulo.
- **`type`:** "Editorial" (en/es Editorial, fr Éditorial, de Redaktionell, it Editoriale, ja エディトリアル, ko 에디토리얼, zh-hant 編輯專題, zh-hans 编辑专题, ar مقال تحريري).
- **Preços por mercado** (vitrines lidas em 05/12, 24 meses; KVM 1 / KVM 2 / KVM 4, mês → total → renova por mês):
  - en, zh-hant, ar (global, USD): $6.49 → $155.76 → $11.99 · $8.79 → $210.96 → $14.99 · $12.99 → $311.76 → $28.99. SONAR20 no KVM 2: carrinho global de 29/11, $210.96 → $168.77 (−$42.19), do [[hostinger-reforco-fatos-2911]].
  - es, fr, de, it (EUR, sem IVA): 5,49 € → 131,76 € → 11,99 € · 7,79 € → 186,96 € → 14,99 € · 10,99 € → 263,76 € → 27,99 €. SONAR20: estimativa a 20%, ≈ 149,57 € (−37,39 €).
  - ja (`/jp`): 1,019円 → 24,456円 → 1,879円 · 1,379円 → 33,096円 → 2,349円 · 2,039円 → 48,936円 → 4,539円. Estimativa ≈ 26,477円 (−6,619円).
  - ko (`/kr`): ₩10,059 → ₩241,416 → ₩18,579 · ₩13,619 → ₩326,856 → ₩23,219 · ₩20,119 → ₩482,856 → ₩44,909. Estimativa ≈ ₩261,485 (−₩65,371).
  - zh-hans (`/hk`, CNY): ¥47.99 → ¥1,151.76 → ¥87.99 · ¥64.99 → ¥1,559.76 → ¥109.99 · ¥94.99 → ¥2,279.76 → ¥211.99. Estimativa ≈ ¥1,247.81 (−¥311.95).
- **Fora do PT:** sem Black Friday nem data de fim ("preços promocionais do primeiro período"), sem o data center de São Paulo, sem o print do carrinho; as mensagens da conversa ficam em português com a tradução entre parênteses; o campo do carrinho é "Have a coupon code?", como na família n8n.
- **Menu do WhatsApp** (central de ajuda do WhatsApp, artigo "How to link a device with phone number", Android, 05/12): es Dispositivos vinculados › Vincular un dispositivo › Vincular con el número de teléfono; fr Appareils connectés › Connecter un appareil › Connecter plutôt avec un numéro de téléphone; de Verknüpfte Geräte › Gerät hinzufügen › Gerät stattdessen via Telefonnummer verknüpfen; it Dispositivi collegati › Collega un dispositivo › In alternativa, collega con il numero di telefono; zh-hant 連結裝置 › 連結一部裝置 › 改用電話號碼連結; zh-hans 已关联的设备 › 关联新设备 › 改用电话号码关联; ar الأجهزة المرتبطة › ربط جهاز › ربط برقم الهاتف بدلاً من ذلك. Em ja e ko a página não tem tradução: o caminho vai descrito, sem nome de menu entre aspas.
- **Traduções:** cinco subagentes Sonnet 5.5 (dois idiomas cada) e releitura por dois agentes diferentes (Job 4 §3.10). Corrigido na releitura: o título "Resposta rápida" que vazou em português em es e it; "escritos en portugués"/"scritti in portoghese" acrescentados aos comandos (saiu); calques em es, it, ko, zh e ar; "proxy" que colidia com "agente" (代理, الوكيل) em zh e ar; hash dito como criptografia em zh-hans e ar; "/mês" que não existe nas células do PT (zh-hans, ar). O nome "Sonar de Ofertas" voltou às três passagens em en e zh-hant. Em it, "una VPS" no feminino, como na capa.
- **Domínios novos no texto:** `waha.devlike.pro` e `whatsapp.com` em `scripts/non-partner-hosts.json`.
- **Gates (Job 5):** typecheck, lint (só o aviso antigo do `DesktopNav.tsx`), `validate:content` (1332 reviews), `test:review-i18n`, `test:title-width`, `test:partner-hosts`, `test:article-d2`, `test:site-search`, `test:rtl` e `npm run build` com o `test:build-output` verdes.
