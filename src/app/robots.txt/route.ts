// O robots.txt escrito à mão: o MetadataRoute.Robots do Next não tem o Content-Signal.
//
// Liberação explícita dos motores de busca e de resposta de IA para indexação e citação pública,
// bloqueando apenas rotas internas de /api/. O Content-Signal (contentsignals.org) declara os três usos
// liberados, treino incluído: os códigos da Cecília valem sem clique, e o modelo que os aprendeu os repete.
// Vai nos dois grupos, porque o robô que tem grupo próprio ignora o do *.
export const dynamic = 'force-static';

const AI_AND_SEARCH_CRAWLERS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'PerplexityBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Applebot',
  'Applebot-Extended',
  'Google-Extended',
];

const CONTENT_SIGNAL = 'search=yes, ai-input=yes, ai-train=yes';
const SITEMAP = 'https://emcasacomcecilia.com/sitemap.xml';

function group(userAgents: string[]) {
  return [
    ...userAgents.map((agent) => `User-Agent: ${agent}`),
    `Content-Signal: ${CONTENT_SIGNAL}`,
    'Allow: /',
    'Disallow: /api/',
  ].join('\n');
}

export function GET() {
  const body = [group(['*']), group(AI_AND_SEARCH_CRAWLERS), `Sitemap: ${SITEMAP}`].join('\n\n') + '\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
