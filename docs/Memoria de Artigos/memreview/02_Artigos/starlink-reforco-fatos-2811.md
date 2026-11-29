# Reforço Internacional Starlink — Cyber Monday, Busca Global e Evidências de 28/11/2026

Registro consolidado da rodada internacional do Programa de Demanda (`05_Demanda/PROGRAMA.md` §2.3 `v1.2`) executada em **28/11/2026** sobre o cluster de 11 idiomas da [[Starlink]].

- **Pasta bruta auditável (assentada no PR #1547):** `05_Demanda/parceiros/starlink/1-bruto/20261128-2125-cyber-monday/` (`FONTE.md`, `leituras.txt` e 8 capturas WebP sanitizadas).
- **Regra de afiliado respeitada integralmente:** nenhum link `starlink.com/?referral=...` foi aberto em navegador ou script; todas as telas de pedido usaram apenas marcos públicos sem dados pessoais.

---

## 1. Busca Orgânica e IA (GSC e Bing Webmaster Tools)

### 1.1 Google Search Console (`20/11/2026` a `26/11/2026`)
- **Total exato reconciliado nas 105 URLs ranqueadas (`step_68.json`):** **`183` cliques** e **`11.785` impressões** (`CTR` médio `1,6%`, posição média `7,4`), distribuídos em **99 países** (pico diário em `26/11`: `50` cliques e `4.277` impressões).
- **Soma exata por idioma (105 URLs, divergência zero contra o card do painel):**

| Idioma | Cliques | Impressões | Observação principal |
|---|---:|---:|---|
| `pt` | 61 | 4.557 | Maior volume absoluto (`starlink-fidelidade-como-cancelar` `21c / 935i` pos `5,1`; `black-friday-starlink` `15c / 1.370i` pos `7,0`; `/cupons/starlink` `14c / 457i` pos `5,4`) |
| `it` | 38 | 1.721 | `starlink-black-friday-offerta` em posição média `3,8` (`14c / 263i`) e `starlink-contratto-disdetta` (`7c / 427i`, pos `6,7`) |
| `ja` | 31 | 505 | `starlink-referral-ja` (`10c / 167i`, pos `5,1`) e `starlink-black-friday-ja` (`8c / 49i`, pos `6,1`) |
| `ko` | 29 | 310 | `starlink-cancel-ko` (`10c / 63i`, pos `4,5`) e `starlink-referral-ko` (`6c / 78i`, pos `8,7`) |
| `es` | 6 | 1.131 | Posições intermediárias em Espanha e América Latina |
| `zh-hant` | 5 | 118 | Buscas de usuários em mercados internacionais |
| `en` | 4 | 1.830 | `starlink-black-friday-deal` ainda em posição média `9,5` (disputa mais alta na SERP anglófona) |
| `de` | 4 | 1.009 | `starlink-black-friday-angebot` com `2c / 258i` |
| `fr` | 2 | 372 | Crescimento recente de indexação |
| `zh-hans` | 2 | 147 | Buscas em mercados internacionais |
| `ar` | 1 | 85 | Primeiras impressões em Omã, Catar e Golfo |
| **Total (105 URLs)** | **183** | **11.785** | **Reconciliação programática exata (`183 / 11.785`)** |

- **Nota metodológica (coordenação):** diferenças de CTR entre idiomas refletem **posição média na SERP, consulta e mercado** (ex.: `IT` na posição `3,8` contra `EN` na `9,5`), e não presença de percentual ou preço no título.
- **Consultas novas detectadas no GSC:** `"starlink mini vs mini x"` / `"diferença starlink mini e mini x"` somaram `27 + 18 = 45` impressões no Brasil na primeira semana pós-publicação da `SL8` e da `SL10`.

### 1.2 Bing Webmaster Tools (`30 dias` até `28/11/2026`)
- **Busca tradicional:** **`7` cliques** e **`82` impressões** (`CTR` `8,54%`, posição média `5,13`).
- **Citações de IA (Bing Copilot):** **`97` citações** distribuídas em **10 URLs de 6 idiomas** (`pt`, `en`, `es`, `fr`, `it`, `de`).
- **Gargalo de rastreamento identificado:** `Last crawl` de `black-friday-starlink` e `starlink-black-friday-deal` parado em **`20/11/2026`**. Após o deploy do PR `#1547`, acionar `IndexNow` e confirmar novo rastreamento no painel.

---

## 2. Campanha Oficial Black Friday → Cyber Monday (`28/11/2026`)

### 2.1 Regulamento global de 50% por 6 meses (`be9ce4fe-c3c1-d256-2d5f-52f2ab20ed15`)
- **Fonte canônica:** `https://starlink.com/br/support/article/be9ce4fe-c3c1-d256-2d5f-52f2ab20ed15` (*"Economia de 50% nos primeiros 6 meses"* / *"Save 50% for the first 6 months — Black Friday through Cyber Monday"*).
- **Janela oficial do regulamento:** de `27/11/2026 às 05:00 UTC` até **`01/12/2026 às 08:00 UTC`** (**`05:00` de Brasília** em `01/12`). *Nota:* o banner visual da home brasileira está configurado para encerrar às `23h59` de `30/11`, cerca de cinco horas antes do horário UTC do regulamento.
- **Mercados listados no regulamento de 6 meses:** Estados Unidos, Canadá, Austrália, Nova Zelândia, Reino Unido, Alemanha, Brasil, França, Itália, Espanha, México e Chile (em áreas e planos residenciais selecionados, somente para novos clientes; mudanças de plano, reativações e planos Roam não entram nessa promoção de mensalidade).
- **Exceção Ásia (`JP` e `KR`):** Japão (`https://starlink.com/jp`) e Coreia do Sul (`https://starlink.com/kr`) operam oferta local separada de **50% na mensalidade residencial e no kit até `30/11/2026`** (Japão fora do artigo `be9ce4fe`).

### 2.2 Cotações reais lidas nas telas de pedido em `28/11/2026` (por cidade e país)

> No Brasil e nos EUA, preços, impostos, disponibilidade de aluguel/compra e fidelidade variam por endereço. Todo valor publicado nos artigos deve sempre vir acompanhado da **cidade e do país** consultados.

| País / Endereço público consultado | Planos residenciais em oferta (primeiros 6 meses) | Preço cheio após o 6º mês | Kit / Entrada hoje | Fidelidade / Observações da tela |
|---|---|---|---|---|
| **Brasil — Alto Paraíso de Goiás (GO)** | `100 Mbps`: `R$ 94,50/mês`<br>`Residencial Max`: `R$ 124,50/mês` | `100 Mbps`: `R$ 189/mês`<br>`Max`: `R$ 249/mês` (antes de impostos locais) | `100 Mbps`: compra `Mini X` `R$ 299`<br>`Max`: compra `Mini X` `R$ 49` (+ instalação profissional gratuita agendável) | `100 Mbps` sem fidelidade; `Max` exige **12 meses de permanência** (multa proporcional de até `R$ 1.099`) |
| **Brasil — Av. Paulista, São Paulo (SP)** | `100 Mbps`: `R$ 103,95/mês`<br>`Residencial Max`: `R$ 136,95/mês` | `100 Mbps`: `R$ 207,90/mês`<br>`Max`: `R$ 273,90/mês` | Varia conforme elegibilidade do CEP (conferir tela antes de pagar) | Mostra a diferença tributária/regional frente a Goiás |
| **EUA — Carson City, Nevada (US)** | `100 Mbps`: `US$ 27,50/mês`<br>`200 Mbps`: `US$ 42,50/mês`<br>`Max`: `US$ 65,00/mês` | `US$ 55` / `US$ 85` / `US$ 130` | Aluguel `US$ 0` (`Starlink V5 + Router Mini` no `100 Mbps`) + `US$ 21,52` hoje (envio e taxas locais) | Sem contrato fixo; devolução obrigatória do kit alugado ao cancelar |
| **Reino Unido — Exeter (GB)** | `100 Mbps`: `£20/mês`<br>`200 Mbps`: `£30/mês`<br>`Max`: `£40/mês` | `£40` / `£60` / `£80` | Aluguel `£0` (`Mini Rental + Router Mini` no `100 Mbps`) + `£19` de envio hoje | Sem fidelidade; devolução do kit ao cancelar |
| **Espanha (Teruel) e França (Guéret)** | `100 Mbps`: `17,50 €/mês`<br>`200 Mbps`: `22,50 €/mês`<br>`Max`: `32,50 €/mês` | `35 €` / `45 €` / `65 €` | Aluguel `0 €` + `19 €` de envio hoje | Mesma janela de **6 meses** em `ES`, `FR`, `DE` e `IT` (`DE` e `IT` corrigidos de 3 para 6 meses no `#1547`) |
| **Japão (Tóquio) e Coreia (Seul)** | `JP` Home: `JP¥3,550/mês` (cheio `JP¥7,100`)<br>`KR` `100 Mbps`: `₩34,000` / `Max`: `₩46,500` | `JP¥7,100`<br>`₩68,000` / `₩93,000` | `JP`: aluguel `JP¥0` + envio `JP¥3,000`<br>`KR`: compra `Mini` `₩160,000` ou `Standard 4 X` `₩275,000` (+ envio/impostos) | Campanha local separada até `30/11/2026` |

### 2.3 A conta de desembolso até o 2º ciclo e em 12 meses (exemplo Alto Paraíso/GO no `Residencial Max`)
- **Kit + 1º mês:** `R$ 49,00 + R$ 124,50 = R$ 173,50` (antes de eventuais impostos estaduais).
- **Kit + 2 primeiros ciclos pagos (desembolso até destravar a indicação):** `R$ 49,00 + (2 × R$ 124,50) = R$ 298,00`, antes de o crédito de **`R$ 200`** entrar na fatura seguinte (ou via Stripe onde disponível, conforme `eee7e99e-a736-f16e-9506-c446dd70fb16`).
- **Conta completa dos 12 meses do contrato `Max` em Alto Paraíso/GO:**
  - Sem indicação: `R$ 49` (kit) + `6 × R$ 124,50` (`R$ 747`) + `6 × R$ 249,00` (`R$ 1.494`) = **`R$ 2.290,00`**.
  - Com o crédito de indicação (`- R$ 200` após 2 ciclos pagos): **`R$ 2.090,00`** no ano (equivalente a `R$ 174,17/mês` diluindo kit e mensalidades nos 12 meses).

### 2.4 Leitura preliminar dos planos Viagem / Roam em `28/11/2026` (insumo para `SL11`)
- **Brasil (`starlink.com/br/roam`):** `Viagem 100 GB` por `R$ 339/mês` e `Viagem Ilimitado` por `R$ 619/mês`, com antena `Mini X` por `R$ 299` (sem desconto de 50% na mensalidade do Roam).
- **EUA (`starlink.com/roam`):** `Roam 100 GB` por `US$ 55/mês` e `Roam Unlimited` por `US$ 175/mês`, com oferta temporária de Cyber Monday no `Mini Kit` por `US$ 99` (*não usar os `US$ 99` como âncora perene da `SL11`*).

---

## 3. Google Trends, Autocompletar (5 Idiomas) e Meta Ads (`28/11/2026`)

- **Google Trends (`90 dias`, âncora fixa `starlink mini`):**
  - **Brasil:** `starlink mini` (`61,70`) lidera com folga; no recorte de mobilidade, `starlink para carro` (`7,85`) + `starlink viagem` (`2,98`) somam demanda recorrente ano inteiro.
  - **Estados Unidos:** `starlink mini` (`54,11`), seguido de `starlink roam` (`6,68`) e `starlink mini router` (`3,77`), com `"starlink mini x"` em *Breakout*.
- **Autocompletar (PT, EN, ES, FR, IT):** presença consistente de buscas por uso móvel/veicular (`starlink viagem`, `starlink para carro`, `starlink roam`, `starlink camping`, `starlink camper`), diferença `mini vs mini x` e alcance do `mini router`.
- **Meta Ads Library (`@StarlinkBySpaceX`, Page ID `103443322472862`):** criativos ativos em `28/11` anunciando *"50% DE DESCONTO... Da Black Friday à Cyber Monday / A partir de R$ 94,00/mês"* no Brasil e *"$99 for the Mini Kit"* + *"50% off Starlink Residential"* nos EUA.

---

## 4. Encaminhamento Aprovado pela Coordenação (`28/11/2026`)

1. **PR 1 ([#1547](https://github.com/brunollds/emcasacomcecilia-main/pull/1547)):** atualização urgente apenas dos 11 JSONs da `SL2` (`starlink-black-friday`) + `1-bruto/`, com `title`, `seoTitle`, `description` e `metaDescription` limpos (sem percentuais, preços ou datas de fim, evitando nova edição dentro da trava de 30 dias após `01/12`), contas de 2 ciclos e 12 meses no corpo e link para a `SL10` no mesmo idioma.
2. **PR 2 (este ramo):**
   - `SL8` (`starlink-mini-ou-padrao`, 11 idiomas): FAQ e nota técnica sobre `Mini` vs. `Mini X` estritamente pelo que mostram a tela de pedido (`Mini X` em BR/PT/MY, `Starlink V5` nos EUA) e a etiqueta física da nossa unidade (`UTA-231`, Anatel `01537-25-13890`, doc regulatório `EU_DOC_UTA-231_R04.pdf`), sem extrapolar; substituição do aviso `"sem teste nosso"` pelo achado real e delimitado da `SL10` com o Mini Roteador.
   - Malha interna (`relatedArticles`): inclusão da `SL10` nas outras 7 famílias (`77` JSONs) sem alterar `updatedAt`.
   - Briefing **`SL11`** ([[starlink-viagem-roam-planos-como-funciona]], 11 idiomas) aberto; **`SL12`** (`Mini Roteador`) adiada na seção 2 da [[Fila-de-Pautas]] até a instalação definitiva da `SL7` (`10/12`); **`SL13`** (`Starlink ou fibra`) mantida na reserva; passada única pós-Cyber Monday agendada para **`01/12 e 02/12`** na seção 4 da Fila.
