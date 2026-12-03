# Guia de Deploy — emcasacomcecilia.com

> **Estado operacional desde 13/08/2026:** não existe workflow de deploy executável neste
> repositório. `hostinger-wire-probe.yml` aceita somente `CAPTURE_ONLY`, usa o environment
> `production-observe` e não contém build, archive ou dispatch. O antigo fluxo SSH foi movido para
> `docs/deploy-ssh-inactive.yml`, fora de `.github/workflows/`, porque operava no diretório inativo
> `domains/.../nodejs`. Deploy temporário é somente pelo mecanismo gerenciado da Hostinger, com
> decisão e execução supervisionadas pelo Bruno, até a aprovação do G1.
>
> **Postura de recuperação confirmada em 11/08/2026:** o wire gerenciado não oferece rollback
> documentado nem retém outro `hbuild` executável no host. O histórico da API preserva registros
> de build, não uma operação de reativação. Existe um pacote standalone legado íntegro de
> `4a6eae0` em `releases/`, mas restaurá-lo seria uma contingência SSH manual ainda não ensaiada,
> não rollback do fluxo gerenciado. Não reintroduzir dispatch no probe supondo volta automática.

**Fluxo SSH legado (desde 16/07/2026; não executável)** — o arquivo `docs/deploy-ssh-inactive.yml`
builda no runner (Linux, node 20, mesmo SO/glibc do host), monta o standalone e entrega por
`scp`+`ssh` na porta 65002 (conexão direta ao host, **fora do Cloudflare**), com swap atômico,
purge de CDN, health-check rico e auto-rollback. Provado no apex em 16/07 (runs 29471822605/29519794282).

O mecanismo gerenciado da Hostinger e o fluxo operacional atual. As instrucoes SSH
historicas abaixo nao sao alternativa autorizada nem rollback automatico.

### Biblioteca de mídia editorial

O [Guia de mídia editorial](GUIA-MIDIA-EDITORIAL.md) é complementar a este runbook: o upload de
objetos em `cdn.emcasacomcecilia.com` ocorre separado do deploy do site e exige manifesto, URLs
imutáveis e GET de integridade antes de qualquer referência. Não alterar o deploy Node, não usar
`export-ignore` massivo e não tratar a allowlist como prova de CDN concluída; `media` permanece a
superfície de mídia existente do VPS coletor.

**Fase 5 publicada em 07/09/2026 (`132571e`):** 304 referencias de imagens/videos usam mapa
exato na entrega; os originais continuam no Git e no disco, mas a allowlist
explicita de `export-ignore` os retira do source archive. Bruno autorizou essa
excecao antes do backup nativo; Claude nao dispensou o gate. Recuperacao local
dos 304 originais pelo Git foi testada. Backup/restore nativo permanece pendente.
O archive atestado desse release ficou em 4.778.762 bytes e a compatibilidade
legada foi validada em producao. Isso nao autoriza apagar originais.
Para novas midias, staging externo e opcional: inventario, upload FTPS, verificacao
HTTPS e `node scripts/media/retain-original.mjs --staging-root ABS --asset public/images/... --write`
retêm os bytes exatos no caminho canonico de `public/`. Se a copia ja estiver em
`public/`, o uploader pode rodar sem `--staging-root`. `staged: true` permanece
como proveniencia mesmo depois da retencao. Versionar o original junto com
manifesto/mapa e regras exatas; nao tratar `staged` como ausencia do arquivo.
Antes de preparar um release com essas referencias, executar tambem:

```powershell
npx tsx scripts/media/test-delivery-integration.ts
node scripts/media/phase5-export.mjs --write
node scripts/media/phase5-export.mjs --check
```

Depois do build, conferir `node scripts/media/test-review-delivery-html.mjs` e
o artigo afetado no navegador. Depois do deploy, verificar midias pela pagina
publica, sitemap e llms antes do IndexNow. A allowlist agora cresce sem contagens
fixas: --write valida as identidades anteriores e cada adicao; --check exige lista
exata atualizada. Rodar ambos antes do commit, nunca dentro de um release ja limpo.
Nao ampliar exclusoes por diretorio nem apagar originais legados. `phase5-export`
exige original local para todos os assets mapeados; antes do commit, fazer staging
por caminhos explicitos do original, manifesto/mapa, allowlist e metadados. O
`deploy:prepare` tambem verifica o conteudo extraido do SHA alvo e exige que cada
blob Git do target SHA corresponda a bytes/hash do manifesto; blob ausente ou
divergente bloqueia. Arquivo mapeado incluido no archive ou prova CDN incoerente
tambem impede gerar o pacote. Limites 47/49 MB e mecanismo gerenciado
permanecem os mesmos; bytes novos sem mapeamento tambem reprovam. A excecao de
arquivos legados fica em scripts/media/legacy-archive-media.json (paths/hashes
anteriores a este fluxo), e nao deve ser ampliada para novas midias.
Ver `plans/2026-09-07-cdn-phase5-authorization.md` para
a decisao historica sobre os originais legados e o backup nativo ainda pendente.

## ⚠️ Regras absolutas

1. **NUNCA subir um build feito no Windows.** A causa raiz do velho "scp corrompe o servidor" era o
   `sharp` (binário nativo) compilado pra plataforma errada. O CI builda em `ubuntu-22.04` (x64,
   glibc compatível com o host 2.34 — o workflow **verifica** isso por `objdump`). Build local
   Windows + scp manual continua PROIBIDO.
2. **Usar somente o build gerenciado comprovado da Hostinger**, com source archive, identidade e attestation.
   Não usar SSH/swap no diretório inativo nem presumir que um simples restart publica conteúdo novo.
3. **Um deploy por vez.** Os workflows compartilham o lock `emcasa-production`, com
   `cancel-in-progress: false`; não dispare dois. Restart manual descontrolado ainda empilha
   `next-server` → 503 (ver Recuperação de 503).
4. **Nenhum deploy em produção sem decisão explícita do Bruno** (domínio apex).

---

## Como deployar

### Deploy temporário — mecanismo gerenciado supervisionado

Não há comando de GitHub Actions autorizado para deploy. O operador usa o mecanismo gerenciado da
Hostinger de forma supervisionada e registra SHA, `deploy_uuid`, build UUID, estado terminal e
attestation pública. O G1 futuro só poderá declarar sucesso quando exigir simultaneamente:

1. build Hostinger em estado `completed`;
2. `/api/release` com SHA e UUID exatos;
3. `/_next/static/<sha>/_buildManifest.js` acessível.

Todo PR roda o Gate 1 (`.github/workflows/gate1-standalone.yml`), e desde 06/10/2026 o job
`Build and inspect Linux standalone` é check obrigatório para o merge no `main`. Admin ainda pode
dar push direto no `main`; o GitHub registra o bypass.

O Gate 1 mede cedo uma reconstrução da árvore commitada, avisa a partir de
**47.000.000 bytes** e falha a partir de **49.000.000 bytes**. O teto documentado do provider
continua em 50 MB; a guarda interna preserva 1 MB de margem.
Como ele não usa o mesmo empacotamento de `deploy:prepare`, os tamanhos são estimativas preventivas e
não são comparáveis byte a byte. A guarda autoritativa roda no **archive final exato**, depois de
inserir sua identidade e imediatamente antes do upload. O `deploy:prepare` imprime também
`ARCHIVE_SHA256`; antes do POST, o operador deve recalcular o SHA-256 do caminho informado e exigir
igualdade byte a byte. Divergência aborta o upload. Em resposta ambígua ao POST, o G1 deve
paginar o inventário do provider e reconciliar por `archive_name` exato antes de qualquer repetição;
zero ou múltiplas correspondências permanecem fail-loud.

No Windows, recalcular sem copiar o arquivo:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath '<ARCHIVE_PATH>'
```

Comparar o campo `Hash` com `ARCHIVE_SHA256` sem diferenciar maiúsculas de minúsculas. Evidência
local de 14/08/2026: para `target_sha=66b16adce4870d637add80a0beee4a98336832f9`, a função produziu
40.970.013 bytes e `d067c5a0ad919fcfbf9ec6447d5b91f3471cd51199aa8b3a6a3d83b86963ab2f`;
`Get-FileHash` independente devolveu o mesmo digest. Foi prova local descartável, sem upload.
O digest identifica o pacote produzido naquela execução, não o commit: reempacotar o mesmo SHA pode
produzir bytes diferentes conforme a implementação de `tar` e o ambiente. Comparar sempre com o
`ARCHIVE_SHA256` da execução que gerou o arquivo enviado, nunca com uma nova execução do preparo.

Estado terminal do provider não basta. Declarar o release saudável exige também série pública estável,
smoke de conteúdo e inventário de todos os workers via `CAPTURE_ONLY`. O marco da medição é a
convergência desses sinais, não o dispatch.

O único pacote autorizado para o MCP é o produzido por:

```bash
npm run deploy:prepare
```

O preflight atualiza `origin/main` e bloqueia antes do build quando a branch não é `main`, quando
`HEAD != origin/main` ou quando existe qualquer mudança local que ficaria fora do archive. Ele também
mostra o delta completo entre o SHA atestado em produção e o candidato, incorpora
`release-meta.json` e aplica a mesma política de 47/49 MB sobre o archive final exato. Não substituir erro por
aviso e não montar pacote manualmente.

Rodar o `deploy:prepare` num clone limpo da `main` e pelo PowerShell: é o caminho oficial do
archive de produção. O PowerShell usa o `tar.exe` do Windows (bsdtar), e a Hostinger só recebeu
archives dele. No Git Bash vem antes no `PATH` o GNU tar do Git, que empacota o mesmo conteúdo em
outro formato, com outros modos e outro dono. Por isso o `deploy:prepare` confere o `tar` antes do
fetch e do build: se não for o bsdtar, para com `DEPLOY BLOQUEADO`, e o passo 1 mostra a versão
usada. O Git Bash serve para rodar os testes, como o `npm run test:deploy-guard`: o script passa ao
`tar` só o nome do archive e roda no diretório dele, porque o GNU tar lê um `-f` com `C:\...` como
`host:caminho` (`Cannot connect to C: resolve failed`).

**Compilador: Webpack.** O script `build` usa `next build --webpack` desde `7097f8a` (29/09/2026).
Duas tentativas de build na Hostinger terminaram em panic do Turbopack ao processar `globals.css`
(`Failed to write app endpoint /sitemap/route`) no `05d9cc7`, que só mudava o JSON de cupons; com
o mesmo conteúdo e `--webpack` (`7097f8a`) o build passou. O build gerenciado
só roda o script `build` (a Hostinger resolve `build_script: build` sozinha), então não existe
comando separado para ela: local e remoto usam o mesmo compilador, e o build testado aqui é o que vai
ao ar. Na véspera o Turbopack tinha passado na Hostinger (`374dfac`), então a falha é intermitente e
sem causa conhecida. Não voltar ao Turbopack sem investigar o panic: não há build remoto de teste,
todo build da Hostinger publica em produção.

Depois que o MCP informar `completed`, registrar o build UUID e verificar as três identidades:

```bash
npm run deploy:finish -- \
  --target-sha <SHA_COMPLETO> \
  --deploy-uuid <DEPLOY_UUID> \
  --build-uuid <BUILD_UUID_HOSTINGER>
```

O `finish` valida attestation, manifesto estático, rotas essenciais e todos os workers sob
`hbuilds/versions/<build_uuid>/nodejs`. A captura auditável via `CAPTURE_ONLY` continua obrigatória.

### Passo a passo (desde 21/10/2026)

O que funcionou nos deploys de outubro, na ordem. Cada passo depende do anterior.

1. **Antes:** ler o `/api/release` (SHA no ar) e listar `git log <sha no ar>..origin/main`, para saber
   tudo o que entra, inclusive merges de outras sessões. Conferir em
   `gh run list --workflow hostinger-wire-probe.yml` que nenhuma captura antiga está em `waiting`
   (a fila `emcasa-production` segura a nova).
2. **Clone limpo, em caminho curto:** fora do repositório, em
   `C:\Users\Bruno\Downloads\Emcasacomcecilia\d<sha>`, com
   `git -c core.longpaths=true clone -c core.longpaths=true --reference <.git do repo principal> --dissociate <url>`
   e `npm ci`. Caminho longo (o scratchpad, por exemplo) falha com `Filename too long` no clone ou no
   `assertGitMediaRecovery` do preparo. A referência tem de ser o `.git` do checkout principal: um
   worktree dá `linked checkout is not supported yet`.
3. **Preparo no PowerShell:** `$env:PATH = "$env:SystemRoot\System32;$env:PATH"` antes de
   `npm run deploy:prepare`, porque às vezes o GNU tar do Git vem antes no `PATH` e o preparo para.
   Guardar o log (`Tee-Object`) e conferir a linha `tar: bsdtar`. Recalcular o hash com
   `Get-FileHash` e exigir igualdade com o `ARCHIVE_SHA256`.
4. **Envio:** a operação `hosting_deploy` do MCP da Hostinger, com `domain: emcasacomcecilia.com`,
   `path` (o archive), `type: nodejs`, `nodeVersion: 20`, `appType: next`,
   `rootDirectory: emcasacomcecilia`, `outputDirectory: .next`, `buildScript: build` e
   `packageManager: npm`. A antiga `hosting_deploy-js-application` passou a mandar o build sem as
   configurações salvas e falha em 0,3 s com `package.json file not found`. Se a resposta for
   `Invalid upload credentials received from API`, repetir a mesma chamada uma vez. Guardar o
   `buildUuid`.
5. **Espera:** `hosting_get-deployment` com o domínio, até `completed` ou `failed`; o build falho volta
   com o log. O build leva de 2 a 4 minutos. Uma espera em segundo plano no `/api/release` (um `curl`
   a cada 15 s, com prazo) avisa quando o SHA novo entra.
6. **`deploy:finish`:** `npm run deploy:finish -- --target-sha … --deploy-uuid … --build-uuid …`,
   a partir do clone. De 1 a 4 workers é normal.
7. **Smoke:** as páginas que mudaram, conferidas contra os dados do PR (título, imagem do CDN, trechos
   novos), mais sitemap e llms. Imagem do corpo do artigo sai pelo `/_next/image` com a URL do CDN
   codificada: procurar pelo nome do arquivo, não pela URL inteira.
   - **Sitemap:** todo artigo publicado do deploy aparece no `/sitemap.xml`, em qualquer idioma.
   - **`/llms.txt`:** o arquivo sai do build (`src/app/(pt)/llms.txt/route.ts`); não há nada para
     editar à mão. A seção "Reviews e guias recentes" traz os 20 artigos PT listados mais novos, na
     ordem da vitrine: data e, no mesmo dia, o id maior. Artigo PT novo entra no topo; artigos
     ocultos não entram. Cada um dos 9 outros idiomas tem a sua seção ("Artigos recentes em …"),
     com os 10 mais novos dele: a versão nova de uma família entra no topo da seção do idioma. Conferir com `cache-control: no-cache`.
     Se um artigo PT novo faltar, olhar primeiro o dado (`draft`, `hideFromListings`,
     `publishedAtISO`): o `test:build-output` já barra a lista fora dessa ordem. A regra completa fica na seção 8 do
     `docs/MANUTENCAO-MENSAL.md`.
8. **IndexNow:** com artigo novo ou alterado, a lista leva também o `/sitemap.xml` e o `/llms.txt`,
   que mudam junto. Cada URL com 200 antes, a lista num arquivo novo do scratchpad, contada, primeiro
   `npm run indexnow:submit -- --dry-run <URLs>` e depois o envio. No máximo 50 URLs por vez: no
   Windows, linha de comando longa falha sem enviar nada.
9. **Captura:** `gh workflow run hostinger-wire-probe.yml --repo brunollds/emcasacomcecilia-main --ref main -f confirm=CAPTURE_ONLY`,
   e avisar o Bruno para aprovar em `production-observe`.
10. **Limpeza:** apagar o clone e o archive. No clone, a única mudança esperada é o fim de linha do
    `src/lib/generated/content-index.ts`.

**Teste da cadeia do `build` não lê `public/images` do disco.** O archive de produção só leva `about`, `authors` e
`logos` de `public/images`; as imagens de artigo e de loja saem pelo CDN. Em 12/11/2026 o build do `e563b067` falhou
em 49 s, sem publicar nada, porque o `test:coupon-offer-modes` conferia com `existsSync` o print do carrinho de uma
loja (corrigido no #926: a trava aceita a imagem do `src/lib/generated/media-delivery-map.json`). O build local, o
`deploy:prepare` e o Gate 1 passam nesse caso, porque rodam no checkout completo. Para provar antes do envio uma
mudança em teste que roda no build: `git archive HEAD | tar -x -C <pasta de nome curto>`, uma junção do
`node_modules` nela e `npm run build` ali.

Falhas passageiras conhecidas: o `next/font` antigo (antes das fontes locais) e um HTTP 500 da API da
Hostinger na captura. Nos dois casos, repetir resolveu.

### Inspeção somente leitura

O environment `production-observe` exige aprovação de `brunollds`, não permite bypass administrativo e
aceita somente a branch `main`. Ele precisa continuar protegido antes de qualquer execução.
Como `prevent_self_review=false`, o único operador pode aprovar o próprio dispatch. Esse controle é um gate
de ação deliberada e auditável, não segregação de funções nem aprovação independente por segunda pessoa.

```bash
gh workflow run hostinger-wire-probe.yml \
  --repo brunollds/emcasacomcecilia-main --ref main \
  -f confirm=CAPTURE_ONLY
```

### Central editorial — deploy temporariamente suspenso

Publicar reviews pela central (`https://central.emcasacomcecilia.com/reviews`) → eles ficam
"publicado (aguardando deploy)". Não usar o botão **"Deployar agora"** enquanto ele apontar para
o workflow SSH suspenso. O deploy temporário exige operação supervisionada diretamente pelo mecanismo
gerenciado da Hostinger; este guia não fornece comando automatizado enquanto o G1 estiver bloqueado.

### Fluxo SSH legado — suspenso

Não existe comando executável. O YAML histórico está em `docs/deploy-ssh-inactive.yml` somente para auditoria.

### O que o workflow SSH legado fazia (na ordem)

1. `npm ci` + `npm run build` (gera o índice de conteúdo + `next build` com `output: 'standalone'`)
2. Monta o pacote (standalone + `.next/static` + `public/` + `.env.production`) e **valida**:
   server.js, BUILD_ID, sharp-linux-x64/libvips presentes, glibc ≤ 2.34 (objdump)
3. scp do tar pra `~/domains/emcasacomcecilia.com/releases/<sha>.tar.gz` → extrai em staging → valida
4. Backup: `stat` do dir atual + cópia do `.htaccess` em `~/domains/.../backups/`
5. **Mata os `next-server` do emcasa** (cwd estritamente igual ao app dir — nunca toca `api.`/`damie.`),
   fail-closed (aborta se sobrar worker)
6. **Swap atômico**: `mv nodejs → nodejs.prev-<sha>` + `mv staging → nodejs` + `touch tmp/restart.txt`
   (recovery embutido: se o swap/restart falhar, restaura o anterior sozinho)
7. **Purge do CDN** (`DELETE /cache/clear` na API da Hostinger)
8. **Health-check**: 200 + attestation dinâmica do SHA novo (até 420s, sem depender de HTML retido na CDN) →
   `_buildManifest.js` 200 → `/_next/image` 200 (prova o sharp) → rotas `/receitas /reviews /sobre
   /contato /sitemap.xml /llms.txt` 200 → vídeos (warning se não populados) → após 5 min, workers ≤ 6
9. Falhou depois do swap? **auto-rollback** restaura `nodejs.prev-<sha>` e espera o 200 voltar
10. Sucesso: poda backups antigos (retém os 3 últimos `nodejs.prev-*`/`nodejs.bad-*`/archives)

### Depois do deploy: IndexNow (manual)

```bash
# URLs COMPLETAS (path com "/" é mutilado pelo MSYS no Git-Bash)
npm run indexnow:submit -- \
  https://emcasacomcecilia.com/ \
  https://emcasacomcecilia.com/sitemap.xml \
  https://emcasacomcecilia.com/llms.txt \
  https://emcasacomcecilia.com/<paginas-que-mudaram>
```

Para conferir a lista antes de enviar, ponha `--dry-run` logo depois do `--`: o script mostra
`host`, `keyLocation` e `urlList` e não chama o IndexNow. O script para sem enviar nada quando
recebe:

- argumento que comece com `-`, fora o `--dry-run`;
- caminho que o Git Bash já converteu em caminho do Windows (`/sitemap.xml` chega como
  `C:/Program Files/Git/sitemap.xml`);
- URL que não seja `https://emcasacomcecilia.com/...`, como as de `www.`, `cdn.` ou `http://`.

Com `--since <ref>` (por exemplo o commit do deploy anterior), o script monta a lista pelo `git diff`:
artigos e receitas alterados, a página de cupom das lojas citadas e, quando o `src/lib/couponsData.ts`
muda, o `/cupons` e o `/cupons/<slug>` de cada loja ativa cujo objeto mudou ou entrou. Mudança fora dos
objetos (tipos, funções) leva só o `/cupons`. As páginas de loja dos outros idiomas (`/<locale>/coupons/<slug>`)
e o hub do idioma entram quando muda o texto em `src/lib/couponTranslations.ts`, o cupom em PT da loja ou, na
YesStyle, o `data/coupons/yesstyle.json` ou o `yesstyleCopy.ts`.

---

## Secrets do repo GitHub (Settings → Secrets → Actions)

| Secret | O quê |
|---|---|
| `HOSTINGER_SSH_KEY` | chave privada dedicada de CI (a `damie-ci-deploy`; pubkey autorizada no host via hPanel) |
| `HOSTINGER_KNOWN_HOSTS` | host key pinada de `[46.202.145.2]:65002` (`ssh-keyscan`) |
| `HOSTINGER_API_TOKEN` | token da API da Hostinger (purge de cache) |

**Como setar sem corromper** (lições de 16/07): pubkey no host **via hPanel → Acesso SSH → importar**
(o pipe `Get-Content \| ssh "cat>>"` do PowerShell injeta CRLF e corrompe); secrets **via
`gh secret set NOME --repo ... < arquivo`** no Git Bash (clipboard do Windows corrompe a private key
→ `error in libcrypto` no runner).

## Variáveis de ambiente do APP — vivem no PAINEL (não em arquivo)

Inalterado desde 10/07: os segredos do runtime moram no hPanel (`Site → Variáveis de ambiente`),
injetados no boot — **sobrevivem ao deploy** (o swap do `nodejs/` não os toca).

| Variável | Finalidade |
|----------|-----------|
| `NODE_OPTIONS` = `--v8-pool-size=1` | **Obrigatória** — sem ela, falha de thread → 503 |
| `RESEND_API_KEY` | formulário de contato |
| `YOUTUBE_API_KEY` / `YOUTUBE_CHANNEL_ID` | vídeos da home |
| `PREVIEW_TOKEN` | rota /api/preview (central) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` = `G-LDLH63KJMP` | GA4 (também baked em build via `.env.production`) |

> Backup dos valores: `~/.config/emcasa/production.env` na máquina do Bruno (fora do repo).

## Editar conteúdo

Fonte da verdade: `content/{receitas,reviews}/<slug>.json` + `_manifest.json` (posição = ordem nas
listagens). O índice `src/lib/generated/content-index.ts` é regenerado em todo build. Gates antes de
commitar conteúdo manual:

```bash
npm run build            # sem erro (248+ páginas)
npm run validate:content # 0 inconsistências (warnings não-críticos ok)
```

Nunca `git add -A`. **O CI deploya a `main`** — conteúdo tem que estar commitado E pushado.

---

## Rollback

> Esta seção descreve **somente o fluxo SSH legado**, hoje suspenso. Ela não se aplica ao wire
> gerenciado de `hostinger-wire-probe.yml`. Nesse wire, uma falha após o dispatch não aciona
> rollback automático e a API documentada não expõe promoção ou reativação de build anterior.

O workflow já faz auto-rollback quando o health-check reprova. Rollback MANUAL (ex.: problema
percebido depois do run verde) — < 2 min:

```bash
ssh -i ~/.ssh/id_ed25519 -p 65002 u150185510@46.202.145.2 '
ROOT=/home/u150185510/domains/emcasacomcecilia.com
ls -d $ROOT/nodejs.prev-*            # escolher o <sha> anterior
# matar os workers do emcasa (igualdade estrita de cwd) e trocar:
for pid in $(pgrep -u u150185510 -f next-server); do
  [ "$(readlink /proc/$pid/cwd 2>/dev/null)" = "$ROOT/nodejs" ] && kill $pid; done
sleep 3
mv $ROOT/nodejs $ROOT/nodejs.bad-manual && mv $ROOT/nodejs.prev-<sha> $ROOT/nodejs
mkdir -p $ROOT/nodejs/tmp && touch $ROOT/nodejs/tmp/restart.txt'
```

## Recuperação de 503 (processos `next-server` empilhados)

Sintoma: página 503 do LiteSpeed. Causa: restarts repetidos empilharam `next-server`. (O deploy CI
mata os antigos antes do swap, então isso ficou raro.) Correção cirúrgica — **exige aprovação do
Bruno** (kill em host de produção compartilhado):

```bash
ssh -i ~/.ssh/id_ed25519 -p 65002 u150185510@46.202.145.2 '
TARGET="/home/u150185510/domains/emcasacomcecilia.com/nodejs"
for pid in $(pgrep -u u150185510 -f "next-server"); do
  cwd=$(readlink /proc/$pid/cwd 2>/dev/null)
  [ "$cwd" = "$TARGET" ] && kill "$pid"
done
sleep 3
for pid in $(pgrep -u u150185510 -f "next-server"); do
  cwd=$(readlink /proc/$pid/cwd 2>/dev/null)
  [ "$cwd" = "$TARGET" ] && kill -9 "$pid"
done
touch "$TARGET/tmp/restart.txt"'
```

> **Igualdade estrita de `cwd`** — nunca casa com `api.emcasacomcecilia.com` nem
> `damie.emcasacomcecilia.com`. Pool saudável ≈ 1-4 workers.

## Acesso SSH

| Campo | Valor |
|-------|-------|
| Host / porta / usuário | `46.202.145.2` / `65002` / `u150185510` |
| Chave (Bruno) | `~/.ssh/id_ed25519` · CI usa `damie-ci-deploy` |
| App dir | `~/domains/emcasacomcecilia.com/nodejs/` |
| Releases/backups | `~/domains/emcasacomcecilia.com/{releases,backups,nodejs.prev-*}` |
| Logs | `tail -f ~/domains/emcasacomcecilia.com/nodejs/console.log` (e `stderr.log`) |

---

## Troubleshooting

**Run vermelho no passo "Assemble/validate"** → nada tocou produção (fail-closed no runner). Ler o
log do step; ex. histórico: asserção de runner-path era falso-positivo (removida — o standalone
embute o cwd de build em `outputFileTracingRoot`, inócuo em runtime).

**Run vermelho DEPOIS do swap** → o auto-rollback restaurou o release anterior (conferir site 200).
Ver o step que falhou; o site fica no build anterior até novo deploy.

**Site 503 pós-deploy** → cold start (~185s) é esperado; o health-check espera até 420s. Persistiu:
(a) `NODE_OPTIONS=--v8-pool-size=1` no painel? (b) Recuperação de 503.

**"Últimos vídeos" sem thumbnails** → `YOUTUBE_API_KEY` ausente/sem quota (o health-check só avisa,
não derruba o deploy).

**Site sem CSS/JS (BUILD_ID mismatch)** → redeploy limpo via CI. Nunca corrigir com scp parcial.

**Usuários vendo versão antiga** → o workflow purga o CDN; HTML tem `s-maxage=300` — até 5 min de
stale é normal. A attestation do deploy não depende desse cache. Persistiu: purge manual no hPanel
(Performance → Clear Cache).

**Dispatch falha com 403** → o token usado (central: `EMCASA_GIT_TOKEN`) precisa de
**Actions: read and write** no repo, além de Contents.

---

## Mecanismo gerenciado — notas de referência

Desde 13/08/2026 este é o único fluxo de deploy, descrito passo a passo em "Deploy temporário —
mecanismo gerenciado supervisionado", no começo deste guia. Antes ele era o fallback do deploy por
CI, hoje suspenso, e as pegadinhas daquela época estão no histórico do git deste guia (versão de
15/07). Pontos que continuam valendo: `state: completed` não é validação suficiente; painel = node 18
(não usar); env vive no painel.

### Retenção e recuperação do wire gerenciado

A captura somente leitura do run `31517447965` inventariou os dois lados sem alterar produção:

- a API devolveu os **70/70 registros históricos de build**, em duas páginas;
- o host manteve **um único `hbuild` executável**, o atualmente servido;
- a API pública documenta listar/criar builds, ler logs e reiniciar o servidor, mas não documenta
  endpoint para promover, reativar ou restaurar um build histórico;
- `~/domains/emcasacomcecilia.com/releases/` ainda contém cinco pacotes standalone do fluxo SSH,
  inclusive `4a6eae05bf016ade01743c365d4fa10ba18d1652.tar.gz`.

O pacote de `4a6eae0` passou em `gzip -t`, contém `server.js`, `.next/BUILD_ID` e
`release-meta.json`, e tem SHA-256
`d0e8131d49c00e4a3e4580b19e6f8f0ce44c36f2812f42619d6a368d242df1c1`.
Isso prova integridade e presença dos arquivos essenciais; **não prova restaurabilidade**. O pacote
é um standalone grande do fluxo SSH, não um source archive compatível com o build gerenciado, e o
procedimento de restaurá-lo sobre o runtime atual nunca foi testado.

Classificação operacional:

1. **Rollback gerenciado:** indisponível pela interface documentada.
2. **Recuperação por novo dispatch:** disponível, mas segue somente para frente.
3. **Contingência SSH com `4a6eae0`:** material existe e está íntegro; execução e verificação ainda
   precisam de runbook próprio e autorização explícita de produção.

Até esse runbook ser provado fora de uma emergência, tratar qualquer deploy gerenciado como uma mudança
sem rollback operacional garantido. Histórico de build não deve ser chamado de backup, e pacote
íntegro não deve ser chamado de rollback pronto.

### Primeiro release atestado pelo wire

O run `31520415657` falhou antes do dispatch porque o source archive tinha `50.220.575` bytes.
O commit `c41e914` adicionou `export-ignore` para documentação, workflows e o
`content-index.ts` regenerável; nenhum arquivo de runtime ou mídia foi removido. O archive efetivo
do run seguinte ficou em `49.784.149` bytes.

O run `31521080009` concluiu em 11/08/2026:

- SHA: `c41e914c78a01e4671adb3fe19c9effc7265a50e`;
- deploy UUID: `4a8b7437-3a7d-4354-a6ee-7e715d87e105`;
- build UUID Hostinger: `019ff203-a971-703e-8b82-e431332a4975`;
- estados observados: `pending → running → completed`;
- primeiro SHA/UUID novo observado publicamente: `15:11:04 BRT`;
- workflow verde: `15:11:13 BRT`.

O `CAPTURE_ONLY` pós-deploy `31521484469` registrou dois workers, ambos no mesmo hbuild e com
`BUILD_ID=c41e914...`; o manifesto público do mesmo ID respondeu 200. Uma série adicional teve
10/10 respostas exatas entre `15:13:36` e `15:14:06 BRT`. O release foi declarado saudável e o
marco zero do funil foi fixado conservadoramente em **11/08/2026 15:14:06 BRT**.
