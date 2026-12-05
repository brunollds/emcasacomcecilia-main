# Lote 05/12/2026: H23 (agente de IA no WhatsApp numa VPS da Hostinger), 11 idiomas

- **Capas:** 11 (1600 × 900, painel verde, logo da Hostinger, chamada por idioma, SONAR20), no modelo do lote H20/H21 (`../lote-20261129-h20-h21`). Foto: o print da conversa de teste do Bruno (`fontes/Screenshot_20261205_162048_WhatsApp.jpg`, recorte do cabeçalho até o item 3), a mesma em todos os idiomas; nenhuma capa da Hostinger usa essa foto. A ilustração oficial do WAHA na Hostinger foi descartada: é o mesmo modelo (baleia do Docker, escudo e brilho) da capa do n8n (H20).
- **Fluxo:** 11 desenhos nossos (HTML no Chromium headless), um por idioma, sem nome de contêiner, porta ou endereço.
- **Prints do corpo:** lista, card e cupom (prints do Bruno, 05/12) e o carrinho do KVM 2 com o SONAR20 (dossiê da Hostinger, 29/11). Códigos de outras lojas borrados (IMPERDIVEL30 no card, NATALPRIME20 no cupom); o link convertido nosso fica (Bruno, 05/12). Sem EXIF (o sharp não copia metadados; conferido).
- **Gerar:** `NODE_PATH=<node_modules do projeto> node renderizar.cjs` e `node folha.cjs`. Hashes em `resultados.json`.
- **Fora do git:** `fontes/` (prints crus do Bruno, com a barra de status e conversa fora do recorte) e `out/` (os finais entram em `public/images/reviews/hostinger/` depois do OK).
- **Estado:** folha `FOLHA-H23.jpg` aguardando a aprovação visual do Bruno; upload ao CDN só depois do OK.
