# Lote 05/12/2026: H23 (agente de IA no WhatsApp numa VPS da Hostinger), 11 idiomas

- **Capas:** 11 (1600 × 900, painel verde, logo da Hostinger, chamada por idioma, SONAR20), no modelo do lote H20/H21 (`../lote-20261129-h20-h21`). Ilustração: `fontes/h23-ilustracao-chatgpt.png`, gerada pelo ChatGPT em 05/12 (servidor na nuvem, balão verde sem telefone, robô; sem texto, logo nem pessoa), recorte [281, 0, 1098, 941]. O Bruno recusou a primeira versão (print da conversa: perde o sentido fora do PT) e escolheu esta entre 3 candidatas (`FOLHA-CANDIDATAS-CAPA.jpg`; as do Gemini em `fontes/gemini-candidata-*.png`). Logo da Hostinger oficial, posto pelo gerador. A ilustração oficial do WAHA na Hostinger foi descartada: repete o modelo da capa do n8n (H20).
- **Fluxo:** 11 desenhos nossos (HTML no Chromium headless), um por idioma, sem nome de contêiner, porta ou endereço.
- **Prints do corpo:** lista, card e cupom (prints do Bruno, 05/12) e o carrinho do KVM 2 com o SONAR20 (dossiê da Hostinger, 29/11). Códigos de outras lojas borrados (IMPERDIVEL30 no card, NATALPRIME20 no cupom); o link convertido nosso fica (Bruno, 05/12). Sem EXIF (o sharp não copia metadados; conferido).
- **Gerar:** `NODE_PATH=<node_modules do projeto> node renderizar.cjs` e `node folha.cjs`. Hashes em `resultados.json`.
- **Fora do git:** `fontes/` (prints crus do Bruno, com a barra de status e conversa fora do recorte) e `out/` (os finais entram em `public/images/reviews/hostinger/` depois do OK).
- **Decisões do Bruno (05/12):** ilustração 1 (ChatGPT); os três prints da conversa em todos os idiomas; o carrinho só no PT.
- **Estado:** folha final `FOLHA-H23.jpg` com as 11 capas novas; upload ao CDN depois do OK do Bruno a esta folha.
