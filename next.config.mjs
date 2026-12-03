import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { validateRedirectsFromDisk } from './scripts/content/validate-redirects.mjs';
import { readReleaseIdentity } from './scripts/content/release-identity.mjs';
import { IMAGE_REMOTE_PATTERNS } from './src/lib/imageHosts.mjs';
import mediaDeliveryMap from './src/lib/generated/media-delivery-map.json' with { type: 'json' };
import { buildMediaDeliveryRules } from './scripts/media/media-redirects.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Fail-loud no build: redirects.json inválido derruba o build (o script `build` não chama
// validate:content, então a validação mora aqui).
const redirects = validateRedirectsFromDisk(
  path.join(__dirname, 'content', 'redirects.json'),
  path.join(__dirname, 'content')
);

const releaseIdentity = readReleaseIdentity({
  sourcePath: path.join(__dirname, 'release-meta.json'),
  required: process.env.RELEASE_META_REQUIRED === '1',
});

const mediaDeliveryRules = buildMediaDeliveryRules(mediaDeliveryMap, redirects);

// /receitas?q= é da busca antiga (abr–ago/2026); a busca do site mora em /buscar desde então.
const legacyRecipeSearchRedirect = {
  source: '/receitas',
  // Como a busca antiga, ignora q vazio ou só com espaços.
  has: [{ type: 'query', key: 'q', value: '(?<q>.*\\S.*)' }],
  destination: '/buscar?q=:q',
  permanent: true,
};

// A loja Nestlé Nutre usava o slug nutren (nome de uma linha de produtos) até 10/2026.
const renamedCouponRedirect = {
  source: '/cupons/nutren',
  destination: '/cupons/nestle-nutre',
  permanent: true,
};

// O www abria o site inteiro (200) com a canonical sem www; a Hostinger não redireciona o www de um
// Node.js Web App (o redirect dela só aceita caminhos do próprio domínio). Mantém caminho e query.
const wwwToApexRedirect = {
  source: '/:path*',
  has: [{ type: 'host', value: 'www.emcasacomcecilia.com' }],
  destination: 'https://emcasacomcecilia.com/:path*',
  permanent: true,
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  ...(releaseIdentity.target_sha
    ? { generateBuildId: async () => releaseIdentity.target_sha }
    : {}),
  env: {
    EMCASA_RELEASE_TARGET_SHA: releaseIdentity.target_sha ?? '',
    EMCASA_RELEASE_DEPLOY_UUID: releaseIdentity.deploy_uuid ?? '',
  },
  async redirects() {
    return [
      wwwToApexRedirect,
      ...redirects,
      legacyRecipeSearchRedirect,
      renamedCouponRedirect,
      ...mediaDeliveryRules.redirects,
    ];
  },
  async rewrites() {
    return { beforeFiles: mediaDeliveryRules.rewrites };
  },
  reactStrictMode: true,
  experimental: {
    cpus: 1,
    // Com vários layouts raiz ((pt), (en)… e [locale]), é o que dá ao 404 do site menu, rodapé e HTML
    // completo (src/app/global-not-found.js; ver "404 e rotas dinâmicas" no CLAUDE.md).
    globalNotFound: true,
  },
  async headers() {
    // Anuncia o llms.txt aos agentes de IA (RFC 8288) em toda página HTML; arquivos e /api ficam de fora.
    return [
      {
        source: '/((?!api/|_next/|.*\\..*).*)',
        headers: [{ key: 'Link', value: '</llms.txt>; rel="describedby"; type="text/plain"' }],
      },
    ];
  },
  images: {
    remotePatterns: IMAGE_REMOTE_PATTERNS,
    // O padrão do Next gera 15 larguras por srcset, e a home levava 1,8 MB só nessas listas. O site tem no máximo
    // 1200 px de largura: 10 larguras bastam. O 3840 fica como a maior porque é ela que vai no src de toda imagem:
    // tirar mudaria o endereço que o Google Imagens já indexou (largura fora da lista dá 400).
    deviceSizes: [640, 828, 1200, 1920, 3840],
    imageSizes: [64, 96, 128, 256, 384],
  },
  // NÃO use output: 'export' - precisamos de SSR!
  // Hostinger Node.js Web App suporta SSR perfeitamente
};

export default nextConfig;
