# Segunda Passada (`05/12/2026`): Natal na Vitrine, Tabela da `Speculoos`, Reclame Aqui `jun–nov` e Malha `DP1/DP2` — Dr. Peanut

Evidências brutas e hashes SHA-256 em `docs/Memoria de Artigos/memreview/05_Demanda/parceiros/dr-peanut/1-bruto/20261205-reforco/FONTE.md`.

---

## 1. Vitrine de Natal, Retirada do Card *Comprou, Ganhou* e *Assinatura Doctor* (`05/12/2026`)

- **Fim do *Doctor November* e entrada de Natal (`dr-peanut-natal-2026.json`)**:
  - Home (`drpeanut.com.br`) e Meta Ads (`~16` anúncios ativos) encerraram o *Doctor November* e passaram a exibir campanha de Natal (*"O Natal já tem sabor garantido! Leve 8 Pague 5 — Brindes: 1 alfajor + 1 wafer + 1 pasta"*, sabores sujeitos ao estoque, sem data de fim no slide -> reconferir em `12/12`).
  - **Remoção de `dr-peanut-comprou-ganhou-2026.json`**: o banner saiu da home e, no teste real de sacola (`05/12`), adicionar um pote avulso de `600 g` **não** concede mais 3 alfajores automaticamente; os 3 alfajores ficam restritos aos SKUs fechados `Combo Comprou, Ganhou` (`Avelã` e `Leite em Pó` `600 g` a `R$ 59,89`) em `/combos`. Corrigido também em `black-friday-dr-peanut.json`, onde o *Doctor November* passou ao passado sem transformar o artigo em guia de Natal.
  - **`dr-peanut-assinatura-doctor-2026.json`**: mantido com `href: "https://www.drpeanut.com.br/assinaturapro"` e `verifiedAt: "2026-12-05"` (`4%` / `8%` / `12%` / `20%` nas pastas de `250 g`).

---

## 2. Catálogo, Tabela da `Doctor Bar Speculoos` e Sacola VTEX (`05/12/2026`)

- **Preços estáveis**: pastas `250 g` (`R$ 25,89`, 8 sabores) e `600 g` (`R$ 59,89`, 11 sabores incluindo `Banoffee` e `Beijinho`), combos (`3x 250 g` `R$ 68,35`; `2x/3x/4x/5x 600 g` `R$ 110,20` / `R$ 158,11` / `R$ 203,63` / `R$ 252,42`), `Alfajor 35 g` (`R$ 12,99`), `Doctor Wafer 25 g` (`R$ 11,46`), `Doctor Bar 8x 62 g` (`R$ 122,03`) e `100% Whey Dr. Peanut 900 g` (`R$ 224,39`, 5 sabores).
- **Tabela nutricional da `Doctor Bar Speculoos` (`62 g`) publicada na 6ª imagem da galeria (`dr-peanut-doctor-bar-speculoos-tabela-0512.webp`)**:
  - `250 kcal`, `22 g` carboidratos, `0,9 g` açúcares totais, `0,1 g` açúcares adicionados, `12 g` polióis, `21 g` proteínas, `11 g` gorduras totais, `5,6 g` gorduras saturadas, `1,3 g` fibras e `95 mg` sódio (sem quadro de ingredientes/alérgicos nessa imagem). Atualizado em `snacks-dr-peanut-qual-escolher.json`, `barra-de-proteina-qual-escolher.json` e `black-friday-dr-peanut.json`.
- **Sacola VTEX (`CEP 01310-100`)**:
  - `6x Pasta Bueníssimo 250 g`: `R$ 155,34` → `R$ 139,80` (`-R$ 15,54`, `< R$ 149,90`) + `R$ 14,28` de frete = **`R$ 154,08`** (brinde `Kit 2 Doctor Wafer` mantido, `R$ 1,26` abaixo do pedido sem cupom), registrado em `cupom-dr-peanut-como-usar.json`.
  - Multicategoria (`5` itens): `R$ 178,58` → **`R$ 160,71`** (`-R$ 17,87`, frete `Grátis` e brinde mantido).

---

## 3. Reclame Aqui (`01/06 a 30/11/2026`) e Malha `DP1`/`DP2`

- **Reclame Aqui (`empresa/dr-peanut`)**:
  - `6 meses`: **`Boa 7,9/10`** (`47` rec, `91,5%` resp, `4` aguardando, `30` aval, `90%` sol, `66,7%` voltariam, nota `6,87`, `11d 6h`, avaliações verificadas `4,7/5` em `96` notas).
  - `12 meses`: **`Ótima 8,0/10`** (`175` rec, `97,7%` resp, `4` aguardando, `92` aval, `88%` sol, `65,2%` voltariam, nota `6,99`, `9d`).
  - `2025`: `Boa 7,1`; `2024`: `Boa 7,4`; `Geral`: `Boa 7,3` (`1.236` rec, `99,4%` resp, `81,3%` sol, `"Não recebi"` `33,9%`).
- **Malha interna**: `DP1` (`dr-peanut-ou-power-one`) e `DP2` (`dr-peanut-ou-growth`) ligados entre si e a partir de `dr-peanut-ou-la-ganexa` e `dr-peanut-e-boa` (corpo + `relatedArticles`, sem âncora `"cupom"`).
