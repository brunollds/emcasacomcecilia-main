# H20 e H21, leituras de 29/11/2026 (Chrome, sem login)

## Cobertura atual de n8n no site
- `hostinger-e-boa`: 2 menções de passagem (VPS para "automação como o n8n").
- `openclaw-hostinger-gerenciado-ou-vps` e `melhor-vps-para-openclaw`: só "rodar outros programas no mesmo servidor, como um site ou o n8n".
- `hostinger-horizons-vale-a-pena`: nenhuma. Não há artigo de n8n; H20 não canibaliza.
- Fila, seção de migração (linha "n8n para outro VPS"): pauta de migração separada, sem GO.

## Hostinger Managed apps (central de ajuda, en, "Updated 3 days ago")
- "Hostinger Managed apps runs open-source apps such as OpenClaw, Hermes, n8n, and Paperclip on a dedicated microVM, with Hostinger handling the server, security, and updates. Each app runs on an APP 1 to APP 4 plan ... with root access through SSH or the Web console."
- Planos (iguais para todos os apps): APP 1 1 vCPU / 4 GB / 40 GB NVMe / 4 TB; APP 2 2 vCPU / 6 GB / 80 GB / 8 TB; APP 3 3 vCPU / 8 GB / 120 GB / 12 TB; APP 4 4 vCPU / 10 GB / 160 GB / 16 TB. Um app por plano.
- "A Hostinger Managed apps plan can’t be switched to a Hostinger VPS plan."
- "Local AI models, such as models installed with Ollama, can run on a Hostinger Managed apps plan, but Hostinger doesn’t recommend it." (útil para o capítulo de Ollama)
- n8n no Managed apps: escolhe "n8n" ou "n8n with AI Assistant" no setup e conecta o Hostinger AI Router; depois cria a conta de dono no n8n.
- Comparativo oficial Managed apps × VPS (how-to-choose...): setup em 5–10 min × instalar você mesmo (ex.: Docker); manutenção e segurança da Hostinger × suas; root por Web console e SSH × root completo; provedor de IA pelo painel (AI Router, OpenAI, Anthropic, xAI, Gemini) × chaves suas; **Backups: "Not available yet. Backups shows coming soon." × "Backup options are available."**

## Páginas BR (preço de Black Friday na faixa "até 75% de desconto")
- `/br/hospedagem-n8n` e `/br/applications/n8n` vendem os planos APP (microVM): "Execute em sua própria microVM dedicada".
  - APP 1: R$ 77,99 riscado → R$ 26,99/mês; "pague R$ 647,76 por 24 meses"; "Renovação automática por R$ 49,99/mês pelo mesmo período". Faixa "Black Friday: ganhe 1.000 Créditos Hostinger grátis".
  - APP 2: R$ 97,99 → R$ 38,99/mês; R$ 935,76 por 24 meses; renova R$ 65,99/mês.
  - APP 3: R$ 129,99 → R$ 49,99/mês; R$ 1.199,76 por 24 meses; renova R$ 84,99/mês.
  - APP 4: R$ 229,99 → R$ 57,99/mês; R$ 1.391,76 por 24 meses; renova R$ 99,99/mês.
  - Parcela em até 12x; pagamento integral do período; 30 dias para reembolso.
- `/br/servidor-vps` (KVM, 24 meses):
  - KVM 1 1 vCPU / 4 GB / 50 GB / 4 TB: R$ 87,99 → R$ 29,99/mês; R$ 719,76 por 24 meses; renova R$ 59,99/mês.
  - KVM 2 2 vCPU / 8 GB / 100 GB / 8 TB: R$ 108,99 → R$ 42,99/mês; R$ 1.031,76; renova R$ 77,99/mês.
  - KVM 4 4 vCPU / 16 GB / 200 GB / 16 TB: R$ 196,99 → R$ 59,99/mês; R$ 1.439,76; renova R$ 149,99/mês.
  - KVM 8 8 vCPU / 32 GB / 400 GB / 32 TB: R$ 359,99 → R$ 119,99/mês; R$ 2.879,76; renova R$ 259,99/mês.
  - "Backups semanais grátis ... Restaure seu VPS a partir do seu painel."

## Teste do SONAR20 no carrinho (29/11, sem login, preço da Black Friday já aplicado)
| Plano | Período | Total sem cupom | Com SONAR20 |
|---|---|---|---|
| APP 1 (n8n) | 24 meses | R$ 647,76 | "O cupom é inválido" |
| APP 1 (n8n) | 12 meses | R$ 359,88 (renova R$ 59,99/mês a cada 12 meses) | "O cupom é inválido" |
| APP 1 (n8n) | 1 mês | R$ 44,99 (de R$ 77,99) | "O cupom é inválido" |
| APP 2 (n8n) | 24 meses | R$ 935,76 (de R$ 2.403,75) | "O cupom é inválido" |
| KVM 2 (controle) | 24 meses | R$ 1.031,76 | R$ 825,41 (−R$ 206,35; R$ 34,39/mês); renova R$ 77,99/mês a cada 24 meses |

Conclusão: o SONAR20 não entra nos Aplicativos gerenciados (APP); entra no VPS KVM. Briefing H20: sem coluna "com cupom" no gerenciado; o cupom só no lado do VPS.

## Documentação oficial do n8n (docs.n8n.io, 29/11)
- Queue mode (deploy/host-n8n/configure-n8n/scaling/enable-queue-mode): instância principal recebe gatilhos e webhooks, o Redis enfileira, workers (`n8n worker`) executam. "Redis acts as the message broker, and the database persists data, so access to both is required." "Running n8n with execution mode set to `queue` with an SQLite database isn't recommended." "The queue mode provides the best scalability." Concorrência recomendada dos workers: 5 ou mais. Multi-main (alta disponibilidade): só Enterprise.
- Banco (choose-n8ns-database; production-requirements): padrão SQLite em `~/.n8n/database.sqlite`; "n8n recommends PostgreSQL for production"; PostgreSQL 17 e 18 (16 por compatibilidade). "n8n doesn't support SQLite in queue mode, and doesn't recommend it for multi-user production use."
- Backup e restauração (use-the-command-line; backup-and-restore; set-a-custom-encryption-key): `n8n export:workflow --backup --output=backups/latest/`, `n8n export:credentials --all`, `n8n import:workflow --separate --input=…`, `n8n import:credentials`. Workflows importados chegam desativados. A chave de criptografia é criada no primeiro início e fica em `~/.n8n`; sem ela (ou sem `N8N_ENCRYPTION_KEY`) as credenciais restauradas não se decifram. No queue mode, a chave vai em todos os workers. O backup pelo CLI não leva usuários, histórico de execuções, variáveis nem configurações: o backup completo é a pasta `.n8n` + o banco externo.
- Requisitos: a página de produção não dá números de CPU/RAM; pede Linux 64 bits, Docker (npm sai na v3.0), PostgreSQL e "Don't expose the n8n process directly to the internet". A página do Docker Compose pede "At least 4 GB of RAM and 2 vCPUs" (para aquele compose, com o sandbox).
- Docker: a página de `docker run` está marcada como desatualizada e aponta o Docker Compose como caminho recomendado (`docker compose up -d`); porta 5678, volume `n8n_data`. Imagem `n8nio/n8n`.
- Licença: as páginas lidas dizem só "Use the Community edition to self-host n8n for free with almost the complete feature set." Não achei a menção à Sustainable Use License nas páginas lidas: não afirmar termos de licença no texto além disso.

## Hetzner Cloud (hetzner.com/cloud, 29/11, sem login; sem link, cupom nem foto no artigo)
- /cloud: localizações "Germany, Finland, Singapore, and the USA" (Falkenstein, Nuremberg, Helsinki; Hillsboro, Oregon; Ashburn, Virginia; Singapore desde 2024). Nenhuma na América do Sul. One-click apps: Docker CE, GitLab CE, Grafana, Jitsi Meet, Nextcloud, Owncast, PhotoPrism, Prometheus, RustDesk, WireGuard, WordPress, Coolify (n8n e OpenClaw NÃO aparecem). SLA 99,9%; suporte 24/7 por e-mail. Plano Shared "Cost-Optimized": "Currently not available".
- /cloud/regular-performance (AMD, compartilhado). Rodapé: "Price incl. IPv4 · excl. VAT." Preço "from" = local mais barato.
  | Plano | vCPU/RAM/NVMe | Europa | Singapura | Tráfego |
  |---|---|---|---|---|
  | CPX02 | 1/1 GB/20 GB | from € 5.49 | | 20 TB UE, 0.5 TB SIN |
  | CPX12 | 1/2/40 | from € 9.99 | | 20 TB / 0.5 TB |
  | CPX22 | 2/4/80 | € 19.99 NBG1, € 16.99 HEL1 | € 26.99 | 20 TB / 1 TB |
  | CPX32 | 4/8/160 | € 35.99 NBG1, € 30.49 HEL1 | € 49.49 | 20 TB / 2 TB |
  | CPX42 | 8/16/320 | from € 59.49 | | 20 TB / 3 TB |
  | CPX52 | 12/24/480 | from € 85.49 | | 20 TB / 4 TB |
  | CPX62 | 16/32/640 | from € 110.99 | | 20 TB / 5 TB |
  - EUA (Hillsboro e Ashburn): CPX11 2/2/40 from € 17.99 (1 TB); CPX21 3/4/80 € 32.49 (2 TB); CPX31 4/8/160 € 62.99 (3 TB); CPX41 8/16/240 € 120.99 (4 TB); CPX51 16/32/360 € 238.49 (5 TB).
  - Cobrança por hora com teto mensal (ex.: CPX32 € 0.0489/hora). Backups: add-on, "automatic, daily copies", 7 slots por servidor, preço ligado à instância (valor não renderizou no texto).
- Par comparável com o KVM 2 da Hostinger (2 vCPU/8 GB/100 GB/8 TB): por RAM, o CPX32 (4/8/160). Por vCPU, o CPX22 (2/4/80).
- Cobrança (FAQ da página): "Servers have both a monthly price cap and a price per hour. Your server's bill will never exceed its monthly price cap. If you delete your Cloud Server before the end of the billing month, you will only be billed the hourly rate. ... Even if you aren't actively using your server, we will bill you for it." Sem fidelidade nem período: não existe preço de entrada nem renovação maior.
- Windows: "we will not provide any support for Windows" (foco em Linux).
- Localizações do Regular Performance: eu-central FSN/NBG/HEL, us-east ASH, us-west HIL, ap-southeast SIN.
- Backups (add-on, /cloud/regular-performance): "mo. price related to instance, starting at: € 1.0980, excl. VAT". A documentação (docs.hetzner.com/cloud/servers/backups-snapshots/overview) remete o preço à página e confirma 7 slots. Percentual não lido: não cravar "20%".
- Apps (docs.hetzner.com/cloud/apps): Coolify, Docker CE, GitLab CE, Jitsi Meet, LAMP Stack, Nextcloud, Owncast, PhotoPrism, Prometheus Grafana, RustDesk, WireGuard, WordPress. Sem n8n, OpenClaw nem Ollama (n8n na Hetzner = Docker CE ou Coolify + instalação manual).
- Formas de pagamento: não achei em página oficial lida (docs de pagamento deu 404). No artigo, não listar formas da Hetzner; dizer só que a cobrança é em euro (ou dólar) por hora com teto mensal. Brasil: nenhuma página diz se aceita cliente do Brasil; o seletor "Country (VAT)" não lista o Brasil (tem "All others").

## Hostinger nos outros mercados (29/11, sem link de indicação; todos 24 meses; Black Friday)
VPS KVM (promo/mês · total 24m · renovação/mês):
| Mercado | KVM 1 | KVM 2 | KVM 4 | KVM 8 |
|---|---|---|---|---|
| Global USD (/vps-hosting) | $6.49 · $155.76 · $11.99 | $8.79 · $210.96 · $14.99 | $12.99 · $311.76 · $28.99 | $25.99 · $623.76 · $49.99 |
| UK GBP (/uk/vps-hosting) | £4.99 · £119.76 · £10.99 | £6.79 · £162.96 · £12.99 | £9.99 · £239.76 · £24.99 | £18.99 · £455.76 · £39.99 |
| ES/FR/DE/IT EUR (/es/vps, /fr/vps, /de/vps-server, /it/vps) | 5,49 € · 131,76 € · 11,99 € | 7,79 € · 186,96 € · 14,99 € | 10,99 € · 263,76 € · 27,99 € | 21,99 € · 527,76 € · 49,99 € |
| México MXN (/mx/vps-hosting) | 104.99 · 2,519.76 · 210.99 | 150.99 · 3,623.76 · 273.99 | 210.99 · 5,063.76 · 525.99 | 420.99 · 10,103.76 · 910.99 |
n8n gerenciado (APP):
| Mercado | APP 1 | APP 2 | APP 3 | APP 4 |
|---|---|---|---|---|
| Global USD (/applications/n8n) | $4.99 · $119.76 · $9.99 | $6.99 · $167.76 · $12.99 | $9.99 · $239.76 · $15.99 | $11.99 · $287.76 · $18.99 |
| UK GBP | £3.99 · £95.76 · £8.99 | £5.99 · £143.76 · £11.99 | £7.49 · £179.76 · £13.99 | £8.99 · £215.76 · £14.99 |
| ES/FR/DE/IT EUR | 3,99 € · 95,76 € · 9,99 € | 5,99 € · 143,76 € · 12,99 € | 8,49 € · 203,76 € · 15,99 € | 9,99 € · 239,76 € · 17,99 € |
- Faixas: "Last chance! Black Friday Up to 70%" (global), contagem ~7 dias em 29/11; n8n: "1,000 free Hostinger Credits". /n8n-hosting global dá 404; a página é /applications/n8n.
- O preço de entrada é da Black Friday: o artigo cita os valores com a data da leitura e "confira o preço do dia".

### Sites regionais achados pelo Google (ja/ko/zh/ar, 29/11)
Busca "Hostinger VPS 料金 / 가격 / 價格 / 价格 / الأسعار": o Google leva a /jp, /kr, /hk (página em chinês simplificado, em CNY) e /eg (árabe, EGP). /tw, /cn e /sa dão 404; /ae dá 403. /my existe em inglês (RM).
VPS KVM (promo/mês · total 24m · renovação/mês):
| Mercado | KVM 1 | KVM 2 | KVM 4 | KVM 8 |
|---|---|---|---|---|
| Japão JPY (/jp) | 1,019円 · 24,456円 · 1,879円 | 1,379円 · 33,096円 · 2,349円 | 2,039円 · 48,936円 · 4,539円 | 4,069円 · 97,656円 · 7,829円 |
| Coreia KRW (/kr) | ₩10,059 · ₩241,416 · ₩18,579 | ₩13,619 · ₩326,856 · ₩23,219 | ₩20,119 · ₩482,856 · ₩44,909 | ₩40,259 · ₩966,216 · ₩77,429 |
| /hk CNY (zh-CN) | ¥47.99 · ¥1,151.76 · ¥87.99 | ¥64.99 · ¥1,559.76 · ¥109.99 | ¥94.99 · ¥2,279.76 · ¥211.99 | ¥189.99 · ¥4,559.76 · ¥365.99 |
| Egito EGP (/eg, árabe) | E£319 · E£7,656 · E£529 | E£419 · E£10,056 · E£639 | E£589 · E£14,136 · E£1,279 | E£1,169 · E£28,056 · E£2,329 |
| Malásia RM (/my, inglês) | RM 29.99 · 719.76 · 49.99 | RM 38.99 · 935.76 · 59.99 | RM 54.99 · 1,319.76 · 118.99 | RM 108.99 · 2,615.76 · 217.99 |
n8n gerenciado:
| Mercado | APP 1 | APP 2 | APP 3 | APP 4 |
|---|---|---|---|---|
| Japão | 789円 · 18,936円 · 1,449円 | 1,129円 · 27,096円 · 1,919円 | 1,449円 · 34,776円 · 2,469円 | 1,679円 · 40,296円 · 2,899円 |
| Coreia | ₩6,609 · ₩158,616 · ₩13,229 | ₩9,259 · ₩222,216 · ₩17,199 | ₩13,229 · ₩317,496 · ₩21,169 | ₩15,869 · ₩380,856 · ₩25,139 |
| /hk CNY | ¥34.99 · ¥839.76 · ¥69.99 | ¥48.99 · ¥1,175.76 · ¥90.99 | ¥69.99 · ¥1,679.76 · ¥110.99 | ¥83.99 · ¥2,015.76 · ¥131.99 |
| Egito EGP | E£299 · E£7,176 · E£479 | E£389 · E£9,336 · E£649 | E£509 · E£12,216 · E£829 | E£589 · E£14,136 · E£1,009 |
Faixas: /kr e /hk com Black Friday e contagem; /jp sem faixa de campanha; /eg "الجمعة المباركة".

### Moeda por idioma (regra do Bruno: regional se achar; senão USD global)
| Idioma | Hostinger | Hetzner |
|---|---|---|
| pt | BRL (/br) | € (sem preço em real) |
| en | USD global (/vps-hosting) | € (página em euro) |
| es | EUR (/es); México em MXN numa frase opcional | € |
| fr, de, it | EUR (/fr, /de, /it) | € |
| ja | JPY (/jp) | € |
| ko | KRW (/kr) | € |
| zh-hans | CNY (/hk, em chinês simplificado) | € |
| zh-hant | USD global (não há site em chinês tradicional: /tw 404, /hk é zh-CN) | € |
| ar | EGP (/eg, único site em árabe achado; /ae 403, /sa 404) — decisão do Bruno: EGP ou USD | € |

## Carrinho do KVM 2, localizações e add-ons (29/11)
- "Escolha a localização do servidor": South America: Brasil (latência 26 ms daqui); North America: Estados Unidos; Europa: França, Reino Unido, Alemanha, Lituânia; Ásia: Índia, Indonésia, Malásia (lista com rolagem; podem existir mais abaixo).
- Add-on "Backups automáticos diários": R$ 32,99/mês (o plano já traz backup semanal grátis).
- Período padrão 24 meses; "Renova após 24 meses por R$ 77,99/mês a cada 24 meses".
- Pagamento na BR: Pix por QR Code confirmado na tela de pagamento em 10/11 (Fila, H7); o resto não relido hoje.

## Respostas do Bruno (29/11) e leituras finais
- Decisões: ar em USD global; o resultado do SONAR20 "vale pro mundo" (inválido no gerenciado, válido no VPS, em todo idioma); redigir agora com os preços de Black Friday e a data; ler o IVA e o cadastro da Hetzner.
- Hostinger /de/vps-server: "Preisangaben ohne Mehrwertsteuer" (preço sem IVA), como a Hetzner ("excl. VAT"): a comparação em euro é sem IVA nos dois lados.
- Cadastro da Hetzner (accounts.hetzner.com/signUp): a primeira tela pede só e-mail e senha; não criamos conta.
- docs.hetzner.com, "Payment Overview": cartão de crédito (VISA, Mastercard, AMEX, UnionPay), débito SEPA (só conta em euro), transferência bancária e PayPal (pagamento manual). "We do not offer all payment options in every country. Your user account lists the available payment methods." Moeda da conta: euro ou dólar, escolhida no cadastro e sem troca depois. Sem cripto. Cobrança retroativa: a fatura vem no mês seguinte ao uso; "You cannot pay in advance"; "We will never charge you more than the monthly price". Cloud sem taxa de setup. Cliente novo com fatura atrasada pode ter o servidor travado cedo.
- Carrinho do KVM 2, aba "Aplicativos" de "Selecione o SO, painel de controle ou aplicativo": entre os modelos estão "n8n", "n8n (queue mode)", "n8n (+100 workflows)", "n8n with AI Assistant", "OpenClaw", "Hermes Agent", "Paperclip", "Ollama", "PostgreSQL", "Docker e Traefik" (e Dify, Agent Zero, Home Assistant, Immich, Nextcloud, entre outros).
- Atenção para artigos no ar: o `openclaw-hostinger-gerenciado-ou-vps` (21/10) traz o SONAR20 entrando no gerenciado (R$ 19,99). No teste de hoje, na Black Friday, o SONAR20 foi recusado nos APP do n8n — e é o mesmo plano "Aplicativos gerenciados" do OpenClaw. Conferir no carrinho do OpenClaw gerenciado e corrigir a família se der o mesmo resultado.
- Conferido em seguida: OpenClaw gerenciado (/br/managed-openclaw → APP 1, 24 meses, R$ 647,76): SONAR20 "O cupom é inválido". Logo, a família `openclaw-hostinger-gerenciado-ou-vps` (e as que dizem que o SONAR20 entra no gerenciado) está desatualizada, ao menos durante a Black Friday.
