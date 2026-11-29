---
titulo_provisorio: "n8n na Hostinger: gerenciado ou VPS? Preço, backup e o que cada um exige"
seo_title: "n8n na Hostinger: gerenciado ou VPS? Preço e escolha"
slug_sugerido: "n8n-hostinger-gerenciado-ou-vps"
parceiro: "[[Hostinger]]"
category: "guias-praticos-utilidade"
reviewKind: "guia"
type: "Guia de Compra"
status: "briefing"
responsavel: "-"
proxima_acao: "GO do Bruno para a redação (10 idiomas, mais o ar); reler os preços no dia (Black Friday até ~06/12)"
bloqueado_por: null
score_autoridade: 62 # 0 a 100
score_conversao: 82 # 0 a 100
score_ponderado_total: 78
data_criacao: "2026-11-29"
i18n_cluster: null
translationKey: "hostinger-n8n-gerenciado-ou-vps"
modo_i18n: "paridade-completa"
idioma_fonte: "pt"
idiomas_alvo: [pt, en, es, fr, de, it, ja, ko, zh-hant, zh-hans, ar]
status_i18n: "pendente"
authors: ["bruno-luiz"]
---

# Briefing de Pauta: H20, n8n na Hostinger: gerenciado ou VPS?

Pauta de decisão de compra, irmã da `openclaw-hostinger-gerenciado-ou-vps`. A pergunta que decide: o leitor quer
o n8n rodando sem mexer em servidor, ou quer um servidor próprio para crescer (queue mode, Postgres, backup do
jeito dele)? O guia responde por perfil, com preço de entrada, renovação, o que cada opção exige e o que acontece
com os dados.

Ninguém do site usa n8n na Hostinger. Nada de "testamos". A experiência possível é a do Bruno como cliente de
hospedagem da Hostinger (o site roda lá como Node.js Web App), e ela não fala de n8n.

Leituras de 29/11/2026, com as fontes e as citações: [[hostinger-n8n-vps-hetzner-leituras-2911]].

**Busca (autocompletar Google, 29/11, `autocomplete-h20-h21-2911.txt` no scratchpad):**
- pt-BR "n8n hostinger": vps, preço, login, whatsapp, youtube, tutorial, cloud, connection lost, domain.
- pt-BR "n8n vps": hostinger, free, hostgator, contabo, minimum requirements, hetzner, price, gratis, digitalocean.
- en "n8n hostinger": pricing, vps, plan, login, coupon code, update, reddit, alternative.
- es "n8n hostinger": pricing, vps, colombia, mexico, precios, telegram. fr: pricing, vps, update, alternative, free, coupon.
- ja e ko buscam em inglês ("n8n hostinger" pricing, plan, coupon code, cost, setup, alternative).

**Leitura da busca:** o leitor já escolheu a Hostinger e quer saber qual plano, quanto custa e se o VPS vale mais
que o plano pronto. "Coupon code" é a segunda intenção: a resposta é o SONAR20, e só no VPS (teste abaixo).
"connection lost" e "update" são dúvidas de manutenção, que entram como FAQ curto no lado do VPS.

---

## 1. Portões Obrigatórios (Hard Gates)
- [x] **1. Evidência Factual Suficiente:** páginas `/br/hospedagem-n8n` e `/br/applications/n8n` (planos APP),
  `/br/servidor-vps`, central de ajuda dos Aplicativos gerenciados, a comparação oficial gerenciado × VPS e a
  documentação do n8n (queue mode, banco, backup, chave de criptografia, Docker). Todas lidas em 29/11/2026.
- [x] **2. Segurança Regulatória & Ética:** sem promessa de resultado nem de economia de horas.
- [x] **3. Fronteira Factual vs Experiência:** sem teste de n8n. A caixa do Bruno fala só da hospedagem.
- [x] **4. Anti-Canibalização:** `hostinger-e-boa`, `openclaw-hostinger-gerenciado-ou-vps` e `melhor-vps-para-openclaw`
  citam o n8n de passagem; nenhum compara os planos de n8n. Não repete a regra do cupom (`cupom-hostinger-indicacao`,
  `hostinger-renovacao-cupom-sonar20`): uma frase e o link. A migração de n8n para outro VPS é a pauta 5 da série
  de migração (sem GO): aqui, só o "como sair" em 2 frases e o link quando ela existir.
- [x] **5. Classe Editorial Válida:** `guias-praticos-utilidade`, escolha entre dois produtos com dados públicos.
- [x] **6. Fontes Acessíveis & Atuais:** sim. Preços de Black Friday: o texto leva a data e "confira o preço do dia".
- [x] **7. Decisão i18n Registrada:** paridade completa, 11 idiomas (com o ar).

---

## 2. Função da Pauta & Comportamento de Busca
- **Trabalho Principal:** Visita & Decisão (gerenciado ou VPS) e Conversão (link com o SONAR20 no VPS).
- **Resiste à compressão por IA?** Sim: tabela de planos com renovação, o teste do cupom feito por nós e a conta
  de recursos (o APP 1 tem os mesmos 4 GB do KVM 1, mas 40 GB de disco contra 50).
- **Atualiza artigo existente ou cria novo?** Novo. Endereço sem "preço".
- **URL mais próxima (risco de canibalização):** `openclaw-hostinger-gerenciado-ou-vps` (mesmo molde, outro app).

---

## 3. A Dor do Consumidor & Oportunidade
- **Pergunta literal:** "n8n hostinger", "n8n hostinger vps", "n8n hostinger preço", "n8n hostinger coupon code",
  "n8n vps hostinger", "n8n vps minimum requirements".
- **O que a marca responde:** duas vitrines que vendem planos diferentes com o mesmo nome de app. A página do n8n
  vende os APP (Aplicativos gerenciados); a do VPS vende os KVM com o n8n em um clique. A central compara os dois
  numa tabela.
- **Por que a resposta oficial falha:** não diz que o cupom não entra no gerenciado; a renovação fica em letra
  menor; a tabela oficial diz que o backup do gerenciado "ainda não está disponível", o que muda a decisão para
  quem guarda credenciais no n8n, e isso não aparece na vitrine.
- **Valor exclusivo:**
  1. O teste do SONAR20 no carrinho (29/11): inválido no APP 1 (24, 12 e 1 mês) e no APP 2 (24 meses); válido no
     KVM 2 (R$ 1.031,76 → R$ 825,41 em 24 meses). Com isso, no 1º período o KVM 2 com cupom (R$ 34,39/mês) sai
     abaixo do APP 2 sem cupom (R$ 38,99/mês), com mais RAM e disco. Na renovação, o APP 2 sai mais barato
     (R$ 65,99 contra R$ 77,99).
  2. Backup: no VPS há backup semanal grátis no painel; no gerenciado, a central diz que ainda não há. Em qualquer
     um, o export do n8n e a chave de criptografia (documentação oficial) são a cópia que o leitor leva consigo.
  3. Quando o VPS passa a valer: queue mode (Redis + Postgres + workers), Postgres em produção, outros apps no
     mesmo servidor. O gerenciado roda um app por plano, e o plano não vira VPS depois (central).
  4. A conta pelos recursos, plano a plano (tabela da seção 9).

---

## 4. Pontuação Ponderada

| Critério | Peso | Nota | Justificativa |
|---|---|---|---|
| 1. Dor / Dúvida real | 25 | 21 | "n8n hostinger vps/preço/plan" em pt, en, es, fr, ja, ko |
| 2. Evidência de demanda | 20 | 15 | Autocompletar forte em 6 idiomas; sem export do GSC para o termo |
| 3. Valor exclusivo | 20 | 17 | Teste do cupom e a falta de backup no gerenciado |
| 4. Necessidade de visita | 15 | 12 | Duas tabelas (planos e exigências) |
| 5. Cluster / links | 10 | 8 | Liga ao cupom, à OpenClaw, ao "é boa" e à H21 |
| 6. Viabilidade & manutenção | 10 | 5 | Preço de Black Friday muda em ~1 semana; 11 idiomas |
| **TOTAL** | **100** | **78** | |

---

## 5. Mídia & Planejamento Visual
- **Capa (Job 6, painel verde):** logo da Hostinger + "n8n: gerenciado ou VPS?" + SONAR20 só no lado do VPS (ou sem
  código, se o Job 6 achar que confunde). Foto ainda não usada. Uma por idioma.
- **Corpo 1 (obrigatória):** print da tabela oficial "Aplicativos gerenciados × VPS" da central (pública, sem dados
  pessoais) ou quadro desenhado por nós com as mesmas linhas. Preferência: print, por ser fonte oficial.
- **Corpo 2:** print do carrinho do KVM 2 com o SONAR20 aplicado (29/11), sem dados pessoais, para o PT; fora do PT,
  o quadro de planos desenhado.
- Sem foto da Hetzner, de painel de terceiro ou de tela do n8n com dados.

---

## 6. Matriz de Claims

| Afirmação | Fonte | Data | Publicar? |
|---|---|---|---|
| Aplicativos gerenciados: uma app por microVM dedicada (OpenClaw, Hermes, n8n ou Paperclip) | Central de ajuda | 29/11 | Sim |
| APP 1 1 vCPU/4 GB/40 GB/4 TB; APP 2 2/6/80/8; APP 3 3/8/120/12; APP 4 4/10/160/16 | Central e `/br/applications/n8n` | 29/11 | Sim |
| APP 1 R$ 26,99/mês (R$ 647,76 em 24 meses), renova R$ 49,99; APP 2 R$ 38,99 (R$ 935,76), renova R$ 65,99; APP 3 R$ 49,99, renova R$ 84,99; APP 4 R$ 57,99, renova R$ 99,99 | `/br/hospedagem-n8n` e `/br/applications/n8n` | 29/11 | Sim, com a data e "preço de Black Friday" |
| KVM 1 R$ 29,99 (renova R$ 59,99); KVM 2 R$ 42,99 (R$ 1.031,76), renova R$ 77,99; KVM 4 R$ 59,99, renova R$ 149,99; KVM 8 R$ 119,99, renova R$ 259,99 | `/br/servidor-vps` | 29/11 | Sim |
| SONAR20 inválido nos APP; válido no KVM 2 (R$ 825,41 em 24 meses) | Carrinho, sem login | 29/11 | Sim, "no nosso teste de 29/11" |
| Plano gerenciado não vira VPS | Central ("can't be switched to a Hostinger VPS plan") | 29/11 | Sim |
| Backup do gerenciado "ainda não disponível"; VPS com backup semanal grátis | Comparação oficial da central; `/br/servidor-vps` | 29/11 | Sim, como a Hostinger descreve, com "na leitura de 29/11" |
| Gerenciado: acesso root por SSH ou console web | Central | 29/11 | Sim |
| n8n com AI Assistant e o AI Router na instalação | Central | 29/11 | Sim, uma frase |
| Queue mode pede Redis e banco; SQLite não é recomendado em queue mode; Postgres recomendado em produção | docs.n8n.io | 29/11 | Sim |
| O export do CLI não leva usuários, histórico, variáveis nem configurações; sem a chave de criptografia, as credenciais não se decifram | docs.n8n.io | 29/11 | Sim |
| Requisito mínimo do n8n em números | docs.n8n.io não dá número (só o compose com sandbox pede 4 GB e 2 vCPU) | 29/11 | Só com essa ressalva |
| Licença do n8n (Sustainable Use etc.) | Não lida | — | **Não**: só "a edição Community é gratuita para hospedar" |
| SONAR20 na renovação | Termos do programa (dossiê) | 05/11 | Sim: "a renovação sai pelo preço da tabela" |

---

## 7. Links
- **`affiliate`:** `hostinger`. **`coupon`:** `SONAR20` (o texto diz onde ele não entra).
- **CTA (`rel="sponsored"`):** PT `https://www.hostinger.com/br?REFERRALCODE=SONAR20`; fora do PT
  `https://www.hostinger.com/?REFERRALCODE=SONAR20`. Rótulo do CTA voltado ao VPS (é onde o cupom vale).
- **Internos (máx 3):** `/reviews/cupom-hostinger-indicacao` (cupom), `/reviews/openclaw-hostinger-gerenciado-ou-vps`
  (o mesmo dilema com outro app), a H21 (VPS ou Hetzner) quando estiver no ar. Loja: `/cupons/hostinger`.
- **Relacionados:** openclaw-hostinger-gerenciado-ou-vps, melhor-vps-para-openclaw, vps-ou-hospedagem-compartilhada-qual-escolher,
  hostinger-renovacao-cupom-sonar20, hostinger-e-boa.
- **`editorialNote`:** a mesma das outras da Hostinger (comissão pelo link, sem custo extra).

---

## 8. Multilíngue e moedas
- **`translationKey`:** `hostinger-n8n-gerenciado-ou-vps`. 11 idiomas. O Bruno assina (regra da Hostinger).
- **Moeda por idioma** (regra do Bruno: o site regional do idioma; sem site, USD global). Preços na leitura:

| Idioma | Site | APP 2 (promo · renova) | KVM 2 (promo · renova) |
|---|---|---|---|
| en | global USD | $6.99 · $12.99 | $8.79 · $14.99 |
| es, fr, de, it | /es /fr /de /it EUR | 5,99 € · 12,99 € | 7,79 € · 14,99 € |
| ja | /jp JPY | 1,129円 · 1,919円 | 1,379円 · 2,349円 |
| ko | /kr KRW | ₩9,259 · ₩17,199 | ₩13,619 · ₩23,219 |
| zh-hans | /hk CNY (a página é em chinês simplificado) | ¥48.99 · ¥90.99 | ¥64.99 · ¥109.99 |
| zh-hant | global USD (sem site em chinês tradicional) | $6.99 · $12.99 | $8.79 · $14.99 |
| ar | /eg EGP (único site em árabe achado) ou USD | E£389 · E£649 | E£419 · E£639 |

  Tabela completa (APP 1–4 e KVM 1–8, totais de 24 meses) nas leituras. Os 20% do SONAR20 só foram testados no
  carrinho BR: fora do PT, o texto diz que o cupom entra no VPS "no nosso teste no carrinho brasileiro" e manda
  conferir no carrinho; não diz que é inválido no gerenciado da região sem teste (perguntas 2 e 3).
- **Fatos universais:** o que é cada plano, o backup, o queue mode, a regra da renovação.

---

## 9. Esqueleto
1. **Resposta rápida:** gerenciado para quem quer o n8n pronto e uma app só; VPS para quem quer backup no painel,
   Postgres, queue mode ou outros apps juntos. O SONAR20 só entra no VPS (teste de 29/11).
2. **Gerenciado ou VPS: a tabela** (recursos, preço de entrada, total de 24 meses, renovação, cupom, backup, root,
   quantas apps, quem atualiza).
3. **Plano a plano:** APP 2 × KVM 2 com e sem cupom no 1º período e na renovação; APP 1 × KVM 1. Nunca multiplicar a
   mensalidade: comparar o mesmo período ou o total do carrinho.
4. **Backup e o que levar se sair:** backup semanal no VPS; no gerenciado, ainda não; o export do n8n e a chave de
   criptografia em qualquer um.
5. **Quando o VPS passa a valer:** queue mode, Postgres, webhooks muitos, outras apps (Docker); a central diz que
   o gerenciado não vira VPS.
6. **Quem escolhe cada um,** por perfil.
7. **Cupom e renovação:** SONAR20 no VPS, preço da tabela na renovação, link do artigo do cupom.
8. **FAQ:** "o SONAR20 vale no n8n gerenciado?" (não, no teste); "dá para mudar do gerenciado para VPS?" (não
   direto: exportar e importar); "precisa de chave de IA?" (AI Router ou chave própria, como a central descreve);
   "quanto de RAM o n8n precisa?" (com a ressalva da documentação); "tem cupom?".

---

## Lista de produtos citados (BR, 29/11, 24 meses)

| Produto | Preço do dia | Riscado | Total 24m | Renova | URL |
|---|---|---|---|---|---|
| n8n APP 1 | R$ 26,99/mês | R$ 77,99 | R$ 647,76 | R$ 49,99 | `/br/applications/n8n` |
| n8n APP 2 | R$ 38,99/mês | R$ 97,99 | R$ 935,76 | R$ 65,99 | `/br/applications/n8n` |
| n8n APP 3 | R$ 49,99/mês | R$ 129,99 | R$ 1.199,76 | R$ 84,99 | `/br/applications/n8n` |
| n8n APP 4 | R$ 57,99/mês | R$ 229,99 | R$ 1.391,76 | R$ 99,99 | `/br/applications/n8n` |
| VPS KVM 1 | R$ 29,99/mês | R$ 87,99 | R$ 719,76 | R$ 59,99 | `/br/servidor-vps` |
| VPS KVM 2 | R$ 42,99/mês (R$ 34,39 com SONAR20) | R$ 108,99 | R$ 1.031,76 (R$ 825,41) | R$ 77,99 | `/br/servidor-vps` |
| VPS KVM 4 | R$ 59,99/mês | R$ 196,99 | R$ 1.439,76 | R$ 149,99 | `/br/servidor-vps` |
| VPS KVM 8 | R$ 119,99/mês | R$ 359,99 | R$ 2.879,76 | R$ 259,99 | `/br/servidor-vps` |

---

## Perguntas para o Bruno
1. Moeda do ar: EGP (o site árabe da Hostinger é o do Egito) ou USD global? Nas famílias da Starlink, o ar usou o Catar.
2. Testar o SONAR20 no carrinho de outra região (USD global) antes da redação, para o texto fora do PT dizer "não
   entra no gerenciado" com teste, e não só pelo carrinho BR?
3. Os preços são de Black Friday (contagem de ~7 dias em 29/11). Redigir já, com a data, ou esperar a tabela
   depois da campanha?
4. Print do carrinho do KVM 2 com o SONAR20 no corpo do PT: ok?
