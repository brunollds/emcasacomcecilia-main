---
titulo_provisorio: "VPS da Hostinger ou Hetzner: preço, região e o que vem pronto"
seo_title: "Hostinger ou Hetzner: qual VPS compensa"
slug_sugerido: "hostinger-ou-hetzner-vps"
parceiro: "[[Hostinger]]"
category: "guias-praticos-utilidade"
reviewKind: "guia"
type: "Comparativo"
status: "briefing"
responsavel: "-"
proxima_acao: "GO do Bruno para a redação (11 idiomas); reler as duas tabelas no dia"
bloqueado_por: null
score_autoridade: 60
score_conversao: 76
score_ponderado_total: 74
data_criacao: "2026-11-29"
i18n_cluster: null
translationKey: "hostinger-ou-hetzner-vps"
modo_i18n: "paridade-completa"
idioma_fonte: "pt"
idiomas_alvo: [pt, en, es, fr, de, it, ja, ko, zh-hant, zh-hans, ar]
status_i18n: "pendente"
authors: ["bruno-luiz"]
---

# Briefing de Pauta: H21, VPS da Hostinger ou Hetzner?

Comparativo de uma marca só (regra dos comparativos): Hetzner no título e no duelo; a Contabo cabe em uma frase,
no máximo, e só se ajudar o leitor (aparece no autocompletar "contabo vs hetzner vs hostinger"). A Hetzner entra
só pelo site oficial (hetzner.com/cloud e docs.hetzner.com), sem link, sem cupom e sem foto.

Leituras de 29/11/2026: [[hostinger-n8n-vps-hetzner-leituras-2911]].

**Busca (autocompletar Google, 29/11):**
- en "hostinger vs hetzner": vps, vs digitalocean, reddit, pricing, for openclaw, vps pricing, hermes, vs contabo.
- de "hetzner vs hostinger": vps, reddit, openclaw, n8n, hermes, pricing, hetzner cloud vs hostinger.
- ja (em inglês): "hetzner vs hostinger for n8n", openclaw, pricing.
- pt-BR: "hostinger ou hetzner" existe, sem complementos; "n8n vps hetzner" e "n8n vps contabo" aparecem em "n8n vps".

**Leitura da busca:** é a dúvida de quem vai rodar agente ou automação (OpenClaw, Hermes, n8n) e compara preço.
O leitor de fora do Brasil é o maior público (en e de). O que decide: o preço de verdade (entrada e renovação de
um lado, preço por hora do outro), a região perto do público e o quanto vem pronto.

---

## 1. Portões
- [x] **1. Evidência:** `/br/servidor-vps`, os sites regionais da Hostinger, o carrinho do KVM 2 (localizações e
  cupom), hetzner.com/cloud, /cloud/regular-performance e docs.hetzner.com (apps, backups). 29/11/2026.
- [x] **2. Ética:** comparação com fonte oficial dos dois lados; sem juízo sobre a qualidade da Hetzner além do que
  ela publica; sem "Hetzner é ruim".
- [x] **3. Fronteira:** nenhum de nós usou Hetzner. O Bruno é cliente de hospedagem da Hostinger (não de VPS): a
  caixa dele diz só isso.
- [x] **4. Anti-Canibalização:** nenhum artigo do site cita a Hetzner (grep em content/reviews, 29/11).
  `melhor-vps-para-openclaw` e `vps-ou-hospedagem-compartilhada-qual-escolher` ficam nos planos da Hostinger.
- [x] **5. Classe:** `guias-praticos-utilidade`, comparativo com dados públicos.
- [x] **6. Fontes:** sim. Forma de pagamento da Hetzner não foi achada em página oficial: fica fora (seção 6).
- [x] **7. i18n:** paridade completa, 11 idiomas.

---

## 2. Função da Pauta
- **Trabalho:** Decisão (qual VPS) e Conversão (link com o SONAR20).
- **Resiste à compressão por IA?** Sim: o par comparável por recursos e região, com o preço lido no dia, e a conta
  certa (o mesmo período, sem multiplicar mensalidade).
- **Cria novo.** Sem "preço" no endereço.

---

## 3. A Dor & Oportunidade
- **Pergunta literal:** "hostinger vs hetzner", "hostinger vs hetzner vps pricing", "hetzner vs hostinger n8n",
  "hostinger vs hetzner for openclaw", "hostinger ou hetzner".
- **Por que a resposta pronta falha:** comparações de terceiros mostram o preço de entrada da Hostinger sem a
  renovação e não dizem a data da tabela da Hetzner (a de hoje está na seção 6).
  E ninguém junta região: a Hetzner não tem servidor na América do Sul; a Hostinger tem no Brasil.
- **Valor exclusivo:**
  1. O par comparável (tabela abaixo) com o preço do dia nas duas e a renovação da Hostinger.
  2. Região: Hostinger com Brasil, EUA, França, Reino Unido, Alemanha, Lituânia, Índia, Indonésia e Malásia no
     carrinho; Hetzner com Alemanha, Finlândia, EUA (Oregon e Virgínia) e Singapura. Na Hetzner, o tráfego incluso
     é de 20 TB na Europa e cai nos EUA (1 a 5 TB) e em Singapura (0,5 a 5 TB).
  3. O que vem pronto: na Hostinger, n8n e OpenClaw em um clique; na Hetzner, a lista oficial de apps (Docker CE,
     Coolify, WordPress e outros) não tem n8n, OpenClaw nem Ollama: o leitor instala por Docker.
  4. Como se paga: Hostinger cobra o período (24 meses) adiantado, com o preço de entrada, e renova pela tabela;
     a Hetzner cobra por hora até o teto mensal, sem fidelidade e sem preço de renovação diferente.

---

## 4. Pontuação

| Critério | Peso | Nota | Justificativa |
|---|---|---|---|
| 1. Dor real | 25 | 19 | Busca clara em en, de e ja; fraca em pt |
| 2. Demanda | 20 | 13 | Autocompletar em en/de; pt só o termo puro |
| 3. Valor exclusivo | 20 | 17 | Par por recursos e região, preço do dia nos dois lados |
| 4. Necessidade de visita | 15 | 12 | Tabela de pares e de regiões |
| 5. Cluster | 10 | 7 | Liga à H20, OpenClaw e cupom |
| 6. Viabilidade | 10 | 6 | Duas tabelas para reler; Black Friday da Hostinger |
| **TOTAL** | **100** | **74** | |

---

## 5. Mídia
- **Capa (Job 6):** logo da Hostinger + "Hostinger ou Hetzner?" + SONAR20; nenhuma marca ou foto da Hetzner (o
  nome só em texto). Foto ainda não usada.
- **Corpo 1:** quadro desenhado por nós com os pares (recursos, preço, renovação, região), sem logo da Hetzner.
- **Corpo 2 (PT):** print do seletor de localização do carrinho da Hostinger com o Brasil (sem dados pessoais).

---

## 6. Matriz de Claims

| Afirmação | Fonte | Data | Publicar? |
|---|---|---|---|
| Hetzner Cloud em Alemanha, Finlândia, Singapura e EUA (Hillsboro, Ashburn) | hetzner.com/cloud | 29/11 | Sim |
| Hetzner sem servidor na América do Sul | Mesma página (lista de localizações) | 29/11 | Sim, como "a lista não tem" |
| CPX22 2 vCPU/4 GB/80 GB: € 16.99 (Helsinque) e € 19.99 (Nuremberg), € 26.99 (Singapura) | /cloud/regular-performance | 29/11 | Sim, "sem IVA, com IPv4" |
| CPX32 4/8/160: € 30.49 (Helsinque), € 35.99 (Nuremberg), € 49.49 (Singapura); EUA: CPX31 4/8/160 € 62.99 | idem | 29/11 | Sim |
| Tráfego: 20 TB na Europa; EUA 1–5 TB; Singapura 0,5–5 TB, conforme o plano | idem | 29/11 | Sim |
| Cobrança por hora com teto mensal; cobra até o servidor ser apagado, mesmo parado | FAQ da página | 29/11 | Sim |
| Backup da Hetzner: add-on, diário, 7 cópias; "a partir de € 1.0980" | /cloud/regular-performance; docs | 29/11 | Sim; percentual: **não** |
| Apps da Hetzner: Coolify, Docker CE, GitLab CE, Jitsi, LAMP, Nextcloud, Owncast, PhotoPrism, Prometheus Grafana, RustDesk, WireGuard, WordPress | docs.hetzner.com/cloud/apps | 29/11 | Sim |
| Hetzner: SLA de 99,9%, suporte 24/7 por e-mail, ISO 27001 na Alemanha e na Finlândia | hetzner.com/cloud | 29/11 | Sim, como a Hetzner publica |
| Hetzner não dá suporte a Windows | FAQ | 29/11 | Sim, uma frase |
| Formas de pagamento da Hetzner; se aceita cliente do Brasil | Não achado | — | **Não** (pergunta 2) |
| Hostinger KVM 1/2/4/8 (recursos, entrada, total 24m, renovação) por região | sites regionais | 29/11 | Sim, com a data |
| Hostinger: localizações no carrinho (Brasil, EUA, França, Reino Unido, Alemanha, Lituânia, Índia, Indonésia, Malásia) | Carrinho do KVM 2 | 29/11 | Sim |
| Hostinger: backup semanal grátis; diário a R$ 32,99/mês | `/br/servidor-vps` e carrinho | 29/11 | Sim |
| SONAR20 no KVM 2: R$ 1.031,76 → R$ 825,41 (24 meses); renovação pela tabela | Carrinho BR; dossiê | 29/11 | Sim |
| Preços da Hostinger em EUR incluem IVA? | Não lido | — | **Pendente**: comparar "sem IVA" com "sem IVA" só se confirmado |

---

## 7. Pares comparáveis (para a tabela do artigo)
Regra: mesmo tamanho de RAM e região parecida; preço da Hostinger com o total do período e a renovação; preço da
Hetzner por mês (teto), sem IVA. Nunca multiplicar a mensalidade da Hostinger; comparar o mesmo período.

| Par | Hostinger | Hetzner (Europa) | Hetzner (EUA) |
|---|---|---|---|
| 4 GB | KVM 1: 1 vCPU, 50 GB, 4 TB | CPX22: 2 vCPU, 80 GB, 20 TB | CPX21: 3 vCPU, 80 GB, 2 TB |
| 8 GB | KVM 2: 2 vCPU, 100 GB, 8 TB | CPX32: 4 vCPU, 160 GB, 20 TB | CPX31: 4 vCPU, 160 GB, 3 TB |
| 16 GB | KVM 4: 4 vCPU, 200 GB, 16 TB | CPX42: 8 vCPU, 320 GB, 20 TB | CPX41: 8 vCPU, 240 GB, 4 TB |

Preços em euro (fr, de, it, es; 29/11): KVM 1 5,49 € (renova 11,99 €) × CPX22 16,99–19,99 €; KVM 2 7,79 € (renova
14,99 €) × CPX32 30,49–35,99 €; KVM 4 10,99 € (renova 27,99 €) × CPX42 a partir de 59,49 €. Pelos números de hoje,
a Hostinger sai mais barata também na renovação; a Hetzner dá mais vCPU e tráfego no mesmo tamanho de RAM e não
prende o leitor a 24 meses. O texto diz isso com os números e deixa a escolha por perfil.

---

## 8. Links e multilíngue
- **`affiliate`:** `hostinger`; **`coupon`:** `SONAR20`; CTA `rel="sponsored"`: PT `https://www.hostinger.com/br?REFERRALCODE=SONAR20`,
  fora `https://www.hostinger.com/?REFERRALCODE=SONAR20`. Nenhum link para a Hetzner.
- **Internos:** H20 (n8n gerenciado ou VPS), `/reviews/melhor-vps-para-openclaw`, `/reviews/cupom-hostinger-indicacao`.
- **Moeda:** Hostinger pela tabela de moedas da H20 (regional; sem site, USD). Hetzner em euro em todos os idiomas
  (é a moeda da página), com "sem IVA". No PT, a Hostinger em real e a Hetzner em euro, sem converter.
- **Ênfase por idioma:** pt — região no Brasil; en — EUA (o tráfego menor da Hetzner nos EUA); de, fr, it, es —
  Europa e o IVA; ja, ko, zh, ar — Singapura (Hetzner) × Índia, Indonésia e Malásia (Hostinger), sem afirmar
  latência que não medimos.

---

## 9. Esqueleto
1. **Resposta rápida:** Hostinger para quem quer servidor no Brasil, o app pronto e o menor preço por 24 meses;
   Hetzner para quem quer pagar por hora, sem fidelidade, com mais vCPU e tráfego na Europa.
2. **A tabela dos pares** (seção 7), com a data.
3. **Quanto custa de verdade:** entrada, total do período e renovação × teto mensal por hora; IVA.
4. **Região e tráfego.**
5. **O que vem pronto:** n8n e OpenClaw em um clique × Docker e Coolify; backup.
6. **Para quem cada um** (perfis), com a Contabo em uma frase, se couber.
7. **Cupom:** SONAR20 no VPS, renovação pela tabela.
8. **FAQ:** "a Hetzner tem servidor no Brasil?"; "a Hetzner tem preço de renovação?"; "dá para rodar n8n na
   Hetzner?" (sim, pelo Docker; não há app em um clique); "tem cupom da Hetzner?" (não citamos); "qual é mais barato
   em 2 anos?".

---

## Perguntas para o Bruno
1. Ler no Chrome se os preços em euro da Hostinger (es/fr/de/it) incluem IVA, para a tabela comparar igual com igual?
2. Forma de pagamento da Hetzner: deixar fora (não achamos em página oficial) ou ler a tela de cadastro no Chrome?
3. Contabo: uma frase ou nada?
