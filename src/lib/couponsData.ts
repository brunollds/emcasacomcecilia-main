import { brandLinks } from './brandLinks';
import { getPrimaryRewardCode, getLatestYesStyleVerifiedAtISO } from './yesstyleCoupons';

export interface CouponFAQ {
  question: string;
  answer: string;
  // Link de afiliado da marca no Mercado Livre, como veio do Bruno. Sai como sponsored e o clique é medido.
  mercadoLivreUrl?: string;
  // Link para uma página nossa (não é afiliado nem sponsored).
  link?: { href: string; label: string };
}

export interface CouponHistory {
  date: string;
  code: string;
  discount: string;
  note?: string;
}

// Código que não é cupom comum: o de recompensa (CECILIA010) vai num campo próprio do checkout e o
// de indicação (4CW5Y da SHEIN) é pesquisado no aplicativo da loja.
export type CouponCodeKind = 'reward' | 'referral';

export interface CouponReferral {
  code: string;
  label: string;
  instructions: string;
  verifiedAt: string;
}

// Prateleiras do hub /cupons, na ordem em que aparecem na página.
export const COUPON_HUB_CATEGORIES = [
  { id: 'moda', label: 'Moda' },
  { id: 'beleza', label: 'Beleza' },
  { id: 'alimentacao', label: 'Alimentação' },
  { id: 'saude', label: 'Saúde e suplementos' },
  { id: 'casa', label: 'Casa' },
  { id: 'diversos', label: 'Diversos' },
] as const;

export type CouponHubCategory = (typeof COUPON_HUB_CATEGORIES)[number]['id'];

// A marca da loja na bolinha (a vitrine da home e as bolinhas de /reviews): o símbolo num PNG ou WebP de 512 × 512 com
// fundo transparente, centralizado e com a margem óptica no próprio arquivo (regra no docs/GUIA-MIDIA-EDITORIAL.md).
// `background` (#rrggbb) só quando o fundo é parte da marca; sem ele, o disco é creme.
// `round`: a marca ocupa o disco quase inteiro, em vez dos 64% de um logo que precisa de margem: o selo redondo da
// Dolce Gusto e o letreiro largo da Starlink, que não tem símbolo à parte.
export type CouponBubble = { src: string; background?: string; round?: boolean };

interface CouponBase {
  slug: string;
  brand: string;
  officialUrl: string;
  offerUrl: string;
  brandIcon: string;
  brandLogo?: string;
  brandLogoAlt?: string;
  // Sem ele, a bolinha mostra o brandLogo.
  bubble?: CouponBubble;
  // Silhueta do logo com fundo transparente, usada como marca-d'água nos cards de cupom.
  brandWatermark?: string;
  socialImage?: string;
  socialImageAlt?: string;
  brandColor: string;
  discount: string;
  offerTypeLabel?: string;
  offerTypeLabelPlural?: string;
  offerActionLabel?: string;
  category: string;
  // Prateleira do hub /cupons; ordem e rótulo vêm de COUPON_HUB_CATEGORIES.
  hubCategory: CouponHubCategory;
  // Tamanho do cartão na prateleira do hub em PT (Bruno, 16/11/2026): 'destaque' é o cartão largo, no começo da
  // prateleira; 'reduzido', o estreito, no fim. Sem o campo, a largura sai do conteúdo (layoutShelf) e a loja fica
  // na ordem deste arquivo.
  hubCard?: 'destaque' | 'reduzido';
  shortDescription: string;
  longDescription: string;
  metaTitle: string;
  // O mês da oferta vai no fim do título pelo calendário (getCouponMetaTitle, de offerMonth.ts), só em PT.
  metaTitleMonth?: boolean;
  metaDescription: string;
  eligibleCategories: string;
  validity: string;
  reusable: string;
  shipping: string;
  combinable: string;
  lastVerified: string;
  aboutBrand: string;
  faqs: CouponFAQ[];
  status: 'ativo' | 'pausado' | 'expirado';
  // Entra em "Destaques" no topo do hub, na ordem deste array; o primeiro ganha o card maior.
  featured: boolean;
  // Frase de vitrine que só o card maior dos Destaques mostra.
  featuredPitch?: string;
  // Tira a loja só da vitrine da home em português (a bolinha e o painel dela). Ela segue em /cupons, na página
  // dela, nas bolinhas de /reviews, na subpágina /reviews/loja, nas homes dos outros idiomas e nos artigos.
  hideFromPortugueseHome?: true;
  // "Leia antes de comprar" curado. Sem `title`, o item mostra o H1 atual do artigo em português, achado pelo slug
  // da `url` (/reviews/<slug>), e acompanha quando o título muda; `title` só para um rótulo próprio, mais curto que o H1.
  relatedContent?: {
    title?: string;
    url: string;
    type: 'review' | 'post';
    publishedAt: string;
  }[];
  // "Vídeos" (#videos), antes das perguntas, só em português e só quando a loja tem vídeo de verdade. Cada item
  // abre na rede em que foi publicado; o endereço tem de ser https e do domínio da rede (STORE_VIDEO_HOSTS).
  videos?: StoreVideo[];
  // Print do código no carrinho, no fim de "Como usar", só em português. Só entra print que mostra o código e o
  // percentual de hoje; trocou a oferta, troca ou tira o print. Na SHEIN, é o código de indicação na busca.
  cartPrint?: CartPrint;
  monthlyHighlight?: {
    scope: string;
    note: string;
    showCheckoutReminder?: boolean;
  };
  affiliateAccountId?: string;
  referral?: CouponReferral;
}

export type CouponCodeOffer = CouponBase & {
  offerMode: 'discount-code';
  code: string;
  discountNumber: number;
  // O último teste no carrinho: o dia (AAAA-MM-DD) e o que a equipe viu. Vão juntos e só mudam com teste
  // real, quando a oferta, o percentual ou a elegibilidade mudam ou alguém avisa que o código falhou; o
  // test:coupon-offer-modes avisa depois de 45 dias (a rodada de testes é mensal, a partir do dia 1). A página ganha a seção "Como testamos o cupom". O
  // lastVerified é outra data: a última conferência das condições, que pode ser na página da loja, no painel
  // ou num aviso da marca, sem checkout.
  testedAt?: string;
  testNote?: string;
  // O código vai num campo próprio do checkout e não é cupom (o CECILIA010 da YesStyle).
  codeKind?: 'reward';
  codeFieldLabel?: string;
  codeInstructions?: string[];
  history?: CouponHistory[];
  // Códigos da parceria que valem só num prazo (o CECIEMCASA15 da I Wanna Sleep), ao lado do código de sempre,
  // que segue valendo. A página da loja mostra cada um só dentro do prazo, e o navegador o esconde quando vence.
  limitedCodes?: LimitedCode[];
  // "O que acumula com o cupom": uma linha por benefício, só com fato já conferido (o da própria página ou do teste).
  // Linha sem fato não entra; loja sem linha nenhuma não mostra a seção. Reconferir na rodada mensal.
  stacking?: StackingRow[];
  // "Vantagens além do cupom" (#vantagens), só em português: o que a loja publica sobre pagamento e nenhum outro campo
  // diz (parcelamento). Frases curtas, sem ponto final. A página junta a elas o Pix, o frete grátis e a retirada do
  // `stacking`; sem este campo, a seção não aparece.
  paymentPerks?: string[];
  tiers?: {
    code: string;
    discount: string;
    minPurchase: string;
  }[];
};

// 'depende' cobre o que tem condição (o mínimo do frete grátis, o cashback que conta depois do desconto).
// Descontos em sequência nunca são somados na condição (15% e 2% dão 16,7%), e a linha de outro cupom diz só a regra.
export type StackingBenefit = 'promocoes' | 'assinatura' | 'retirada' | 'pix' | 'cashback' | 'outro-cupom' | 'frete';
// `label` troca o nome do benefício quando a loja tem um nome próprio para ele (o giftback da DAMIE).
export type StackingRow = { benefit: StackingBenefit; stacks: 'sim' | 'nao' | 'depende'; condition: string; label?: string };

// O print do código aplicado no carrinho. Pode ser o mesmo de um artigo "como usar o cupom" da loja (`article` é o
// slug dele, e a página ganha o link do passo a passo) ou um print próprio da página, sem `article`.
// É demonstração visual: não diz a data do teste nem promete os valores da imagem. `aspectRatio` é largura / altura.
// `caption` troca a legenda padrão quando o código não entra no carrinho (o de indicação da SHEIN, que se pesquisa).
export type CartPrint = { article?: string; src: string; alt: string; aspectRatio: number; caption?: string };

export type StoreVideoPlatform = 'youtube' | 'instagram' | 'tiktok' | 'facebook';
export type StoreVideo = { platform: StoreVideoPlatform; url: string; title: string };
export const STORE_VIDEO_HOSTS: Record<StoreVideoPlatform, string[]> = {
  youtube: ['youtube.com', 'youtu.be'],
  instagram: ['instagram.com'],
  tiktok: ['tiktok.com'],
  facebook: ['facebook.com', 'fb.watch'],
};

export type LimitedCode = {
  code: string;
  discount: string;
  // Com -03:00, como as campanhas: o fim é o último minuto do dia que a loja anuncia.
  startsAt: string;
  endsAt: string;
  // Dia do teste no carrinho (AAAA-MM-DD) e o que ele mostrou.
  testedAt: string;
  testNote: string;
};

// Os códigos com prazo que ainda não venceram, com o que o HTML do build mostra: o que já começou. O que começa
// ou vence até o próximo deploy aparece ou some no navegador (CampaignWindow).
export function getPendingLimitedCodes(coupon: Coupon, now = Date.now()) {
  if (coupon.offerMode !== 'discount-code') return [];
  return (coupon.limitedCodes ?? [])
    .filter((item) => Date.parse(item.endsAt) >= now)
    .map((item) => ({ ...item, inHtml: Date.parse(item.startsAt) <= now }));
}

// "8 de novembro", no fuso de Brasília: o fim do prazo e o dia do teste nos avisos da página da loja e da home.
export function formatBrasiliaDay(iso: string) {
  return new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', timeZone: 'America/Sao_Paulo' });
}

// Um link de afiliado por produto da marca (Proton Mail, Proton VPN…), além do link principal do botão. A página da loja
// mostra a seção "Links por produto" com um link patrocinado para cada um; a tradução repete os mesmos endereços, na
// mesma ordem, e traduz o nome e a descrição.
export type ProductLink = { name: string; url: string; description: string };

export type AffiliateLinkOffer = CouponBase & {
  offerMode: 'affiliate-link';
  productLinks?: ProductLink[];
  linkInstructions?: string[];
  // Aviso no fim de "Como acessar a oferta"; sem ele a página usa o aviso padrão de link.
  linkNote?: string;
  // A frase acima do botão no recorte e no cartão de /cupons; sem ela, a padrão ("Sem cupom para copiar…").
  cutoutNote?: string;
};

export type Coupon = CouponCodeOffer | AffiliateLinkOffer;

// Quem busca "cupom <loja> mercado livre" não acha o nosso código lá. Logo depois da pergunta do Mercado Livre, toda
// loja com o link do Mercado Livre ganha esta: o melhor costuma ser o site oficial com o código, e quem quiser mesmo
// comprar no Mercado Livre vê os cupons do próprio Mercado Livre no Dicas & Ofertas.
export const MERCADO_LIVRE_COUPONS_URL = `${brandLinks.dicas}/cupons/mercado-livre/`;

function withMercadoLivreCouponsFaq(coupon: Coupon): Coupon {
  const index = coupon.faqs.findIndex((faq) => faq.mercadoLivreUrl);
  if (index === -1) return coupon;
  const ours = coupon.offerMode === 'discount-code' ? `o ${coupon.code}` : 'o nosso link';
  const faq: CouponFAQ = {
    question: `Tem cupom da ${coupon.brand} para usar no Mercado Livre?`,
    answer: `Não temos cupom da ${coupon.brand} para o Mercado Livre: ${ours} vale na loja oficial, e é lá, com ele, que costumam estar as melhores condições. Se ainda assim preferir comprar pelo Mercado Livre, veja os cupons do próprio Mercado Livre que reunimos no Dicas & Ofertas. Eles mudam com frequência, e o checkout do Mercado Livre mostra se ainda valem.`,
    link: { href: MERCADO_LIVRE_COUPONS_URL, label: 'Ver cupons do Mercado Livre' },
  };
  return { ...coupon, faqs: [...coupon.faqs.slice(0, index + 1), faq, ...coupon.faqs.slice(index + 1)] };
}

const STORE_COUPONS: Coupon[] = [
  {
    offerMode: 'discount-code',
    slug: 'damie',
    cartPrint: { article: 'cupom-cecilia12-como-usar', src: '/images/reviews/cupom-cecilia12/4-confirme-desconto-recorte.webp', alt: 'Resumo do pedido da DAMIE com o CECILIA12 no campo de cupom e a linha Descontos', aspectRatio: 1 },
    brand: 'DAMIE',
    officialUrl: 'https://damie.com.br',
    offerUrl: 'https://damie.com.br',
    brandIcon: 'D',
    brandLogo: '/images/about/partners/damie.jpg',
    brandLogoAlt: 'Marca DAMIE',
    bubble: { src: '/images/logos/bolinhas/damie.png', background: '#142432' },
    brandWatermark: '/images/logos/watermarks/damie.webp',
    socialImage: '/images/reviews/poltronas-reclinaveis-damie.webp',
    socialImageAlt: 'Poltronas reclináveis DAMIE',
    brandColor: '#C24B1F',
    code: 'CECILIA12',
    discount: '12% OFF',
    discountNumber: 12,
    category: 'Móveis e decoração',
    hubCategory: 'casa',
    shortDescription: 'todos os produtos, com todas as formas de pagamento',
    longDescription:
      'O cupom DAMIE CECILIA12 dá 12% OFF em todos os produtos do site, para quem compra pela primeira vez e para quem já é cliente, e soma com os 10% do Pix e com as promoções do site; não soma com outro cupom. Testado no carrinho.',
    metaTitle: 'Cupom DAMIE: CECILIA12 12% OFF, soma com Pix',
    metaTitleMonth: true,
    metaDescription:
      'Cupom DAMIE: CECILIA12 dá 12% OFF em todos os produtos para cliente novo ou antigo, soma com os 10% do Pix e com as promoções; não soma com outro cupom.',
    eligibleCategories:
      'Todos os produtos do site DAMIE',
    validity: 'Cupom permanente enquanto a parceria estiver ativa',
    reusable: 'Sim, sem limite de usos por CPF',
    shipping: 'Frete grátis em poltronas e sofás com entrega no Sul e no Sudeste, segundo a página de fretes da loja; no Centro-Oeste, calculado pelo CEP; o Norte e o Nordeste são atendidos pelos anúncios da loja no Mercado Livre',
    combinable:
      'Soma com todas as promoções e descontos do site, inclusive os 10% do Pix e o desconto por quantidade dos consultores no WhatsApp; não soma com outro cupom nem com o giftback de 15%',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Soma com as promoções e descontos do site e com o desconto por quantidade dos consultores no WhatsApp' },
      { benefit: 'pix', stacks: 'sim', condition: 'A DAMIE dá 10% no Pix, e os 12% do cupom entram sobre o preço já com o Pix' },
      { benefit: 'cashback', label: 'Giftback', stacks: 'nao', condition: 'Não soma com o giftback de 15% da loja' },
      { benefit: 'outro-cupom', stacks: 'nao', condition: 'O cupom não soma com outro cupom' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis em poltronas e sofás com entrega no Sul e no Sudeste; no Centro-Oeste, calculado pelo CEP' },
    ],
    paymentPerks: [
      'Até 12x sem juros no cartão, com parcela mínima de R$ 100',
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'Testamos o CECILIA12 na Poltrona Reclinável Damie 2.0 manual, com base fixa e suede bege. De R$ 2.969,00, ela passou para R$ 2.672,10 com os 10% do Pix que o checkout aplica. Com mais R$ 320,65 de desconto do cupom, o total ficou em R$ 2.351,45 antes do frete.',
    aboutBrand:
      'A DAMIE é uma marca brasileira de móveis estofados premium, com foco em poltronas reclináveis, sofás, camas e soluções de conforto para a casa. A Cecília usa produtos da marca no dia a dia e produziu reviews mostrando montagem, acabamento, conforto e uso real em casa. O cupom CECILIA12 foi criado para quem acompanha o Em Casa com Cecília e quer comprar com desconto direto no checkout. A proposta da parceria é simples: indicar produtos que fazem sentido para uma casa mais confortável, sem esconder que existe relação comercial e comissão de afiliado quando uma compra é feita pelo link ou cupom.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da DAMIE?',
        answer:
          'O cupom de desconto da DAMIE (também buscada como Damiê) da nossa parceria é o CECILIA12, com 12% OFF em todo o site oficial para clientes novos e antigos, em todas as formas de pagamento, somando com as promoções e com os 10% do Pix. Não soma com outro cupom nem com o giftback de 15% e não vale no Mercado Livre.',
      },
      {
        question: 'O cupom CECILIA12 funciona em todos os produtos da DAMIE?',
        answer:
          'Sim. O CECILIA12 dá 12% OFF em todos os produtos disponíveis no site da DAMIE, sem restrição de categoria ou modelo.',
      },
      {
        question: 'O cupom CECILIA12 vale em todas as formas de pagamento?',
        answer:
          'Sim. O CECILIA12 vale em todas as formas de pagamento do checkout da DAMIE. O desconto de 12% não depende do meio de pagamento escolhido.',
      },
      {
        question: 'O CECILIA12 soma com o desconto do Pix?',
        answer:
          'Sim. Os 12% do CECILIA12 entram sobre o valor já com o Pix. No teste, a Poltrona Reclinável Damie 2.0 manual passou de R$ 2.969,00 para R$ 2.672,10 no Pix e para R$ 2.351,45 com o cupom, antes do frete.',
      },
      {
        question: 'O cupom CECILIA12 é cumulativo com outras promoções?',
        answer:
          'Sim. O CECILIA12 soma com todas as promoções e descontos do site da DAMIE, inclusive o desconto de 10% no Pix e o desconto por quantidade que os consultores dão pelo WhatsApp. Ele não soma com outro cupom nem com o giftback de 15%. Confira o resumo do checkout antes de finalizar.',
      },
      {
        question: 'O cupom CECILIA12 vale no Mercado Livre?',
        answer:
          'Não. O CECILIA12 vale só no checkout do site oficial da DAMIE. A DAMIE também vende pelos anúncios dela no Mercado Livre, que é como atende o Norte e o Nordeste, mas lá vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/25cdWK4',
      },
      {
        question: 'A DAMIE tem aplicativo para comprar?',
        answer:
          'Não. A compra é pelo site oficial, que funciona no navegador do celular e tem busca para achar os produtos. É lá que o CECILIA12 vale: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'O cupom inclui frete grátis?',
        answer:
          'O cupom não dá frete grátis: ele desconta do valor dos produtos. A DAMIE tem frete grátis em poltronas e sofás com entrega no Sul e no Sudeste; no Centro-Oeste, o frete é calculado pelo CEP.',
      },
      {
        question: 'O que fazer se o cupom CECILIA12 não funcionar?',
        answer:
          'Confira se não há outro cupom no carrinho nem o giftback de 15%: o CECILIA12 não soma com eles. O código vai no campo de cupom do site oficial da DAMIE, sem espaços; ele não vale no Mercado Livre. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'A Cecília testou produtos da DAMIE?',
        answer:
          'Sim. Há reviews e vídeos de produtos DAMIE usados pela Cecília em casa, incluindo poltronas e sofá modular. A página de cupom também aponta para esses conteúdos relacionados.',
      },
      {
        question: 'O cupom CECILIA12 vale na primeira compra na DAMIE?',
        answer: 'Sim. O CECILIA12 vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom DAMIE dá 12% para quem já é cliente?',
        answer:
          'O CECILIA12. Ele dá 12% em todos os produtos do site para quem compra pela primeira vez e para quem já comprou, sem limite de usos por CPF.',
      },
      {
        question: 'O cupom CECILIA12 tem validade?',
        answer:
          'O cupom está ativo enquanto a parceria estiver vigente. Esta página mostra a data da última verificação para você saber quando a informação foi revisada.',
      },
      {
        question: 'Tem cupom DAMIE na Black Friday?',
        answer:
          'Tem. O cupom DAMIE CECILIA12 dá 12% OFF em todos os produtos do site, em todas as formas de pagamento, e é o mesmo código do resto do ano. Confira no carrinho quais ofertas estão vigentes.',
      },
      {
        question: 'O cupom DAMIE vale na Black Friday?',
        answer:
          'Vale. O CECILIA12 soma com as promoções, os brindes e o desconto do Pix; só não soma com outro cupom nem com o giftback.',
      },
      {
        question: 'Comprar com o cupom muda o preço para mim?',
        answer:
          'Não no sentido de custo extra. Você recebe o desconto informado quando o cupom é aceito, e o Em Casa com Cecília pode receber comissão da marca por indicação.',
      },
    ],
    status: 'ativo',
    featured: true,
    featuredPitch: 'Poltronas reclináveis, sofás e camas.',
    relatedContent: [
      {
        title: 'Como usar o cupom CECILIA12 na DAMIE',
        url: '/reviews/cupom-cecilia12-como-usar',
        type: 'review',
        publishedAt: '2026-06-11',
      },
      {
        title: 'Black Friday DAMIE 2026',
        url: '/reviews/black-friday-damie',
        type: 'review',
        publishedAt: '2026-10-09',
      },
      {
        title: 'Poltrona DAMIE é boa? Minha experiência com a 2.0',
        url: '/reviews/poltrona-damie-e-boa',
        type: 'review',
        publishedAt: '2026-07-21',
      },
      {
        title: 'DAMIE no Reclame Aqui: o que os dados mostram',
        url: '/reviews/damie-reclame-aqui-o-que-os-dados-mostram',
        type: 'review',
        publishedAt: '2026-06-20',
      },
      {
        title: 'Minha experiência: Poltronas Reclináveis DAMIE',
        url: '/reviews/poltronas-reclinaveis-damie-vale-o-investimento',
        type: 'review',
        publishedAt: '2026-04-17',
      },
      {
        title: 'Review: Sofá Modular DAMIE',
        url: '/reviews/sofa-damie-na-caixa-vale-a-pena-o-modular',
        type: 'review',
        publishedAt: '2026-04-18',
      },
      {
        title: 'Review: Poltrona Moon DAMIE',
        url: '/reviews/poltrona-moon-design-que-parece-obra-de-arte',
        type: 'review',
        publishedAt: '2026-04-18',
      },
      {
        title: 'Review: Poltrona Levita DAMIE',
        url: '/reviews/poltrona-levita-o-topo-da-tecnologia-e-conforto',
        type: 'review',
        publishedAt: '2026-04-18',
      },
    ],
    monthlyHighlight: {
      scope: 'em todos os produtos do site',
      note: 'Válido em todas as formas de pagamento e soma com os 10% do Pix',
      showCheckoutReminder: false,
    },
  },
  {
    offerMode: 'discount-code',
    slug: 'dolce-gusto',
    cartPrint: { article: 'cupom-ceci-nescafe-dolce-gusto-como-usar', src: '/images/reviews/dolcegusto/cupom-dolce-gusto-carrinho-com-cupom.webp', alt: 'Carrinho da NESCAFÉ Dolce Gusto com o código CECI aplicado e, no resumo do pedido, a linha Você ganhou 10% OFF', aspectRatio: 1.263 },
    brand: 'Dolce Gusto',
    officialUrl: 'https://www.nescafe-dolcegusto.com.br/',
    offerUrl: 'https://www.nescafe-dolcegusto.com.br/',
    brandIcon: 'DG',
    brandLogo: '/images/about/partners/dolce-gusto.avif',
    brandLogoAlt: 'Marca Nescafé Dolce Gusto',
    bubble: { src: '/images/logos/bolinhas/dolce-gusto.png', round: true },
    brandWatermark: '/images/logos/watermarks/dolce-gusto.webp',
    // O logo é AVIF, que o cartão do X não mostra: o compartilhamento usa a capa do guia do cupom.
    socialImage: '/images/reviews/cupons/nescafe-dolce-gusto-hero.webp',
    socialImageAlt: 'Cecília com uma xícara de café ao lado da máquina Dolce Gusto e do cupom CECI',
    brandColor: '#7E2A1A',
    code: 'CECI',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Café e bebidas',
    hubCategory: 'alimentacao',
    shortDescription: 'cápsulas, máquinas e acessórios da loja oficial',
    longDescription:
      'O cupom Dolce Gusto CECI dá 10% OFF na loja oficial Nescafé Dolce Gusto em compras a partir de R$ 100, para quem compra pela primeira vez e para quem já é cliente, e soma com as promoções, inclusive nas máquinas. Testado numa Mini Me 2.0 em promoção, de R$ 359,90, com R$ 35,99 de desconto.',
    metaTitle: 'Cupom Dolce Gusto: CECI 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Dolce Gusto: CECI dá 10% OFF na loja oficial em compras a partir de R$ 100, para cliente novo ou antigo, e soma com as promoções.',
    eligibleCategories:
      'Todo o site oficial Dolce Gusto, em compras a partir de R$ 100',
    validity: 'Cupom permanente enquanto a parceria estiver ativa',
    reusable: 'Sim, vale em mais de um pedido',
    shipping: 'O cupom desconta só os produtos; o frete segue a política da loja',
    combinable: 'Soma com as promoções vigentes da loja oficial e com a assinatura; não vale com o resgate de pontos do Club',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Os 10% entram sobre o preço promocional, inclusive em produtos que já estão em promoção' },
      { benefit: 'assinatura', stacks: 'sim', condition: 'Os 10% entram sobre o preço do plano quando o subtotal, já com o desconto da assinatura, passa de R$ 100' },
      { benefit: 'pix', stacks: 'sim', condition: 'Soma com o desconto do Pix, quando a loja oferece; o percentual aparece na hora do pagamento' },
    ],
    codeFieldLabel: 'Cupom de desconto',
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'No carrinho, o CECI tirou R$ 35,99 da Mini Me 2.0 Preto Onyx 110 V. O subtotal de R$ 359,90 caiu para R$ 323,91, com 10% de desconto. As 30 cápsulas grátis continuaram no carrinho.',
    aboutBrand:
      'A Nescafé Dolce Gusto é uma linha de cafés e bebidas em cápsulas da Nestlé, com máquinas e sabores pensados para preparo rápido em casa. A marca combina praticidade com variedade: cafés intensos, bebidas com leite, cappuccinos, chocolates e opções geladas aparecem no catálogo da loja oficial. O cupom CECI entra como benefício para quem acompanha a Cecília e quer economizar em compras na loja oficial. Como em toda parceria comercial, a recomendação deve ser conferida no checkout: o desconto aparece antes da finalização quando a regra da campanha permite.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Dolce Gusto?',
        answer:
          'É o CECI, com 10% OFF na loja oficial e no app da Nescafé Dolce Gusto em compras a partir de R$ 100, em todas as formas de pagamento. No carrinho, abra "Aplicar Cupom de Desconto", digite CECI no campo "Cupom de desconto" e confira a linha do desconto antes de pagar.',
      },
      {
        question: 'O cupom CECI vale para todas as cápsulas Dolce Gusto?',
        answer:
          'A regra da parceria é de 10% OFF em compras a partir de R$ 100 no site oficial. A elegibilidade pode variar; confirme o desconto no resumo do carrinho antes de finalizar.',
      },
      {
        question: 'O cupom CECI funciona em máquinas Dolce Gusto?',
        answer:
          'Funciona. No nosso teste, o CECI tirou 10% de uma Mini Me 2.0 que já estava em promoção: R$ 35,99 de desconto, e a máquina de R$ 359,90 saiu por R$ 323,91. O resumo do carrinho mostra a linha "Você ganhou 10% OFF" antes de pagar.',
      },
      {
        question: 'O cupom CECI vale na primeira compra na Dolce Gusto?',
        answer:
          'Sim. O CECI vale na primeira compra no site oficial Nescafé Dolce Gusto e também para quem já comprou na loja, em compras a partir de R$ 100.',
      },
      {
        question: 'Qual cupom Dolce Gusto dá 10% para quem já é cliente?',
        answer:
          'O CECI. Ele dá 10% na loja oficial Nescafé Dolce Gusto, em compras a partir de R$ 100, para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'Existe cupom Dolce Gusto de 20% ou 50%?',
        answer:
          'O código da parceria é o CECI: 10% em compras a partir de R$ 100. Os descontos maiores da Dolce Gusto vêm das promoções da própria loja, e o CECI soma com elas: os 10% entram sobre o preço promocional.',
      },
      {
        question: 'O cupom DOLCEGUSTO15 funciona?',
        answer:
          'No nosso teste de 03/12/2026, não. O DOLCEGUSTO15 aparece em sites de cupom como 15% OFF em cápsulas, mas, num carrinho de R$ 242,18 com dois combos em promoção, o campo de cupom ficou vermelho e o desconto não entrou. O código da parceria é o CECI: 10% em compras a partir de R$ 100, somando com as promoções da loja. Confira a linha do desconto no resumo do carrinho antes de pagar.',
      },
      {
        question: 'Posso usar o cupom CECI mais de uma vez?',
        answer:
          'Pode. O CECI vale em mais de um pedido, sempre em compras a partir de R$ 100. Se o checkout recusar o código, confira o valor do carrinho e se há resgate de pontos do Club no pedido.',
      },
      {
        question: 'O cupom CECI está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o CECI deu 10% de desconto numa Mini Me 2.0. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'O cupom CECI vale no Mercado Livre?',
        answer:
          'Não. O CECI é usado no checkout do site oficial da Dolce Gusto e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/1Dj5ZpJ',
      },
      {
        question: 'O cupom CECI vale no app da Dolce Gusto?',
        answer:
          'Sim. O CECI vale no aplicativo Nescafé Dolce Gusto, para Android e iPhone, do mesmo jeito que no site oficial: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'O cupom CECI vale para CNPJ, na Dolce Gusto Negócios?',
        answer:
          'Vale. O CECI vale em todo o site oficial, inclusive na área para CNPJ, e soma com os 10% extras que a loja dá a CNPJ nos combos da linha Negócios. O resumo do carrinho mostra o valor final antes de pagar.',
      },
      {
        question: 'O CECI dá 5% ou 10% na Dolce Gusto?',
        answer:
          'Hoje, dá 10%, em compras a partir de R$ 100. O código já deu 5% numa campanha anterior; os testes de novembro mostram 10%, inclusive numa máquina em promoção. O que vale é a linha "Você ganhou 10% OFF" no resumo do carrinho, antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'Não. O CECI desconta só os produtos. O frete grátis, quando existe, vem das promoções da própria loja, e o prazo e as condições de entrega seguem a política da loja oficial.',
      },
      {
        question: 'O cupom CECI é cumulativo?',
        answer:
          'Sim. O CECI soma com as promoções vigentes da loja oficial, inclusive em produtos que já estão com preço promocional, e com a assinatura. Só não vale com o resgate de pontos do Club no mesmo carrinho. O resumo do carrinho mostra o desconto antes de você pagar.',
      },
      {
        question: 'O link leva para a loja oficial?',
        answer:
          'Sim. O botão de compra aponta para o site oficial Nescafé Dolce Gusto Brasil informado pela parceria.',
      },
      {
        question: 'Tem cupom Dolce Gusto na Black Friday?',
        answer:
          'Tem. O cupom Dolce Gusto CECI dá 10% OFF na loja oficial, em compras a partir de R$ 100, e é o mesmo código do resto do ano.',
      },
      {
        question: 'O cupom Dolce Gusto vale na Black Friday?',
        answer:
          'Vale. O cupom Dolce Gusto CECI dá 10% OFF em compras a partir de R$ 100 e somou com um combo da Black Friday no nosso teste: o desconto entrou sobre o preço da campanha.',
      },
      {
        question: 'O que fazer se o cupom CECI não funcionar?',
        answer:
          'Confira se o carrinho passa de R$ 100, porque abaixo disso a loja recusa o cupom, e se o código foi digitado sem espaços. O cupom vale no site e no app oficiais da Nescafé Dolce Gusto, não no Mercado Livre. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
    ],
    status: 'ativo',
    featured: true,
    relatedContent: [
      {
        title: 'Como usar o cupom CECI na Nescafé Dolce Gusto',
        url: '/reviews/cupom-ceci-nescafe-dolce-gusto-como-usar',
        type: 'review',
        publishedAt: '2026-06-19',
      },
      {
        title: 'Clube Dolce Gusto: pontos e prêmios',
        url: '/reviews/clube-dolce-gusto-como-funciona',
        type: 'review',
        publishedAt: '2026-07-03',
      },
      {
        url: '/reviews/dolce-gusto-e-confiavel',
        type: 'review',
        publishedAt: '2026-07-14',
      },
      {
        title: 'Black Friday Dolce Gusto: qual máquina comprar e a conta das cápsulas',
        url: '/reviews/black-friday-dolce-gusto',
        type: 'review',
        publishedAt: '2026-10-09',
      },
      {
        title: 'Qual Dolce Gusto comprar: Mini Me 2.0, Genio S ou NEO',
        url: '/reviews/dolce-gusto-maquinas-qual-escolher',
        type: 'review',
        publishedAt: '2026-10-12',
      },
      {
        title: 'Quanto custa cada bebida Dolce Gusto, por cápsula e por xícara',
        url: '/reviews/quanto-custa-capsula-dolce-gusto',
        type: 'review',
        publishedAt: '2026-10-12',
      },
      {
        title: 'Assinatura Dolce Gusto vale a pena? Valor e cupom CECI',
        url: '/reviews/assinatura-dolce-gusto-vale-a-pena',
        type: 'review',
        publishedAt: '2026-10-05',
      },
      {
        title: 'Dolce Gusto no Reclame Aqui: nota e reclamações',
        url: '/reviews/dolce-gusto-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-11-05',
      },
    ],
    monthlyHighlight: {
      scope: 'na loja oficial',
      note: 'Soma com as promoções vigentes da loja oficial',
    },
  },
  {
    offerMode: 'discount-code',
    slug: 'yesstyle',
    brand: 'YesStyle',
    officialUrl: 'https://www.yesstyle.com/',
    get offerUrl() { return getPrimaryRewardCode().affiliateUrl; },
    brandIcon: 'YS',
    brandLogo: '/images/logos/yesstyle.jpg',
    brandLogoAlt: 'Marca YesStyle',
    bubble: { src: '/images/logos/bolinhas/yesstyle.png' },
    brandWatermark: '/images/logos/watermarks/yesstyle.webp',
    brandColor: '#111827',
    get code() { return getPrimaryRewardCode().code; },
    get discount() { return `Até ${getPrimaryRewardCode().newCustomerDiscount}% OFF`; },
    get discountNumber() { return getPrimaryRewardCode().newCustomerDiscount; },
    offerTypeLabel: 'código de recompensa',
    offerTypeLabelPlural: 'códigos de recompensa',
    get offerActionLabel() { return `somar até ${getPrimaryRewardCode().newCustomerDiscount}% extras`; },
    codeKind: 'reward',
    codeFieldLabel: 'Reward Code / Código de Recompensa',
    get codeInstructions() {
      const r = getPrimaryRewardCode();
      return [
        `Copie o código de recompensa ${r.code} no card acima.`,
        'Acesse a YesStyle pelo botão indicado e adicione seus produtos ao carrinho.',
        `No checkout, cole ${r.code} no campo Reward Code / Código de Recompensa (dá ${r.newCustomerDiscount}% OFF na 1ª compra ou ${r.returningCustomerDiscount}% OFF nas seguintes).`,
        'Se houver um cupom promocional ativo da YesStyle, aplique esse cupom no campo Coupon Code / Código de Cupom.',
        'Confira se os descontos acumulados aparecem no resumo do pedido antes de finalizar.',
      ];
    },
    category: 'Beleza, moda e lifestyle',
    hubCategory: 'beleza',
    get shortDescription() {
      const r = getPrimaryRewardCode();
      return `até ${r.newCustomerDiscount}% OFF extra (${r.newCustomerDiscount}% 1ª compra / ${r.returningCustomerDiscount}% recorrente)`;
    },
    get longDescription() {
      const r = getPrimaryRewardCode();
      return `${r.code} é o código de recompensa oficial da YesStyle: garante até ${r.newCustomerDiscount}% OFF extra (${r.newCustomerDiscount}% na primeira compra ou ${r.returningCustomerDiscount}% em compras recorrentes) no campo Reward Code e é acumulável com cupons promocionais elegíveis no campo Coupon Code.`;
    },
    get lastVerified() {
      return getLatestYesStyleVerifiedAtISO();
    },
    // O mesmo título da página /cupons/yesstyle (titleTemplate do PT em yesstyleCopy.ts).
    get metaTitle() {
      const r = getPrimaryRewardCode();
      return `Cupom YesStyle + Reward Code ${r.code}: até ${r.newCustomerDiscount}%`;
    },
    get metaDescription() {
      const r = getPrimaryRewardCode();
      const d = new Date(`${this.lastVerified}T00:00:00Z`);
      const months = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
      const monthYear = `${months[d.getUTCMonth()]} de ${d.getUTCFullYear()}`;
      return `Cupom YesStyle testado em ${monthYear}: use ${r.code} para até ${r.newCustomerDiscount}% extra no campo Reward Code (${r.newCustomerDiscount}% 1ª compra / ${r.returningCustomerDiscount}% recorrente) e combine com cupons promocionais elegíveis.`;
    },
    eligibleCategories:
      'Beleza, skincare, moda, acessórios e lifestyle, conforme regras da loja',
    validity: 'Código de recompensa ativo enquanto a parceria estiver vigente',
    reusable: 'Sim, conforme regras da loja',
    shipping: 'Calculado separadamente, conforme política internacional da loja',
    combinable: 'Sim: deve ser usado no campo Reward Code e é acumulável com cupons promocionais elegíveis no campo Coupon Code',
    get aboutBrand() {
      const r = getPrimaryRewardCode();
      return `A YesStyle é uma loja internacional conhecida por produtos de beleza asiática, skincare, moda, acessórios e itens de lifestyle. O ${r.code} entra como código de recompensa de influenciador para quem acompanha o Em Casa com Cecília e quer economizar no site. A diferença importante é que ele não substitui o cupom promocional da loja: deve ser aplicado no campo Reward Code para somar até ${r.newCustomerDiscount}% extras (${r.newCustomerDiscount}% na primeira compra ou ${r.returningCustomerDiscount}% em compras recorrentes) aos cupons promocionais elegíveis inseridos no campo Coupon Code. Como regras de desconto, frete e aplicação podem variar por campanha, produto e país de entrega, confira sempre o resumo do carrinho antes de finalizar a compra.`;
    },
    get faqs() {
      const r = getPrimaryRewardCode();
      return [
        {
          question: `${r.code} é cupom ou código de recompensa da YesStyle?`,
          answer: `${r.code} é um código de recompensa (Reward Code) de influenciador. Ele deve ser colocado no campo Reward Code / Código de Recompensa, não no campo de cupom tradicional.`,
        },
        {
          question: `Posso usar ${r.code} junto com um cupom YesStyle?`,
          answer: `Sim. A principal vantagem é justamente somar: ${r.code} vai no campo Reward Code e o cupom promocional ativo vai no campo Coupon Code. Confira os descontos acumulados no resumo do pedido.`,
        },
        {
          question: `Qual o desconto do código ${r.code}?`,
          answer: `O ${r.code} oferece até ${r.newCustomerDiscount}% OFF extra: ${r.newCustomerDiscount}% de desconto para novos clientes em sua primeira compra e ${r.returningCustomerDiscount}% de desconto para compras recorrentes.`,
        },
        {
          question: `O código de recompensa ${r.code} vale para skincare e beleza coreana?`,
          answer: 'Pode valer para skincare, K-beauty, cosméticos, moda e lifestyle conforme as condições comerciais da YesStyle. O checkout sempre mostra se o benefício foi aplicado.',
        },
        {
          question: `${r.code} dá frete grátis?`,
          answer: 'Não necessariamente. O código de recompensa adiciona benefício nos produtos elegíveis; frete, prazo e condições de entrega seguem as regras internacionais da YesStyle.',
        },
        {
          question: `Posso usar ${r.code} mais de uma vez?`,
          answer: 'A regra de reutilização depende da política da YesStyle e do programa de recompensas vigente. Se houver limite por conta ou pedido, o checkout informa.',
        },
        {
          question: 'Usar o código de recompensa apoia o Em Casa com Cecília?',
          answer: `Sim, o uso do ${r.code} pode gerar comissão, crédito ou benefício de afiliado para o Em Casa com Cecília, sem custo extra para você.`,
        },
      ];
    },
    status: 'ativo',
    featured: false,
    get relatedContent() {
      const r = getPrimaryRewardCode();
      return [
        {
          title: 'Como encontrar cupons YesStyle válidos e acumular descontos',
          url: '/reviews/como-encontrar-cupons-yesstyle-validos',
          type: 'review' as const,
          publishedAt: '2026-07-24',
        },
        {
          title: `YesStyle ${r.code}: como usar o código de recompensa (Passo a passo com prints)`,
          url: '/reviews/codigo-cecilia010-yesstyle-como-usar',
          type: 'review' as const,
          publishedAt: '2026-06-21',
        },
        {
          title: `YesStyle Reward Code ${r.code} (English)`,
          url: '/en/reviews/yesstyle-reward-code-coupon-cecilia010',
          type: 'review' as const,
          publishedAt: '2026-07-11',
        },
      ];
    },
    get monthlyHighlight() {
      const r = getPrimaryRewardCode();
      return {
        scope: 'na YesStyle',
        note: `Não é cupom tradicional: use no campo Reward Code para somar até ${r.newCustomerDiscount}% extras aos cupons promocionais elegíveis`,
      };
    },
  },
  {
    offerMode: 'discount-code',
    slug: 'nestle-nutre',
    cartPrint: { article: 'cupom-ceci-nestle-nutre-como-usar', src: '/images/reviews/nutren/passo-4-cupom-aplicado-10.webp', alt: 'Resumo do pedido na loja da Nestlé Nutre com o cupom CECI aplicado: subtotal de R$ 1.121,84, desconto de R$ 112,18 (10%) e total de R$ 1.009,66.', aspectRatio: 0.562 },
    brand: 'Nestlé Nutre',
    officialUrl: 'https://www.nestlenutre.com.br/',
    offerUrl: 'https://www.nestlenutre.com.br/',
    brandIcon: 'N',
    brandLogo: '/images/about/partners/nutren.png',
    brandLogoAlt: 'Marca Nestlé Nutre',
    bubble: { src: '/images/logos/bolinhas/nestle-nutre.png' },
    brandWatermark: '/images/logos/watermarks/nutren.webp',
    brandColor: '#0056A4',
    code: 'CECI',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Nutrição e bem-estar',
    hubCategory: 'alimentacao',
    shortDescription: 'produtos Nestlé Nutre, como a linha Nutren, exceto Alfamino, Alfaré e fórmulas infantis de 0 a 12 meses',
    longDescription:
      'O cupom Nestlé Nutre CECI dá 10% OFF na loja oficial, em linhas como a Nutren, para quem compra pela primeira vez e para quem já é cliente, e soma com as promoções; não vale em Alfamino, Alfaré nem fórmulas infantis de 0 a 12 meses. Testado na Semana Black Friday: entrou sobre o preço da campanha, com 10% a menos no total.',
    metaTitle: 'Cupom Nestlé Nutre: CECI 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Nestlé Nutre: CECI dá 10% OFF para cliente novo ou antigo e soma com as promoções. Fora Alfamino, Alfaré e fórmulas infantis de 0 a 12 meses.',
    eligibleCategories:
      'Produtos Nestlé Nutre, exceto Alfamino, Alfaré e fórmulas infantis para bebês de 0 a 12 meses (como NAN)',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping: 'Calculado separadamente, conforme política da loja',
    combinable: 'Soma com as promoções vigentes da loja oficial',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Os 10% entram sobre o preço promocional, inclusive em produtos que já estão em promoção' },
      { benefit: 'pix', stacks: 'sim', condition: 'Soma com o desconto do Pix, quando a loja oferece; o percentual aparece na hora do pagamento' },
    ],
    paymentPerks: [
      'Até 6x sem juros no cartão',
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'Em uma compra única de Nutren Senior Chocolate 740 g, o CECI tirou R$ 18,82. O subtotal de R$ 188,19 caiu para R$ 169,37, com 10% de desconto.',
    aboutBrand:
      'A Nestlé Nutre é uma loja oficial da Nestlé voltada a produtos de nutrição e suplementação, com opções para diferentes rotinas e necessidades alimentares. Os produtos disponíveis podem fazer parte do dia a dia de quem busca praticidade na alimentação, sempre conforme as indicações do rótulo e, quando necessário, com orientação de um profissional de saúde. O cupom CECI foi criado para quem acompanha o Em Casa com Cecília e quer economizar na loja oficial, com exceção de Alfamino e Alfaré. A loja também vende fórmulas infantis NAN para bebês de 0 a 12 meses; nesses produtos o cupom não deve ser usado, porque o art. 5º do Decreto 9.579/2018 proíbe cupons e descontos promocionais em fórmulas para lactentes, inclusive na internet. Como em toda parceria comercial, a recomendação é conferir o desconto aplicado no checkout antes de finalizar a compra.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Nestlé Nutre?',
        answer:
          'O cupom da Nestlé Nutre da nossa parceria é o CECI, com 10% OFF na compra única do site oficial, em todas as formas de pagamento, e soma com as promoções da loja. Não vale em Alfamino, Alfaré, fórmulas infantis de 0 a 12 meses, na assinatura nem no Mercado Livre.',
      },
      {
        question: 'O cupom CECI vale para todos os produtos Nestlé Nutre?',
        answer:
          'Não para todos. O cupom vale para produtos Nestlé Nutre, com exceção de Alfamino, Alfaré e das fórmulas infantis para bebês de 0 a 12 meses, como NAN. Confirme se o desconto aparece no checkout antes de finalizar.',
      },
      {
        question: 'A loja FamilyNes virou Nestlé Nutre? O cupom vale?',
        answer:
          'Sim. A loja oficial FamilyNes, da Nestlé, passou a fazer parte da Nestlé Nutre, no site nestlenutre.com.br, segundo o anúncio da própria FamilyNes. É lá que o CECI dá 10% OFF, sem valor mínimo, exceto em Alfamino, Alfaré e nas fórmulas infantis de 0 a 12 meses.',
      },
      {
        question: 'O cupom CECI vale nos produtos Nutren?',
        answer:
          'Sim. A linha Nutren é vendida na loja Nestlé Nutre, e o CECI vale nela como nos outros produtos da loja, exceto Alfamino, Alfaré e as fórmulas infantis de 0 a 12 meses. No nosso teste, o Nutren Senior Chocolate de 740 g saiu de R$ 188,19 por R$ 169,37.',
      },
      {
        question: 'O cupom CECI vale para fórmulas infantis NAN?',
        answer:
          'Não use o CECI em fórmulas infantis para bebês de 0 a 12 meses, como NAN. O art. 5º do Decreto 9.579/2018 proíbe a promoção comercial dessas fórmulas, incluindo cupons e descontos de preço, também na internet. O cupom é indicado para os demais produtos elegíveis da loja.',
      },
      {
        question: 'O cupom CECI funciona nos produtos Nestlé Nutre?',
        answer:
          'Sim, o cupom foi cadastrado para produtos Nestlé Nutre, exceto Alfamino e Alfaré, e não deve ser usado em fórmulas infantis de 0 a 12 meses. Valide no carrinho antes de concluir a compra.',
      },
      {
        question: 'Posso usar o cupom CECI mais de uma vez?',
        answer:
          'A regra de reutilização depende da política da loja e da campanha vigente. Se houver limite por conta, CPF ou pedido, o checkout informa.',
      },
      {
        question: 'O cupom CECI vale na primeira compra na Nestlé Nutre?',
        answer:
          'Sim. O CECI vale na primeira compra e também para quem já comprou na loja, nos produtos elegíveis: fora Alfamino, Alfaré e as fórmulas infantis de 0 a 12 meses.',
      },
      {
        question: 'Qual cupom Nestlé Nutre dá 10% para quem já é cliente?',
        answer:
          'O CECI. Ele dá 10% nos produtos elegíveis para quem compra pela primeira vez e para quem já comprou na loja. Ficam de fora Alfamino, Alfaré e as fórmulas infantis de 0 a 12 meses.',
      },
      {
        question: 'O cupom CECI vale no Mercado Livre?',
        answer:
          'Não. O CECI é usado no checkout do site oficial da Nestlé Nutre e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/2zH895L',
      },
      {
        question: 'O cupom CECI vale na assinatura da Nestlé Nutre?',
        answer:
          'Não. O CECI vale só na compra única. A assinatura tem o desconto dela: 10% nas três primeiras entregas e 15% a partir da quarta, sobre o preço do site, com frete grátis acima de R$ 200.',
      },
      {
        question: 'A Nestlé Nutre tem aplicativo?',
        answer:
          'Não. A Nestlé Nutre vende pelo site oficial, que funciona no navegador do celular e tem busca para achar os produtos. É lá que o CECI vale: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'Não necessariamente. O cupom aplica desconto nos produtos; frete, prazo e condições de entrega seguem a política da loja oficial.',
      },
      {
        question: 'O cupom CECI é cumulativo?',
        answer:
          'Sim. O CECI soma com as promoções vigentes da loja oficial, inclusive em produtos que já estão com preço promocional. O resumo do carrinho mostra o desconto antes de você pagar.',
      },
      {
        question: 'O link leva para a loja oficial?',
        answer:
          'Sim. O botão de compra aponta para o site oficial Nestlé Nutre informado pela parceria.',
      },
      {
        question: 'Tem cupom Nestlé Nutre na Black Friday?',
        answer:
          'Tem. O cupom Nestlé Nutre CECI dá 10% OFF nos produtos elegíveis da loja, em todas as formas de pagamento; não vale em fórmulas infantis de 0 a 12 meses.',
      },
      {
        question: 'O cupom Nestlé Nutre vale na Black Friday?',
        answer:
          'Vale. No nosso teste, o CECI deu 10% OFF sobre os preços da Semana Black Friday da Nestlé Nutre, nos produtos elegíveis. A loja aceita um cupom por pedido.',
      },
      {
        question: 'O que fazer se o cupom CECI não funcionar?',
        answer:
          'Verifique se o produto não é Alfamino, Alfaré ou fórmula infantil de 0 a 12 meses, se o código foi digitado corretamente e se a campanha ainda está ativa. Se ainda assim não funcionar, avise pelo contato do site para que a informação seja revisada.',
      },
    ],
    status: 'ativo',
    featured: false,
    relatedContent: [
      {
        url: '/reviews/cupom-ceci-nestle-nutre-como-usar',
        type: 'review',
        publishedAt: '2026-07-10',
      },
      {
        url: '/reviews/nestle-nutre-e-confiavel',
        type: 'review',
        publishedAt: '2026-08-05',
      },
      {
        url: '/reviews/cupom-nestle-nutre-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/nutren-senior-kit-combo-ou-assinatura',
        type: 'review',
        publishedAt: '2026-10-28',
      },
    ],
    monthlyHighlight: {
      scope: 'em produtos Nestlé Nutre, exceto Alfamino e Alfaré',
      note: 'Atenção: não use o CECI em fórmulas infantis para bebês de 0 a 12 meses, como NAN. O art. 5º do Decreto 9.579/2018 proíbe cupons e descontos promocionais nesses produtos, inclusive na internet',
    },
  },
  {
    offerMode: 'discount-code',
    slug: 'i-wanna-sleep',
    cartPrint: { article: 'cupom-ceciemcasa-i-wanna-sleep-como-usar', src: '/images/reviews/iwannasleep/4-confirme-desconto.webp', alt: 'Desconto do cupom CECIEMCASA aplicado na I Wanna Sleep.', aspectRatio: 1.196 },
    brand: 'I Wanna Sleep',
    officialUrl: 'https://www.iwannasleep.com.br',
    offerUrl: 'https://www.iwannasleep.com.br',
    brandIcon: 'IWS',
    brandLogo: '/images/about/partners/i-wanna-sleep.avif',
    brandLogoAlt: 'Marca I Wanna Sleep',
    bubble: { src: '/images/logos/bolinhas/i-wanna-sleep.png' },
    brandWatermark: '/images/logos/watermarks/i-wanna-sleep.webp',
    // O logo é AVIF, que o cartão do X não mostra: o compartilhamento usa a capa do guia do cupom.
    socialImage: '/images/reviews/iwannasleep/cupom-ceciemcasa-hero.webp',
    socialImageAlt: 'Mulher de pijama comemorando sobre um travesseiro I Wanna Sleep',
    brandColor: '#2D1B4E',
    code: 'CECIEMCASA',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Sono e conforto',
    hubCategory: 'casa',
    shortDescription: 'todo o site I Wanna Sleep',
    longDescription:
      'O cupom I Wanna Sleep CECIEMCASA dá 10% OFF em todo o site (travesseiros, cobertores, pillow top e acessórios), para quem compra pela primeira vez e para quem já é cliente, e soma com as promoções da loja. Testado numa Caracol Sleep Mask.',
    metaTitle: 'Cupom I Wanna Sleep: CECIEMCASA 10% OFF + Pix',
    metaTitleMonth: true,
    metaDescription:
      'Cupom I Wanna Sleep (IWS): CECIEMCASA dá 10% OFF em todo o site oficial para cliente novo ou antigo, somando com promoções e os 5% do Pix.',
    eligibleCategories:
      'Todo o site I Wanna Sleep',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping: 'Frete grátis acima de R$ 150, exceto colchões, box, baús e cabeceiras, segundo a central de ajuda da loja',
    combinable: 'Soma com as promoções vigentes da loja oficial',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Os 10% entram sobre o preço promocional dos produtos da loja' },
      { benefit: 'pix', stacks: 'sim', condition: 'Soma com os 5% de desconto do Pix, que a loja mostra na página do produto' },
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'Aplicamos o CECIEMCASA numa Caracol Sleep Mask de R$ 177,00. O resumo mostrou R$ 17,70 de desconto e total de R$ 159,30 antes do frete.',
    aboutBrand:
      'A I Wanna Sleep é uma marca focada em produtos para sono, conforto e bem-estar do quarto, como colchões, travesseiros, lençóis e acessórios pensados para rotinas de descanso. O cupom CECIEMCASA entra como benefício para quem acompanha o Em Casa com Cecília e quer economizar no site oficial. Como regras de desconto, frete e aplicação podem variar por campanha e produto, a recomendação é sempre conferir o desconto no checkout antes de finalizar a compra.',
    relatedContent: [
      {
        url: '/reviews/cupom-ceciemcasa-i-wanna-sleep-como-usar',
        type: 'review',
        publishedAt: '2026-07-07',
      },
      {
        url: '/reviews/cupom-i-wanna-sleep-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/black-friday-i-wanna-sleep',
        type: 'review',
        publishedAt: '2026-10-10',
      },
      {
        url: '/reviews/i-wanna-sleep-e-boa',
        type: 'review',
        publishedAt: '2026-11-04',
      },
      {
        url: '/reviews/i-wanna-sleep-e-confiavel',
        type: 'review',
        publishedAt: '2026-08-14',
      },
      {
        url: '/reviews/i-wanna-sleep-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-10-24',
      },
      {
        url: '/reviews/qual-travesseiro-escolher-guia-linhas-i-wanna-sleep',
        type: 'review',
        publishedAt: '2026-09-04',
      },
      {
        url: '/reviews/qual-cobertor-escolher-guia-linhas-i-wanna-sleep',
        type: 'review',
        publishedAt: '2026-09-07',
      },
      {
        url: '/reviews/i-wanna-sleep-ou-ortobom',
        type: 'review',
        publishedAt: '2026-10-16',
      },
      {
        url: '/reviews/travesseiro-i-wanna-sleep-ou-emma',
        type: 'review',
        publishedAt: '2026-10-12',
      },
      {
        url: '/reviews/pillow-top-magnum-iws-colchao-dor-nas-costas',
        type: 'review',
        publishedAt: '2026-10-03',
      },
      {
        url: '/reviews/i-wanna-sleep-cobertor-igloo-ficha-tecnica',
        type: 'review',
        publishedAt: '2026-07-16',
      },
      {
        url: '/reviews/melatonina-liquida-iws-ficha-tecnica',
        type: 'review',
        publishedAt: '2026-08-20',
      },
      {
        url: '/reviews/melatonina-gummy-iws-para-que-serve-como-tomar',
        type: 'review',
        publishedAt: '2026-08-26',
      },
      {
        url: '/reviews/sleepspray-kidz-iws-como-funciona-ritual-do-sono',
        type: 'review',
        publishedAt: '2026-09-29',
      },
      {
        url: '/reviews/aliv-head-gel-iws-mascara-termica-enxaqueca',
        type: 'review',
        publishedAt: '2026-08-04',
      },
    ],
    faqs: [
      {
        question: 'Qual é o cupom de desconto da I Wanna Sleep?',
        answer:
          'O cupom de desconto da I Wanna Sleep (também buscada como iwannasleep ou IWS) da nossa parceria é o CECIEMCASA, com 10% OFF em todo o site oficial para clientes novos e antigos, em todas as formas de pagamento, somando com as promoções e com os 5% do Pix.',
      },
      {
        question: 'O cupom CECIEMCASA vale para todos os produtos da I Wanna Sleep?',
        answer:
          'O cupom vale para compras no site da I Wanna Sleep. Confirme se o desconto aparece no checkout antes de finalizar.',
      },
      {
        question: 'Qual cupom I Wanna Sleep dá 10% para quem já é cliente?',
        answer:
          'O CECIEMCASA. Ele dá 10% em todo o site da I Wanna Sleep para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O cupom CECIEMCASA funciona em travesseiros, cobertores e acessórios?',
        answer:
          'Sim. Ele vale nos produtos vendidos no site, como travesseiros, cobertores, pillow top, roupa de cama e acessórios. Colchões e box são vendidos nas lojas físicas da I Wanna Sleep, fora do site.',
      },
      {
        question: 'Posso usar o cupom CECIEMCASA mais de uma vez?',
        answer:
          'A regra de reutilização depende da política da loja e da campanha vigente. Se houver limite por conta, CPF ou pedido, o checkout informa.',
      },
      {
        question: 'O cupom CECIEMCASA vale no Mercado Livre?',
        answer:
          'Não. O CECIEMCASA é usado no checkout do site oficial da I Wanna Sleep e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/33vyTDP',
      },
      {
        question: 'A I Wanna Sleep tem aplicativo?',
        answer:
          'Não. A I Wanna Sleep vende pelo site oficial, que funciona no navegador do celular e tem busca para achar os produtos. É lá que o CECIEMCASA vale: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'Não. O cupom dá desconto nos produtos. Pela central de ajuda da loja, o frete é grátis em compras acima de R$ 150, exceto colchões, box, baús e cabeceiras, e o prazo sai pelo CEP no fechamento da compra.',
      },
      {
        question: 'O cupom CECIEMCASA é cumulativo?',
        answer:
          'Sim. O CECIEMCASA soma com as promoções vigentes da loja oficial e com os 5% do Pix.',
      },
      {
        question: 'O link leva para a loja oficial?',
        answer:
          'Sim. O botão de compra aponta para o site oficial da I Wanna Sleep informado pela parceria.',
      },
      {
        question: 'Tem cupom I Wanna Sleep na Black Friday?',
        answer:
          'Tem. O cupom I Wanna Sleep CECIEMCASA dá 10% OFF em todo o site, em todas as formas de pagamento.',
      },
      {
        question: 'O cupom I Wanna Sleep vale na Black Friday?',
        answer:
          'Vale. O cupom I Wanna Sleep CECIEMCASA dá 10% OFF e soma com os preços da Black Friday. Nos kits da campanha, o carrinho mostra se o cupom entrou antes do pagamento.',
      },
      {
        question: 'O que fazer se o cupom CECIEMCASA não funcionar?',
        answer:
          'Verifique se o código foi digitado corretamente e se a campanha ainda está ativa. Se ainda assim não funcionar, avise pelo contato do site para que a informação seja revisada.',
      },
    ],
    monthlyHighlight: {
      scope: 'em todo o site',
      note: 'Válido para compras no site oficial da I Wanna Sleep',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'magalu',
    cartPrint: { article: 'cupom-magalu-em-casa-com-cecilia', src: '/images/reviews/magalu/magalu-cupom-aplicado.webp', alt: 'Campo de cupom com desconto aplicado na revisão do pedido', aspectRatio: 2.812 },
    brand: 'Magalu',
    officialUrl: 'https://www.magazineluiza.com.br/',
    offerUrl: 'https://www.magazinevoce.com.br/magazineemcasacomcecilia/',
    brandIcon: 'M',
    brandLogo: '/images/about/partners/magalu.webp',
    brandLogoAlt: 'Marca Magalu (Magazine Luiza)',
    bubble: { src: '/images/logos/bolinhas/magalu.png' },
    brandWatermark: '/images/logos/watermarks/magalu.webp',
    brandColor: '#0086FF',
    code: '100EMCASACOMCECILIA',
    discount: 'R$ 10 a R$ 100 OFF',
    discountNumber: 100,
    codeInstructions: [
      'Estes códigos da Cecília funcionam somente pelo navegador, na loja Magazine Você da Cecília: acesse a loja pelo navegador do celular ou computador (não funcionam no app do Magalu).',
      'Entre com a sua conta Magalu de sempre — o login é o mesmo do site e do app.',
      'Monte o carrinho com produtos vendidos e entregues pelo Magalu até atingir o valor mínimo da faixa desejada.',
      'O campo do código não fica na sacola: ele aparece na etapa de pagamento, depois de entrar na conta e escolher a entrega.',
      'No pagamento, aplique o código correspondente à sua faixa (ex.: 50EMCASACOMCECILIA para R$ 50 OFF em compras a partir de R$ 2.499,90).',
      'Confira se o desconto apareceu no resumo do pedido antes de finalizar.',
    ],
    category: 'Eletrônicos, eletrodomésticos, móveis e mais',
    // Fora da vitrine da home em português (Bruno, 16/11/2026); segue em /cupons e em /reviews.
    hideFromPortugueseHome: true,
    hubCategory: 'diversos',
    shortDescription: 'produtos vendidos e entregues pelo Magalu na loja Magazine Você da Cecília',
    longDescription:
      'Códigos exclusivos da parceria da Cecília com o Magalu, em 10 faixas de R$ 10 a R$ 100 OFF conforme o valor do carrinho, na primeira compra ou não. Válidos apenas na loja Magazine Você da Cecília, em produtos vendidos e entregues pelo Magalu. Testado no carrinho.',
    metaTitle: 'Cupom Magalu: até R$ 100 OFF com 100EMCASACOMCECILIA',
    metaDescription:
      'Cupom Magalu: 100EMCASACOMCECILIA dá até R$ 100 OFF na loja Magazine Você da Cecília. Vale só no navegador; veja as 10 faixas.',
    eligibleCategories:
      'Produtos vendidos e entregues pelo Magalu, conforme a faixa de valor mínimo de cada cupom',
    validity: 'Cupons ativos enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja Magazine Você',
    shipping: 'Calculado separadamente, conforme política do Magalu',
    combinable:
      'Soma com as promoções vigentes da loja e com o desconto do Pix; confirme o valor no checkout',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Vale sobre o preço em oferta, inclusive o da Black Friday, nos produtos vendidos e entregues pelo Magalu' },
      { benefit: 'pix', stacks: 'sim', condition: 'Soma com o desconto do Pix, que muda de produto para produto (de 0% a 12% nas listas que lemos)' },
      { benefit: 'outro-cupom', stacks: 'nao', condition: 'Vale um cupom por pedido: se o produto mostrar um cupom do Magalu, compare e use o que der mais desconto' },
      { benefit: 'frete', stacks: 'depende', condition: 'O desconto é só nos produtos; o frete é calculado pelo CEP' },
    ],
    paymentPerks: [
      'O código vale em todas as formas de pagamento',
      'No Pix, o desconto da loja muda por produto e aparece na página do item',
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'Confirmamos os 10 códigos como ativos no painel de afiliado da Cecília, onde eles são ativados. No checkout da loja Magazine Você da Cecília, pelo navegador, em produtos vendidos e entregues pelo Magalu, o desconto em reais da faixa alcançada aparece no resumo do pedido.',
    aboutBrand:
      'A loja Magazine Você da Cecília faz parte do programa oficial Influenciador Magalu (antigo Magazine Você), mantido pela Magazine Luiza S/A (CNPJ 47.960.950/0001-21). O domínio magazinevoce.com.br pertence à própria Magalu desde 2011, o que significa que quem vende, cobra, entrega e faz o pós-venda é o Magalu — e o login usado na loja é a conta Magalu que você já tem no site e no app. Os códigos desta campanha são criados pela Cecília para a própria loja: estes códigos da Cecília funcionam somente pelo navegador, na loja Magazine Você da Cecília — não no app do Magalu nem no site principal. Comprar por essa loja pode gerar comissão para o Em Casa com Cecília, sem custo extra para você: o preço e o desconto exibidos no checkout são exatamente os da sua faixa.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto do Magalu?',
        answer:
          'Na loja Magazine Você da Cecília, pelo navegador, os cupons vão de 10EMCASACOMCECILIA (R$ 10 OFF a partir de R$ 499,90) até 100EMCASACOMCECILIA (R$ 100 OFF a partir de R$ 4.999,90), em produtos vendidos e entregues pelo Magalu e em todas as formas de pagamento. Use o código da maior faixa que o seu carrinho alcançar; no app do Magalu, ele não funciona.',
      },
      {
        question: 'Os cupons funcionam no app do Magalu?',
        answer:
          'Não. Estes códigos da Cecília funcionam somente pelo navegador, na loja Magazine Você da Cecília (celular ou computador). No app do Magalu, o código não é aplicado.',
      },
      {
        question: 'Comprar na loja Magazine Você da Cecília é seguro? É golpe?',
        answer:
          'É seguro. A loja faz parte do programa oficial Influenciador Magalu, da Magazine Luiza S/A, e o domínio magazinevoce.com.br pertence à própria Magalu desde 2011. Seus dados de pagamento ficam apenas com o Magalu — nem a Cecília nem o site têm acesso a eles.',
      },
      {
        question: 'Qual código eu devo usar?',
        answer:
          'Depende do valor total do seu carrinho. Consulte a tabela de faixas nesta página: cada código exige uma compra mínima (ex.: 50EMCASACOMCECILIA para R$ 50 OFF em compras a partir de R$ 2.499,90). Use sempre o código da maior faixa que o seu carrinho alcançar.',
      },
      {
        question: 'Os cupons funcionam em qualquer produto?',
        answer:
          'Não. Estes códigos da Cecília valem apenas para produtos vendidos e entregues pelo Magalu, na loja Magazine Você da Cecília. Itens de lojistas parceiros (marketplace) não entram na regra — confira no checkout se o desconto foi aplicado.',
      },
      {
        question: 'Os cupons são cumulativos com outras promoções?',
        answer:
          'Sim. Os códigos da Cecília somam com as promoções vigentes da loja Magazine Você da Cecília e com o desconto do Pix. O valor final exibido no checkout é sempre a referência.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'Não. O desconto é aplicado apenas no valor dos produtos. O frete é calculado separadamente, conforme a política do Magalu para o seu CEP e os itens do pedido.',
      },
      {
        question: 'Preciso criar um cadastro novo para comprar na loja?',
        answer:
          'Não. Você entra com a sua conta Magalu de sempre — o mesmo login do site e do app do Magalu. Não é necessário criar um cadastro novo.',
      },
      {
        question: 'Existe cupom Magalu de R$ 100 de desconto?',
        answer:
          'Sim: o código 100EMCASACOMCECILIA dá R$ 100 OFF em compras a partir de R$ 4.999,90, válido para produtos vendidos e entregues pelo Magalu na loja Magazine Você da Cecília, pelo navegador. É a maior faixa desta campanha.',
      },
      {
        question: 'O cupom funciona para primeira compra?',
        answer:
          'Não há exigência de primeira compra: estes códigos da Cecília funcionam em qualquer pedido que atinja o valor mínimo da faixa escolhida, seja a sua primeira compra na loja ou não.',
      },
      {
        question: 'Cupom Magalu hoje: está funcionando?',
        answer:
          'A última confirmação dos 10 códigos foi em 1º de dezembro de 2026, no painel de afiliado da Cecília: todos estavam ativos. Esta página é atualizada sempre que algo muda na campanha — se um código deixar de funcionar, o aviso aparece aqui.',
      },
      {
        question: 'O cupom funciona no celular?',
        answer:
          'Sim, desde que a compra seja feita pelo navegador do celular (Chrome, Safari ou outro), na loja Magazine Você da Cecília. O que não funciona é o aplicativo do Magalu — o código só é aceito na loja, pelo navegador.',
      },
      {
        question: 'Cupom Magazine Luiza e cupom Magalu são a mesma coisa?',
        answer:
          'Sim, Magalu é o nome curto do Magazine Luiza. Nesta campanha, os códigos da Cecília funcionam exclusivamente na loja Magazine Você da Cecília, que é operada pelo próprio Magazine Luiza dentro do programa Influenciador Magalu.',
      },
      {
        question: 'Tem cupom Magalu na Black Friday?',
        answer:
          'Tem. Os cupons Magalu da Cecília dão de R$ 10 a R$ 100 OFF, conforme o valor do carrinho, em produtos vendidos e entregues pelo Magalu, na loja Magazine Você da Cecília.',
      },
      {
        question: 'O cupom Magalu vale na Black Friday?',
        answer:
          'Vale. Os cupons Magalu da Cecília, de R$ 10 a R$ 100 OFF, valem sobre o preço da Black Friday, com todas as formas de pagamento, na loja Magazine Você da Cecília, pelo navegador.',
      },
      {
        question: 'Comprar com o cupom gera comissão para a Cecília?',
        answer:
          'Sim, e vale ser transparente: compras feitas na loja Magazine Você da Cecília geram uma comissão paga pelo Magalu, sem custo extra para você. E quando você usa qualquer um destes cupons, o valor do desconto é abatido da comissão que a Cecília receberia pelo pedido — ou seja, o desconto sai da comissão dela, não do seu bolso.',
      },
    ],
    status: 'ativo',
    featured: false,
    relatedContent: [
      {
        url: '/reviews/cupom-magalu-em-casa-com-cecilia',
        type: 'review',
        publishedAt: '2026-07-17',
      },
      { url: '/reviews/black-friday-magalu', type: 'review', publishedAt: '2026-10-11' },
      { url: '/reviews/cupom-magalu-primeira-compra', type: 'review', publishedAt: '2026-11-12' },
      { url: '/reviews/magazine-voce-e-confiavel', type: 'review', publishedAt: '2026-10-12' },
    ],
    monthlyHighlight: {
      scope: 'na loja Magazine Você da Cecília',
      note: 'Estes códigos da Cecília funcionam somente pelo navegador, na loja Magazine Você da Cecília, em produtos vendidos e entregues pelo Magalu — não funcionam no app do Magalu',
    },
    tiers: [
      { code: '10EMCASACOMCECILIA', discount: 'R$ 10 OFF', minPurchase: 'R$ 499,90' },
      { code: '20EMCASACOMCECILIA', discount: 'R$ 20 OFF', minPurchase: 'R$ 999,90' },
      { code: '30EMCASACOMCECILIA', discount: 'R$ 30 OFF', minPurchase: 'R$ 1.499,90' },
      { code: '40EMCASACOMCECILIA', discount: 'R$ 40 OFF', minPurchase: 'R$ 1.999,90' },
      { code: '50EMCASACOMCECILIA', discount: 'R$ 50 OFF', minPurchase: 'R$ 2.499,90' },
      { code: '60EMCASACOMCECILIA', discount: 'R$ 60 OFF', minPurchase: 'R$ 2.999,90' },
      { code: '70EMCASACOMCECILIA', discount: 'R$ 70 OFF', minPurchase: 'R$ 3.499,90' },
      { code: '80EMCASACOMCECILIA', discount: 'R$ 80 OFF', minPurchase: 'R$ 3.999,90' },
      { code: '90EMCASACOMCECILIA', discount: 'R$ 90 OFF', minPurchase: 'R$ 4.499,90' },
      { code: '100EMCASACOMCECILIA', discount: 'R$ 100 OFF', minPurchase: 'R$ 4.999,90' },
    ],
  },
  {
    offerMode: 'discount-code',
    slug: 'letseatit',
    cartPrint: { article: 'cupom-mauad-lets-eat-it-como-usar', src: '/images/reviews/letseatit/passo-4-desconto-mauad-resumo.webp', alt: 'Resumo do pedido na Let\'s Eat It: subtotal de R$ 3.582,10, desconto MAUAD de R$ 179,10, frete calculado na próxima etapa e total de R$ 3.403,00', aspectRatio: 2.686 },
    brand: "Let's Eat It",
    officialUrl: 'https://letseatit.com.br/',
    offerUrl:
      'https://letseatit.com.br/?utm_source=embaixador&utm_medium=emcasacomcecilia&utm_campaign=inbazz&utm_content=organico',
    brandIcon: 'LEI',
    brandLogo: '/images/about/partners/letseatit-icon.png',
    brandLogoAlt: "Marca Let's Eat It",
    bubble: { src: '/images/logos/bolinhas/letseatit.png' },
    brandWatermark: '/images/logos/watermarks/letseatit.webp',
    brandColor: '#56624B',
    code: 'MAUAD',
    discount: '5% OFF',
    discountNumber: 5,
    category: 'Casa, cozinha e presentes',
    hubCategory: 'casa',
    shortDescription: "todo o site Let's Eat It",
    longDescription:
      'O cupom Let\'s Eat It MAUAD dá 5% OFF no site, para quem compra pela primeira vez e para quem já é cliente, soma com as promoções, a pré-venda e os 5% do Pix, e vale em todas as formas de pagamento. Testado no carrinho.',
    metaTitle: "Cupom Let's Eat It: MAUAD 5% OFF + Pix",
    metaTitleMonth: true,
    metaDescription:
      'Cupom Let\'s Eat It: MAUAD dá 5% OFF no site oficial para cliente novo ou antigo, somando com promoções, pré-venda e os 5% do Pix.',
    eligibleCategories: "Todo o site Let's Eat It, conforme regras da loja",
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping: 'Calculado separadamente, conforme política da loja',
    combinable:
      'Soma com as promoções vigentes do site, inclusive em pré-venda, e com o desconto de 5% do Pix; vale com todas as formas de pagamento; a soma com outros cupons segue as regras da loja',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Soma com as promoções do site, inclusive o Outlet e a pré-venda' },
      { benefit: 'pix', stacks: 'sim', condition: 'Soma com os 5% de desconto do Pix que muitos produtos têm' },
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'O MAUAD deu R$ 6,45 de desconto na caneca de cerâmica Cotton Le Creuset de 100 ml, que estava a R$ 129,00. O total ficou em R$ 122,55 antes do frete.',
    aboutBrand:
      "A Let's Eat It é uma loja online brasileira de casa e presentes, com curadoria de marcas como Le Creuset, KitchenAid, Porto Brasil e Bohemia Crystal. O catálogo cobre mesa posta, cozinha, bar, café e chá, decoração, outdoor e eletrodomésticos — itens que conversam com a rotina de quem cozinha e recebe em casa. O cupom MAUAD, com o sobrenome da Cecília, entra como benefício para quem acompanha o Em Casa com Cecília e quer economizar no site oficial. Como regras de desconto, frete e aplicação podem variar por campanha e produto, a recomendação é sempre conferir o desconto no checkout antes de finalizar a compra.",
    relatedContent: [
      {
        title: "Como usar o cupom MAUAD na Let's Eat It",
        url: '/reviews/cupom-mauad-lets-eat-it-como-usar',
        type: 'review',
        publishedAt: '2026-10-03',
      },
      {
        title: "Black Friday Let's Eat It: o que comprar",
        url: '/reviews/black-friday-letseatit',
        type: 'review',
        publishedAt: '2026-10-09',
      },
      {
        title: "Let's Eat It é boa? O que a loja vende",
        url: '/reviews/lets-eat-it-e-boa',
        type: 'review',
        publishedAt: '2026-11-04',
      },
      {
        title: 'Le Creuset vale a pena?',
        url: '/reviews/le-creuset-vale-a-pena',
        type: 'review',
        publishedAt: '2026-10-12',
      },
      {
        url: '/reviews/le-creuset-qual-tamanho-escolher',
        type: 'review',
        publishedAt: '2026-10-26',
      },
      {
        title: 'Porto Brasil é boa?',
        url: '/reviews/porto-brasil-e-boa',
        type: 'review',
        publishedAt: '2026-10-12',
      },
      {
        title: 'Mesa posta de Natal: o que precisa e quanto custa',
        url: '/reviews/mesa-posta-natal-o-que-precisa-quanto-custa',
        type: 'review',
        publishedAt: '2026-10-20',
      },
      {
        title: "Casa Let's: a loja física da Let's Eat It",
        url: '/reviews/lets-eat-it-loja-fisica-endereco',
        type: 'review',
        publishedAt: '2026-11-21',
      },
      {
        title: "Let's Eat It no Reclame Aqui",
        url: '/reviews/lets-eat-it-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-10-03',
      },
    ],
    faqs: [
      {
        question: "Qual é o cupom de desconto da Let's Eat It?",
        answer:
          "O cupom de desconto da Let's Eat It (também buscada como Lets Eat It ou letseatit) da nossa parceria é o MAUAD, com 5% OFF em todo o site oficial para clientes novos e antigos, em todas as formas de pagamento, somando com promoções, pré-venda e os 5% do Pix. No checkout de 01/12/2026, a caneca Le Creuset de 100 ml saiu de R$ 129,00 por R$ 122,55.",
      },
      {
        question: "O cupom MAUAD vale para todos os produtos da Let's Eat It?",
        answer:
          "O cupom MAUAD dá 5% OFF em compras no site da Let's Eat It. Se algum item ou campanha tiver regra própria, o checkout informa; confirme o desconto no resumo do pedido antes de finalizar.",
      },
      {
        question: 'O cupom vale no site letseatit.com.br?',
        answer:
          'Sim. O MAUAD vale no site oficial da Let\'s Eat It, o letseatit.com.br, que muita gente procura como "Lets Eat It" ou "letseatit". O código vai no campo de cupom do carrinho.',
      },
      {
        question: 'O cupom MAUAD vale no Pix e em outras formas de pagamento?',
        answer:
          "Sim. O MAUAD vale com todas as formas de pagamento da Let's Eat It e soma com o desconto de 5% que muitos produtos têm no Pix.",
      },
      {
        question: "O cupom MAUAD vale na primeira compra na Let's Eat It?",
        answer: 'Sim. O MAUAD vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom Let\'s Eat It dá 5% para quem já é cliente?',
        answer:
          'O MAUAD. Ele dá 5% no site da Let\'s Eat It para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'Existe cupom Let\'s Eat It de 10%?',
        answer:
          'O código que confirmamos no checkout é o MAUAD, com 5% de desconto. Confira no resumo se o produto também tem desconto no Pix ou preço promocional.',
      },
      {
        question: 'O cupom MAUAD vale no Mercado Livre?',
        answer:
          "Não. O MAUAD é usado no checkout do site oficial da Let's Eat It e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.",
        mercadoLivreUrl: 'https://meli.la/1RHKLYr',
      },
      {
        question: "A Let's Eat It tem aplicativo?",
        answer:
          "Não. A Let's Eat It vende pelo site oficial, que funciona no navegador do celular e tem busca para achar os produtos. É lá que o MAUAD vale: digite o código no campo de cupom, antes de pagar.",
      },
      {
        question: 'Por que o cupom se chama MAUAD?',
        answer:
          'MAUAD é o sobrenome da Cecília Mauad, criadora do Em Casa com Cecília. É o código oficial da parceria com a loja.',
      },
      {
        question: 'Posso usar o cupom MAUAD mais de uma vez?',
        answer:
          'A regra de reutilização depende da política da loja e da campanha vigente. Se houver limite por conta, CPF ou pedido, o checkout informa.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'Não necessariamente. O cupom aplica desconto nos produtos; frete, prazo e condições de entrega seguem a política da loja oficial.',
      },
      {
        question: 'O que fazer se o cupom MAUAD não funcionar?',
        answer:
          "Confira se não há outro cupom no pedido e se o código foi digitado sem espaços no campo de cupom do site letseatit.com.br; no Mercado Livre ele não vale. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.",
      },
      {
        question: 'O cupom MAUAD é cumulativo?',
        answer:
          'Sim. O MAUAD soma com as promoções elegíveis e com o desconto de 5% do Pix nos produtos que oferecem esse benefício. Confira o total no checkout.',
      },
      {
        question: 'O link leva para a loja oficial?',
        answer:
          "Sim. O botão de compra aponta para o site oficial da Let's Eat It, com a identificação da parceria da Cecília.",
      },
      {
        question: "Tem cupom Let's Eat It na Black Friday?",
        answer:
          "Tem. O cupom Let's Eat It MAUAD dá 5% OFF em todo o site, em todas as formas de pagamento, e é o mesmo código do resto do ano.",
      },
      {
        question: "O cupom Let's Eat It vale na Black Friday?",
        answer:
          "Vale. O cupom Let's Eat It MAUAD dá 5% OFF e soma com os preços promocionais elegíveis. Confira o preço final no checkout durante cada campanha.",
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: "Vale com todas as formas de pagamento no site oficial da Let's Eat It e soma com o desconto do Pix",
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'insider',
    cartPrint: { article: 'cupom-emcasacomcecilia-insider-store-como-usar', src: '/images/reviews/insider/insider-passo-4-desconto-ativado.webp', alt: 'Mensagem Melhor desconto ativado no checkout da Insider, com a etiqueta do cupom EMCASACOMCECILIA abaixo do campo Cupom de desconto ou Gift Card', aspectRatio: 1.343 },
    brand: 'Insider',
    officialUrl: 'https://www.insiderstore.com.br/',
    offerUrl:
      'https://www.insiderstore.com.br/discount/EMCASACOMCECILIA?redirect=/collections/outlet/?utm_source=influmkt&utm_medium=3c994aaa&utm_campaign=EMCASACOMCECILIA&cupom=EMCASACOMCECILIA',
    brandIcon: 'INS',
    brandLogo: '/images/about/partners/insider-icon.png',
    brandLogoAlt: 'Marca Insider',
    bubble: { src: '/images/logos/bolinhas/insider.png' },
    brandWatermark: '/images/logos/watermarks/insider.webp',
    brandColor: '#1A1A1A',
    code: 'EMCASACOMCECILIA',
    discount: '15% OFF',
    discountNumber: 15,
    category: 'Moda e roupas tecnológicas',
    hubCategory: 'moda',
    shortDescription: 'compras online na Insider, exceto lançamentos',
    longDescription:
      'O cupom Insider EMCASACOMCECILIA dá 15% OFF na primeira compra e nas seguintes, sem valor mínimo, nos produtos elegíveis da loja online: o desconto não diminui para quem já é cliente. Vale também no Outlet e nos kits elegíveis em promoção. Não vale em lançamentos nem na loja física, e a loja aceita um cupom por pedido.',
    metaTitle: 'Cupom Insider: EMCASACOMCECILIA 15% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Insider: 15% OFF com EMCASACOMCECILIA na primeira compra e nas seguintes, sem mínimo. Vale no Outlet. Não vale em lançamentos.',
    eligibleCategories: 'Produtos da loja online da Insider, exceto lançamentos',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping: 'Frete grátis em compras acima de R$ 399, segundo a política de frete da loja; o valor conta depois do cupom',
    combinable:
      'Soma com as promoções vigentes da loja online, inclusive o Outlet e os kits com preço promocional; não acumula com outro cupom: a loja aceita um cupom por pedido',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Vale no Outlet e nos kits elegíveis em promoção; lançamentos ficam de fora' },
      { benefit: 'pix', stacks: 'sim', condition: 'Soma com o desconto do Pix, quando a loja oferece; o percentual aparece na hora do pagamento' },
      { benefit: 'outro-cupom', stacks: 'nao', condition: 'A loja aceita um cupom por pedido' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis em compras acima de R$ 399; o valor conta depois do cupom' },
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'No checkout da Camiseta Premium NEXTECH T-Shirt Masculina Off White tamanho M, o código EMCASACOMCECILIA deu R$ 21,94 de desconto sobre R$ 146,30. O total ficou em R$ 124,36 antes do frete.',
    codeInstructions: [
      'Copie o código EMCASACOMCECILIA no card acima.',
      'Acesse a loja online da Insider pelo botão indicado: o link já leva o cupom para o carrinho.',
      'Adicione os produtos desejados ao carrinho. Lançamentos não entram no desconto.',
      'Se o cupom não aparecer aplicado, cole o código no campo de cupom antes de finalizar.',
      'Confira os 15% de desconto no resumo do pedido antes de pagar.',
    ],
    aboutBrand:
      'A Insider é uma marca brasileira de roupas com tecnologia têxtil, que cria peças funcionais e com proposta sustentável: camisetas, underwear, roupas esportivas e acessórios para usar no dia a dia. O cupom EMCASACOMCECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília e vale nas compras da loja online, com exceção dos lançamentos. Ele não vale nas lojas físicas e não acumula com outro cupom no mesmo pedido. O cupom dá 15% OFF, e o desconto aparece no carrinho quando o código é aceito; a recomendação é conferir o resumo do pedido antes de finalizar.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Insider?',
        answer:
          'É o EMCASACOMCECILIA, com 15% OFF no site oficial da Insider Store, sem valor mínimo e em todas as formas de pagamento. Não vale em lançamentos, na loja física, no Mercado Livre nem em pedido pago com saldo de gift card, e a loja aceita um cupom por pedido.',
      },
      {
        question: 'O cupom EMCASACOMCECILIA vale para todos os produtos da Insider?',
        answer:
          'Não para todos. O cupom vale nas compras da loja online, exceto produtos de lançamento. Se um item não receber o desconto, o carrinho mostra; confira o resumo do pedido antes de finalizar.',
      },
      {
        question: 'Quanto de desconto o cupom EMCASACOMCECILIA dá?',
        answer:
          'O EMCASACOMCECILIA dá 15% OFF nos produtos elegíveis da loja online, na primeira compra e nas seguintes, sem valor mínimo. O desconto aparece em cada item do resumo do pedido assim que o código é aceito.',
      },
      {
        question: 'Existe cupom Insider de 20%, 25% ou 30%?',
        answer:
          'Com código, o maior desconto que testamos na Insider é o do EMCASACOMCECILIA: 15% OFF para clientes novos e antigos, sem valor mínimo, nos produtos elegíveis da loja online, inclusive Outlet e kits em promoção. Lançamentos ficam de fora. Ao comparar com percentuais maiores, confira se o desconto anunciado vem de um código, de uma seleção promocional ou da combinação de benefícios.',
      },
      {
        question: 'O cupom EMCASACOMCECILIA está funcionando hoje?',
        answer:
          'Sim. No teste mais recente, o EMCASACOMCECILIA foi aplicado na Camiseta Premium NEXTECH T-Shirt Masculina. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'O cupom Insider vale na primeira compra? É melhor que o de boas-vindas?',
        answer:
          'Vale, e o desconto é o mesmo: o cupom de boas-vindas da Insider, liberado na primeira compra para quem cadastra o e-mail no site, também é de 15%. Como a loja aceita um cupom por pedido, os dois não somam. A diferença é que o EMCASACOMCECILIA não pede cadastro e vale também para quem já comprou.',
      },
      {
        question: 'Qual cupom Insider dá 15% para quem já é cliente?',
        answer:
          'O EMCASACOMCECILIA. Ele dá 15% nos produtos elegíveis da loja online para quem compra pela primeira vez e para quem já comprou: o desconto não diminui nas compras seguintes. Lançamentos ficam de fora, e a loja aceita um cupom por pedido.',
      },
      {
        question: 'Posso usar o cupom junto com outro cupom?',
        answer:
          'Não. A Insider aceita um cupom por pedido, e descontos de cupons diferentes não se somam.',
      },
      {
        question: 'O EMCASACOMCECILIA é cupom de influenciadora?',
        answer:
          'Sim. É o código da Cecília, do Em Casa com Cecília, testado por nós no checkout. Ele não soma com o cupom de outra influenciadora: a Insider aceita um cupom por pedido.',
      },
      {
        question: 'O cupom acumula com produtos em promoção?',
        answer:
          'Sim, nas ofertas elegíveis da loja online. Confira o desconto e a elegibilidade de brindes no resumo do pedido.',
      },
      {
        question: 'Tem cupom Insider na Black Friday?',
        answer:
          'Tem. O cupom Insider EMCASACOMCECILIA dá 15% OFF na loja online, em todas as formas de pagamento, fora os lançamentos, e é o mesmo código do resto do ano.',
      },
      {
        question: 'O cupom Insider vale na Black Friday?',
        answer:
          'O EMCASACOMCECILIA dá 15% nos produtos elegíveis. Durante a Black Friday, confira as regras da oferta e compare o total com o do código da campanha, pois a Insider aceita um cupom por pedido.',
      },
      {
        question: 'O cupom vale nas lojas físicas da Insider?',
        answer: 'Não. O cupom EMCASACOMCECILIA é para compras na loja online.',
      },
      {
        question: 'O cupom EMCASACOMCECILIA vale no Mercado Livre?',
        answer:
          'Não. O EMCASACOMCECILIA é usado no checkout da loja online da Insider e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/2TijWRi',
      },
      {
        question: 'A Insider tem aplicativo?',
        answer:
          'Não. A Insider vende pelo site oficial, que funciona no navegador do celular e tem busca para achar os produtos. É lá que o EMCASACOMCECILIA vale: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'O link já aplica o cupom?',
        answer:
          'Sim. O botão leva à loja online com o cupom EMCASACOMCECILIA já carregado no carrinho. Se ele não aparecer aplicado, digite o código no campo de cupom antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não dá frete grátis. A Insider tem frete grátis em compras acima de R$ 399, e o valor conta depois do cupom.',
      },
      {
        question: 'O que fazer se o cupom EMCASACOMCECILIA não funcionar?',
        answer:
          'Veja se o item não é lançamento, que fica fora do desconto, e se não há outro cupom no pedido: a Insider aceita um por pedido. O cupom vale só na loja online, não nas lojas físicas nem no Mercado Livre. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    relatedContent: [
      {
        title: 'Como usar o cupom EMCASACOMCECILIA na Insider Store',
        url: '/reviews/cupom-emcasacomcecilia-insider-store-como-usar',
        type: 'review',
        publishedAt: '2026-10-05',
      },
      {
        title: 'Insider Store é confiável? CNPJ, loja física e trocas',
        url: '/reviews/insider-store-e-confiavel',
        type: 'review',
        publishedAt: '2026-10-05',
      },
      {
        title: 'Insider Store no Reclame Aqui: nota e reclamações',
        url: '/reviews/insider-store-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-10-05',
      },
      {
        title: 'Black Friday Insider: o que comprar e a conta com o cupom',
        url: '/reviews/black-friday-insider',
        type: 'review',
        publishedAt: '2026-10-10',
      },
      {
        title: 'Kit Insider: quando compensa mais que a peça avulsa',
        url: '/reviews/kit-insider-quando-compensa',
        type: 'review',
        publishedAt: '2026-10-30',
      },
    ],
    monthlyHighlight: {
      scope: 'na loja online',
      note: 'Válido nas compras online da Insider, exceto lançamentos e lojas físicas',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'affiliate-link',
    slug: 'shein',
    brand: 'SHEIN',
    officialUrl: 'https://br.shein.com/',
    offerUrl: 'https://br.shein.com/ark/5231?test=5051&url_from=affiliate_koc_6177013015&scene=1&ad_type=KOC&language=pt-br&siteuid=br&version_bid=101804616,101804641&version_eid=100693341&landing_page_id=5231&ad_test_id=49940&campaign=picklist&koc_id=6177013015&requestId=903986f526dd9d1c&search_redir=1&src_module=search&ici=s1%60EditSearch%604CW5Y%60_fb%60d1%60PageOthers&src_identifier=st%3D2%60sc%3D4CW5Y%60sr%3D0%60ps%3D1&tv_b=2&src_tab_page_id=page_home1786396601153&search_words=4CW5Y&campaign_id=20',
    brandIcon: 'S',
    brandLogo: '/images/about/partners/shein.webp',
    brandLogoAlt: 'Marca SHEIN',
    bubble: { src: '/images/logos/bolinhas/shein.png' },
    brandWatermark: '/images/logos/watermarks/shein.webp',
    brandColor: '#111111',
    discount: 'Promoções e descontos',
    offerTypeLabel: 'oferta',
    offerTypeLabelPlural: 'ofertas',
    offerActionLabel: 'Ver ofertas na SHEIN',
    category: 'Moda, acessórios, beleza e casa',
    hubCategory: 'moda',
    hubCard: 'reduzido',
    shortDescription: 'link principal, código de indicação e campanhas vigentes',
    longDescription:
      'O 4CW5Y é o código de indicação da Cecília: abre uma seleção da SHEIN com promoções e descontos. O botão abaixo já leva até ela; se preferir, copie o código e pesquise no app ou no site. Outras campanhas estão disponíveis abaixo.',
    metaTitle: 'SHEIN: 4CW5Y na busca e campanha K49L457',
    metaDescription:
      'Indicação SHEIN 4CW5Y: use o link da Cecília ou pesquise 4CW5Y na busca para ver a seleção de ofertas. Campanha K49L457: cupom de 50% para novos.',
    eligibleCategories:
      'Moda, acessórios, beleza, casa e demais categorias elegíveis em cada campanha',
    validity: 'Links e campanhas sujeitos a alteração; confira as condições exibidas pela SHEIN',
    reusable: 'Conforme as regras apresentadas pela SHEIN em cada campanha',
    shipping: 'Calculado pela SHEIN conforme endereço, produtos e campanha',
    combinable: 'Pode variar por campanha, conta e produto; confira o valor final antes de pagar',
    lastVerified: '2026-12-01',
    aboutBrand:
      'A SHEIN é uma plataforma internacional de moda, acessórios, beleza e itens para casa. A página reúne o link principal da Cecília, o código de indicação informado pela parceria e campanhas que podem mudar ao longo do tempo. Links de produto específicos pertencem aos artigos de haul e reviews, porque disponibilidade, preço e estoque variam por peça. Compras feitas pelos links indicados podem gerar comissão para o Em Casa com Cecília, sem custo adicional para quem compra.',
    faqs: [
      {
        question: 'O código 4CW5Y é um cupom de desconto da SHEIN?',
        answer:
          'Não é cupom de checkout: o 4CW5Y é o código de indicação da Cecília. Ele abre uma página da SHEIN com uma seleção de produtos, promoções e descontos; quanto e em quais peças fica a critério da SHEIN. O botão desta página já abre essa seleção. Se preferir, copie o 4CW5Y e pesquise no app ou no site da SHEIN.',
      },
      {
        question: 'Preciso copiar e colar o 4CW5Y?',
        answer:
          'Não. O botão “Ver ofertas na SHEIN” desta página já abre a seleção do 4CW5Y. Copiar o código e pesquisar na busca do app ou do site da SHEIN leva à mesma página. Ele não vai no campo de cupom do checkout.',
      },
      {
        question: 'O que é o código 37S3442 na SHEIN?',
        answer:
          '37S3442 é o código de busca da campanha vigente de produtos selecionados. Os descontos são por tempo limitado e podem variar conforme o item.',
      },
      {
        question: 'Quem pode usar o código K49L457?',
        answer:
          'A campanha K49L457 dá cupom de 50% apenas para novos usuários: pesquise o código no aplicativo SHEIN ou abra o link da campanha. A elegibilidade e o desconto final são confirmados pela SHEIN na conta e no checkout.',
      },
      {
        question: 'Os links e códigos da SHEIN são permanentes?',
        answer:
          'Não. O link principal e as campanhas são reconferidos, mas a SHEIN pode reemitir links, encerrar campanhas ou alterar condições. A data de verificação desta página indica quando os dados foram revisados.',
      },
      {
        question: 'Comprar pelos links gera comissão para a Cecília?',
        answer:
          'Pode gerar. A SHEIN pode pagar comissão ao Em Casa com Cecília por compras atribuídas aos links da parceria, sem custo adicional para quem compra.',
      },
    ],
    linkInstructions: [
      'Toque em “Ver ofertas na SHEIN”: o link da Cecília já abre a página do 4CW5Y, sem copiar nada.',
      'Se preferir, copie o 4CW5Y e pesquise na busca do app ou do site da SHEIN.',
      'Para uma campanha específica, use o código de busca ou o botão correspondente nesta página.',
      'Confira os descontos de cada peça, a elegibilidade e o prazo na SHEIN.',
      'Verifique o valor final antes de concluir a compra.',
    ],
    linkNote:
      'O link da Cecília já abre a página do 4CW5Y, com promoções e descontos escolhidos pela SHEIN. Os códigos de indicação e de campanha também podem ser pesquisados no app ou no site, e nenhum deles vai no checkout.',
    cartPrint: {
      article: 'codigo-de-indicacao-shein',
      src: '/images/reviews/shein/shein-busca-4cw5y.webp',
      alt: 'Barra de busca da SHEIN com o código 4CW5Y digitado, que aparece na tela como 4Cw5y',
      aspectRatio: 1.4722,
      caption: 'Exemplo do 4CW5Y na busca da SHEIN, que é onde o código de indicação entra. A pesquisa abre uma página de promoções, e o desconto de cada peça é a SHEIN que define.',
    },
    affiliateAccountId: '6177013015',
    referral: {
      code: '4CW5Y',
      label: 'Código de indicação da Cecília',
      instructions: 'O botão desta página já abre a seleção do 4CW5Y. Se preferir, copie o código e pesquise no app ou no site da SHEIN: ele abre uma página com promoções e descontos escolhidos pela SHEIN.',
      verifiedAt: '2026-12-01',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'affiliate-link',
    slug: 'temu',
    brand: 'Temu',
    officialUrl: 'https://www.temu.com/br',
    // Link de afiliado como veio do Bruno (16/11/2026); a Temu leva o visitante à loja da região dele. Não editar.
    offerUrl: 'https://temu.to/k/glfwht5gllj',
    brandIcon: 'T',
    brandLogo: '/images/about/partners/temu.png',
    brandLogoAlt: 'Marca Temu',
    bubble: { src: '/images/logos/bolinhas/temu.png', background: '#FB7701' },
    brandWatermark: '/images/logos/watermarks/temu.webp',
    brandColor: '#FB7701',
    discount: 'Promoções',
    offerTypeLabel: 'oferta',
    offerTypeLabelPlural: 'ofertas',
    offerActionLabel: 'Ver ofertas na Temu',
    category: 'Moda, casa, eletrônicos e utilidades',
    hubCategory: 'diversos',
    hubCard: 'reduzido',
    // Fora da vitrine da home em português (Bruno, 16/11/2026); segue em /cupons, em /reviews e nos outros idiomas.
    hideFromPortugueseHome: true,
    shortDescription: 'link da Cecília para as promoções da loja',
    longDescription:
      'O Em Casa com Cecília não tem cupom na Temu: o botão abaixo abre a loja pelo link da Cecília, com as promoções que estiverem no ar. O preço e o desconto de cada produto são os que a Temu mostra na página e no carrinho.',
    metaTitle: 'Cupom Temu? Ofertas ativas, frete e devolução',
    metaDescription:
      'Link da Cecília para a Temu: promoções da loja, frete grátis a partir de R$ 69 e devolução em até 90 dias da compra. Não há cupom nosso na Temu.',
    eligibleCategories: 'Todas as categorias da Temu; cada promoção vale para os produtos que a loja indicar',
    validity: 'As promoções mudam sem aviso: vale o preço que a Temu mostra no dia da compra',
    reusable: 'O link pode ser usado em toda compra',
    shipping: 'Envio padrão: R$ 15 em pedidos abaixo de R$ 69 e grátis a partir de R$ 69; a Temu informa de 17 a 30 dias para a entrega',
    combinable: 'O link não dá desconto próprio: valem as promoções que a Temu mostrar na página do produto e no carrinho',
    lastVerified: '2026-12-01',
    aboutBrand:
      'A Temu é uma loja online internacional que vende moda, itens para casa, eletrônicos e utilidades, com envio para o Brasil. Esta página reúne o link da Cecília e as regras de frete e de devolução publicadas pela loja. Compras feitas pelo link podem gerar comissão para o Em Casa com Cecília, sem custo adicional para quem compra.',
    faqs: [
      {
        question: 'Tem cupom de desconto da Temu?',
        answer:
          'Não. O Em Casa com Cecília tem um link de afiliado da Temu, não um cupom: o link abre a loja com as promoções que estiverem no ar, e o desconto de cada produto é o que a Temu mostra.',
      },
      {
        question: 'Quanto é o frete da Temu?',
        answer:
          'Em 01/12/2026, a página de envio da Temu informava R$ 15 no envio padrão para pedidos abaixo de R$ 69 e frete grátis a partir de R$ 69, com entrega em 17 a 30 dias e de 1 a 3 dias para processar o pedido.',
      },
      {
        question: 'Como funciona a devolução na Temu?',
        answer:
          'Pela política da Temu, o prazo é de 90 dias a partir da data da compra para a maioria dos itens, e nunca menos de 7 dias depois do recebimento. A primeira devolução de cada pedido é grátis; da segunda em diante, a Temu desconta R$ 35 do reembolso. Roupa usada, lavada ou sem etiqueta não volta, e eletrônicos podem ter prazo de 45, 60 ou 90 dias, conforme o vendedor.',
      },
      {
        question: 'Quais formas de pagamento a Temu aceita?',
        answer:
          'Pela central de ajuda da Temu, lida em 01/12/2026: cartão de crédito e de débito (Visa, Mastercard, Hipercard, Elo, Maestro, American Express, Discover, Diners Club e JCB), Pix, boleto, PayPal, Apple Pay, Google Pay e créditos da Temu.',
      },
      {
        question: 'A Temu cobra imposto de importação?',
        answer:
          'Sim. A Temu participa do Remessa Conforme e cobra os impostos no pedido. Em pedidos de até US$ 50, o imposto de importação é zero e o ICMS vai de 17% a 20%, conforme o estado. Acima de US$ 50 e até US$ 3.000, o imposto de importação é de 60%, com dedução de US$ 30, e o ICMS continua valendo. As regras são da central de ajuda da Temu, lida em 01/12/2026.',
      },
      {
        question: 'Preciso copiar algum código para comprar pelo link?',
        answer:
          'Não. Basta abrir a Temu pelo botão desta página e comprar normalmente. Não há código nosso para colar no carrinho.',
      },
      {
        question: 'Comprar pelo link gera comissão para a Cecília?',
        answer:
          'Pode gerar. A Temu pode pagar comissão ao Em Casa com Cecília por compras atribuídas ao link, sem custo adicional para quem compra.',
      },
    ],
    linkInstructions: [
      'Toque em “Ver ofertas na Temu”: o link da Cecília abre a loja, sem copiar nada.',
      'Escolha os produtos e confira o preço e a promoção de cada um na página dele.',
      'No carrinho, veja o frete: o envio padrão é grátis a partir de R$ 69.',
      'Confira o valor final, com os impostos, antes de concluir a compra.',
    ],
    linkNote:
      'O link da Cecília não dá desconto próprio nem leva código: o preço e as promoções são os que a Temu mostra na página do produto e no carrinho.',
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'affiliate-link',
    slug: 'aliexpress',
    brand: 'AliExpress',
    officialUrl: 'https://pt.aliexpress.com/',
    // Link de afiliado como veio do Bruno (16/11/2026); o AliExpress leva o visitante à loja da região dele. Não editar.
    offerUrl: 'https://s.click.aliexpress.com/e/_c37RSyBR',
    brandIcon: 'AE',
    brandLogo: '/images/about/partners/aliexpress.webp',
    brandLogoAlt: 'Marca AliExpress',
    bubble: { src: '/images/logos/bolinhas/aliexpress.png' },
    brandWatermark: '/images/logos/watermarks/aliexpress.webp',
    brandColor: '#191919',
    discount: 'Promoções',
    offerTypeLabel: 'oferta',
    offerTypeLabelPlural: 'ofertas',
    offerActionLabel: 'Ver ofertas no AliExpress',
    category: 'Eletrônicos, moda, casa e acessórios',
    hubCategory: 'diversos',
    hubCard: 'reduzido',
    // Fora da vitrine da home em português (Bruno, 16/11/2026); segue em /cupons, em /reviews e nos outros idiomas.
    hideFromPortugueseHome: true,
    shortDescription: 'link da Cecília para as promoções da loja',
    longDescription:
      'O Em Casa com Cecília não tem cupom no AliExpress: o botão abaixo abre a loja pelo link da Cecília, com as promoções que estiverem no ar. O preço, o frete e o prazo de cada produto são os que o AliExpress mostra na página dele.',
    metaTitle: 'Cupom AliExpress? Ofertas ativas, frete e devolução',
    metaDescription:
      'Link da Cecília para o AliExpress: promoções da loja, frete e prazo na página de cada produto e as regras de devolução. Não há cupom nosso no AliExpress.',
    eligibleCategories: 'Todas as categorias do AliExpress; cada promoção vale para os produtos que a loja indicar',
    validity: 'As promoções mudam sem aviso: vale o preço que o AliExpress mostra no dia da compra',
    reusable: 'O link pode ser usado em toda compra',
    shipping: 'O frete e o prazo de entrega aparecem na página de cada produto e mudam conforme o vendedor e o local de envio',
    combinable: 'O link não dá desconto próprio: valem as promoções que o AliExpress mostrar na página do produto e no carrinho',
    lastVerified: '2026-12-01',
    aboutBrand:
      'O AliExpress é um marketplace internacional do grupo Alibaba, em que vendedores de vários países anunciam eletrônicos, moda, itens para casa e acessórios. Esta página reúne o link da Cecília e as regras de devolução publicadas pela loja. Compras feitas pelo link podem gerar comissão para o Em Casa com Cecília, sem custo adicional para quem compra.',
    faqs: [
      {
        question: 'Tem cupom de desconto do AliExpress?',
        answer:
          'Não. O Em Casa com Cecília tem um link de afiliado do AliExpress, não um cupom: o link abre a loja com as promoções que estiverem no ar, e o desconto de cada produto é o que o AliExpress mostra.',
      },
      {
        question: 'Quanto é o frete do AliExpress?',
        answer:
          'Depende do produto. O AliExpress é um marketplace: cada anúncio mostra o frete e a data estimada de entrega na própria página, e os dois mudam conforme o vendedor e o local de onde o produto sai.',
      },
      {
        question: 'Como funciona a devolução no AliExpress?',
        answer:
          'Pela política do AliExpress para o Brasil, quem desiste da compra tem 7 dias depois da entrega para pedir a devolução. Se o item chega danificado, com defeito ou diferente do anúncio, o prazo é de 30 dias depois da entrega, ou de 90 dias em bens duráveis. Roupa só volta sem uso, sem lavar e com as etiquetas.',
      },
      {
        question: 'Quais formas de pagamento o AliExpress aceita?',
        answer:
          'A lista completa aparece no checkout, depois do login, e não a conferimos. Na página dos produtos, o AliExpress mostra o preço também dividido em 12 parcelas; as condições do parcelamento aparecem no pagamento.',
      },
      {
        question: 'O AliExpress cobra imposto de importação?',
        answer:
          'Sim, nas compras internacionais. Pela regra que o AliExpress publica na página do produto: em pedidos de até US$ 50 não há imposto de importação, e o ICMS vai de 17% a 20%, conforme o estado. Acima de US$ 50, o imposto de importação é de 60% do pedido, com desconto de US$ 30, e o ICMS incide sobre o pedido mais o imposto. A página do produto mostra o imposto estimado antes da compra.',
      },
      {
        question: 'Preciso copiar algum código para comprar pelo link?',
        answer:
          'Não. Basta abrir o AliExpress pelo botão desta página e comprar normalmente. Não há código nosso para colar no carrinho.',
      },
      {
        question: 'Comprar pelo link gera comissão para a Cecília?',
        answer:
          'Pode gerar. O AliExpress pode pagar comissão ao Em Casa com Cecília por compras atribuídas ao link, sem custo adicional para quem compra.',
      },
    ],
    linkInstructions: [
      'Toque em “Ver ofertas no AliExpress”: o link da Cecília abre a loja, sem copiar nada.',
      'Escolha os produtos e confira o preço, o frete e a data estimada de entrega na página de cada um.',
      'Veja a reputação do vendedor e as regras de devolução do anúncio.',
      'Confira o valor final, com os impostos, antes de concluir a compra.',
    ],
    linkNote:
      'O link da Cecília não dá desconto próprio nem leva código: o preço e as promoções são os que o AliExpress mostra na página do produto e no carrinho.',
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'affiliate-link',
    slug: 'proton',
    brand: 'Proton',
    officialUrl: 'https://proton.me',
    // Links de afiliado como vieram do Bruno (17/11/2026), um por produto; o do botão principal é o do Proton VPN, que
    // leva só à oferta do VPN Plus (lido em 01/12/2026: nenhum link leva ao Proton Unlimited com desconto). A Proton é
    // global: os links valem para quem assina de qualquer país.
    // Não editar nem conferir clicando: o clique registra atribuição.
    offerUrl: 'https://go.getproton.me/SH39K',
    brandIcon: 'P',
    brandLogo: '/images/about/partners/proton.png',
    brandLogoAlt: 'Marca Proton',
    bubble: { src: '/images/logos/bolinhas/proton.png' },
    brandWatermark: '/images/logos/watermarks/proton.webp',
    brandColor: '#6D4AFF',
    discount: 'Até 80% OFF',
    offerTypeLabel: 'oferta',
    offerTypeLabelPlural: 'ofertas',
    offerActionLabel: 'Pegar até 80% OFF pelo link',
    category: 'VPN, e-mail, senhas e nuvem com privacidade',
    hubCategory: 'diversos',
    shortDescription: 'até 80% OFF no plano mensal do Proton Mail, Pass e Drive e até 70% no VPN pelos links da Cecília',
    longDescription:
      'A Proton tem até 80% OFF pelos links da Cecília, e o desconto muda com o produto e o prazo: Mail, Pass e Drive chegam a 80% no plano mensal, o Proton VPN a 70% no de 2 anos e o Lumo a 23% no de 1 ano. É só tocar no botão do produto, escolher o plano e assinar, sem código para copiar. E, se não gostar, a Proton devolve o valor da assinatura se o reembolso for pedido em até 30 dias.',
    metaTitle: 'Cupom Proton? Até 80% em Mail e Drive, até 70% em VPN',
    metaDescription:
      'Proton com até 80% OFF no mensal de Mail, Pass e Drive e até 70% no VPN pelos links da Cecília, sem código e com reembolso em até 30 dias.',
    eligibleCategories: 'Planos pagos do Proton VPN, Proton Mail, Proton Pass, Proton Drive e Lumo',
    validity: 'Sem data de fim anunciada; o desconto muda com o produto e o prazo, e o preço final é o que a Proton mostra no checkout no dia da assinatura',
    reusable: 'Os links podem ser usados em toda assinatura',
    shipping: 'Não se aplica: os planos são digitais e liberados na conta Proton',
    combinable: 'Os links da Cecília abrem a Proton com até 80% OFF, conforme o produto e o prazo, sem código para somar',
    lastVerified: '2026-12-01',
    aboutBrand:
      'A Proton é uma empresa suíça de serviços com foco em privacidade e criptografia: VPN, e-mail, gerenciador de senhas, armazenamento em nuvem e o Lumo, um assistente de inteligência artificial. Os produtos têm plano grátis, e os pagos podem ser assinados um a um ou juntos no Proton Unlimited. Esta página reúne os links da Cecília para cada produto. Assinaturas feitas pelos links podem gerar comissão para o Em Casa com Cecília, sem custo adicional para quem assina.',
    productLinks: [
      {
        name: 'Proton VPN',
        url: 'https://go.getproton.me/SH39K',
        description:
          'Até 70% OFF no plano de 2 anos e até 60% no de 1 ano pelo link da Cecília. VPN com plano grátis e o VPN Plus, para até 10 aparelhos e servidores em mais de 140 países.',
      },
      {
        name: 'Proton Mail',
        url: 'https://go.getproton.me/SH39L',
        description: 'Até 80% OFF no plano mensal e até 40% no anual pelo link da Cecília. E-mail com criptografia de ponta a ponta, com plano grátis e planos pagos com mais espaço e endereços.',
      },
      {
        name: 'Proton Pass',
        url: 'https://go.getproton.me/SH39M',
        description: 'Até 80% OFF no plano mensal, até 60% no de 2 anos e até 40% no de 1 ano pelo link da Cecília. Gerenciador de senhas com criptografia, para guardar senhas, cartões e notas e preencher logins no navegador e no celular.',
      },
      {
        name: 'Proton Drive',
        url: 'https://go.getproton.me/SH39N',
        description: 'Até 80% OFF no plano mensal e até 40% no anual pelo link da Cecília. Armazenamento em nuvem com criptografia de ponta a ponta para fotos e documentos, com plano grátis.',
      },
      {
        name: 'Lumo',
        url: 'https://go.getproton.me/SH39O',
        description: 'Até 23% OFF no plano de 1 ano pelo link da Cecília. O assistente de inteligência artificial da Proton, feito para conversar sem abrir mão da privacidade.',
      },
    ],
    faqs: [
      {
        question: 'Quanto a Proton dá de desconto?',
        answer:
          'Pelos links da Cecília: Mail, Pass e Drive com até 80% OFF no plano mensal e até 40% no anual (o Pass chega a 60% no de 2 anos); Proton VPN com até 70% no de 2 anos e até 60% no de 1 ano; Lumo com até 23% no de 1 ano. São os percentuais informados pela Proton em 01/12/2026; o preço final e o da renovação aparecem no checkout.',
      },
      {
        question: 'Tem cupom de desconto da Proton?',
        answer:
          'Não precisa de cupom: os links da Cecília já abrem a Proton com o desconto, de até 80% OFF conforme o produto e o prazo. É só tocar no botão do produto que você quer, escolher o plano e assinar, sem código para colar no checkout.',
      },
      {
        question: 'A Proton devolve o dinheiro se eu não gostar?',
        answer:
          'Sim. Pela página de planos do Proton VPN, lida em 01/12/2026, a Proton devolve o valor de qualquer assinatura se o reembolso for pedido em até 30 dias. Pagamentos em dinheiro e por transferência bancária não têm reembolso, segundo a central de ajuda da Proton.',
      },
      {
        question: 'A Proton tem plano grátis?',
        answer:
          'Tem. Pelas páginas de planos lidas em 01/12/2026, o Proton VPN grátis protege 1 aparelho por vez, com servidores em 10 países, e a conta grátis inclui e-mail e 5 GB no Proton Drive. Os planos pagos liberam mais aparelhos, espaço e recursos.',
      },
      {
        question: 'Quais formas de pagamento a Proton aceita?',
        answer:
          'Pela central de ajuda da Proton, lida em 01/12/2026: cartão de crédito e de débito, PayPal, Apple Pay, Google Pay, Bitcoin, dinheiro e transferência bancária. As moedas principais são dólar, euro e franco suíço; no Brasil, a Proton também pode cobrar em real no cartão, no PayPal, no Apple Pay e no Google Pay.',
      },
      {
        question: 'O que é o Proton Unlimited?',
        answer:
          'É o plano que junta os produtos pagos da Proton numa assinatura só. Nenhum link desta página leva ao Unlimited com desconto: ele é assinado na página de planos da Proton, pelo preço que ela mostra.',
      },
      {
        question: 'Preciso copiar algum código para assinar pelo link?',
        answer:
          'Não. Basta abrir a Proton pelo botão do produto que você quer e assinar normalmente. Não há código nosso para colar no checkout.',
      },
      {
        question: 'Assinar pelo link gera comissão para a Cecília?',
        answer:
          'Pode gerar. A Proton pode pagar comissão ao Em Casa com Cecília por assinaturas feitas pelos links desta página, inclusive renovações, sem custo adicional para quem assina.',
      },
    ],
    linkInstructions: [
      'Escolha o produto em “Links da Proton por produto” ou toque em “Pegar até 80% OFF pelo link”: o link da Cecília abre o site oficial, sem copiar nada.',
      'Compare os planos: os produtos têm plano grátis e planos pagos, e o desconto muda com o prazo.',
      'Crie a conta Proton, ou entre na sua, e confira no checkout o preço, na moeda que a Proton mostrar, e o valor da renovação.',
      'Se não gostar, peça o reembolso nos primeiros 30 dias.',
    ],
    linkNote:
      'Os links da Cecília abrem a Proton com até 80% OFF, sem código para copiar: o desconto muda com o produto e o prazo, e o preço final aparece no checkout.',
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'kopenhagen',
    brand: 'Kopenhagen',
    officialUrl: 'https://www.kopenhagen.com.br/',
    offerUrl: 'https://www.kopenhagen.com.br/',
    brandIcon: 'K',
    brandLogo: '/images/about/partners/kopenhagen.jpg',
    brandLogoAlt: 'Marca Kopenhagen',
    brandColor: '#4B2415',
    code: 'CECILIA10',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Chocolates e presentes',
    hubCategory: 'alimentacao',
    shortDescription: 'chocolates, presentes e produtos da loja',
    longDescription:
      'Código da Cecília para economizar em compras de chocolates, presentes e produtos da Kopenhagen.',
    metaTitle: 'Cupom Kopenhagen: CECILIA10 10% OFF',
    metaDescription:
      'Cupom Kopenhagen com 10% OFF. Use CECILIA10 no checkout para economizar em chocolates, presentes e produtos da loja.',
    eligibleCategories:
      'Chocolates, presentes, kits e produtos da loja conforme regras da campanha',
    validity: 'Cupom permanente enquanto a parceria estiver ativa',
    reusable: 'Sim, conforme regras da loja',
    shipping: 'Calculado separadamente, conforme política da loja',
    combinable: 'Pode variar conforme campanha ativa da Kopenhagen',
    lastVerified: '2026-07-02',
    aboutBrand:
      'A Kopenhagen é uma das marcas de chocolate mais conhecidas do Brasil, com linhas voltadas para presentes, datas comemorativas e momentos especiais em casa. No universo Em Casa com Cecília, o cupom CECILIA10 entra como benefício para quem quer comprar chocolates, kits e produtos da loja com desconto direto no checkout. Como as campanhas podem variar por data, estoque e categoria, a recomendação é conferir o desconto no carrinho antes de finalizar a compra. A página reúne o código ativo, instruções de uso e transparência sobre a parceria.',
    faqs: [
      {
        question: 'O cupom CECILIA10 funciona em todos os produtos da Kopenhagen?',
        answer:
          'O cupom pode valer para produtos da Kopenhagen conforme as regras atuais da loja. Confirme se o desconto aparece no checkout antes de finalizar.',
      },
      {
        question: 'O cupom CECILIA10 vale para presentes e kits?',
        answer:
          'Pode valer para kits, presentes e chocolates conforme as condições comerciais da campanha ativa.',
      },
      {
        question: 'O cupom Kopenhagen dá frete grátis?',
        answer:
          'Não necessariamente. O cupom aplica desconto nos produtos; frete, prazo e condições de entrega seguem as regras da loja.',
      },
      {
        question: 'O cupom CECILIA10 é cumulativo com outras promoções?',
        answer:
          'Normalmente cupons não acumulam com outras promoções, mas isso pode variar conforme campanha. O valor final no checkout é sempre a referência.',
      },
      {
        question: 'Posso usar o cupom CECILIA10 mais de uma vez?',
        answer:
          'A regra de reutilização depende da política da loja e da campanha vigente. Se houver limite por CPF ou pedido, o checkout informa.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    status: 'pausado',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'probiotica',
    cartPrint: { article: 'cupom-probiotica-como-usar', src: '/images/reviews/probiotica/probiotica-cupom-03-desconto-aplicado.webp', alt: 'Resumo do pedido da Probiótica depois do cupom, com o código no lugar do campo e a linha Descontos com sinal de menos entre o subtotal e o total', aspectRatio: 1.021 },
    brand: 'Probiótica',
    officialUrl: 'https://www.probiotica.com.br/',
    offerUrl: 'https://www.probiotica.com.br?utm_source=creators&utm_medium=PRO10EMCASACOMCECILIA&utm_campaign=probi',
    brandIcon: 'PRO',
    brandLogo: '/images/about/partners/probiotica-icon.png',
    brandLogoAlt: 'Marca Probiótica',
    bubble: { src: '/images/logos/bolinhas/probiotica.png' },
    brandWatermark: '/images/logos/watermarks/probiotica.webp',
    brandColor: '#0A1FE9',
    code: 'PRO10EMCASACOMCECILIA',
    discount: 'Até 10% OFF',
    discountNumber: 10,
    category: 'Suplementos e nutrição esportiva',
    hubCategory: 'saude',
    hubCard: 'reduzido',
    shortDescription: 'suplementos no site oficial da Probiótica',
    longDescription:
      'O cupom Probiótica PRO10EMCASACOMCECILIA dá até 10% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, soma com as promoções e vale em todas as formas de pagamento. No nosso teste, o Hiper 100% Whey de 900 g em promoção caiu de R$ 124,90 para R$ 116,16.',
    metaTitle: 'Cupom Probiótica: PRO10EMCASACOMCECILIA até 10%',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Probiótica: PRO10EMCASACOMCECILIA dá até 10% OFF no site oficial e soma com até 5% no Pix, para cliente novo ou antigo.',
    eligibleCategories: 'Produtos do site oficial da Probiótica',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping: 'Frete grátis a partir de um mínimo por região, segundo a política de frete da loja: R$ 104 na capital de São Paulo, R$ 134 no Sudeste, R$ 204 no Centro-Oeste, R$ 249 no Sul, R$ 299 no Nordeste e R$ 599 no Norte; o valor conta depois do cupom',
    combinable: 'Soma com as promoções vigentes do site e vale com todas as formas de pagamento',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional' },
      { benefit: 'pix', stacks: 'sim', condition: 'Soma com o desconto do Pix, que varia por produto e chega a 5%' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis a partir de R$ 104 na capital de São Paulo, R$ 134 no Sudeste, R$ 204 no Centro-Oeste, R$ 249 no Sul, R$ 299 no Nordeste e R$ 599 no Norte, depois do cupom' },
    ],
    paymentPerks: [
      'Até 6x sem juros no cartão',
    ],
    relatedContent: [
      {
        url: '/reviews/cupom-probiotica-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/cupom-probiotica-como-usar',
        type: 'review',
        publishedAt: '2026-10-14',
      },
      {
        url: '/reviews/black-friday-probiotica',
        type: 'review',
        publishedAt: '2026-10-15',
      },
      {
        url: '/reviews/whey-probiotica-qual-escolher',
        type: 'review',
        publishedAt: '2026-11-05',
      },
      {
        url: '/reviews/creatina-probiotica-qual-compensa',
        type: 'review',
        publishedAt: '2026-10-28',
      },
      {
        url: '/reviews/probiotica-e-boa',
        type: 'review',
        publishedAt: '2026-11-02',
      },
      {
        url: '/reviews/probiotica-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-10-14',
      },
      {
        url: '/reviews/probiotica-e-confiavel',
        type: 'review',
        publishedAt: '2026-10-14',
      },
      {
        url: '/reviews/probiotica-ou-integralmedica',
        type: 'review',
        publishedAt: '2026-10-28',
      },
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'Aplicamos o PRO10EMCASACOMCECILIA num Hiper 100% Whey de 900 g, sabor baunilha. O preço promocional caiu de R$ 124,90 para R$ 116,16, com R$ 8,74 de desconto extra. O kit de amostras continuou grátis nesse carrinho.',
    aboutBrand:
      'A Probiótica é uma marca brasileira de suplementos alimentares, com linha de whey protein, creatina, colágeno, barras de proteína, pré-treinos e acessórios de treino vendidos no site oficial. O cupom PRO10EMCASACOMCECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília e dá até 10% OFF. A recomendação é conferir o resumo do pedido antes de finalizar.',
    faqs: [
      {
        question: 'Qual é o cupom da Probiótica?',
        answer:
          'O código da nossa parceria é PRO10EMCASACOMCECILIA, que dá até 10% OFF no site oficial da Probiótica, para conta nova e para quem já comprou, em todas as formas de pagamento. Cole no campo "Cupom de Desconto" do carrinho e confira a linha Descontos.',
      },
      {
        question: 'Quanto de desconto o cupom PRO10EMCASACOMCECILIA dá?',
        answer:
          'Até 10% OFF. O resumo do pedido mostra o desconto assim que o código é aceito.',
      },
      {
        question: 'Existe cupom Probiótica de 20%?',
        answer:
          'Com código, o desconto que testamos é o do PRO10EMCASACOMCECILIA: até 10% OFF. Não testamos os códigos de 20% que aparecem em sites de cupom. Nos produtos em promoção, o cupom soma: no nosso teste, o Hiper 100% Whey em promoção caiu de R$ 124,90 para R$ 116,16. A linha Descontos do carrinho mostra o valor de cada pedido.',
      },
      {
        question: 'O cupom PRO10EMCASACOMCECILIA vale para todos os produtos da Probiótica?',
        answer:
          'Ele vale nas compras do site oficial da Probiótica. Confira a linha Descontos no resumo do pedido antes de pagar.',
      },
      {
        question: 'O cupom PRO10EMCASACOMCECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o PRO10EMCASACOMCECILIA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na Probiótica?',
        answer:
          'No carrinho do site oficial, no campo "Cupom de Desconto", antes de continuar para o pagamento.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No nosso teste mais recente, o cupom entrou num whey que já estava em promoção: de R$ 124,90 por R$ 116,16.',
      },
      {
        question: 'O cupom Probiótica vale na primeira compra?',
        answer:
          'Sim. O PRO10EMCASACOMCECILIA vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom Probiótica vale para quem já é cliente?',
        answer:
          'O PRO10EMCASACOMCECILIA. Ele dá até 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O PRO10EMCASACOMCECILIA é cupom de influenciadora?',
        answer:
          'Sim. É o código da Cecília, do Em Casa com Cecília, testado por nós no checkout. Não testamos a soma com o cupom de outra pessoa; o resumo do pedido mostra qual código ficou aplicado.',
      },
      {
        question: 'O cupom PRO10EMCASACOMCECILIA vale no Mercado Livre?',
        answer:
          'Não. O PRO10EMCASACOMCECILIA é usado no checkout do site oficial da Probiótica e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/1U1ttvv',
      },
      {
        question: 'A Probiótica tem aplicativo?',
        answer:
          'Não. A Probiótica vende pelo site oficial, que funciona no navegador do celular e tem busca para achar os produtos. É lá que o PRO10EMCASACOMCECILIA vale: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não dá frete grátis. A Probiótica tem frete grátis a partir de um mínimo por região, de R$ 104 na capital de São Paulo a R$ 599 no Norte, e o valor conta depois do cupom. A tabela "O que acumula com o cupom" traz o mínimo de cada região.',
      },
      {
        question: 'O cupom muda o brinde da Probiótica?',
        answer:
          'Pode mudar. Pela política de brindes da loja, lida em 01/12/2026, o valor mínimo do brinde conta depois de todos os descontos da compra, incluindo cupom e Pix. Se o total final ficar abaixo do mínimo informado no site, o brinde não entra no pedido.',
      },
      {
        question: 'O que fazer se o cupom PRO10EMCASACOMCECILIA não funcionar?',
        answer:
          'Confira o desconto aplicado no resumo do pedido. Se o desconto não aparecer, veja se o código foi colado no campo "Cupom de Desconto" do carrinho, sem espaços, e se a compra é no site oficial, não no Mercado Livre. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Tem cupom Probiótica na Black Friday?',
        answer:
          'Tem. O cupom Probiótica PRO10EMCASACOMCECILIA dá até 10% OFF no site oficial, em todas as formas de pagamento.',
      },
      {
        question: 'O cupom Probiótica vale na Black Friday?',
        answer:
          'O cupom Probiótica PRO10EMCASACOMCECILIA dá até 10% OFF no site oficial e soma com o preço promocional. Em produto com preço de campanha, a linha Descontos do carrinho mostra o valor antes de pagar.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Até 10% OFF, também nos produtos em promoção',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'max-titanium',
    cartPrint: { article: 'cupom-max-titanium-como-usar', src: '/images/reviews/max-titanium/max-titanium-cupom-03-desconto-aplicado.webp', alt: 'Carrinho da Max Titanium depois do cupom, com o código no resumo e no item, a linha Descontos de menos R$ 16,75 e o total de R$ 172,25', aspectRatio: 2.676 },
    brand: 'Max Titanium',
    officialUrl: 'https://www.maxtitanium.com.br/',
    offerUrl: 'https://www.maxtitanium.com.br/',
    brandIcon: 'MAX',
    brandLogo: '/images/about/partners/max-titanium-icon.png',
    brandLogoAlt: 'Marca Max Titanium',
    bubble: { src: '/images/logos/bolinhas/max-titanium.png' },
    brandWatermark: '/images/logos/watermarks/max-titanium.webp',
    brandColor: '#C90C0F',
    code: 'MAX10EMCASACOMCECILIA',
    discount: 'Até 10% OFF',
    discountNumber: 10,
    category: 'Suplementos e nutrição esportiva',
    hubCategory: 'saude',
    hubCard: 'reduzido',
    shortDescription: 'suplementos no site oficial da Max Titanium',
    longDescription:
      'O cupom Max Titanium MAX10EMCASACOMCECILIA dá até 10% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, soma com as promoções e vale em todas as formas de pagamento. O brinde do carrinho depende do valor final pago depois do cupom, do Pix e dos demais descontos.',
    metaTitle: 'Cupom Max Titanium: MAX10EMCASACOMCECILIA até 10%',
    // Sem mês: com ele o título vai a 60 caracteres e ~708 px, e o corte do Google (~610 px) comeria o percentual.
    metaTitleMonth: false,
    metaDescription:
      'Cupom Max Titanium: MAX10EMCASACOMCECILIA dá até 10% OFF para cliente novo ou antigo e soma com o desconto do Pix.',
    eligibleCategories: 'Produtos do site oficial da Max Titanium',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping: 'Frete grátis a partir de um mínimo por região, segundo a política de frete da loja: R$ 104 na capital de São Paulo, R$ 134 no Sudeste, R$ 204 no Centro-Oeste, R$ 249 no Sul, R$ 299 no Nordeste e R$ 599 no Norte; o valor conta depois do cupom',
    combinable:
      'Soma com as promoções vigentes e vale com todas as formas de pagamento. O brinde depende do valor final pago depois do cupom, do Pix e dos demais descontos',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional; o brinde do carrinho continua enquanto o valor final pago, depois do cupom e do desconto do Pix, ficar acima do mínimo da faixa do brinde' },
      { benefit: 'pix', stacks: 'sim', condition: 'Soma com o desconto à vista no Pix, no boleto ou em 1x no cartão, que chega a 5% conforme o item' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis a partir de R$ 104 na capital de São Paulo, R$ 134 no Sudeste, R$ 204 no Centro-Oeste, R$ 249 no Sul, R$ 299 no Nordeste e R$ 599 no Norte, depois do cupom' },
    ],
    paymentPerks: [
      'Até 6x sem juros no cartão, com o número de parcelas conforme o valor do produto',
    ],
    lastVerified: '2026-12-05',
    testedAt: '2026-12-05',
    testNote:
      'Aplicamos o MAX10EMCASACOMCECILIA no carrinho do site oficial: o Top Whey 3W + Sabor 900 g em promoção caiu de R$ 189,00 para R$ 172,25 (menos R$ 16,75), o Kit 2x Whey Pro 1 kg em oferta relâmpago caiu de R$ 169,80 para R$ 166,40 e a Creatina 1 kg passou de R$ 119,90 para R$ 117,50 no cartão (R$ 113,98 à vista no Pix no minicarrinho).',
    aboutBrand:
      'A Max Titanium é uma marca brasileira de suplementos alimentares, com linha de whey protein, creatina, pré-treinos, aminoácidos e snacks proteicos vendidos no site oficial. Faz parte do mesmo grupo da Probiótica e da Dr. Peanut. O cupom MAX10EMCASACOMCECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília e dá até 10% OFF. Ele vale com qualquer forma de pagamento e soma com as promoções do site.',
    faqs: [
      {
        question: 'Qual é o cupom da Max Titanium?',
        answer:
          'O cupom da Max Titanium da nossa parceria é MAX10EMCASACOMCECILIA, com até 10% OFF no site oficial e no aplicativo, em todas as formas de pagamento.',
      },
      {
        question: 'Quanto de desconto o cupom MAX10EMCASACOMCECILIA dá?',
        answer:
          'Até 10% OFF. No nosso teste, o Top Whey 3W + Sabor 900 g em promoção caiu de R$ 189,00 para R$ 172,25. O resumo do pedido mostra o desconto aplicado.',
      },
      {
        question: 'Existe cupom Max Titanium de 20% ou 30%?',
        answer:
          'Com código, o desconto que testamos é o do MAX10EMCASACOMCECILIA: até 10% OFF. Não testamos os códigos de 20% ou 30% que aparecem em sites de cupom. O cupom soma com o preço promocional. O brinde continua se o valor final atingir o mínimo da faixa do brinde.',
      },
      {
        question: 'O cupom MAX10EMCASACOMCECILIA vale no Pix, no cartão e em outras formas de pagamento?',
        answer:
          'Sim. O cupom vale com todas as formas de pagamento disponíveis no checkout, e o desconto não depende do meio escolhido.',
      },
      {
        question: 'O cupom Max Titanium vale na primeira compra?',
        answer: 'Sim. O MAX10EMCASACOMCECILIA vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom Max Titanium vale para quem já é cliente?',
        answer:
          'O MAX10EMCASACOMCECILIA. Ele dá até 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O MAX10EMCASACOMCECILIA é cupom de influenciadora?',
        answer:
          'Sim. É o código da Cecília, do Em Casa com Cecília, testado por nós no checkout. Não testamos a soma com o cupom de outra pessoa; o resumo do pedido mostra qual código ficou aplicado.',
      },
      {
        question: 'O cupom MAX10EMCASACOMCECILIA vale no Mercado Livre?',
        answer:
          'Não. O MAX10EMCASACOMCECILIA é usado no checkout do site oficial da Max Titanium e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/2wysiEJ',
      },
      {
        question: 'O cupom MAX10EMCASACOMCECILIA vale no app da Max Titanium?',
        answer:
          'Sim. O MAX10EMCASACOMCECILIA vale no aplicativo Max Titanium Suplementos, para Android e iPhone, do mesmo jeito que no site oficial: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'O cupom soma com produtos em promoção e com os brindes?',
        answer:
          'O código deu desconto no Top Whey 3W + Sabor 900 g já em promoção, de R$ 189,00 por R$ 172,25. Se houver brinde, ele continua enquanto o valor final pago, depois do cupom, do Pix e dos demais descontos, atingir o mínimo da faixa do brinde.',
      },
      {
        question: 'O cupom MAX10EMCASACOMCECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o MAX10EMCASACOMCECILIA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na Max Titanium?',
        answer:
          'No carrinho do site oficial: clique em "Adicionar cupom de desconto", cole o código no campo e toque em "Adicionar", antes de continuar para o pagamento. O valor aparece na linha "Descontos" do resumo.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não dá frete grátis. A Max Titanium tem frete grátis a partir de um mínimo por região, de R$ 104 na capital de São Paulo a R$ 599 no Norte, e o valor conta depois do cupom. A tabela "O que acumula com o cupom" traz o mínimo de cada região.',
      },
      {
        question: 'O que fazer se o cupom MAX10EMCASACOMCECILIA não funcionar?',
        answer:
          'Lembre que o desconto varia por produto: alguns itens recebem menos de 10%, e o resumo do pedido mostra quanto cada um teve. Confira se o código foi colado no campo de cupom do carrinho, sem espaços, no site oficial ou no app da Max Titanium; no Mercado Livre ele não vale. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Tem cupom Max Titanium na Black Friday?',
        answer:
          'Tem. O cupom Max Titanium MAX10EMCASACOMCECILIA dá até 10% OFF no site oficial, em todas as formas de pagamento.',
      },
      {
        question: 'O cupom Max Titanium vale na Black Friday?',
        answer:
          'O cupom Max Titanium MAX10EMCASACOMCECILIA dá até 10% OFF, é o mesmo código do resto do ano e soma com as promoções do site e com o Pix. Nos produtos em promoção, a linha Descontos do carrinho mostra o valor do cupom antes de pagar.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    relatedContent: [
      {
        url: '/reviews/cupom-max-titanium-como-usar',
        type: 'review',
        publishedAt: '2026-10-14',
      },
      {
        url: '/reviews/black-friday-max-titanium',
        type: 'review',
        publishedAt: '2026-10-15',
      },
      {
        url: '/reviews/whey-max-titanium-qual-escolher',
        type: 'review',
        publishedAt: '2026-11-05',
      },
      {
        url: '/reviews/creatina-max-titanium-qual-pote',
        type: 'review',
        publishedAt: '2026-10-28',
      },
      {
        url: '/reviews/pre-treino-max-titanium-horus-ou-egide',
        type: 'review',
        publishedAt: '2026-10-28',
      },
      {
        url: '/reviews/kit-max-titanium-quando-compensa',
        type: 'review',
        publishedAt: '2026-11-20',
      },
      {
        url: '/reviews/cupom-max-titanium-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/hipercalorico-max-titanium-mass-17500',
        type: 'review',
        publishedAt: '2026-11-20',
      },
      {
        url: '/reviews/termogenico-max-titanium-qual-escolher',
        type: 'review',
        publishedAt: '2026-11-20',
      },
      {
        url: '/reviews/max-titanium-e-boa',
        type: 'review',
        publishedAt: '2026-11-02',
      },
      {
        url: '/reviews/max-titanium-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-10-14',
      },
      {
        url: '/reviews/horus-elite-max-titanium-e-bom',
        type: 'review',
        publishedAt: '2026-12-01',
      },
      {
        url: '/reviews/barra-de-proteina-max-titanium-power-protein-bar',
        type: 'review',
        publishedAt: '2026-12-01',
      },
      {
        url: '/reviews/max-titanium-ou-dark-lab',
        type: 'review',
        publishedAt: '2026-12-01',
      },
      {
        url: '/reviews/adaptogen-ou-max-titanium',
        type: 'review',
        publishedAt: '2026-12-01',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Até 10% OFF, também nos produtos em promoção e com os brindes',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'dr-peanut',
    cartPrint: { article: 'cupom-dr-peanut-como-usar', src: '/images/reviews/dr-peanut/dr-peanut-cupom-03-desconto-aplicado.webp', alt: 'Resumo do carrinho da Dr. Peanut depois do cupom: código DREMCASACOMCECILIA aceito, Subtotal de R$ 440,16, Descontos de R$ 44,02 e Total de R$ 396,14', aspectRatio: 1.042 },
    brand: 'Dr. Peanut',
    officialUrl: 'https://www.drpeanut.com.br/',
    offerUrl: 'https://www.drpeanut.com.br/',
    brandIcon: 'DP',
    brandLogo: '/images/about/partners/dr-peanut-icon.png',
    brandLogoAlt: 'Marca Dr. Peanut',
    bubble: { src: '/images/logos/bolinhas/dr-peanut.png' },
    brandWatermark: '/images/logos/watermarks/dr-peanut.webp',
    brandColor: '#FF7300',
    code: 'DREMCASACOMCECILIA',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Pastas de amendoim e snacks',
    hubCategory: 'saude',
    hubCard: 'reduzido',
    shortDescription: 'todo o site Dr. Peanut, com todas as formas de pagamento',
    longDescription:
      'O cupom Dr. Peanut DREMCASACOMCECILIA dá 10% OFF em todo o site, para quem compra pela primeira vez e para quem já é cliente, testado com uma pasta de amendoim em promoção: soma com as promoções e vale em todas as formas de pagamento.',
    metaTitle: 'Cupom Dr. Peanut: DREMCASACOMCECILIA 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Dr. Peanut: DREMCASACOMCECILIA dá 10% OFF em todo o site para cliente novo ou antigo, inclusive em promoção, e vale em todas as formas de pagamento.',
    eligibleCategories: 'Todos os produtos do site oficial da Dr. Peanut',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping:
      'Frete grátis a partir de R$ 149,90 no Sul e no Sudeste e de R$ 199,90 no Centro-Oeste, no Norte e no Nordeste, segundo a política de frete da loja; o valor conta depois do cupom',
    combinable: 'Soma com as promoções vigentes do site e vale com todas as formas de pagamento',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Os 10% entram sobre o preço promocional dos produtos do site; o brinde do carrinho depende do valor final pago, depois do cupom e do desconto do Pix' },
      { benefit: 'pix', stacks: 'sim', condition: 'Soma com os 3% do Pix no checkout' },
      { benefit: 'assinatura', stacks: 'sim', condition: 'Soma no primeiro pedido com o desconto progressivo das pastas de 250 g, dando 10% sobre o subtotal' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis a partir de R$ 149,90 no Sul e no Sudeste e de R$ 199,90 nas demais regiões; o valor conta depois do cupom' },
    ],
    relatedContent: [
      {
        url: '/reviews/cupom-dr-peanut-como-usar',
        type: 'review',
        publishedAt: '2026-10-14',
      },
      {
        url: '/reviews/black-friday-dr-peanut',
        type: 'review',
        publishedAt: '2026-10-15',
      },
      {
        url: '/reviews/dr-peanut-melhor-sabor',
        type: 'review',
        publishedAt: '2026-10-16',
      },
      {
        url: '/reviews/dr-peanut-qual-tamanho-compensa',
        type: 'review',
        publishedAt: '2026-10-25',
      },
      {
        url: '/reviews/snacks-dr-peanut-qual-escolher',
        type: 'review',
        publishedAt: '2026-10-25',
      },
      {
        url: '/reviews/dr-peanut-e-boa',
        type: 'review',
        publishedAt: '2026-11-03',
      },
      {
        url: '/reviews/dr-peanut-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-10-14',
      },
      {
        url: '/reviews/cupom-dr-peanut-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/dr-peanut-e-saudavel',
        type: 'review',
        publishedAt: '2026-10-20',
      },
      {
        url: '/reviews/whey-dr-peanut-max-titanium',
        type: 'review',
        publishedAt: '2026-11-05',
      },
      {
        url: '/reviews/dr-peanut-e-confiavel',
        type: 'review',
        publishedAt: '2026-10-14',
      },
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'Aplicamos o DREMCASACOMCECILIA numa pasta de amendoim sabor avelã de 250 g em promoção, de R$ 28,90 por R$ 25,89, e o total caiu para R$ 23,30: R$ 2,59 a menos, os 10% sobre o preço promocional.',
    aboutBrand:
      'A Dr. Peanut é uma marca paranaense de pastas de amendoim, com sabores doces como Bombom Italiano e linha de alfajores, snacks e whey protein vendidos no site oficial. O cupom DREMCASACOMCECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília: dá 10% OFF em todo o site, com qualquer forma de pagamento, e soma com as promoções vigentes. A recomendação é conferir o resumo do pedido antes de finalizar.',
    faqs: [
      {
        question: 'Qual é o cupom da Dr. Peanut?',
        answer:
          'O código da nossa parceria é DREMCASACOMCECILIA, que dá 10% OFF em todo o site da Dr. Peanut, para conta nova e para quem já comprou, em todas as formas de pagamento. Cole no campo "Código" do carrinho, clique em Adicionar e confira o desconto no resumo.',
      },
      {
        question: 'O cupom DREMCASACOMCECILIA vale para todos os produtos da Dr. Peanut?',
        answer: 'Sim. O DREMCASACOMCECILIA dá 10% OFF em todos os produtos do site oficial da Dr. Peanut.',
      },
      {
        question: 'O cupom DREMCASACOMCECILIA vale em todas as formas de pagamento?',
        answer:
          'Sim. O cupom vale com todas as formas de pagamento disponíveis no checkout, e o desconto de 10% não depende do meio escolhido.',
      },
      {
        question: 'O cupom DREMCASACOMCECILIA vale na primeira compra na Dr. Peanut?',
        answer: 'Sim. O DREMCASACOMCECILIA vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom Dr. Peanut dá 10% para quem já é cliente?',
        answer:
          'O DREMCASACOMCECILIA. Ele dá 10% em todo o site para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O DREMCASACOMCECILIA é cupom de influenciadora?',
        answer:
          'Sim. É o código da Cecília, do Em Casa com Cecília, testado por nós no checkout. Não testamos a soma com o cupom de outra pessoa; o resumo do pedido mostra qual código ficou aplicado.',
      },
      {
        question: 'Existe cupom Dr. Peanut de 15%?',
        answer:
          'Com código, o desconto que testamos é o do DREMCASACOMCECILIA: 10% em todo o site. Não testamos os códigos de 15% que aparecem em sites de cupom. Nos produtos em promoção, o cupom soma: no teste, os 10% entraram sobre o preço promocional de uma pasta de amendoim.',
      },
      {
        question: 'O cupom DREMCASACOMCECILIA vale no Mercado Livre?',
        answer:
          'Não. O DREMCASACOMCECILIA é usado no checkout do site oficial da Dr. Peanut e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/1wNsKJB',
      },
      {
        question: 'A Dr. Peanut tem aplicativo?',
        answer:
          'Não. A Dr. Peanut vende pelo site oficial, que funciona no navegador do celular. É lá que o DREMCASACOMCECILIA vale: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. Nos nossos testes, os 10% entraram numa pasta de amendoim que já estava em promoção: de R$ 25,89 por R$ 23,30.',
      },
      {
        question: 'O cupom DREMCASACOMCECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o DREMCASACOMCECILIA aplicou os 10%. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'A Dr. Peanut tem frete grátis?',
        answer:
          'Sim, com valor mínimo por região: a partir de R$ 149,90 no Sul e no Sudeste e de R$ 199,90 no Centro-Oeste, no Norte e no Nordeste, segundo a política de frete da loja. O valor conta depois do cupom: no nosso teste, com entrega em São Paulo, um carrinho de R$ 155,34 tinha frete grátis e, com o cupom, caiu para R$ 139,80 e passou a pagar R$ 14,28 de frete.',
      },
      {
        question: 'O cupom tira o brinde do carrinho?',
        answer:
          'Pode tirar. Pela política de brindes da loja, o brinde depende do valor final pago, depois dos descontos de cupons, do Pix e das demais formas de pagamento. No nosso teste, um carrinho de R$ 155,34 caiu para R$ 139,80 com o cupom e perdeu um dos brindes.',
      },
      {
        question: 'O que fazer se o cupom DREMCASACOMCECILIA não funcionar?',
        answer:
          'Confira se o código foi digitado sem espaços no campo de cupom do site oficial da Dr. Peanut. Ele vale em todos os produtos e soma com as promoções; no Mercado Livre ele não vale. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Tem cupom Dr. Peanut na Black Friday?',
        answer:
          'Tem. O cupom Dr. Peanut DREMCASACOMCECILIA dá 10% OFF em todo o site oficial, em todas as formas de pagamento, e é o mesmo código do resto do ano.',
      },
      {
        question: 'O cupom Dr. Peanut vale na Black Friday?',
        answer:
          'Vale. A campanha de novembro da Dr. Peanut se chama Doctor November, com o Leve 8, pague 5, o Comprou, ganhou e a Assinatura Doctor de até 20% OFF. O DREMCASACOMCECILIA dá 10% OFF e soma com as promoções do site; confira o total no carrinho antes de pagar.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'em todo o site',
      note: 'Vale com todas as formas de pagamento e soma com as promoções vigentes',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'black-skull',
    cartPrint: { article: 'cupom-black-skull-como-usar', src: '/images/reviews/black-skull/black-skull-cupom-03-desconto-aplicado.webp', alt: 'Quadro da sacola da Black Skull depois do Adicionar, com CECILIA10 aplicado, Descontos de R$ -36,44 e total de R$ 327,89', aspectRatio: 0.848 },
    brand: 'Black Skull',
    officialUrl: 'https://www.blackskullusa.com.br/',
    offerUrl: 'https://www.blackskullusa.com.br/',
    brandIcon: 'BS',
    brandLogo: '/images/about/partners/black-skull-icon.png',
    brandLogoAlt: 'Marca Black Skull',
    bubble: { src: '/images/logos/bolinhas/black-skull.png', background: '#FF9601' },
    brandWatermark: '/images/logos/watermarks/black-skull.webp',
    brandColor: '#1C1C1E',
    code: 'CECILIA10',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Suplementos e nutrição esportiva',
    hubCategory: 'saude',
    hubCard: 'reduzido',
    shortDescription: 'todo o site Black Skull, com todas as formas de pagamento',
    longDescription:
      'O cupom Black Skull CECILIA10 dá 10% OFF em todo o site, para quem compra pela primeira vez e para quem já é cliente, testado com um kit de whey em promoção: soma com as promoções e vale em todas as formas de pagamento.',
    metaTitle: 'Cupom Black Skull: CECILIA10 10% OFF em tudo',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Black Skull: CECILIA10 dá 10% OFF em todo o site para cliente novo ou antigo, inclusive em promoção, em todas as formas de pagamento.',
    eligibleCategories: 'Todos os produtos do site oficial da Black Skull',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping: 'Frete grátis acima de R$ 199,90 no Sul e no Sudeste, de R$ 249,90 no Centro-Oeste e de R$ 299,90 nas demais regiões, segundo a política de entrega da loja; vale o total do carrinho já com os descontos',
    combinable: 'Soma com as promoções vigentes do site e vale com todas as formas de pagamento',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Os 10% entram sobre o preço promocional dos produtos do site' },
      { benefit: 'pix', stacks: 'sim', condition: 'O site não dá desconto próprio no Pix; o cupom vale no Pix, no Pix parcelado, no cartão e no boleto' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis acima de R$ 199,90 no Sul e no Sudeste, de R$ 249,90 no Centro-Oeste e de R$ 299,90 nas demais regiões, sobre o total já com os descontos' },
    ],
    paymentPerks: [
      'Até 8x sem juros no cartão, com parcela mínima de R$ 50',
      'Pix parcelado em 4x sem juros, com a primeira parcela na hora e as outras a cada 15 dias',
    ],
    relatedContent: [
      { url: '/reviews/cupom-black-skull-como-usar', type: 'review', publishedAt: '2026-10-14' },
      { title: 'Black Friday Black Skull 2026: qual whey, creatina e pré-treino comprar com o CECILIA10', url: '/reviews/black-friday-black-skull', type: 'review', publishedAt: '2026-10-15' },
      { url: '/reviews/whey-black-skull-qual-escolher', type: 'review', publishedAt: '2026-10-23' },
      { title: 'Creatina Black Skull: Creator, Creatine ou Turbo, qual escolher', url: '/reviews/creatina-black-skull-qual-escolher', type: 'review', publishedAt: '2026-10-23' },
      { url: '/reviews/pre-treino-black-skull-bope-ou-bone-crusher', type: 'review', publishedAt: '2026-10-23' },
      { url: '/reviews/black-skull-e-boa', type: 'review', publishedAt: '2026-11-02' },
      { url: '/reviews/black-skull-reclame-aqui-nota-reputacao', type: 'review', publishedAt: '2026-10-14' },
      { url: '/reviews/cupom-black-skull-primeira-compra', type: 'review', publishedAt: '2026-11-12' },
      { url: '/reviews/hipercalorico-black-skull-qual-escolher', type: 'review', publishedAt: '2026-10-27' },
      { url: '/reviews/black-skull-mercado-livre-ou-site', type: 'review', publishedAt: '2026-10-27' },
      { url: '/reviews/black-skull-ou-dark-lab', type: 'review', publishedAt: '2026-10-25' },
      { url: '/reviews/thermo-flame-black-skull-e-bom', type: 'review', publishedAt: '2026-12-01' },
      { url: '/reviews/bcaa-black-skull-qual-escolher', type: 'review', publishedAt: '2026-12-01' },
      { url: '/reviews/barra-de-proteina-black-skull-whey-bar', type: 'review', publishedAt: '2026-12-01' },
    ],
    lastVerified: '2026-12-05',
    testedAt: '2026-12-05',
    testNote:
      'Aplicamos o CECILIA10 numa sacola com 4 itens já remarcados (Whey 100% HD Refil 900 g, Creator Refil 500 g, Whey Bar Gourmet Zero com 12 unidades e Thermo Flame com 120 tabletes): os R$ 354,60 caíram para R$ 319,14, com R$ 35,46 a menos na linha Descontos, os 10% exatos, e entrega grátis em São Paulo. Com só o Whey 100% HD Refil e o Creator 500 g, os R$ 219,80 viraram R$ 197,82, abaixo do mínimo do frete grátis: entraram R$ 13,32 de frete e o total ficou em R$ 211,14, ainda R$ 8,66 abaixo do pedido sem cupom.',
    aboutBrand:
      'A Black Skull é uma marca de suplementos para quem treina, com whey protein, creatina, pré-treinos, aminoácidos como glutamina e roupas de treino vendidos no site oficial. O cupom CECILIA10 é o benefício da parceria para quem acompanha o Em Casa com Cecília: dá 10% OFF em todo o site, com qualquer forma de pagamento, e soma com as promoções vigentes. A recomendação é conferir o resumo do pedido antes de finalizar.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Black Skull?',
        answer:
          'O cupom da Black Skull da nossa parceria é CECILIA10, com 10% OFF em todo o site oficial, em todas as formas de pagamento, somando com as promoções vigentes. Vale para quem compra pela primeira vez e para quem já é cliente, no site e no app Black Skull USA.',
      },
      {
        question: 'O cupom CECILIA10 vale para todos os produtos da Black Skull?',
        answer: 'Sim. O CECILIA10 dá 10% OFF em todos os produtos do site oficial da Black Skull, inclusive kits e roupas.',
      },
      {
        question: 'O cupom CECILIA10 vale no Pix, no cartão e em outras formas de pagamento?',
        answer:
          'Sim. O cupom vale com todas as formas de pagamento disponíveis no checkout, e o desconto de 10% não depende do meio escolhido.',
      },
      {
        question: 'O cupom CECILIA10 vale na primeira compra na Black Skull?',
        answer: 'Sim. O CECILIA10 vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom Black Skull dá 10% para quem já é cliente?',
        answer:
          'O CECILIA10. Ele dá 10% em todo o site para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O CECILIA10 é cupom de influenciadora?',
        answer:
          'Sim. É o código da Cecília, do Em Casa com Cecília, testado por nós no checkout. Não testamos a soma com o cupom de outra pessoa; o resumo do pedido mostra qual código ficou aplicado.',
      },
      {
        question: 'O cupom CECILIA10 vale no Mercado Livre?',
        answer:
          'Não. O CECILIA10 é usado no checkout do site oficial da Black Skull e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/1R7Zwan',
      },
      {
        question: 'O cupom CECILIA10 vale no app da Black Skull?',
        answer:
          'Sim. O CECILIA10 vale no aplicativo Black Skull USA, para Android e iPhone, do mesmo jeito que no site oficial: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No nosso teste, os 10% entraram numa sacola de whey, creatina, barra e termogênico que já estavam remarcados: de R$ 354,60 por R$ 319,14.',
      },
      {
        question: 'O cupom CECILIA10 está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o CECILIA10 aplicou os 10% no carrinho. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não dá frete grátis. A Black Skull tem frete grátis acima de R$ 199,90 no Sul e no Sudeste, de R$ 249,90 no Centro-Oeste e de R$ 299,90 nas demais regiões, sobre o total do carrinho já com os descontos. Se o cupom deixar o pedido abaixo do mínimo, o frete volta: no nosso teste, um pedido de R$ 219,80 caiu para R$ 197,82 e pagou R$ 13,32 de frete, e mesmo assim saiu R$ 8,66 mais barato que sem o cupom.',
      },
      {
        question: 'O que fazer se o cupom CECILIA10 não funcionar?',
        answer:
          'Confira se o código foi digitado sem espaços no campo de cupom do site oficial ou do app Black Skull USA. Ele vale em todos os produtos e soma com as promoções; no Mercado Livre ele não vale. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Tem cupom Black Skull na Black Friday?',
        answer:
          'Tem. O cupom Black Skull CECILIA10 dá 10% OFF em todo o site, em todas as formas de pagamento, e é o mesmo código do resto do ano.',
      },
      {
        question: 'O cupom Black Skull vale na Black Friday?',
        answer:
          'Vale. O CECILIA10 dá 10% OFF em todo o site e entra sobre o preço promocional dos produtos da Black Friday. A linha Descontos da sacola mostra o valor abatido antes de pagar.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'em todo o site',
      note: 'Vale com todas as formas de pagamento e soma com as promoções vigentes',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'affiliate-link',
    slug: 'lejour',
    brand: 'Lejour',
    officialUrl: 'https://lejour.com.br/',
    offerUrl: 'https://painel.lejour.com.br/onboarding/inicio?affiliate=emcasacomcecilia&source=the-coachers',
    brandIcon: 'LJ',
    brandLogo: '/images/about/partners/lejour-icon.png',
    brandLogoAlt: 'Marca Lejour',
    bubble: { src: '/images/logos/bolinhas/lejour.png', background: '#E2645A' },
    brandWatermark: '/images/logos/watermarks/lejour.webp',
    brandColor: '#E2645A',
    discount: 'Lista grátis',
    offerTypeLabel: 'indicação',
    offerTypeLabelPlural: 'indicações',
    offerActionLabel: 'Criar a lista na Lejour',
    category: 'Lista de casamento e site dos noivos',
    // Fora da vitrine da home em português (Bruno, 16/11/2026); segue em /cupons e em /reviews.
    hideFromPortugueseHome: true,
    hubCategory: 'casa',
    hubCard: 'reduzido',
    shortDescription: 'site do casamento e lista de presentes, com plano gratuito',
    longDescription:
      'Indicação da Cecília para casais que vão montar o site do casamento e a lista de presentes na Lejour. O cadastro é pelo link, e o plano Basic é gratuito.',
    metaTitle: 'Lejour: lista de casamento grátis e planos (indicação)',
    metaDescription:
      'Indicação Lejour: o plano Basic é grátis, e o Premium e o Pro são pagos uma vez. Veja as taxas de 3,89% a 2,99% e crie a lista pelo link da Cecília.',
    eligibleCategories: 'Cadastro de casais no site da Lejour: site do casamento e lista de presentes',
    validity: 'Indicação ativa enquanto a parceria estiver vigente',
    reusable: 'Não se aplica: é um cadastro, não um cupom',
    shipping: 'Não se aplica',
    combinable: 'Não há desconto para somar: o cadastro pelo link é uma indicação, sem benefício extra',
    lastVerified: '2026-12-01',
    linkInstructions: [
      'Abra o cadastro da Lejour pelo botão indicado.',
      'Crie a conta do casal pelo próprio link: a indicação só conta para cadastros feitos por ele.',
      'Escolha o plano: o Basic é gratuito; o Premium e o Pro são pagos uma única vez, à vista ou em até 12x.',
      'Monte o site do casamento e a lista de presentes e compartilhe com os convidados.',
    ],
    linkNote:
      'A indicação não dá desconto nem benefício extra: o cadastro e os planos são os mesmos do site da Lejour.',
    aboutBrand:
      'A Lejour é uma plataforma brasileira de casamento: o casal monta o site do evento e a lista de presentes, e os convidados presenteiam pelo próprio site. O plano Basic é gratuito; o Premium e o Pro são pagos uma única vez e baixam a taxa da lista de presentes, liberam saques ilimitados e incluem domínio personalizado. O cadastro pelo link é uma indicação do Em Casa com Cecília: não dá desconto, e as condições são as mesmas do site da Lejour.',
    relatedContent: [
      {
        url: '/reviews/lejour-como-funciona',
        type: 'review',
        publishedAt: '2026-10-14',
      },
      {
        url: '/reviews/lista-de-casamento-lejour-como-criar',
        type: 'review',
        publishedAt: '2026-10-14',
      },
      {
        url: '/reviews/lejour-ou-icasei',
        type: 'review',
        publishedAt: '2026-10-16',
      },
      {
        url: '/reviews/black-friday-lejour',
        type: 'review',
        publishedAt: '2026-10-15',
      },
      {
        url: '/reviews/lejour-e-confiavel',
        type: 'review',
        publishedAt: '2026-10-14',
      },
      {
        url: '/reviews/lejour-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-10-14',
      },
    ],
    faqs: [
      {
        question: 'Tem cupom de desconto da Lejour?',
        answer:
          'Não há cupom exclusivo de parceria: o link da Cecília na Lejour (também buscada como Le Jour) é uma indicação, com os mesmos planos e taxas do site oficial e plano Basic gratuito.',
      },
      {
        question: 'A lista de casamento da Lejour é grátis?',
        answer:
          'Sim, no plano Basic. O Basic não tem mensalidade. A Lejour informa taxa de 3,89% sobre os presentes e dois saques gratuitos. Do terceiro em diante, cobra R$ 5 por saque.',
      },
      {
        question: 'Quanto custam os planos Premium e Pro da Lejour?',
        answer:
          'Em 01/12/2026, a página de planos mostrava R$ 99,90 para o Premium e R$ 199,90 para o Pro, em pagamento único ou em até 12x. A taxa da lista é de 3,29% no Premium e de 2,99% no Pro. Ambos incluem saques gratuitos ilimitados e domínio personalizado (.site). Confira o preço no site da Lejour ao escolher o plano.',
      },
      {
        question: 'Como faço o cadastro pela indicação da Cecília?',
        answer:
          'Abra o cadastro pelo botão desta página e crie a conta do casal por ele. A indicação só conta para cadastros feitos pelo link.',
      },
      {
        question: 'Fazer o cadastro pelo link apoia o Em Casa com Cecília?',
        answer:
          'Sim, a indicação pode gerar comissão para o Em Casa com Cecília, sem custo extra para o casal.',
      },
    ],
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'clea-store',
    cartPrint: { article: 'cupom-clea-store-como-usar', src: '/images/reviews/clea-store/clea-store-cupom-03-desconto-aplicado.webp', alt: 'Checkout da Cléa Store depois do cupom, com a linha Desconto de menos R$ 25,80, o Cupom aplicado CSEMCASACOMCECILIA e o cashback de até R$ 23,22', aspectRatio: 0.931 },
    brand: 'Cléa Store',
    officialUrl: 'https://www.cleastore.com.br/',
    offerUrl: 'https://www.cleastore.com.br/',
    brandIcon: 'CS',
    brandLogo: '/images/about/partners/clea-store-icon.png',
    brandLogoAlt: 'Marca Cléa Store',
    bubble: { src: '/images/logos/bolinhas/clea-store.png' },
    brandWatermark: '/images/logos/watermarks/clea-store.webp',
    brandColor: '#111111',
    code: 'CSEMCASACOMCECILIA',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Moda feminina',
    hubCategory: 'moda',
    shortDescription: 'todo o site Cléa Store, com todas as formas de pagamento',
    longDescription:
      'O cupom Cléa Store CSEMCASACOMCECILIA dá 10% OFF em todo o site (alfaiataria, blusas, vestidos e t-shirts), para quem compra pela primeira vez e para quem já é cliente, testado num kit em promoção: o desconto soma com a promoção.',
    metaTitle: 'Cupom Cléa Store: CSEMCASACOMCECILIA 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Cléa Store: CSEMCASACOMCECILIA dá 10% OFF em todo o site para cliente novo ou antigo, soma com promoções e cashback e vale no Pix e no cartão.',
    eligibleCategories: 'Todos os produtos do site oficial da Cléa Store',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping: 'Frete grátis acima de R$ 599, segundo o aviso do site; abaixo disso, conforme a política da loja',
    combinable:
      'Soma com as promoções vigentes do site e com o cashback da loja, e vale com todas as formas de pagamento',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Os 10% entram sobre o preço de campanha e de promoção dos produtos' },
      { benefit: 'pix', stacks: 'sim', condition: 'Vale pagando no Pix; a Cléa Store não dá desconto extra no Pix, então o abatimento é o dos 10% do cupom' },
      { benefit: 'cashback', stacks: 'sim', condition: 'O pedido com o cupom continua gerando cashback, calculado sobre o valor já com o desconto' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis acima de R$ 599, segundo o aviso do site; abaixo disso, o frete é calculado no checkout' },
    ],
    paymentPerks: [
      'A página Formas de Pagamento da loja informa até 3x sem juros no cartão, com parcela mínima de R$ 50,00',
      'Os Termos de Uso da loja falam em até 12x, sendo até 4x sem juros, com parcela mínima de R$ 10,00',
      'Vale o parcelamento que o checkout mostrar',
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'No carrinho com a Blusa de Renda Regata Assimétrica Bordô tamanho M, em promoção, o CSEMCASACOMCECILIA tirou R$ 14,36. O subtotal de R$ 143,65 caiu para R$ 129,29 antes do frete. A sacola indicou que faltavam R$ 469,71 para o frete grátis, com base no valor após o cupom.',
    aboutBrand:
      'A Cléa Store é uma marca brasileira de moda feminina, com alfaiataria, blusas, camisas, vestidos, conjuntos, t-shirts e acessórios vendidos no site oficial. O cupom CSEMCASACOMCECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília: dá 10% OFF em todo o site, com qualquer forma de pagamento, e soma com as promoções e com o cashback da loja. A recomendação é conferir o resumo do pedido antes de finalizar.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Cléa Store?',
        answer:
          'É o CSEMCASACOMCECILIA, com 10% OFF em todos os produtos do site oficial da Cléa Store (cleastore.com.br), em todas as formas de pagamento, para quem compra pela primeira vez e para quem já é cliente.',
      },
      {
        question: 'O cupom CSEMCASACOMCECILIA vale para todos os produtos da Cléa Store?',
        answer: 'Sim. O CSEMCASACOMCECILIA dá 10% OFF em todos os produtos do site oficial da Cléa Store.',
      },
      {
        question: 'O cupom CSEMCASACOMCECILIA vale no Pix, no cartão e em outras formas de pagamento?',
        answer:
          'Sim. O cupom vale com todas as formas de pagamento disponíveis no checkout, e o desconto de 10% não depende do meio escolhido. A loja não dá desconto extra no Pix: o abatimento é o do cupom. No cartão, a página Formas de Pagamento da loja informa até 3x sem juros, com parcela mínima de R$ 50,00, e os Termos de Uso falam em até 12x, sendo até 4x sem juros, com parcela mínima de R$ 10,00: vale o que o checkout mostrar.',
      },
      {
        question: 'O cupom CSEMCASACOMCECILIA vale na primeira compra na Cléa Store?',
        answer: 'Sim. O CSEMCASACOMCECILIA vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom Cléa Store dá 10% para quem já é cliente?',
        answer:
          'O CSEMCASACOMCECILIA. Ele dá 10% em todo o site para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O cupom CSEMCASACOMCECILIA vale no Mercado Livre?',
        answer:
          'Não. O CSEMCASACOMCECILIA é usado no checkout do site oficial da Cléa Store e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/1t3kn5d',
      },
      {
        question: 'A Cléa Store tem aplicativo?',
        answer:
          'Não. A Cléa Store vende pelo site oficial, que funciona no navegador do celular e tem busca para achar os produtos. É lá que o CSEMCASACOMCECILIA vale: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No nosso teste mais recente, os 10% entraram num kit de t-shirts e num body que já estavam em promoção: o subtotal de R$ 369,30 teve R$ 36,93 de desconto e fechou em R$ 332,37. Os preços mudam com as campanhas.',
      },
      {
        question: 'O cupom soma com o cashback da Cléa Store?',
        answer:
          'A Cléa Store calcula o cashback sobre o valor do pedido com o desconto do cupom. Confira o cashback indicado pelo checkout no seu pedido.',
      },
      {
        question: 'O cupom CSEMCASACOMCECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o CSEMCASACOMCECILIA aplicou os 10%. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'A Cléa Store tem frete grátis?',
        answer:
          'O site anuncia frete grátis acima de R$ 599. Abaixo disso, o frete é calculado pela loja no checkout.',
      },
      {
        question: 'Como funciona a troca e a devolução na Cléa Store?',
        answer:
          'Pela política da loja, a devolução pode ser pedida em até 30 dias corridos depois do recebimento, e o produto com defeito, em até 90 dias. O pedido é feito pelo formulário do site, e a loja manda um código de postagem dos Correios válido por 7 dias. A peça volta na embalagem original, com a nota fiscal, e o brinde volta junto quando a devolução é total. O reembolso pode ser em crédito na loja, válido por 360 dias, por Pix em até 6 dias úteis ou como estorno no cartão; cashback, cupons e frete grátis não são reembolsados.',
      },
      {
        question: 'O que fazer se o cupom CSEMCASACOMCECILIA não funcionar?',
        answer:
          'Confira se o código foi digitado sem espaços no campo de cupom do site oficial da Cléa Store. Ele vale em todos os produtos e soma com as promoções e com o cashback da loja; no Mercado Livre ele não vale. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Tem cupom Cléa Store na Black Friday?',
        answer:
          'Tem. O cupom Cléa Store CSEMCASACOMCECILIA dá 10% OFF em todo o site, em todas as formas de pagamento, e é o mesmo código do resto do ano. Brindes da loja seguem as regras e o prazo de cada campanha.',
      },
      {
        question: 'O cupom Cléa Store vale na Black Friday?',
        answer:
          'Vale. O cupom Cléa Store CSEMCASACOMCECILIA dá 10% OFF sobre os preços da Black Friday: no nosso teste com a campanha no ar, entrou num kit e num body que já estavam em promoção. Os termos da loja preveem exceções: confira a linha Desconto antes de pagar.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'em todo o site',
      note: 'Vale com todas as formas de pagamento e soma com as promoções e o cashback',
    },
    relatedContent: [
      { title: 'Cléa Store é boa? Camisetas, bodies e alfaiataria', url: '/reviews/clea-store-e-boa', type: 'review', publishedAt: '2026-11-04' },
      { title: 'Cupom Cléa Store na primeira compra', url: '/reviews/cupom-clea-store-primeira-compra', type: 'review', publishedAt: '2026-11-12' },
      { title: 'Camiseta Cléa Store é boa? Tecido, kits e preço', url: '/reviews/camiseta-clea-store-e-boa', type: 'review', publishedAt: '2026-10-23' },
      { title: 'Body Cléa Store Second Skin: qual escolher', url: '/reviews/body-clea-store-second-skin-qual-escolher', type: 'review', publishedAt: '2026-10-20' },
      { title: 'Alfaiataria de verão na Cléa Store', url: '/reviews/alfaiataria-verao-clea-store', type: 'review', publishedAt: '2026-10-25' },
      { title: 'Looks com camiseta básica feminina', url: '/reviews/looks-com-camiseta-basica-feminina', type: 'review', publishedAt: '2026-11-11' },
      { title: 'Cléa Store no Reclame Aqui: nota e reclamações', url: '/reviews/clea-store-reclame-aqui-nota-reputacao', type: 'review', publishedAt: '2026-10-14' },
    ],
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'belive',
    cartPrint: { article: 'cupom-belive-como-usar', src: '/images/reviews/belive/cupom-belive-resumo-desconto.webp', alt: 'Resumo do pedido da Belive depois do cupom, com o desconto de R$ 57,68, o total de R$ 519,14 e o total no Pix de R$ 493,18 marcados em amarelo', aspectRatio: 1.24 },
    brand: 'Belive',
    officialUrl: 'https://belivebefree.com.br/',
    offerUrl: 'https://belivebefree.com.br/',
    brandIcon: 'BL',
    brandLogo: '/images/about/partners/belive-icon.png',
    brandLogoAlt: 'Marca Belive',
    bubble: { src: '/images/logos/bolinhas/belive.png' },
    brandWatermark: '/images/logos/watermarks/belive.webp',
    brandColor: '#000000',
    code: 'MAUAD',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Doces, snacks e pães sem glúten',
    hubCategory: 'alimentacao',
    shortDescription: 'todo o site Belive, com todas as formas de pagamento',
    longDescription:
      'O cupom Belive MAUAD dá 10% OFF em todo o site, para quem compra pela primeira vez e para quem já é cliente, e soma com as ofertas e com os 5% do Pix. No nosso teste, um kit de panetone e chocotones de R$ 165,50 caiu para R$ 148,95, e para R$ 141,50 no Pix.',
    metaTitle: 'Cupom Belive: MAUAD 10% OFF + 5% no Pix',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Belive: use MAUAD e ganhe 10% OFF em todo o site, cliente novo ou antigo, somando com as ofertas e com os 5% de desconto do Pix.',
    eligibleCategories: 'Todos os produtos do site oficial da Belive',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping:
      'Frete grátis por região, segundo as regras de frete da loja: acima de R$ 170 em SP, MG, RJ, DF e GO, de R$ 250 no Sul e de R$ 300 nos demais estados. O mínimo conta pelo valor dos produtos antes do cupom: no nosso teste, três panetones de R$ 179,70 caíram para R$ 161,73 com o MAUAD e seguiram com frete grátis em SP. Abaixo disso, o frete é calculado no checkout',
    combinable:
      'Soma com as promoções vigentes do site e com os 5% de desconto do Pix, e vale com todas as formas de pagamento',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Os 10% entram sobre o preço da oferta' },
      { benefit: 'pix', stacks: 'sim', condition: 'O Pix tira 5% do total que sobra depois do cupom: os dois juntos dão 14,5% sobre o valor dos produtos' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis acima de R$ 170 em SP, MG, RJ, DF e GO, de R$ 250 no Sul e de R$ 300 nos demais estados, contando o valor antes do cupom' },
    ],
    paymentPerks: [
      'Até 2x sem juros no cartão',
    ],
    lastVerified: '2026-12-02',
    testedAt: '2026-12-02',
    testNote:
      'Aplicamos o MAUAD num kit com 1 Panetone de Frutas e 2 Chocotones Sem Glúten Zero Açúcar em oferta, de R$ 165,50: o cupom tirou R$ 16,55, o total caiu para R$ 148,95 e o total no Pix ficou em R$ 141,50.',
    codeInstructions: [
      'Copie o código MAUAD no card acima.',
      'Acesse o site oficial da Belive pelo botão indicado e coloque os produtos no carrinho.',
      'No carrinho, cole o código no campo "Código do cupom" e clique em "Aplicar cupom".',
      'Confira os 10% de desconto no total do carrinho; no Pix, a loja ainda tira 5%.',
    ],
    aboutBrand:
      'A Belive é uma marca brasileira de alimentos sem glúten, sem leite e sem lactose, com doces sem açúcar, snacks, brownies proteicos e pães vendidos no site oficial. O cupom MAUAD é o benefício da parceria para quem acompanha o Em Casa com Cecília: dá 10% OFF em todo o site, com qualquer forma de pagamento, e soma com as ofertas e com o desconto de 5% do Pix. A recomendação é conferir o resumo do pedido antes de finalizar.',
    relatedContent: [
      {
        url: '/reviews/cupom-belive-como-usar',
        type: 'review',
        publishedAt: '2026-10-16',
      },
      {
        url: '/reviews/cupom-belive-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/black-friday-belive',
        type: 'review',
        publishedAt: '2026-10-16',
      },
      {
        url: '/reviews/belive-e-boa',
        type: 'review',
        publishedAt: '2026-11-03',
      },
      {
        url: '/reviews/panetone-belive-e-bom',
        type: 'review',
        publishedAt: '2026-11-04',
      },
      {
        url: '/reviews/doces-sem-acucar-para-diabeticos',
        type: 'review',
        publishedAt: '2026-10-17',
      },
      {
        url: '/reviews/belive-e-confiavel',
        type: 'review',
        publishedAt: '2026-10-16',
      },
      {
        url: '/reviews/belive-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-10-16',
      },
    ],
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Belive?',
        answer:
          'O cupom de desconto da Belive da nossa parceria é o MAUAD, com 10% OFF em todo o site oficial (belivebefree.com.br), para quem compra pela primeira vez e para quem já é cliente, somando com as ofertas e com os 5% do Pix.',
      },
      {
        question: 'O cupom MAUAD vale para todos os produtos da Belive?',
        answer: 'Sim. O MAUAD dá 10% OFF em todos os produtos do site oficial da Belive, inclusive combos e kits.',
      },
      {
        question: 'O site oficial da Belive é belivebefree.com.br?',
        answer:
          'Sim. O site oficial é belivebefree.com.br, e o nome da marca é Belive, com um "e" só, não "Believe". É lá que o cupom MAUAD dá 10% OFF em todo o site.',
      },
      {
        question: 'O cupom MAUAD soma com o desconto do Pix?',
        answer:
          'Sim. No nosso teste, o carrinho com o MAUAD aplicado ainda ganhou os 5% de desconto do Pix: R$ 519,14 viraram R$ 493,18. Os descontos são um depois do outro, e não 15% de uma vez: os 10% do cupom e depois 5% sobre o que sobrou dão 14,5% sobre o valor dos produtos.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No nosso teste, um kit de panetone e chocotones em oferta, de R$ 165,50, caiu para R$ 148,95 com o código (e para R$ 141,50 no Pix).',
      },
      {
        question: 'O cupom MAUAD vale na primeira compra na Belive?',
        answer: 'Sim. O MAUAD vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom Belive dá 10% para quem já é cliente?',
        answer:
          'O MAUAD. Ele dá 10% em todo o site da Belive para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O cupom MAUAD vale no Mercado Livre?',
        answer:
          'Não. O MAUAD é usado no checkout do site oficial da Belive e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/2xDjP2k',
      },
      {
        question: 'A Belive tem aplicativo?',
        answer:
          'Não. A Belive vende pelo site oficial, que funciona no navegador do celular e tem busca para achar os produtos. É lá que o MAUAD vale: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'O cupom MAUAD está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o MAUAD aplicou os 10% no carrinho. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na Belive?',
        answer: 'No carrinho do site oficial, no campo "Código do cupom", e depois em "Aplicar cupom".',
      },
      {
        question: 'A Belive tem frete grátis?',
        answer:
          'Sim, com valor mínimo por região. As regras de frete da loja dão frete grátis acima de R$ 170 em SP, MG, RJ, DF e GO, acima de R$ 250 no Sul e acima de R$ 300 nos demais estados. O mínimo conta pelo valor dos produtos antes do cupom MAUAD. Abaixo disso, o frete é calculado no checkout.',
      },
      {
        question: 'Dá para trocar ou devolver um pedido da Belive?',
        answer:
          'Dá. Na compra pelo site, você pode desistir em até 7 dias corridos depois de receber, como prevê o Código de Defesa do Consumidor. Produto com defeito ou avariado vai pelo SAC da loja, sac@nhdfoods.com.br, ou pelo formulário de contato do site, com o número do pedido e fotos.',
      },
      {
        question: 'O que fazer se o cupom MAUAD não funcionar?',
        answer:
          'Confira se o código foi colado no campo "Código do cupom" do carrinho, sem espaços, e se você clicou em "Aplicar cupom". Ele vale em todos os produtos do site oficial belivebefree.com.br; no Mercado Livre ele não vale. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Tem cupom Belive na Black Friday?',
        answer:
          'Tem. O cupom Belive MAUAD dá 10% OFF em todo o site oficial, em todas as formas de pagamento, e é o mesmo código do resto do ano.',
      },
      {
        question: 'O cupom Belive vale na Black Friday?',
        answer:
          'Valeu. Na Black November da loja, o cupom Belive MAUAD tirou 10% sobre o preço em oferta no nosso teste, e o Pix ainda deu os 5% dele sobre o valor restante. Fora da campanha, o mesmo código segue ativo em todo o site.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'em todo o site',
      note: 'Vale com todas as formas de pagamento e soma com as ofertas e o desconto do Pix',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'mais-mu',
    cartPrint: { src: '/images/reviews/mais-mu/mais-mu-checkout-blue-friday-2026-11-30.webp', alt: 'Checkout da Mais Mu com subtotal de R$ 324,96, cupom MMEMCASACOMCECILIA de R$ 32,50, frete grátis, garrafa de brinde e total de R$ 292,46', aspectRatio: 0.62 },
    brand: 'Mais Mu',
    officialUrl: 'https://www.lojamaismu.com.br/',
    offerUrl: 'https://www.lojamaismu.com.br/',
    brandIcon: 'MU',
    brandLogo: '/images/about/partners/mais-mu-icon.png',
    brandLogoAlt: 'Marca Mais Mu',
    bubble: { src: '/images/logos/bolinhas/mais-mu.png', background: '#00A0E3' },
    brandWatermark: '/images/logos/watermarks/mais-mu.webp',
    brandColor: '#06A1E2',
    code: 'MMEMCASACOMCECILIA',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Whey, creatina, pré-treino e snacks proteicos',
    hubCategory: 'saude',
    hubCard: 'reduzido',
    shortDescription: 'todo o site Mais Mu, com todas as formas de pagamento',
    longDescription:
      'O cupom Mais Mu MMEMCASACOMCECILIA dá 10% OFF em todo o site, para quem compra pela primeira vez e para quem já é cliente, soma com as ofertas e com os 3% do Pix, e vale em todas as formas de pagamento. Testado no checkout com o Whey Concentrado Paçoquita em promoção.',
    metaTitle: 'Cupom Mais Mu: MMEMCASACOMCECILIA 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Mais Mu: MMEMCASACOMCECILIA dá 10% OFF em todo o site para cliente novo ou antigo, soma com as ofertas e com os 3% do Pix.',
    eligibleCategories: 'Todos os produtos do site oficial da Mais Mu',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping:
      'Frete grátis acima de R$ 299 no Sul, Sudeste e Centro-Oeste e acima de R$ 399 no Norte e Nordeste, segundo o aviso do site; abaixo disso, o frete é calculado no checkout',
    combinable:
      'Soma com as promoções vigentes do site e com os 3% de desconto do Pix, e vale com todas as formas de pagamento; não soma com outro cupom, como o crédito do cashback ou o desconto de boas-vindas',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Os 10% entram sobre os produtos que já estão em promoção' },
      { benefit: 'pix', stacks: 'sim', condition: 'No Pix, a Mais Mu ainda tira os 3% de desconto dela' },
      { benefit: 'cashback', stacks: 'nao', condition: 'O crédito do programa da Mais Mu é enviado por e-mail com as condições de uso e entra no mesmo campo do cupom' },
      { benefit: 'outro-cupom', stacks: 'nao', condition: 'A loja não acumula cupons no mesmo pedido' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis acima de R$ 299 no Sul, Sudeste e Centro-Oeste e acima de R$ 399 no Norte e Nordeste' },
    ],
    paymentPerks: [
      'Até 3x sem juros no cartão',
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'Aplicamos o MMEMCASACOMCECILIA no Whey Concentrado Paçoquita de 450 g. O checkout mostrou R$ 13,60 de desconto sobre R$ 135,99, e o total ficou em R$ 122,39 antes do frete.',
    codeInstructions: [
      'Copie o código MMEMCASACOMCECILIA no card acima.',
      'Acesse o site oficial da Mais Mu pelo botão indicado, coloque os produtos no carrinho e clique em "Iniciar compra".',
      'No checkout, clique em "Adicionar cupom de desconto", cole o código e aplique.',
      'Confira a linha "Desconto do cupom" no resumo do pedido antes de seguir para a entrega.',
    ],
    aboutBrand:
      'A Mais Mu é uma marca brasileira de proteína que começou com o whey "na garrafinha" e hoje vende whey concentrado, proteína vegetal, creatina, o pré-treino Exquenta, barras, Chocowheyfer e snacks salgados no site oficial. O cupom MMEMCASACOMCECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília: dá 10% OFF em todo o site, com qualquer forma de pagamento, e soma com as ofertas e com o desconto de 3% do Pix. A recomendação é conferir o resumo do pedido antes de finalizar.',
    faqs: [
      {
        question: 'Qual é o cupom da Mais Mu?',
        answer:
          'O cupom da Mais Mu da nossa parceria é MMEMCASACOMCECILIA, com 10% OFF no site oficial, em todas as formas de pagamento. Vale para cliente novo e antigo e soma com as ofertas do site.',
      },
      {
        question: 'O cupom MMEMCASACOMCECILIA vale para todos os produtos da Mais Mu?',
        answer: 'Sim. O MMEMCASACOMCECILIA dá 10% OFF em todos os produtos do site oficial da Mais Mu, inclusive combos.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No último teste, o Whey Concentrado Paçoquita de 450 g em promoção passou de R$ 135,99 para R$ 122,39 com o MMEMCASACOMCECILIA.',
      },
      {
        question: 'O cupom MMEMCASACOMCECILIA soma com o desconto do Pix?',
        answer:
          'Sim. O cupom vale com todas as formas de pagamento e, no Pix, a Mais Mu ainda tira os 3% de desconto dela.',
      },
      {
        question: 'Ganho o cashback da Mais Mu usando o cupom?',
        answer:
          'O cashback é um programa da própria Mais Mu. Após concluir uma compra elegível, a loja envia por e-mail o código de crédito e as condições de uso.',
      },
      {
        question: 'Posso usar o crédito do cashback junto com o cupom?',
        answer:
          'Não. O código de cashback que chega por e-mail entra no mesmo campo do MMEMCASACOMCECILIA. A Mais Mu aceita um código por pedido.',
      },
      {
        question: 'O cupom Mais Mu vale na primeira compra? É melhor que o de boas-vindas?',
        answer:
          'Vale, e o desconto é o mesmo: quem assina a newsletter da Mais Mu ganha 10% na primeira compra, o mesmo do MMEMCASACOMCECILIA. Como a loja não acumula cupons, os dois não somam. A diferença é que o MMEMCASACOMCECILIA não pede cadastro e vale também para quem já comprou.',
      },
      {
        question: 'Qual cupom Mais Mu dá 10% para quem já é cliente?',
        answer:
          'O MMEMCASACOMCECILIA. Ele dá 10% em todo o site para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'Existe cupom Mais Mu de 15% ou 20%?',
        answer:
          'Com código, o desconto que testamos é o do MMEMCASACOMCECILIA: 10% em todo o site. Não testamos os códigos de 15% ou 20% que aparecem em sites de cupom. O cupom soma com as promoções e, no Pix, com os 3% da loja: no último teste, os 10% entraram sobre o Whey Concentrado Paçoquita em promoção.',
      },
      {
        question: 'O MMEMCASACOMCECILIA é cupom de influenciadora?',
        answer:
          'Sim. É o código da Cecília, do Em Casa com Cecília, testado por nós no checkout. Ele não soma com o cupom de outra pessoa: a Mais Mu não acumula cupons no mesmo pedido.',
      },
      {
        question: 'O cupom MMEMCASACOMCECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o MMEMCASACOMCECILIA aplicou os 10% no carrinho. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'O cupom MMEMCASACOMCECILIA vale no Mercado Livre?',
        answer:
          'Não. O MMEMCASACOMCECILIA é usado no checkout do site oficial da Mais Mu e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/24RjvdP',
      },
      {
        question: 'A Mais Mu tem aplicativo?',
        answer:
          'Não. A Mais Mu vende pelo site oficial, que funciona no navegador do celular e tem busca para achar os produtos. É lá que o MMEMCASACOMCECILIA vale: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'Onde coloco o cupom na Mais Mu?',
        answer: 'No checkout, em "Adicionar cupom de desconto", depois de clicar em "Iniciar compra" no carrinho.',
      },
      {
        question: 'A Mais Mu tem frete grátis?',
        answer:
          'Sim, com valor mínimo por região. O site dá frete grátis acima de R$ 299 no Sul, Sudeste e Centro-Oeste e acima de R$ 399 no Norte e Nordeste. Abaixo disso, o frete é calculado no checkout.',
      },
      {
        question: 'O que fazer se o cupom MMEMCASACOMCECILIA não funcionar?',
        answer:
          'Confira se não há outro código no pedido, como o crédito do cashback ou o desconto de boas-vindas: a Mais Mu não acumula cupons. O código vai em "Adicionar cupom de desconto", no checkout, depois de "Iniciar compra"; no Mercado Livre ele não vale. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Tem cupom Mais Mu na Black Friday?',
        answer:
          'Tem. O cupom Mais Mu MMEMCASACOMCECILIA dá 10% OFF em todo o site, em todas as formas de pagamento, e é o mesmo código do resto do ano.',
      },
      {
        question: 'O cupom Mais Mu vale na Black Friday?',
        answer:
          'O MMEMCASACOMCECILIA dá 10% nos produtos em promoção. A faixa regular de frete grátis anunciada pela loja é acima de R$ 299 no Sul, Sudeste e Centro-Oeste e acima de R$ 399 no Norte e Nordeste. A campanha anunciava garrafa acima de R$ 299 e pote com caixa de Chocowheyfer acima de R$ 399.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'em todo o site',
      note: 'Soma com o preço promocional e com os 3% do Pix',
    },
    relatedContent: [
      { url: '/reviews/cupom-mais-mu-como-usar', type: 'review', publishedAt: '2026-10-20' },
      { url: '/reviews/cupom-mais-mu-primeira-compra', type: 'review', publishedAt: '2026-11-12' },
      { url: '/reviews/black-friday-mais-mu', type: 'review', publishedAt: '2026-10-20' },
      { url: '/reviews/mais-mu-e-boa', type: 'review', publishedAt: '2026-11-03' },
      { url: '/reviews/whey-mais-mu-qual-escolher', type: 'review', publishedAt: '2026-10-25' },
      { url: '/reviews/barra-de-proteina-mais-mu-qual-escolher', type: 'review', publishedAt: '2026-10-25' },
      { url: '/reviews/pre-treino-exquenta-mais-mu-e-bom', type: 'review', publishedAt: '2026-10-25' },
      { url: '/reviews/creatina-mais-mu-e-pura', type: 'review', publishedAt: '2026-11-23' },
      { url: '/reviews/mais-mu-e-confiavel', type: 'review', publishedAt: '2026-10-20' },
      { url: '/reviews/mais-mu-reclame-aqui-nota-reputacao', type: 'review', publishedAt: '2026-10-20' },
    ],
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'skelt',
    cartPrint: { article: 'cupom-skelt-como-usar', src: '/images/reviews/skelt/cupom-skelt-sacola-com-cupom.webp', alt: 'Sacola da Skelt com o cupom SKEMCASACOMCECILIA aplicado no campo Cupom de desconto, com a linha do produto já com o desconto e o resumo ao lado', aspectRatio: 1.82 },
    brand: 'Skelt',
    officialUrl: 'https://www.skelt.com.br/',
    offerUrl: 'https://www.skelt.com.br/?utm_source=creators&utm_medium=SKEMCASACOMCECILIA&utm_campaign=inbazz',
    brandIcon: 'SK',
    brandLogo: '/images/about/partners/skelt-icon.png',
    brandLogoAlt: 'Marca Skelt',
    bubble: { src: '/images/logos/bolinhas/skelt.png' },
    brandWatermark: '/images/logos/watermarks/skelt.webp',
    brandColor: '#212121',
    code: 'SKEMCASACOMCECILIA',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Autobronzeador, body splash e hidratação corporal',
    hubCategory: 'beleza',
    shortDescription: 'todo o site Skelt, com todas as formas de pagamento',
    longDescription:
      'O cupom Skelt SKEMCASACOMCECILIA dá 10% OFF em todo o site, para quem compra pela primeira vez e para quem já é cliente, soma com as promoções e com o desconto do Pix, e vale em todas as formas de pagamento. No teste da sacola, o cupom tirou 10% de um produto a preço cheio e de um kit que já estava com desconto.',
    metaTitle: 'Cupom Skelt: SKEMCASACOMCECILIA 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Skelt: SKEMCASACOMCECILIA dá 10% OFF no site oficial para cliente novo ou antigo, soma com as promoções e com o desconto do Pix.',
    eligibleCategories: 'Todos os produtos do site oficial da Skelt, inclusive kits e combos',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping:
      'Frete grátis para todo o Brasil em pedidos a partir de R$ 180,00, contados no valor final, depois do cupom e do desconto do Pix; abaixo disso, o frete e o prazo saem pelo CEP na sacola',
    combinable:
      'Soma com as promoções vigentes do site e vale com todas as formas de pagamento; a loja anuncia desconto no Pix na etapa de pagamento (confira o total antes de pagar). Não soma com outro cupom da loja',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional, inclusive em kits: no teste, o Kit Iniciante com 20% da loja caiu de R$ 104,72 para R$ 94,25' },
      { benefit: 'pix', stacks: 'sim', condition: 'Vale no Pix: confira no checkout o desconto do Pix sobre o total já com o cupom; ele também baixa o valor contado para o frete grátis e o brinde' },
      { benefit: 'outro-cupom', stacks: 'nao', condition: 'A loja aceita um cupom por pedido, e aplicar outro código troca o anterior' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis em todo o Brasil a partir de R$ 180 no valor final: no teste, R$ 189,70 caíram para R$ 170,73 com o cupom e ficaram sem o frete grátis' },
    ],
    lastVerified: '2026-12-03',
    testedAt: '2026-12-03',
    testNote:
      'Na sacola, o SKEMCASACOMCECILIA tirou R$ 11,99 do Mousse Autobronzeador a preço cheio, que passou de R$ 119,90 para R$ 107,91, os 10%. No Kit Iniciante, já com 20% de desconto da loja, o código tirou R$ 10,47 e o total caiu de R$ 104,72 para R$ 94,25.',
    codeInstructions: [
      'Copie o código SKEMCASACOMCECILIA no card acima.',
      'Acesse o site oficial da Skelt pelo botão indicado e coloque os produtos no carrinho.',
      'No carrinho ou no checkout, cole o código no campo de cupom de desconto e aplique.',
      'Confira o desconto no resumo do pedido antes de escolher a forma de pagamento.',
    ],
    aboutBrand:
      'A Skelt é uma marca brasileira de Curitiba, criada em 2017, conhecida pelos autobronzeadores em mousse, água e gel, e que hoje também vende body splash, body cream, maquiagem corporal e kits, com fórmulas veganas e cruelty-free. O cupom SKEMCASACOMCECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília: dá 10% OFF em todo o site, com qualquer forma de pagamento, e soma com as promoções e com o desconto do Pix anunciado pela loja. A recomendação é conferir o resumo do pedido antes de finalizar.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Skelt?',
        answer:
          'O cupom da Skelt da nossa parceria é SKEMCASACOMCECILIA, com 10% OFF em todo o site oficial, para cliente novo ou antigo, somando com as promoções. Confira o total na etapa de pagamento.',
      },
      {
        question: 'Quanto de desconto o cupom SKEMCASACOMCECILIA dá?',
        answer:
          '10% OFF. No nosso teste, o Mousse Autobronzeador a preço cheio caiu de R$ 119,90 para R$ 107,91 com o código.',
      },
      {
        question: 'O cupom SKEMCASACOMCECILIA vale para todos os produtos da Skelt?',
        answer: 'Sim. O SKEMCASACOMCECILIA dá 10% OFF em todos os produtos do site oficial da Skelt, inclusive kits e combos.',
      },
      {
        question: 'Qual cupom Skelt vale para quem já é cliente?',
        answer:
          'O SKEMCASACOMCECILIA. Ele dá 10% OFF em todo o site da Skelt para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'Existe cupom Skelt de 15%?',
        answer:
          'Com código, o desconto que testamos é o do SKEMCASACOMCECILIA: 10% OFF em todo o site, somando com as promoções e com o desconto do Pix anunciado pela loja.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No teste de 03/12/2026, o Kit Iniciante, já com 20% de desconto da loja, caiu de R$ 104,72 para R$ 94,25 com o código: 10% a mais sobre o preço promocional.',
      },
      {
        question: 'O cupom SKEMCASACOMCECILIA soma com o desconto do Pix?',
        answer:
          'Soma. O cupom vale pagando no Pix, e o desconto do Pix entra sobre o total já com o cupom; confira o percentual na etapa de pagamento. Ele também baixa o valor final que conta para o frete grátis de R$ 180 e para o mínimo dos brindes.',
      },
      {
        question: 'O SKEMCASACOMCECILIA vale na primeira compra? Soma com o PRIMEIRA5?',
        answer:
          'Vale, mas não soma: a Skelt aceita um cupom por pedido, e aplicar outro código troca o anterior. Na primeira compra, o SKEMCASACOMCECILIA dá 10% OFF no site oficial e segue valendo nas compras seguintes; confira o desconto no resumo da sacola.',
      },
      {
        question: 'O SKEMCASACOMCECILIA é cupom de influenciadora?',
        answer:
          'Sim. É o código da Cecília, do Em Casa com Cecília, testado por nós no checkout. Ele não soma com o cupom de outra influenciadora: a Skelt aceita um cupom por pedido, e aplicar outro código troca o anterior.',
      },
      {
        question: 'O cupom tira o brinde do pedido?',
        answer:
          'Pode tirar. O valor mínimo dos brindes da Skelt conta o pedido depois dos descontos, então, se o cupom deixar o total abaixo do mínimo da campanha, o brinde sai do carrinho. Confira o carrinho antes de pagar.',
      },
      {
        question: 'O cupom SKEMCASACOMCECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o SKEMCASACOMCECILIA foi aceito no carrinho. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'O cupom SKEMCASACOMCECILIA vale no Mercado Livre?',
        answer:
          'Não. O SKEMCASACOMCECILIA é usado no checkout do site oficial da Skelt e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/2unTb7k',
      },
      {
        question: 'A Skelt tem aplicativo?',
        answer:
          'Não. A Skelt vende pelo site oficial, que funciona no navegador do celular e tem busca para achar os produtos. É lá que o SKEMCASACOMCECILIA vale: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'Onde coloco o cupom na Skelt?',
        answer: 'No campo de cupom de desconto do carrinho ou do checkout, antes de escolher a forma de pagamento.',
      },
      {
        question: 'A Skelt tem frete grátis?',
        answer:
          'Tem, para todo o Brasil, em pedidos a partir de R$ 180,00 no valor final, contado depois do cupom e do desconto do Pix. No nosso teste, uma sacola de R$ 189,70 caiu para R$ 170,73 com o cupom e ficou a R$ 9,27 do frete grátis. Abaixo do mínimo, o frete e o prazo aparecem na sacola ao informar o CEP.',
      },
      {
        question: 'O que fazer se o cupom SKEMCASACOMCECILIA não funcionar?',
        answer:
          'Confira se não há outro cupom no pedido, como o de primeira compra: a Skelt aceita um por pedido, e o último aplicado troca o anterior. Se o brinde sumiu ao aplicar o cupom, é o mínimo da campanha, que conta o pedido já com o desconto. O cupom vale no site oficial, não no Mercado Livre. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Tem cupom Skelt na Black Friday?',
        answer:
          'Tem. O cupom Skelt SKEMCASACOMCECILIA dá 10% OFF em todo o site, inclusive em kits e combos, em todas as formas de pagamento.',
      },
      {
        question: 'O cupom Skelt vale na Black Friday?',
        answer:
          'Vale enquanto as condições da parceria estiverem vigentes. Confira na sacola o desconto sobre o preço promocional e as regras de cada brinde antes de concluir.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'em todo o site',
      note: '10% OFF; soma com as promoções do site e com o desconto do Pix, inclusive em kits',
    },
    relatedContent: [
      {
        url: '/reviews/cupom-skelt-como-usar',
        type: 'review',
        publishedAt: '2026-10-21',
      },
      {
        url: '/reviews/black-friday-skelt',
        type: 'review',
        publishedAt: '2026-10-21',
      },
      {
        url: '/reviews/autobronzeador-skelt-qual-escolher',
        type: 'review',
        publishedAt: '2026-10-23',
      },
      {
        url: '/reviews/body-splash-skelt-qual-escolher',
        type: 'review',
        publishedAt: '2026-10-23',
      },
      {
        url: '/reviews/hidratante-corporal-skelt-qual-fragrancia',
        type: 'review',
        publishedAt: '2026-10-29',
      },
      {
        url: '/reviews/skelt-e-boa',
        type: 'review',
        publishedAt: '2026-11-04',
      },
      {
        url: '/reviews/skelt-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-10-21',
      },
    ],
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'bagaggio',
    cartPrint: { article: 'cupom-bagaggio-como-usar', src: '/images/reviews/bagaggio/cupom-sacola-com-cupom.webp', alt: 'Sacola da Bagaggio com o CECILIA10 aplicado: etiqueta no campo Cupom de desconto, subtotal de R$ 179,90, descontos de R$ 17,99 e total de R$ 161,91', aspectRatio: 1.306 },
    brand: 'Bagaggio',
    officialUrl: 'https://www.bagaggio.com.br/',
    offerUrl: 'https://www.bagaggio.com.br/?utm_source=creators&utm_medium=emcasacomcecilia&utm_campaign=inbazz',
    brandIcon: 'BG',
    brandLogo: '/images/about/partners/bagaggio-icon.png',
    brandLogoAlt: 'Marca Bagaggio',
    bubble: { src: '/images/logos/bolinhas/bagaggio.png' },
    brandWatermark: '/images/logos/watermarks/bagaggio.webp',
    brandColor: '#265842',
    code: 'CECILIA10',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Malas, mochilas e acessórios de viagem',
    hubCategory: 'moda',
    hubCard: 'destaque',
    shortDescription: 'todo o site Bagaggio, com todas as formas de pagamento',
    longDescription:
      'O cupom Bagaggio CECILIA10 dá 10% OFF em malas, mochilas e acessórios no site oficial, para quem compra pela primeira vez e para quem já é cliente, soma com as promoções, o Outlet e os 5% do Pix, e vale em todas as formas de pagamento. Testado numa mala de bordo Detroit.',
    metaTitle: 'Cupom Bagaggio: CECILIA10 10% OFF em tudo',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Bagaggio: CECILIA10 dá 10% OFF em malas e mochilas para cliente novo ou antigo, somando com as promoções, o Outlet e os 5% do Pix.',
    eligibleCategories: 'Todos os produtos do site oficial da Bagaggio, inclusive os do Outlet',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping:
      'Calculado pelo CEP no carrinho, sem um mínimo geral para frete grátis; alguns produtos entram em promoção de frete grátis, e a retirada numa loja Bagaggio próxima sai sem custo, conforme a disponibilidade',
    combinable:
      'Soma com as promoções vigentes do site, inclusive o Outlet, e com os 5% de desconto do Pix, e vale com todas as formas de pagamento; não soma com outro cupom, porque a loja aceita um por pedido',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre as promoções do site, inclusive os produtos do Outlet' },
      { benefit: 'pix', stacks: 'sim', condition: 'No Pix, a Bagaggio tira mais 5% depois do código' },
      { benefit: 'outro-cupom', stacks: 'nao', condition: 'A loja não acumula cupons no mesmo pedido' },
    ],
    paymentPerks: [
      'Até 6x sem juros no cartão com parcela mínima de R$ 50, ou até 10x sem juros com parcela mínima de R$ 200',
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'O CECILIA10 tirou R$ 24,99 da mala de bordo Detroit preta, já em promoção. O subtotal caiu de R$ 249,90 para R$ 224,91 antes da entrega.',
    codeInstructions: [
      'Copie o código CECILIA10 no card acima.',
      'Acesse o site oficial da Bagaggio pelo botão indicado e coloque os produtos no carrinho.',
      'No carrinho, cole o código no campo de cupom de desconto e aplique.',
      'Confira o desconto no resumo do pedido antes de escolher a forma de pagamento.',
    ],
    aboutBrand:
      'A Bagaggio é uma marca brasileira de malas, mochilas, bolsas e acessórios de viagem, no mercado desde 1942, com loja online e lojas físicas. O cupom CECILIA10 é o benefício da parceria para quem acompanha o Em Casa com Cecília: dá 10% OFF em todo o site, com qualquer forma de pagamento, e soma com as promoções, com o Outlet e com o desconto de 5% do Pix. A recomendação é conferir o resumo do pedido antes de finalizar.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Bagaggio?',
        answer:
          'O cupom de desconto da Bagaggio da nossa parceria é o CECILIA10, com 10% OFF em todo o site oficial e no aplicativo, inclusive no Outlet, para clientes novos e antigos, somando com os 5% do Pix.',
      },
      {
        question: 'O cupom CECILIA10 vale para todos os produtos da Bagaggio?',
        answer:
          'Sim. O CECILIA10 dá 10% OFF em todos os produtos do site oficial da Bagaggio: malas, mochilas, bolsas, carteiras e acessórios, inclusive os do Outlet.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No carrinho, a mala de bordo Detroit em oferta passou de R$ 249,90 para R$ 224,91 com o CECILIA10.',
      },
      {
        question: 'O cupom CECILIA10 soma com o desconto do Pix?',
        answer:
          'Sim. O cupom entra primeiro, e o desconto do Pix é calculado sobre o valor já com o cupom. Confira o total ao escolher a forma de pagamento.',
      },
      {
        question: 'O CECILIA10 soma com outra promoção que pede cupom?',
        answer:
          'Não. Quando a Bagaggio roda uma promoção com cupom próprio, esse cupom ocupa o lugar do CECILIA10, porque a loja aceita um cupom por pedido. As promoções sem cupom, com o preço já baixado no site, somam com o CECILIA10.',
      },
      {
        question: 'O cupom Bagaggio vale na primeira compra? É melhor que o de boas-vindas?',
        answer:
          'Vale. O CECILIA10 dá 10% OFF na primeira compra e também para quem já comprou na loja. A Bagaggio aceita um cupom por pedido, então ele não soma com o cupom de boas-vindas da loja: use um ou outro.',
      },
      {
        question: 'Qual cupom Bagaggio dá 10% para quem já é cliente?',
        answer:
          'O CECILIA10. Ele dá 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'Existe cupom Bagaggio de 15% ou 20%?',
        answer:
          'Com código, o desconto que testamos é o do CECILIA10: 10% no site oficial, inclusive no Outlet. Não testamos os códigos de 15% ou 20% que aparecem em sites de cupom. O CECILIA10 soma com as promoções e com o desconto do Pix. Na sacola, os 10% entraram sobre uma mala de bordo já em promoção.',
      },
      {
        question: 'O CECILIA10 é cupom de influenciadora?',
        answer:
          'Sim. É o código da Cecília, do Em Casa com Cecília, testado por nós no checkout. Ele não soma com o cupom de outra influenciadora: a Bagaggio não acumula cupons no mesmo pedido.',
      },
      {
        question: 'O cupom CECILIA10 está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o CECILIA10 aplicou os 10% no carrinho. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'O cupom CECILIA10 vale no Mercado Livre?',
        answer:
          'Não. O CECILIA10 é usado no carrinho do site oficial da Bagaggio e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/2KeydkG',
      },
      {
        question: 'O cupom CECILIA10 vale no app da Bagaggio?',
        answer:
          'Sim. O CECILIA10 vale no aplicativo Bagaggio, para Android e iPhone, do mesmo jeito que no site oficial: digite o código no campo de cupom, antes de pagar.',
      },
      {
        question: 'Onde coloco o cupom na Bagaggio?',
        answer: 'No campo de cupom de desconto do carrinho, antes de escolher a forma de pagamento.',
      },
      {
        question: 'Quanto custa o frete da Bagaggio?',
        answer:
          'O frete é calculado pelo CEP no carrinho, pelo peso e pelo volume. Não encontramos um mínimo geral para frete grátis, mas a loja pode pôr produtos em promoção de frete grátis; o carrinho mostra o valor pelo CEP. Na nossa simulação, a entrega de uma mala de bordo em capitais ficou entre cerca de R$ 27 e R$ 32. A retirada numa loja Bagaggio próxima sai sem custo, conforme a disponibilidade.',
      },
      {
        question: 'Posso desistir da compra feita com o cupom?',
        answer:
          'Sim. Em compras pelo site, a Bagaggio aceita a desistência em até 7 dias corridos depois do recebimento, com vale-troca ou devolução do valor pago.',
      },
      {
        question: 'O que fazer se o cupom CECILIA10 não funcionar?',
        answer:
          'Veja se não há outro cupom no carrinho: a Bagaggio não acumula cupons. O código vai no campo de cupom do carrinho, no site ou no app, sem espaços; no Mercado Livre ele não vale. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Tem cupom Bagaggio na Black Friday?',
        answer:
          'Tem. O cupom Bagaggio CECILIA10 dá 10% OFF em todo o site, inclusive no Outlet, em todas as formas de pagamento.',
      },
      {
        question: 'O cupom Bagaggio vale na Black Friday?',
        answer:
          'O cupom Bagaggio CECILIA10 dá 10% OFF em todo o site, com o Pix. Nos preços da campanha de Black Friday, aplique o código na sacola e confira a linha do desconto antes de pagar.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no carrinho quando o cupom é aceito.',
      },
    ],
    relatedContent: [
      {
        url: '/reviews/cupom-bagaggio-como-usar',
        type: 'review',
        publishedAt: '2026-10-22',
      },
      {
        url: '/reviews/black-friday-bagaggio',
        type: 'review',
        publishedAt: '2026-10-22',
      },
      {
        url: '/reviews/mala-de-bordo-bagaggio-qual-compensa',
        type: 'review',
        publishedAt: '2026-10-30',
      },
      {
        url: '/reviews/bagaggio-garantia-vitalicia',
        type: 'review',
        publishedAt: '2026-10-22',
      },
      {
        url: '/reviews/bagaggio-e-confiavel',
        type: 'review',
        publishedAt: '2026-10-22',
      },
      {
        url: '/reviews/bagaggio-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-10-22',
      },
    ],
    monthlyHighlight: {
      scope: 'em todo o site',
      note: 'Soma com as promoções do site, o Outlet e os 5% do Pix',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'toda-up',
    cartPrint: { article: 'cupom-toda-up-como-usar', src: '/images/reviews/toda-up/cupom-toda-up-checkout-mauad-10.webp', alt: 'Resumo do pedido no checkout da Toda Up com o código MAUAD aplicado na Fita Up de R$ 116,90: desconto de R$ 11,69 e total de R$ 105,21', aspectRatio: 1.171 },
    brand: 'Toda Up',
    officialUrl: 'https://todaup.com/',
    offerUrl:
      'https://todaup.com/discount/MAUAD?redirect=/collections/squad-toda-up&utm_campaign=fluxoinfluenciadoras&utm_content=mensagem1&utm_medium=influs&utm_source=influs&utm_term=comissao',
    brandIcon: 'TU',
    brandLogo: '/images/about/partners/toda-up-icon.png',
    brandLogoAlt: 'Marca Toda Up',
    bubble: { src: '/images/logos/bolinhas/toda-up.png' },
    brandWatermark: '/images/logos/watermarks/toda-up.webp',
    brandColor: '#4A282C',
    code: 'MAUAD',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Moda íntima e lingerie',
    hubCategory: 'moda',
    hubCard: 'destaque',
    shortDescription: 'todo o site Toda Up, inclusive nos produtos em promoção',
    longDescription:
      'O cupom Toda Up MAUAD dá 10% OFF em sutiãs, tops, calcinhas e adesivos no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com as promoções do site: os 10% entram sobre o preço promocional da vitrine, inclusive na Oferta Especial de Natal e na Oferta Relâmpago, e nos kits. Ele não vale nos itens marcados como Black VIP, Todalovers, Influ ou Oferta Exclusiva.',
    metaTitle: 'Cupom Toda Up: MAUAD 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Toda Up: MAUAD dá 10% OFF em sutiãs, tops, calcinhas e adesivos para cliente novo ou antigo e soma com as promoções do site.',
    eligibleCategories: 'Todos os produtos do site oficial da Toda Up, inclusive os que já estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping:
      'Na campanha de dezembro, o site anuncia frete grátis para todo o Brasil na modalidade padrão, sem valor mínimo. Fora de campanha, o frete sai pelo CEP no checkout, por Sedex, Loggi ou Jadlog, e o pedido sai em até 3 dias úteis depois da confirmação do pagamento',
    combinable:
      'Soma com as promoções vigentes do site, inclusive a Oferta Especial de Natal e a Oferta Relâmpago, e vale nos produtos que já estão com desconto e nos kits; não vale nos itens marcados como Black VIP, Todalovers, Influ ou Oferta Exclusiva',
    stacking: [
      { benefit: 'promocoes', stacks: 'depende', condition: 'Entra sobre o preço promocional da vitrine e nos kits; não vale nos itens marcados como Black VIP, Todalovers, Influ ou Oferta Exclusiva' },
      { benefit: 'pix', stacks: 'sim', condition: 'Soma com o desconto do Pix, quando a loja oferece; o percentual aparece na hora do pagamento' },
    ],
    lastVerified: '2026-12-05',
    testedAt: '2026-12-05',
    testNote:
      'Aplicamos o MAUAD num Sutiã Comfort Up a R$ 189,90, que caiu para R$ 170,91 (menos R$ 18,99), e numa Fita Up em Oferta Relâmpago por R$ 111,92, que caiu para R$ 100,73 (menos R$ 11,19, 10% sobre o preço promocional). No Kit Comfort Up com a Calcinha SkinUp, o total foi de R$ 205,53 para R$ 184,98.',
    codeInstructions: [
      'Copie o código MAUAD no card acima.',
      'Acesse o site oficial da Toda Up pelo botão indicado e coloque os produtos no carrinho.',
      'No checkout, confira se o MAUAD já aparece aplicado; se não, cole o código no campo "Código de desconto ou cartão-presente" e aplique.',
      'Confira o desconto no resumo do pedido antes de pagar.',
    ],
    aboutBrand:
      'A Toda Up é uma marca brasileira de moda íntima feminina, de Biguaçu (SC). É a antiga Fita Up (o endereço fitaup.com leva ao todaup.com): começou com as fitas adesivas para decote e hoje vende sutiãs, tops e calcinhas segunda pele, sutiã de silicone, adesivos e acessórios. O cupom MAUAD é o benefício da parceria para quem acompanha o Em Casa com Cecília: dá 10% OFF no site, inclusive na Fita Up comprada no site oficial, e soma com as promoções, inclusive nos kits e nas ofertas da vitrine. A recomendação é conferir o resumo do pedido antes de pagar.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Toda Up?',
        answer:
          'O cupom da Toda Up (também buscada como TodaUp, antiga Fita Up) da nossa parceria é MAUAD, com 10% OFF no site oficial, para clientes novos e antigos, em todas as formas de pagamento, válido inclusive em kits e peças em promoção. Ele não vale nos itens marcados como Black VIP, Todalovers, Influ ou Oferta Exclusiva.',
      },
      {
        question: 'O cupom MAUAD vale para todos os produtos da Toda Up?',
        answer:
          'Vale em sutiãs, tops, calcinhas, adesivos e acessórios do site oficial, inclusive nos que já estão em promoção. As exceções são os itens marcados como Black VIP, Todalovers, Influ ou Oferta Exclusiva: com um deles no carrinho, o checkout não aplica o cupom.',
      },
      {
        question: 'Qual cupom Toda Up vale para quem já é cliente?',
        answer:
          'O MAUAD. Ele dá 10% no site oficial da Toda Up para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O cupom MAUAD vale na Fita Up?',
        answer:
          'Vale. A Toda Up é a antiga Fita Up: o endereço fitaup.com leva ao site oficial todaup.com, e o MAUAD dá 10% OFF na Fita Up comprada lá, como no resto do site.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No nosso teste, a Fita Up em Oferta Relâmpago, por R$ 111,92, caiu para R$ 100,73 com os 10% do MAUAD, e o Kit Comfort Up com a Calcinha SkinUp foi de R$ 205,53 para R$ 184,98.',
      },
      {
        question: 'O cupom MAUAD está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o MAUAD aplicou os 10% no carrinho. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'O MAUAD dá 15% na Toda Up?',
        answer:
          'Hoje, dá 10%: no nosso teste, o carrinho mostrou 10%. Em alguns dias de campanha a loja já deu um percentual maior com o código; o que vale é a linha MAUAD no resumo do pedido, antes de pagar.',
      },
      {
        question: 'Os cupons MARESSA e BEARAMOS dão 25% e 15% na Toda Up?',
        answer:
          'No nosso teste, não: o MARESSA e o BEARAMOS deram 10%, o mesmo desconto do MAUAD, na Fita Up e num carrinho maior. Os 25% e os 15% anunciados não se confirmaram nesses carrinhos.',
      },
      {
        question: 'Onde coloco o cupom na Toda Up?',
        answer:
          'No campo "Código de desconto ou cartão-presente" do checkout, antes de pagar. Pelo botão desta página, o site da Toda Up já abre com o MAUAD aplicado; confira a linha MAUAD no resumo do pedido.',
      },
      {
        question: 'Quanto custa o frete da Toda Up?',
        answer:
          'Na campanha de dezembro, o site anuncia frete grátis para todo o Brasil na modalidade padrão, sem valor mínimo. Fora de campanha, o frete é calculado pelo CEP no checkout, por Sedex, Loggi ou Jadlog, e o pedido sai em até 3 dias úteis depois da confirmação do pagamento.',
      },
      {
        question: 'O que fazer se o cupom MAUAD não funcionar?',
        answer:
          'Pelo botão desta página, o MAUAD já entra aplicado; se ele não aparecer no resumo do pedido, cole o código no campo de cupom do checkout, sem espaços. Ele vale em todo o site oficial todaup.com, inclusive nos produtos em promoção. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Posso trocar ou devolver a compra feita com o cupom?',
        answer:
          'Sim. A Toda Up aceita troca de modelo, tamanho ou cor e devolução por arrependimento em até 30 dias corridos depois do recebimento, pelo portal de trocas da loja.',
      },
      {
        question: 'Tem cupom Toda Up na Black Friday?',
        answer:
          'Teve. O MAUAD valeu na Black Friday 2026, somando com a escada de desconto da Black Week, e segue ativo em dezembro: 10% OFF sobre as promoções vigentes do site, em todas as formas de pagamento.',
      },
      {
        question: 'O cupom Toda Up vale na Black Friday?',
        answer:
          'Valeu. No nosso teste na Black Friday 2026, a escada da Black Week entrou primeiro e o MAUAD tirou mais 10% do que sobrou. Em dezembro, o código segue com 10% OFF sobre as promoções vigentes; só não vale nos itens marcados como Black VIP, Todalovers, Influ ou Oferta Exclusiva.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    relatedContent: [
      { url: '/reviews/cupom-toda-up-como-usar', type: 'review', publishedAt: '2026-10-26' },
      { url: '/reviews/cupom-toda-up-primeira-compra', type: 'review', publishedAt: '2026-11-12' },
      { url: '/reviews/black-friday-toda-up', type: 'review', publishedAt: '2026-10-26' },
      { url: '/reviews/toda-up-e-boa', type: 'review', publishedAt: '2026-11-04' },
      { url: '/reviews/sutia-toda-up-qual-escolher', type: 'review', publishedAt: '2026-10-30' },
      { url: '/reviews/skinup-ou-cotton-up-toda-up', type: 'review', publishedAt: '2026-10-31' },
      { url: '/reviews/fita-up-como-usar', type: 'review', publishedAt: '2026-10-27' },
      { url: '/reviews/sutia-de-silicone-invisivel-como-usar', type: 'review', publishedAt: '2026-10-27' },
      { url: '/reviews/toda-up-reclame-aqui-nota-reputacao', type: 'review', publishedAt: '2026-10-26' },
      { url: '/reviews/toda-up-e-confiavel', type: 'review', publishedAt: '2026-10-26' },
      { url: '/reviews/kit-toda-up-quando-compensa', type: 'review', publishedAt: '2026-10-31' },
      { url: '/reviews/sutia-sem-costura-toda-up-ou-lupo', type: 'review', publishedAt: '2026-11-29' },
    ],
    monthlyHighlight: {
      scope: 'em todo o site',
      note: 'Soma com as promoções do site, inclusive nos produtos já em desconto',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'simple-organic',
    cartPrint: { article: 'cupom-simple-organic-como-usar', src: '/images/reviews/simple-organic/cupom-simple-organic-checkout-com-cupom.webp', alt: 'Resumo do pedido no checkout da Simple Organic com o código S-EMCASACOMCECILIA aplicado e a linha Desconto no pedido', aspectRatio: 1.039 },
    brand: 'Simple Organic',
    officialUrl: 'https://simpleorganic.com.br/',
    // Link da parceria como veio (03/11/2026): abre o site com o cupom aplicado. Com redirect para um produto o
    // cupom não entra, então ele vai à home. Não editar o link.
    offerUrl: 'https://simpleorganic.com.br//discount/S-EMCASACOMCECILIA',
    brandIcon: 'S',
    brandLogo: '/images/about/partners/simple-organic-icon.png',
    brandLogoAlt: 'Marca Simple Organic',
    bubble: { src: '/images/logos/bolinhas/simple-organic.png' },
    brandWatermark: '/images/logos/watermarks/simple-organic.webp',
    brandColor: '#E6006F',
    code: 'S-EMCASACOMCECILIA',
    discount: '5% OFF',
    discountNumber: 5,
    category: 'Skincare e maquiagem vegana',
    hubCategory: 'beleza',
    shortDescription: 'todo o site Simple Organic, inclusive nos produtos em promoção e nos kits',
    longDescription:
      'O cupom Simple Organic S-EMCASACOMCECILIA dá 5% OFF em séruns, hidratantes, limpeza facial, maquiagem e body splash no site oficial, para quem compra pela primeira vez e para quem já é cliente, e entra também nos produtos que já estão em promoção e nos kits. Testado num carrinho com kit, produto em promoção e produto a preço cheio.',
    metaTitle: 'Cupom Simple Organic: S-EMCASACOMCECILIA 5% OFF',
    // Sem o mês: com ele o título ia a 679 px; sem ele, 568 px (exceção, 05/12/2026).
    metaTitleMonth: false,
    metaDescription:
      'Cupom Simple Organic: S-EMCASACOMCECILIA dá 5% OFF em séruns, hidratantes e maquiagem para cliente novo ou antigo, inclusive em promoção e nos kits.',
    eligibleCategories: 'Todos os produtos do site oficial da Simple Organic, inclusive os que já estão em promoção e os kits',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping:
      'Frete grátis a partir de R$ 149,00 em produtos, contados depois do desconto do cupom; abaixo disso, calculado pelo CEP no checkout, por PAC, Sedex ou JadLog. O pedido sai em 3 a 5 dias úteis depois da confirmação do pagamento',
    combinable:
      'Nos nossos testes, soma com as promoções do site e vale nos kits: os 5% entraram sobre o preço promocional de um kit (R$ 128,00 por R$ 121,60), no Leve 2, Pague 1 da Linha POP (até 03/01/2027, segundo a loja) e no desconto progressivo das Soluções, que passou de 15% para 20% em 2 unidades e de 30% para 35% em 3. Confira sempre a linha Descontos no checkout',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Somou no teste com kit em promoção, com o Leve 2, Pague 1 da Linha POP e com o progressivo das Soluções; confira a linha Descontos no checkout' },
      { benefit: 'pix', stacks: 'sim', condition: 'O código vale com qualquer forma de pagamento; no teste, o checkout não mostrou desconto próprio no Pix' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis a partir de R$ 149 em produtos, contados depois do cupom: no teste, R$ 153,00 caíram para R$ 145,35 e o pedido perdeu o frete grátis' },
    ],
    paymentPerks: [
      'Até 5x sem juros no cartão, com parcela mínima de R$ 30',
    ],
    relatedContent: [
      {
        url: '/reviews/cupom-simple-organic-como-usar',
        type: 'review',
        publishedAt: '2026-11-03',
      },
      {
        url: '/reviews/simple-organic-e-boa',
        type: 'review',
        publishedAt: '2026-11-03',
      },
      {
        url: '/reviews/black-friday-simple-organic',
        type: 'review',
        publishedAt: '2026-11-03',
      },
      {
        url: '/reviews/kit-skincare-presente-simple-organic',
        type: 'review',
        publishedAt: '2026-11-10',
      },
      {
        url: '/reviews/simple-organic-e-confiavel',
        type: 'review',
        publishedAt: '2026-11-03',
      },
      {
        url: '/reviews/simple-organic-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-11-03',
      },
      {
        url: '/reviews/cupom-simple-organic-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/simple-organic-ou-principia',
        type: 'review',
        publishedAt: '2026-11-10',
      },
      {
        url: '/reviews/simple-organic-ou-sallve',
        type: 'review',
        publishedAt: '2026-12-03',
      },
      {
        url: '/reviews/solucao-pdrn-simple-organic',
        type: 'review',
        publishedAt: '2026-12-03',
      },
    ],
    lastVerified: '2026-12-05',
    testedAt: '2026-12-05',
    testNote:
      'No checkout.simpleorganic.com.br, o S-EMCASACOMCECILIA entrou no Leve 2, Pague 1 da Linha POP: o Ultra Sérum Niacinamida com o Ácido Hialurônico caiu de R$ 138,00 para R$ 65,55. Também somou mais 5% sobre o desconto progressivo das Soluções: 2 Soluções de R$ 99 saíram por R$ 158,40, a Solução PDRN com a Gaba, avulsas, por R$ 222,40, e 3 Soluções de R$ 99 por R$ 193,05, todas com frete grátis.',
    codeInstructions: [
      'Copie o código S-EMCASACOMCECILIA no card acima.',
      'Acesse o site oficial da Simple Organic pelo botão indicado e coloque os produtos no carrinho.',
      'Confira se o desconto aparece no resumo do pedido; se faltar, aplique o código no checkout. No computador, o campo "Digite seu código de cupom ou gift card" fica à direita; no celular, fica recolhido no topo da tela, em "Exibir resumo da compra: Aplicar cupom/gift card": toque ali, digite S-EMCASACOMCECILIA e clique em "Aplicar".',
      'O checkout abre em checkout.simpleorganic.com.br, endereço da própria loja. Antes de pagar, confira o total com os 5%.',
    ],
    aboutBrand:
      'A Simple Organic é uma marca brasileira de beleza limpa e vegana, criada em 2017 em Florianópolis (SC) e parte da Hypera Pharma desde 2020. Vende séruns, hidratantes, limpeza facial, maquiagem e body splash. O cupom S-EMCASACOMCECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília: dá 5% OFF em todo o site, inclusive nos produtos em promoção e nos kits. A recomendação é conferir o resumo do pedido antes de pagar.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Simple Organic?',
        answer:
          'O cupom da Simple Organic da nossa parceria é S-EMCASACOMCECILIA, com 5% OFF em todo o site oficial, inclusive em produtos em promoção, kits e duos, para clientes novos e antigos.',
      },
      {
        question: 'O cupom S-EMCASACOMCECILIA vale para todos os produtos da Simple Organic?',
        answer:
          'Sim. O S-EMCASACOMCECILIA dá 5% OFF nos produtos do site oficial da Simple Organic: séruns, hidratantes, limpeza facial, maquiagem e body splash, inclusive os kits e os duos.',
      },
      {
        question: 'Qual cupom Simple Organic dá 5% para quem já é cliente?',
        answer:
          'O S-EMCASACOMCECILIA. Ele dá 5% no site oficial da Simple Organic para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'Existe cupom Simple Organic de 10% ou 15%?',
        answer:
          'Com código, o desconto que testamos é o do S-EMCASACOMCECILIA: 5% no site oficial. Não testamos os códigos de 10% ou 15% que aparecem em sites de cupom. O nosso entra também nos kits e nos produtos em promoção: nos testes, os 5% entraram sobre o preço promocional.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Somou nos nossos testes. O kit Rotina pele sensível, em promoção por R$ 128,00, caiu para R$ 121,60 com o cupom; no Leve 2, Pague 1 da Linha POP, os 5% entraram no produto pago; e no progressivo das Soluções o desconto passou de 15% para 20% em 2 unidades e de 30% para 35% em 3. A política geral da loja diz que cupom não vale em kits nem em promoções, então confira o desconto no resumo do pedido antes de pagar.',
      },
      {
        question: 'O cupom S-EMCASACOMCECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o S-EMCASACOMCECILIA aplicou os 5% no carrinho. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na Simple Organic?',
        answer:
          'No campo "Digite seu código de cupom ou gift card" do checkout, em checkout.simpleorganic.com.br, antes de pagar; depois, clique em "Aplicar". No computador, o campo fica à direita. No celular, ele fica recolhido no topo da tela, em "Exibir resumo da compra: Aplicar cupom/gift card": toque ali para abrir o resumo e digite o código. Pelo botão desta página o cupom pode já chegar aplicado, mas confira o resumo do pedido: nos nossos testes, um carrinho abriu o checkout com o código e outro, sem.',
      },
      {
        question: 'A Simple Organic tem frete grátis?',
        answer:
          'Sim, a partir de R$ 149,00 em produtos, segundo a faixa do site, e o mínimo conta depois do desconto do cupom: no nosso teste, um carrinho de R$ 153,00 caiu para R$ 145,35 com os 5% e ficou a R$ 3,65 do frete grátis. Abaixo disso, o frete é calculado pelo CEP no checkout, por PAC, Sedex ou JadLog, e o pedido sai em 3 a 5 dias úteis depois da confirmação do pagamento.',
      },
      {
        question: 'O que fazer se o cupom S-EMCASACOMCECILIA não funcionar?',
        answer:
          'Confira primeiro o resumo do pedido no checkout: se o desconto não aparecer, digite o código no campo "Digite seu código de cupom ou gift card", sem espaços, e clique em "Aplicar". Ele vale no site oficial simpleorganic.com.br, e o checkout abre em checkout.simpleorganic.com.br, endereço da própria loja. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Posso trocar ou devolver a compra feita com o cupom?',
        answer:
          'Sim. A Simple Organic aceita troca ou desistência em até 7 dias corridos depois do recebimento, com o produto na embalagem original, sem uso e com o lacre inviolado. O pedido de troca vai pelo e-mail de atendimento da loja.',
      },
      {
        question: 'Tem cupom Simple Organic na Black Friday?',
        answer:
          'O S-EMCASACOMCECILIA é o mesmo o ano todo, Black Friday inclusive: 5% OFF no site oficial, em todas as formas de pagamento. A Clean Friday de 2026, a Black Friday da marca, já acabou.',
      },
      {
        question: 'O cupom Simple Organic vale na Black Friday?',
        answer:
          'A regra é a do resto do ano: 5% nos produtos elegíveis. A política geral da loja deixa kits e promoções de fora do cupom, então em campanha vale conferir o desconto no resumo do pedido antes de pagar.',
      },
      {
        question: 'Qual cupom de blogueira ou influenciadora vale na Simple Organic?',
        answer:
          'O código de parceria do Em Casa com Cecília é o S-EMCASACOMCECILIA, que dá 5% OFF em simpleorganic.com.br na primeira compra e nas seguintes. Nos nossos testes de checkout, ele somou com o Leve 2, Pague 1 da Linha POP, com kits em promoção e com o progressivo das Soluções.',
      },
      {
        question: 'O cupom vale em loja física, farmácia ou outros sites?',
        answer:
          'Não. O S-EMCASACOMCECILIA vale só no site oficial, simpleorganic.com.br. Ele não se aplica nas Lojas Simple físicas, em farmácias nem em marketplaces.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'em todo o site',
      note: 'Vale também nos produtos em promoção e nos kits',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'holyfoods',
    cartPrint: { article: 'cupom-holyfoods-como-usar', src: '/images/reviews/holyfoods/cupom-holyfoods-checkout-com-cupom.webp', alt: 'Resumo da compra na HolyFoods com a linha Descontos e o aviso Cupom EMCASA adicionado', aspectRatio: 1.341 },
    brand: 'HolyFoods',
    officialUrl: 'https://holyfoods.com.br/',
    offerUrl: 'https://www.holyfoods.com.br/?utm_source=afiliados&utm_medium=emcasacomcecilia&utm_campaign=inbazz',
    brandIcon: 'HF',
    brandLogo: '/images/about/partners/holyfoods-icon.png',
    brandLogoAlt: 'Marca HolyFoods',
    bubble: { src: '/images/logos/bolinhas/holyfoods.png' },
    brandWatermark: '/images/logos/watermarks/holyfoods.webp',
    brandColor: '#005234',
    code: 'EMCASA',
    discount: '15% OFF',
    discountNumber: 15,
    category: 'Sopas, macarrões e risotos prontos',
    hubCategory: 'alimentacao',
    shortDescription: 'todo o site HolyFoods, inclusive nos produtos em promoção',
    longDescription:
      'O cupom HolyFoods EMCASA dá 15% OFF em todo o site, para quem compra pela primeira vez e para quem já é cliente, e soma com os preços já reduzidos da loja. No pedido de 23 itens testado no checkout oficial, o subtotal de R$ 702,17 passou para R$ 596,84.',
    metaTitle: 'Cupom HolyFoods: EMCASA 15% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom HolyFoods: use EMCASA e ganhe 15% OFF em sopas, macarrões, risotos e kits, cliente novo ou antigo, somando com os produtos em promoção.',
    eligibleCategories: 'Todos os produtos do site oficial da HolyFoods, avulsos e kits',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping:
      'O frete e o prazo de entrega são calculados pelo CEP no checkout, na etapa Entrega, depois da identificação. Após a aprovação do pagamento, a preparação para postagem leva até 3 dias úteis',
    combinable: 'Soma com as promoções ativas do site e vale no Pix e no cartão',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Os 15% entram sobre os produtos que já estão com desconto da loja' },
      { benefit: 'pix', stacks: 'sim', condition: 'O EMCASA vale no Pix. Confira no resumo as condições do pagamento e da campanha' },
      { benefit: 'frete', stacks: 'depende', condition: 'O valor e qualquer condição de frete grátis saem pelo CEP no checkout. O EMCASA desconta 15% só sobre os produtos' },
    ],
    paymentPerks: [
      'Até 3x sem juros no cartão',
      'Pix ou cartão de crédito',
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'Em 01/12/2026, o EMCASA foi aceito no checkout oficial da HolyFoods em uma sacola de 23 itens. O pedido incluía os kits Jantar Premium e Almoço Proteico, o Projeto 21 Dias, risotos, massas e sopa. O cupom tirou R$ 105,33 (15%) do subtotal de R$ 702,17 e o resumo mostrou R$ 596,84 de total.',
    codeInstructions: [
      'Copie o código EMCASA no card acima.',
      'Acesse o site oficial da HolyFoods pelo botão indicado, coloque os produtos no carrinho e clique em "Finalizar compra".',
      'No resumo da compra, clique em "Inserir cupom de desconto", cole o código no campo "Cupom (opcional)" e clique em "Adicionar". Se outro código já estiver aplicado, remova-o antes.',
      'Confira a linha "Descontos" no resumo da compra antes de pagar.',
    ],
    aboutBrand:
      'A HolyFoods é uma marca brasileira de refeições prontas para preparar em casa: sopas, macarrões, risotos e kits, vendidos no site oficial, da Holy Group Ltda (CNPJ 50.874.415/0001-62). O cupom EMCASA é o benefício da parceria para quem acompanha o Em Casa com Cecília: dá 15% OFF em todo o site e soma com os preços que já estão em promoção. A recomendação é conferir o resumo da compra antes de pagar.',
    relatedContent: [
      {
        url: '/reviews/cupom-holyfoods-como-usar',
        type: 'review',
        publishedAt: '2026-11-05',
      },
      {
        url: '/reviews/cupom-holyfoods-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/black-friday-holyfoods',
        type: 'review',
        publishedAt: '2026-11-05',
      },
      {
        url: '/reviews/holyfoods-e-boa',
        type: 'review',
        publishedAt: '2026-11-10',
      },
      {
        url: '/reviews/holyfoods-como-preparar',
        type: 'review',
        publishedAt: '2026-11-20',
      },
      {
        url: '/reviews/holyfoods-projeto-21-dias',
        type: 'review',
        publishedAt: '2026-11-20',
      },
      {
        url: '/reviews/holyfoods-ou-mexidona',
        type: 'review',
        publishedAt: '2026-11-20',
      },
      {
        url: '/reviews/holyfoods-e-confiavel',
        type: 'review',
        publishedAt: '2026-11-05',
      },
      {
        url: '/reviews/holyfoods-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-11-05',
      },
    ],
    faqs: [
      {
        question: 'Qual é o cupom de desconto da HolyFoods?',
        answer:
          'O cupom da HolyFoods (também buscada como Holy Foods) é o EMCASA, com 15% OFF em todo o site oficial, em avulsos e kits, para clientes novos e antigos, somando com os produtos em promoção.',
      },
      {
        question: 'O cupom EMCASA vale para todos os produtos da HolyFoods?',
        answer: 'Sim. O EMCASA dá 15% OFF em todo o site oficial da HolyFoods, nos produtos avulsos e nos kits.',
      },
      {
        question: 'O cupom soma com os produtos em promoção?',
        answer:
          'Sim. No checkout de 01/12/2026, o EMCASA deu R$ 105,33 de desconto no pedido de R$ 702,17, que incluía kits e avulsos em promoção. O total ficou em R$ 596,84.',
      },
      {
        question: 'Onde coloco o cupom na HolyFoods?',
        answer:
          'Na tela "Finalizar compra", que abre depois do carrinho: clique em "Inserir cupom de desconto", cole o EMCASA no campo "Cupom (opcional)" e clique em "Adicionar". O desconto aparece na linha "Descontos" do resumo da compra.',
      },
      {
        question: 'O site oficial da HolyFoods é holyfoods.com.br?',
        answer:
          'Sim. O site oficial é holyfoods.com.br, e o pagamento é feito em seguro.holyfoods.com.br, o checkout da própria loja. É lá que o EMCASA dá 15% OFF.',
      },
      {
        question: 'O cupom EMCASA vale na primeira compra?',
        answer: 'Sim. O EMCASA vale na primeira compra e também para quem já comprou na HolyFoods.',
      },
      {
        question: 'Qual cupom HolyFoods dá 15% para quem já é cliente?',
        answer:
          'O EMCASA. Ele dá 15% em todo o site da HolyFoods para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O cupom EMCASA vale no Mercado Livre?',
        answer:
          'Não. O EMCASA é usado no checkout do site oficial da HolyFoods e não vale no Mercado Livre nem em outros marketplaces. Pelo Mercado Livre, vale o preço do anúncio, sem o cupom.',
        mercadoLivreUrl: 'https://meli.la/2mjWEVp',
      },
      {
        question: 'A HolyFoods tem frete grátis?',
        answer:
          'O frete da HolyFoods é calculado pelo CEP no checkout, na etapa Entrega: é lá que aparecem o valor, o prazo e, quando houver, a condição de frete grátis para a sua região. Após a aprovação do pagamento, a preparação para postagem leva até 3 dias úteis. O EMCASA dá 15% sobre os produtos, não sobre o frete.',
      },
      {
        question: 'E se eu não gostar dos produtos?',
        answer:
          'Pela garantia da loja, você tem 30 dias depois de receber para pedir a devolução: pode provar uma unidade, e as outras voltam fechadas. A devolução é sem custo, com reembolso dos produtos devolvidos. A garantia vem além do direito de desistir em até 7 dias do recebimento, previsto no Código de Defesa do Consumidor; o pedido vai para contato@holyfoods.com.br, com o número do pedido.',
      },
      {
        question: 'A HolyFoods tem desconto no Pix e parcela no cartão?',
        answer:
          'A loja aceita Pix e cartão de crédito e parcela em até 3x sem juros. Na nossa consulta mais recente, o preço no Pix era o mesmo do cartão, sem desconto extra; o EMCASA vale nas duas formas de pagamento.',
      },
      {
        question: 'O cupom EMCASA está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o EMCASA aplicou os 15% no carrinho. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'O que fazer se o cupom EMCASA não funcionar?',
        answer:
          'Confira se o código foi colado no campo "Cupom (opcional)" da tela "Finalizar compra", sem espaços, e se você clicou em "Adicionar". Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Tem cupom HolyFoods na Black Friday?',
        answer:
          'Tem. O cupom HolyFoods EMCASA dá 15% OFF em todo o site, em avulsos e kits, na tela de finalizar a compra.',
      },
      {
        question: 'O cupom HolyFoods vale na Black Friday?',
        answer:
          'Na Black da Holy, o EMCASA somou com os preços promocionais no checkout oficial em 01/12/2026. A sacola de 23 itens passou de R$ 702,17 para R$ 596,84.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'em todo o site',
      note: 'Vale também nos produtos em promoção e nos kits',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'petz',
    cartPrint: { article: 'cupom-petz-como-usar', src: '/images/reviews/petz/cupom-petz-sacola-celular-com-cupom.webp', alt: 'Sacola da Petz no celular com o produto, o cupom EMCASA aplicado no campo Cupom de desconto e a linha Desconto Aplicado', aspectRatio: 1.013 },
    brand: 'Petz',
    officialUrl: 'https://www.petz.com.br/',
    // Loja da Cecília no programa Parceiro Petz (11/11/2026): o link marca a compra para a parceria, mas não aplica o
    // cupom, que é o foco da página. Não editar o link.
    offerUrl: 'https://petz.com.br/parceiro/emcasa',
    brandIcon: 'P',
    brandLogo: '/images/about/partners/petz-icon.png',
    brandLogoAlt: 'Marca Petz',
    bubble: { src: '/images/logos/bolinhas/petz.png' },
    brandWatermark: '/images/logos/watermarks/petz.webp',
    brandColor: '#175EA8',
    code: 'EMCASA',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Pet shop: ração, petiscos, higiene e acessórios',
    hubCategory: 'diversos',
    hubCard: 'destaque',
    shortDescription: 'compras no site e no app da Petz',
    longDescription:
      'O cupom Petz EMCASA dá 10% OFF nas compras no site e no app, para quem compra pela primeira vez e para quem já é cliente, e soma com os 5% do Retire na Loja: 14,5% no total, em compras acima de R$ 199 no Centro-Oeste, no Sul e no Sudeste. Num produto que já está em oferta, o cupom não soma: a sacola fica com o desconto maior. Testado no carrinho.',
    metaTitle: 'Cupom Petz: EMCASA 10% OFF + 5% na retirada',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Petz: use EMCASA e ganhe 10% OFF no site e no app. Com os 5% do Retire na Loja, o total foi 14,5% no nosso teste. Em promoção, vale o desconto maior.',
    eligibleCategories: 'Produtos do site e do app da Petz; num item já em promoção, vale o desconto maior',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Conforme regras da loja',
    shipping:
      'Frete grátis acima de R$ 199 no Sul e no Sudeste e acima de R$ 299 no Norte, no Nordeste e no Centro-Oeste (medicamentos: acima de R$ 199 em todo o Brasil); o prazo aparece na sacola depois do CEP',
    combinable:
      'Soma com os 5% do Retire na Loja, que a Petz dá em compras acima de R$ 199 no Centro-Oeste, no Sul e no Sudeste: 14,5% no total. Não soma com promoções: num produto já em oferta, a sacola mantém o desconto maior. O desconto da Assinatura Petz não soma com cupons',
    stacking: [
      { benefit: 'retirada', stacks: 'sim', condition: 'Soma com os 5% do Retire na Loja: 14,5% no total, em compras acima de R$ 199 no Centro-Oeste, no Sul e no Sudeste' },
      { benefit: 'promocoes', stacks: 'nao', condition: 'Num produto já em oferta, a sacola fica com o desconto maior' },
      { benefit: 'assinatura', stacks: 'nao', condition: 'Não soma com os 10% da Assinatura Petz; o EMCASA entra nas compras avulsas' },
      { benefit: 'pix', stacks: 'sim', condition: 'Soma com o desconto do Pix, quando a loja oferece; o percentual aparece na hora do pagamento' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis acima de R$ 199 no Sul e no Sudeste e de R$ 299 nas demais regiões; medicamentos, acima de R$ 199' },
    ],
    paymentPerks: [
      'Até 3x sem juros no cartão, com parcela mínima de R$ 80',
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'Aplicamos o EMCASA numa sacola com uma Cama Suspensa Cansei de Ser Gato Preta de Janela a preço cheio, R$ 319,99: o total de descontos foi de R$ 32,00 e o total caiu para R$ 287,99, os 10%.',
    codeInstructions: [
      'Copie o código EMCASA no card acima.',
      'Entre na Petz pelo botão desta página e coloque os produtos na sacola. O botão abre a loja da Cecília na Petz (petz.com.br/parceiro/emcasa), mas não aplica o EMCASA sozinho; os preços 10% menores que aparecem nos produtos são os de assinante.',
      'Na sacola, cole o código no campo "Digite seu cupom" e aplique.',
      'No Centro-Oeste, no Sul e no Sudeste, em compras acima de R$ 199, escolha "Retire na Loja" para somar mais 5% OFF ao cupom.',
      'Confira a linha "Total de descontos" no resumo do pedido antes de ir para o pagamento.',
    ],
    aboutBrand:
      'A Petz é uma rede brasileira de pet shops, com lojas físicas, site e app, que vende ração, petiscos, higiene, farmácia, acessórios e itens de casa e jardim. O cupom EMCASA vem do programa Parceiro Petz e é o benefício para quem acompanha o Em Casa com Cecília: dá 10% OFF nas compras no site e no app. A recomendação é conferir o resumo do pedido antes de pagar.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Petz?',
        answer:
          'O cupom de desconto da Petz da nossa parceria é o EMCASA: 10% OFF no site e no app, para clientes novos e antigos. No teste com retirada elegível (compras acima de R$ 199 no Centro-Oeste, no Sul e no Sudeste), os 5% do Retire na Loja incidiram sobre o valor já com o cupom e chegaram a 14,5% no total. Em item promocional, vale o desconto maior.',
      },
      {
        question: 'O cupom EMCASA vale para todos os produtos da Petz?',
        answer:
          'O EMCASA dá 10% OFF nas compras no site e no app da Petz. Num produto que já está em promoção, ele não soma: a sacola fica com o desconto maior.',
      },
      {
        question: 'O cupom soma com os produtos em promoção?',
        answer:
          'Não. No nosso teste, um sachê em promoção por R$ 9,90 (de R$ 10,99) ficou com os 10% sobre o preço cheio, R$ 9,89, e uma ração com 20% OFF manteve o preço da promoção, R$ 279,99. Nos dois casos, a sacola ficou com o desconto maior.',
      },
      {
        question: 'O cupom soma com o desconto do Retire na Loja?',
        answer:
          'Sim. A Petz dá 5% OFF para retirar o pedido na loja em compras acima de R$ 199, no Centro-Oeste, no Sul e no Sudeste, e esse desconto incide sobre o valor já com o EMCASA. No nosso teste, duas rações de R$ 189,99 (R$ 379,98) caíram para R$ 341,98 com o cupom e para R$ 324,88 com o cupom e a retirada: 14,5% no total.',
      },
      {
        question: 'Existe cupom Petz de 15%?',
        answer:
          'O EMCASA dá 10%. Quando aparece "até 15%", em geral é a soma desses 10% com os 5% do Retire na Loja, que vale em compras acima de R$ 199 no Centro-Oeste, no Sul e no Sudeste. Como os 5% saem do valor já com o cupom, a soma dá 14,5%.',
      },
      {
        question: 'Onde coloco o cupom na Petz?',
        answer:
          'Na sacola: cole o EMCASA no campo "Digite seu cupom" e aplique. O desconto aparece em "Total de descontos", no resumo do pedido.',
      },
      {
        question: 'O botão desta página já aplica o cupom?',
        answer:
          'Não. O botão abre a loja da Cecília dentro da Petz, mas o desconto só entra quando você coloca o EMCASA no campo de cupom da sacola.',
      },
      {
        question: 'O cupom EMCASA vale no app da Petz?',
        answer: 'Sim. O cupom do programa Parceiro Petz vale nas compras no app e no site da Petz.',
      },
      {
        question: 'O cupom soma com o desconto da Assinatura Petz?',
        answer:
          'Não. A Petz informa que o desconto da assinatura não soma com outros cupons. O EMCASA entra nas compras avulsas.',
      },
      {
        question: 'De quem é o cupom EMCASA da Petz?',
        answer:
          'EMCASA é o cupom do Em Casa com Cecília no programa Parceiro Petz. Dá 10% de desconto no site e no app da Petz, na primeira compra e para quem já é cliente. Se o produto estiver em promoção, a sacola aplica o maior desconto.',
      },
      {
        question: 'O cupom EMCASA está funcionando hoje?',
        answer:
          'Sim. No teste mais recente, o EMCASA aplicou os 10% na sacola. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'O cupom EMCASA vale para quem já é cliente da Petz?',
        answer:
          'Sim. O EMCASA dá 10% no site e no app da Petz para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O que fazer se o cupom EMCASA não funcionar?',
        answer:
          'Confira se o código foi colado no campo "Digite seu cupom" da sacola, sem espaços. Se o produto estiver numa promoção maior que 10%, a sacola mantém o preço da promoção. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Tem cupom Petz na Black Friday?',
        answer:
          'Tem. O cupom Petz EMCASA dá 10% OFF no site e no app, e é o mesmo código do resto do ano.',
      },
      {
        question: 'O cupom Petz vale na Black Friday?',
        answer:
          'O cupom Petz EMCASA não soma com a oferta da Black Friday: pelo regulamento da campanha, a sacola fica com o desconto maior em cada item. Nos itens fora da oferta, ele dá os 10% e soma com o desconto de retirada na loja.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no resumo do pedido quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site e no app',
      note: 'Na retirada em loja, em compras acima de R$ 199 no Centro-Oeste, no Sul e no Sudeste, a Petz tira mais 5% do valor já com o cupom: 14,5% no total. Em produto já em promoção, o cupom não soma: vale o desconto maior',
    },
    relatedContent: [
      { url: '/reviews/cupom-petz-como-usar', type: 'review', publishedAt: '2026-11-11' },
      { url: '/reviews/black-friday-petz', type: 'review', publishedAt: '2026-11-11' },
      { url: '/reviews/assinatura-petz-ou-cupom', type: 'review', publishedAt: '2026-11-11' },
      { url: '/reviews/areia-para-gato-petz-custo-por-quilo', type: 'review', publishedAt: '2026-11-15' },
      { url: '/reviews/enxoval-filhote-cachorro-lista-com-preco', type: 'review', publishedAt: '2026-11-21' },
      { url: '/reviews/peitoral-cachorro', type: 'review', publishedAt: '2026-11-21' },
      { url: '/reviews/petz-reclame-aqui-nota-reputacao', type: 'review', publishedAt: '2026-11-11' },
    ],
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'prohall',
    cartPrint: { article: 'cupom-prohall-como-usar', src: '/images/reviews/prohall/cupom-prohall-checkout-desktop-com-cupom.webp', alt: 'Resumo do checkout da Prohall no computador com o código CECILIAMC aplicado: subtotal de R$ 279,70, desconto no pedido de menos R$ 19,57 e total de R$ 260,13', aspectRatio: 1.82 },
    brand: 'Prohall',
    officialUrl: 'https://lojaprohall.com.br/',
    offerUrl: 'https://lojaprohall.com.br/',
    brandIcon: 'PH',
    brandLogo: '/images/about/partners/prohall-icon.png',
    brandLogoAlt: 'Marca Prohall',
    bubble: { src: '/images/logos/bolinhas/prohall.png' },
    brandWatermark: '/images/logos/watermarks/prohall.webp',
    brandColor: '#111111',
    code: 'CECILIAMC',
    codeFieldLabel: 'Código de desconto',
    discount: 'Até 10% OFF',
    discountNumber: 10,
    category: 'Cabelos e tratamento capilar',
    hubCategory: 'beleza',
    shortDescription: 'produtos para cabelo no site oficial da Prohall',
    longDescription:
      'O cupom Prohall CECILIAMC dá até 10% OFF no site oficial e no aplicativo, para quem compra pela primeira vez e para quem já é cliente, soma com as promoções e vale em todas as formas de pagamento. No nosso teste mais recente no checkout, um carrinho de R$ 309,70 caiu para R$ 288,03, e na sacola um pedido de R$ 104,80 passou para R$ 97,47.',
    metaTitle: 'Cupom Prohall: CECILIAMC até 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Prohall: CECILIAMC dá até 10% OFF no site e no app, para cliente novo ou antigo, e soma com as promoções em todas as formas de pagamento.',
    eligibleCategories: 'Produtos do site oficial e do aplicativo da Prohall',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado em mais de uma compra, segundo a parceria',
    shipping: 'Frete grátis a partir de um mínimo por região, segundo a página de pagamento e envio da loja: R$ 99 no Sudeste, R$ 149 no Sul, R$ 179 no Centro-Oeste e R$ 199 no Norte e no Nordeste; o mínimo conta depois do cupom',
    combinable:
      'Soma com as promoções vigentes do site e vale com todas as formas de pagamento; não junta com o cupom de cashback da loja',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional: num teste com a Select One em promoção, o carrinho caiu de R$ 279,70 para R$ 260,13' },
      { benefit: 'cashback', stacks: 'nao', condition: 'O cashback da loja chega como cupom para a compra seguinte e não junta com outro cupom' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis a partir de R$ 99 no Sudeste, R$ 149 no Sul, R$ 179 no Centro-Oeste e R$ 199 no Norte e no Nordeste; o mínimo conta depois do cupom' },
    ],
    paymentPerks: [
      'Até 10x sem juros no cartão, com parcela mínima de R$ 20',
    ],
    lastVerified: '2026-12-04',
    testedAt: '2026-12-04',
    testNote:
      'Aplicamos o CECILIAMC num carrinho de R$ 309,70, com a Select One de 300 ml, a Burix One de 300 ml e o Kit Force Hair: o código tirou R$ 21,67 (7%) e o total ficou em R$ 288,03. Na sacola com a Biomask de 300 g e o Shampoo Power, os R$ 104,80 caíram para R$ 97,47, e a barra de frete, com Ubá (MG) como referência, passou a mostrar que faltavam R$ 1,53 para o envio rápido grátis.',
    aboutBrand:
      'A Prohall é uma marca brasileira de produtos para cabelo, fundada em 2017 em Lençóis Paulista (SP), com escovas antifrizz, shampoos, condicionadores, máscaras, óleos, séruns e finalizadores vendidos no site oficial. O cupom CECILIAMC é o benefício da parceria para quem acompanha o Em Casa com Cecília e dá até 10% OFF no site oficial e no aplicativo, com qualquer forma de pagamento e também sobre os produtos em promoção. O resumo da compra mostra o valor antes de finalizar.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Prohall?',
        answer:
          'O cupom da Prohall da nossa parceria é CECILIAMC, com até 10% OFF no site oficial e no aplicativo, em todas as formas de pagamento.',
      },
      {
        question: 'Quanto de desconto o cupom CECILIAMC dá?',
        answer:
          'Até 10% OFF, segundo a parceria. No nosso teste mais recente, o CECILIAMC deu 7% e o carrinho passou de R$ 309,70 para R$ 288,03. O resumo da compra mostra o valor assim que o código é aceito.',
      },
      {
        question: 'O cupom CECILIAMC vale no Pix, no cartão e em outras formas de pagamento?',
        answer:
          'Sim. O cupom vale com todas as formas de pagamento disponíveis no checkout, e o desconto não depende do meio escolhido. Nos nossos testes de checkout, não apareceu desconto extra no Pix além do código.',
      },
      {
        question: 'O cupom Prohall vale na primeira compra?',
        answer: 'Sim. O CECILIAMC vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom Prohall vale para quem já é cliente?',
        answer:
          'O CECILIAMC. Ele dá até 10% no site oficial para quem compra pela primeira vez e para quem já comprou, e pode ser usado em mais de uma compra.',
      },
      {
        question: 'O CECILIAMC é cupom de influenciadora?',
        answer:
          'Sim. É o código da Cecília, do Em Casa com Cecília, testado por nós no checkout. Não testamos a soma com o cupom de outra pessoa; o resumo da compra mostra qual código ficou aplicado.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. Num dos nossos testes, o cupom entrou num carrinho com a Select One em promoção e tirou 7%: o total foi de R$ 279,70 para R$ 260,13.',
      },
      {
        question: 'O cupom CECILIAMC soma com o cashback da Prohall?',
        answer:
          'Não no mesmo pedido. A Prohall dá 10% de cashback em compras a partir de R$ 100, como cupom para a compra seguinte, válido por 30 dias, e a loja avisa que esse cupom não junta com outros.',
      },
      {
        question: 'O cupom CECILIAMC está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o CECILIAMC foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na Prohall?',
        answer:
          'No checkout do site oficial: digite CECILIAMC no campo "Código de desconto" e toque em "Aplicar". O resumo da compra passa a mostrar a linha "Desconto no pedido", com o código e o valor descontado.',
      },
      {
        question: 'O cupom CECILIAMC vale no app da Prohall?',
        answer: 'Sim. O CECILIAMC vale no site oficial e no app da Prohall.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não dá frete grátis. A Prohall tem frete grátis a partir de R$ 99 no Sudeste, R$ 149 no Sul, R$ 179 no Centro-Oeste e R$ 199 no Norte e no Nordeste. O mínimo conta depois do cupom: é o valor do carrinho já com o desconto que precisa chegar a ele.',
      },
      {
        question: 'O que fazer se o cupom CECILIAMC não funcionar?',
        answer:
          'Confira se o código foi digitado no campo "Código de desconto", sem espaços, no site oficial da Prohall, e se o cupom de cashback da loja não está aplicado no mesmo pedido. Lembre que o desconto pode ser menor que 10%. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Tem cupom Prohall na Black Friday?',
        answer:
          'Teve. O CECILIAMC valeu na Black Friday 2026, com 7% sobre os preços promocionais no nosso teste, e continua ativo nas campanhas seguintes do site e do app.',
      },
      {
        question: 'O cupom Prohall vale na Black Friday?',
        answer:
          'Valeu. Na Black Friday 2026, o CECILIAMC tirou 7% sobre os preços promocionais no nosso teste: um carrinho em promoção caiu de R$ 279,70 para R$ 260,13. O código continua ativo nas campanhas seguintes do site e do app.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial e no app',
      note: 'Até 10% OFF, também nos produtos em promoção',
    },
    relatedContent: [
      {
        url: '/reviews/cupom-prohall-como-usar',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/black-friday-prohall',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/select-one-ou-burix-one',
        type: 'review',
        publishedAt: '2026-11-20',
      },
      {
        url: '/reviews/biomask-prohall-para-que-serve',
        type: 'review',
        publishedAt: '2026-11-20',
      },
      {
        url: '/reviews/force-hair-prohall-para-que-serve',
        type: 'review',
        publishedAt: '2026-11-20',
      },
      {
        url: '/reviews/cabelo-fino-e-fraco-qual-linha-prohall',
        type: 'review',
        publishedAt: '2026-11-21',
      },
      {
        url: '/reviews/prohall-e-boa',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/prohall-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/cupom-prohall-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-12',
      },
      {
        url: '/reviews/secar-sem-frizz-prohall',
        type: 'review',
        publishedAt: '2026-11-24',
      },
    ],
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'la-ganexa',
    cartPrint: { article: 'cupom-la-ganexa-como-usar', src: '/images/reviews/laganexa/cupom-laganexa-checkout-com-cupom.webp', alt: 'Resumo da compra no checkout da La Ganexa com CECILIA no campo Cupom (opcional), a linha Descontos de menos R$ 26,44 e o total de R$ 237,96', aspectRatio: 1.473 },
    brand: 'La Ganexa',
    officialUrl: 'https://lojalaganexa.com.br/',
    offerUrl: 'https://lojalaganexa.com.br/',
    brandIcon: 'LG',
    brandLogo: '/images/about/partners/laganexa-icon.png',
    brandLogoAlt: 'Marca La Ganexa',
    bubble: { src: '/images/logos/bolinhas/laganexa-letreiro.png', background: '#2B1408' },
    brandWatermark: '/images/logos/watermarks/laganexa.webp',
    brandColor: '#2B1408',
    code: 'CECILIA',
    codeFieldLabel: 'Cupom (opcional)',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Pastas de amendoim e doces zero açúcar',
    hubCategory: 'alimentacao',
    shortDescription: 'pastas de amendoim e doces zero açúcar no site oficial da La Ganexa',
    longDescription:
      'O cupom La Ganexa CECILIA dá 10% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com as promoções: no nosso teste, tirou 10% de um carrinho só com produtos em promoção. Vale em todas as formas de pagamento.',
    metaTitle: 'Cupom La Ganexa: CECILIA 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom La Ganexa: CECILIA dá 10% OFF para cliente novo ou antigo, soma com as promoções e vale em todas as formas de pagamento. Testado no checkout.',
    eligibleCategories: 'Produtos do site oficial da La Ganexa, inclusive os que já estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping: 'Frete grátis acima de R$ 250 no Sul e no Sudeste e de R$ 350 nas demais regiões, segundo a política de frete da loja; os kits promocionais que a loja deixa fora da regra não contam para o mínimo',
    combinable:
      'Soma com as promoções vigentes do site e vale com todas as formas de pagamento; a loja marca dois kits como não cumulativos com cupom, e no nosso teste o checkout aceitou o código nos dois',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional; no teste, entrou até no Kit 2 Doce de Leite e no Kit 2 Brigadeiro de Colher, que as regras da loja marcam como não cumulativos' },
      { benefit: 'pix', stacks: 'sim', condition: 'Soma com o desconto do Pix, quando a loja oferece; o percentual aparece na hora do pagamento' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis acima de R$ 250 no Sul e no Sudeste e de R$ 350 nas demais regiões' },
    ],
    paymentPerks: [
      'Até 3x sem juros no cartão; de 4x a 12x, com juros da operadora',
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'No checkout seguro da loja (seguro.lojalaganexa.com.br), aplicamos o CECILIA num carrinho com o Kit 2 Doce de Leite Zero 400g, a R$ 104,99, e o Kit 2 Brigadeiro de Colher, a R$ 83,99, os dois em promoção: o cupom tirou R$ 18,90 dos R$ 188,98 e o total caiu para R$ 170,08, os 10%. O checkout mostrou o aviso "Cupom adicionado" e a linha Descontos no resumo da compra.',
    codeInstructions: [
      'Copie o código CECILIA no card acima.',
      'Monte o carrinho no site oficial da La Ganexa e clique em "Finalizar a compra".',
      'No checkout seguro da loja (seguro.lojalaganexa.com.br), toque em "Inserir cupom de desconto", digite CECILIA no campo "Cupom (opcional)" e toque em "Adicionar".',
      'Confira a linha "Descontos" no resumo da compra antes de pagar.',
    ],
    aboutBrand:
      'A La Ganexa é uma marca brasileira de pastas de amendoim e doces zero açúcar e zero glúten, com fábrica em Peruíbe (SP): pastas de amendoim, doce de leite, cookies, panquecas, suspiros e alfajores, vendidos no site oficial. O cupom CECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília: 10% OFF, com qualquer forma de pagamento e sobre os preços em promoção do site.',
    faqs: [
      {
        question: 'Qual é o cupom da La Ganexa?',
        answer:
          'O cupom da La Ganexa da nossa parceria é CECILIA, com 10% OFF no site oficial da loja, em todas as formas de pagamento. Vale para cliente novo e antigo e soma com as promoções do site.',
      },
      {
        question: 'Quanto de desconto o cupom CECILIA dá?',
        answer:
          '10% OFF. No nosso teste, o cupom tirou R$ 26,44 de um carrinho de R$ 264,40, e o resumo da compra mostrou o valor na linha Descontos.',
      },
      {
        question: 'O cupom CECILIA vale no Pix, no cartão e em outras formas de pagamento?',
        answer:
          'Sim. O cupom vale com todas as formas de pagamento disponíveis no checkout, e o desconto não depende do meio escolhido.',
      },
      {
        question: 'O cupom La Ganexa vale na primeira compra?',
        answer: 'Sim. O CECILIA vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom La Ganexa vale para quem já é cliente?',
        answer:
          'O CECILIA. Ele dá 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O CECILIA é cupom de influenciadora?',
        answer:
          'Sim. CECILIA é o cupom do Em Casa com Cecília na La Ganexa e dá 10% OFF no site oficial para clientes novos e antigos. No nosso teste, o desconto entrou sobre quatro produtos que já estavam em promoção. Veja o print em “Como usar o cupom CECILIA”.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No nosso teste, todos os produtos do carrinho já estavam com preço promocional, e o cupom tirou os 10% do total. A página de regras da loja diz que o Kit 2 Doce de Leite e o Kit 2 Brigadeiros de Colher não acumulam com cupom, mas no nosso teste o checkout aceitou o código nos dois: confira a linha Descontos antes de pagar.',
      },
      {
        question: 'O cupom CECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de checkout mais recente, o CECILIA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na La Ganexa?',
        answer:
          'No checkout: depois de "Finalizar a compra", o site abre o checkout seguro da loja, em seguro.lojalaganexa.com.br. No Resumo da compra, toque em "Inserir cupom de desconto", digite CECILIA no campo "Cupom (opcional)" e toque em "Adicionar". O resumo passa a mostrar a linha "Descontos".',
      },
      {
        question: 'Tem cupom La Ganexa na Black Friday?',
        answer:
          'Tem. O cupom La Ganexa CECILIA dá 10% OFF no site oficial, em todas as formas de pagamento, e é o mesmo código do resto do ano.',
      },
      {
        question: 'O cupom La Ganexa vale na Black Friday?',
        answer:
          'Vale. O CECILIA dá 10% OFF e soma com os preços do Esquenta Black Friday: no nosso teste, entrou sobre os kits em oferta e o produto surpresa acima de R$ 180 continuou no pedido. Confira a linha Descontos antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não dá frete grátis. A La Ganexa tem frete grátis acima de R$ 250 no Sul e no Sudeste e de R$ 350 nas demais regiões.',
      },
      {
        question: 'O que fazer se o cupom CECILIA não funcionar?',
        answer:
          'Confira se o código foi digitado no campo "Cupom (opcional)", sem espaços, no site oficial da La Ganexa, e se a linha Descontos apareceu no resumo. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Soma com os preços em promoção do site',
    },
    relatedContent: [
      { url: '/reviews/cupom-la-ganexa-como-usar', type: 'review', publishedAt: '2026-11-13' },
      { url: '/reviews/cupom-la-ganexa-primeira-compra', type: 'review', publishedAt: '2026-11-13' },
      { title: 'Black Friday La Ganexa 2026: o que está em oferta e como o cupom entra', url: '/reviews/black-friday-la-ganexa', type: 'review', publishedAt: '2026-11-13' },
      { url: '/reviews/la-ganexa-e-boa', type: 'review', publishedAt: '2026-11-13' },
      { url: '/reviews/kit-la-ganexa-ou-avulso-qual-sai-mais-barato', type: 'review', publishedAt: '2026-11-15' },
      { url: '/reviews/dr-peanut-ou-la-ganexa', type: 'review', publishedAt: '2026-10-25' },
      { url: '/reviews/la-ganexa-e-confiavel', type: 'review', publishedAt: '2026-11-13' },
      { url: '/reviews/la-ganexa-reclame-aqui-nota-reputacao', type: 'review', publishedAt: '2026-11-13' },
    ],
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'baw',
    cartPrint: { article: 'cupom-baw-como-usar', src: '/images/reviews/baw/cupom-baw-carrinho-com-cupom.webp', alt: 'Resumo do carrinho da BAW Clothing com o código BAWEMCASACOMCECILIA no campo Cupom de desconto, o aviso Cupom aplicado, a linha Cupom de menos R$ 14,80 e o total de R$ 133,20', aspectRatio: 2.646 },
    brand: 'BAW Clothing',
    officialUrl: 'https://www.bawclothing.com.br/',
    offerUrl: 'https://www.bawclothing.com.br/',
    brandIcon: 'BAW',
    brandLogo: '/images/about/partners/baw.png',
    brandLogoAlt: 'Marca BAW Clothing',
    bubble: { src: '/images/logos/bolinhas/baw.png', background: '#000000' },
    brandWatermark: '/images/logos/watermarks/baw.webp',
    brandColor: '#000000',
    code: 'BAWEMCASACOMCECILIA',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Streetwear: camisetas, moletons, calças e acessórios',
    hubCategory: 'moda',
    shortDescription: 'todo o site e o app da BAW Clothing, com todas as formas de pagamento',
    longDescription:
      'O cupom BAW Clothing BAWEMCASACOMCECILIA dá 10% OFF em todo o site e no aplicativo, para quem compra pela primeira vez e para quem já é cliente. Na primeira compra, compare a oferta da parceria com o FIRSTBAW no carrinho. Soma com as promoções e com os 5% do Pix, em qualquer forma de pagamento.',
    metaTitle: 'Cupom BAW: BAWEMCASACOMCECILIA 10% OFF',
    // Sem o mês: com ele o título ia a 613 px; sem ele, 502 px, com marca, código e desconto juntos (exceção).
    metaTitleMonth: false,
    metaDescription:
      'Cupom BAW Clothing: BAWEMCASACOMCECILIA dá 10% OFF em todo o site e no app, para cliente novo ou antigo, e soma com as promoções e os 5% do Pix.',
    eligibleCategories: 'Todos os produtos do site oficial e do aplicativo da BAW Clothing, inclusive os que já estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping: 'A faixa do site anuncia frete grátis a partir de R$ 399, mas a página de entrega não traz regra para isso, e no nosso teste um pedido de R$ 486,90 depois do cupom pagou R$ 17,60 de frete para São Paulo. Confira o frete pelo CEP no carrinho, mesmo acima de R$ 399',
    combinable:
      'Soma com as promoções vigentes do site e com os 5% de desconto do Pix, e vale com todas as formas de pagamento e no aplicativo; o frete grátis depende do valor do pedido, não do cupom',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'O código entrou sobre o preço promocional da camiseta testada' },
      { benefit: 'pix', stacks: 'sim', condition: 'No Pix, a loja dá 5% de desconto, que soma com o código' },
      { benefit: 'frete', stacks: 'depende', condition: 'A faixa do site anuncia grátis a partir de R$ 399, mas no teste um pedido de R$ 486,90 depois do cupom pagou frete; confira pelo CEP no carrinho' },
    ],
    paymentPerks: [
      'Até 10x sem juros no cartão, com parcela mínima de R$ 50',
      'BAWPOINTS: 10% de volta em pontos, 1 ponto por R$ 1,00 gasto, trocados por cupom de recompensa na conta do site',
    ],
    lastVerified: '2026-12-05',
    testedAt: '2026-12-05',
    testNote:
      'Aplicamos o BAWEMCASACOMCECILIA numa Camiseta Regular Goth 3.0 em oferta por R$ 69,00 (de R$ 89,00): o cupom tirou R$ 6,90, 10%, e a camiseta caiu para R$ 62,10. Num carrinho da Cyber Week com duas peças e 30% OFF automáticos na segunda, com subtotal de R$ 147,30, o código tirou mais R$ 16,80 na linha Cupom e deixou R$ 130,50 antes do frete.',
    codeInstructions: [
      'Copie o código BAWEMCASACOMCECILIA no card acima.',
      'Acesse o site oficial da BAW Clothing pelo botão indicado, escolha o tamanho de cada peça e coloque no carrinho.',
      'No carrinho, digite o código no campo Cupom de desconto e confirme pela seta.',
      'Confira o aviso Cupom aplicado e a linha Cupom no resumo antes de ir para o pagamento.',
    ],
    aboutBrand:
      'A BAW Clothing é uma marca brasileira de streetwear, com o lema "We make noise, not fashion": camisetas, moletons, calças e acessórios, vendidos no site oficial. O cupom BAWEMCASACOMCECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília: 10% OFF em todo o site e no aplicativo, com qualquer forma de pagamento e também sobre as peças em promoção.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da BAW Clothing?',
        answer:
          'É o BAWEMCASACOMCECILIA, com 10% OFF em todo o site oficial e no aplicativo da BAW Clothing, em todas as formas de pagamento, somando com as promoções e com os 5% do Pix.',
      },
      {
        question: 'Quanto de desconto o cupom BAWEMCASACOMCECILIA dá?',
        answer:
          'O desconto da parceria é de 10%. No nosso teste mais recente, a linha Cupom mostrou R$ 6,90 de desconto numa camiseta de R$ 69,00, que saiu por R$ 62,10. Confira o valor aplicado ao seu item.',
      },
      {
        question: 'O cupom BAWEMCASACOMCECILIA soma com o desconto do Pix?',
        answer:
          'Sim. O cupom vale com todas as formas de pagamento e, no Pix, a BAW ainda dá 5% de desconto. A loja aceita Pix e cartão de crédito Visa, Mastercard, Elo, American Express e Hipercard.',
      },
      {
        question: 'O cupom BAW vale na primeira compra? É melhor que o FIRSTBAW?',
        answer:
          'Vale. O BAWEMCASACOMCECILIA também está disponível para quem já comprou na loja. Na primeira compra, o FIRSTBAW é a opção própria da BAW. Compare os valores no resumo do carrinho.',
      },
      {
        question: 'Qual cupom BAW vale para quem já é cliente?',
        answer:
          'O BAWEMCASACOMCECILIA. Ele dá 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O BAWEMCASACOMCECILIA é cupom de influenciadora?',
        answer:
          'Sim. BAWEMCASACOMCECILIA é o cupom do Em Casa com Cecília na BAW Clothing e dá 10% OFF no site oficial para clientes novos e antigos. Veja o print do carrinho em “Como usar o cupom BAWEMCASACOMCECILIA”.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No nosso teste, a Camiseta Regular Goth 3.0 em oferta, de R$ 89,00 por R$ 69,00, caiu para R$ 62,10 com o código. Num carrinho com os 30% OFF automáticos da Cyber Week na segunda peça, o código também entrou: o subtotal de R$ 147,30 ficou em R$ 130,50.',
      },
      {
        question: 'O cupom BAWEMCASACOMCECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o BAWEMCASACOMCECILIA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na BAW Clothing?',
        answer:
          'No carrinho do site oficial: digite BAWEMCASACOMCECILIA no campo Cupom de desconto, ao lado do resumo, e confirme pela seta. Aparece o aviso Cupom aplicado, e o resumo passa a mostrar a linha Cupom.',
      },
      {
        question: 'O cupom BAWEMCASACOMCECILIA vale no app da BAW?',
        answer:
          'Sim. O código vale no site oficial e também no aplicativo da BAW Clothing: digite BAWEMCASACOMCECILIA no campo de cupom antes de pagar.',
      },
      {
        question: 'Tem cupom BAW Clothing na Black Friday?',
        answer:
          'Tem. O cupom BAW Clothing BAWEMCASACOMCECILIA dá 10% OFF no site oficial, em todas as formas de pagamento, e é o mesmo código do resto do ano. Confira as condições de cada campanha na sacola.',
      },
      {
        question: 'O cupom BAW Clothing vale na Black Friday?',
        answer:
          'Vale enquanto as condições da parceria estiverem vigentes. Confira a linha Cupom no resumo antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não dá frete grátis. A faixa do site anuncia frete grátis a partir de R$ 399, mas a página de entrega e frete não traz regra para isso, e no nosso teste um pedido de R$ 486,90 em produtos, já com o cupom, pagou R$ 17,60 de frete pela Loggi para São Paulo. Confira sempre o frete pelo CEP no carrinho, mesmo acima de R$ 399.',
      },
      {
        question: 'Como funciona a troca na BAW Clothing?',
        answer:
          'Pela política da loja, a troca ou a devolução é pedida em até 7 dias corridos depois do recebimento, ou em até 90 dias em caso de defeito, com a peça sem uso, com etiqueta e na embalagem original. A troca vira crédito na loja, não outra peça direto, e a primeira troca ou devolução tem o frete grátis; nas seguintes, o frete é do cliente.',
      },
      {
        question: 'O que fazer se o cupom BAWEMCASACOMCECILIA não funcionar?',
        answer:
          'Confira se o código foi digitado no campo Cupom de desconto, sem espaços, no site oficial da BAW Clothing, e se o aviso Cupom aplicado apareceu. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no carrinho quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'em todo o site e no app',
      note: 'Soma com os preços em promoção do site e com os 5% do Pix',
    },
    relatedContent: [
      { title: 'BAW Clothing é boa? Tecidos, medidas e cuidados', url: '/reviews/baw-clothing-e-boa', type: 'review', publishedAt: '2026-11-16' },
      { title: 'Cupom BAW na primeira compra', url: '/reviews/cupom-baw-primeira-compra', type: 'review', publishedAt: '2026-11-16' },
      { title: 'Como usar o cupom BAWEMCASACOMCECILIA', url: '/reviews/cupom-baw-como-usar', type: 'review', publishedAt: '2026-11-16' },
      { title: 'Tênis BAW é bom? Modelos, preço e numeração', url: '/reviews/tenis-baw-e-bom', type: 'review', publishedAt: '2026-11-21' },
      { title: 'Sandália Linus + BAW: cores e numeração', url: '/reviews/sandalia-linus-baw', type: 'review', publishedAt: '2026-11-21' },
      { title: 'BAW ou Pace? Preço, peças e tênis', url: '/reviews/baw-ou-pace', type: 'review', publishedAt: '2026-11-21' },
      { title: 'BAW Clothing no Reclame Aqui: nota e reclamações', url: '/reviews/baw-clothing-reclame-aqui-nota-reputacao', type: 'review', publishedAt: '2026-11-16' },
      { url: '/reviews/baw-clothing-e-confiavel', type: 'review', publishedAt: '2026-11-16' },
      { url: '/reviews/black-friday-baw', type: 'review', publishedAt: '2026-11-16' },
      { url: '/reviews/tabela-medidas-baw', type: 'review', publishedAt: '2026-11-23' },
      { url: '/reviews/baw-ou-carnan', type: 'review', publishedAt: '2026-11-23' },
    ],
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'lamazonie',
    cartPrint: { article: 'cupom-lamazonie-como-usar', src: '/images/reviews/lamazonie/cupom-lamazonie-checkout-12off-0512.webp', alt: "Resumo do checkout da L'Amazonie com o cupom CECILIA no campo Tem um cupom?, a etiqueta Desconto de menos R$ 30,96, a linha Descontos e o total de R$ 227,04", aspectRatio: 0.94 },
    brand: "L'Amazonie",
    officialUrl: 'https://www.lamazonie.com.br/',
    offerUrl: 'https://www.lamazonie.com.br/',
    brandIcon: 'LA',
    brandLogo: '/images/about/partners/lamazonie.png',
    brandLogoAlt: "Marca L'Amazonie",
    bubble: { src: '/images/logos/bolinhas/lamazonie.png', background: '#0E423A' },
    brandWatermark: '/images/logos/watermarks/lamazonie.webp',
    brandColor: '#0E423A',
    code: 'CECILIA',
    codeFieldLabel: 'Tem um cupom?',
    discount: '12% OFF',
    discountNumber: 12,
    category: 'Skincare: sérum para cílios e sobrancelhas, vitamina C, protetor solar e clareadores',
    hubCategory: 'beleza',
    shortDescription: "todo o site da L'Amazonie, com todas as formas de pagamento",
    longDescription:
      "O cupom L'Amazonie CECILIA dá 12% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com as promoções e com os 3% do Pix: no nosso teste, os 12% entraram também num kit de desodorantes em promoção. Vale em todas as formas de pagamento.",
    metaTitle: "Cupom L'Amazonie: CECILIA 12% OFF",
    metaTitleMonth: true,
    metaDescription:
      "Cupom L'Amazonie: CECILIA dá 12% OFF para cliente novo ou antigo e soma com as promoções e os 3% do Pix. Testado no checkout.",
    eligibleCategories: "Produtos do site oficial da L'Amazonie, inclusive os kits em promoção",
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping: 'Frete grátis acima de R$ 199 para quase todo o Brasil e acima de R$ 500 no Acre, no Piauí, em Rondônia e em Roraima, segundo a loja; abaixo disso, frete e prazo saem no checkout pelo CEP',
    combinable:
      'Soma com as promoções vigentes do site e com os 3% de desconto do Pix, e vale com todas as formas de pagamento',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional: no teste, o kit de 2 Desodorantes Clareadores em promoção caiu de R$ 219,00 para R$ 192,72 com os 12% do código' },
      { benefit: 'pix', stacks: 'sim', condition: 'A loja anuncia 3% de desconto no Pix no checkout; o código e o desconto do Pix são calculados à parte, sem virar um percentual único' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis acima de R$ 199 para quase todo o Brasil; no Acre, no Piauí, em Rondônia e em Roraima, acima de R$ 500' },
    ],
    paymentPerks: [
      'Até 6x sem juros no cartão de crédito',
      'Cashback de 15% para a próxima compra no site, com validade, que paga até 30% do pedido seguinte',
      'Garantia Mais Fios no sérum de sobrancelhas: sem fios novos em 60 dias de uso, a loja devolve o dinheiro',
    ],
    relatedContent: [
      {
        url: '/reviews/cupom-lamazonie-como-usar',
        type: 'review',
        publishedAt: '2026-11-16',
      },
      {
        url: '/reviews/lamazonie-e-boa',
        type: 'review',
        publishedAt: '2026-11-16',
      },
      {
        url: '/reviews/black-friday-lamazonie',
        type: 'review',
        publishedAt: '2026-11-16',
      },
      {
        url: '/reviews/lamazonie-e-confiavel',
        type: 'review',
        publishedAt: '2026-11-16',
      },
      {
        url: '/reviews/lamazonie-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-11-16',
      },
      {
        url: '/reviews/cupom-lamazonie-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-16',
      },
      {
        url: '/reviews/serum-vitamina-c20-lamazonie',
        type: 'review',
        publishedAt: '2026-11-25',
      },
      {
        url: '/reviews/creamy-simple-organic-ou-lamazonie',
        type: 'review',
        publishedAt: '2026-11-27',
      },
    ],
    lastVerified: '2026-12-05',
    testedAt: '2026-12-05',
    testNote:
      'No checkout seguro.lamazonie.com.br, aplicamos o CECILIA num carrinho de R$ 258,00, com duas unidades avulsas do Desodorante Clareador sem Alumínio, de R$ 129,00 cada: o cupom tirou R$ 30,96, 12% do pedido, e o total caiu para R$ 227,04 antes do frete, com o brinde do Gel de Limpeza de Vitamina C e os avisos de 15% de cashback e de 3% no Pix na tela. No kit promocional de 2 desodorantes, de R$ 258,00 por R$ 219,00, o cupom tirou R$ 26,28 e o total caiu para R$ 192,72; abaixo de R$ 199 depois do desconto, o brinde automático saiu do resumo.',
    codeInstructions: [
      'Copie o código CECILIA no card acima.',
      "Acesse o site oficial da L'Amazonie pelo botão indicado, coloque os produtos no carrinho e clique em Finalizar compra.",
      'No checkout da própria loja, em seguro.lamazonie.com.br, digite o código no campo Tem um cupom?, no resumo, e clique em Adicionar.',
      'Confira o aviso Cupom adicionado, a etiqueta Desconto com o valor abatido e a linha Descontos no resumo antes de pagar.',
    ],
    aboutBrand:
      "A L'Amazonie Skincare é uma marca brasileira de dermocosméticos veganos e cruelty free, com ativos da Amazônia: sérum para crescimento de cílios e sobrancelhas, sérum de vitamina C, protetor solar e cremes clareadores, vendidos no site oficial. O cupom CECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília: 12% OFF, com qualquer forma de pagamento e também sobre os kits em promoção.",
    faqs: [
      {
        question: "Quanto de desconto o cupom CECILIA dá na L'Amazonie?",
        answer:
          '12% OFF nos produtos do site oficial. No nosso teste mais recente, o cupom tirou R$ 30,96 de um carrinho de R$ 258,00, e o resumo do checkout mostrou o valor na linha Descontos.',
      },
      {
        question: "O cupom CECILIA soma com o desconto do Pix na L'Amazonie?",
        answer:
          "Sim. O cupom vale com todas as formas de pagamento e, no Pix, a L'Amazonie anuncia 3% de desconto no checkout. Os dois descontos são calculados à parte, sem virar um percentual único. No cartão de crédito, a loja parcela em até 6x sem juros e aceita Visa, Mastercard, Elo, American Express, Diners, Discover e Hipercard.",
      },
      {
        question: "O cupom L'Amazonie vale na primeira compra?",
        answer: 'Sim. O CECILIA vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: "Qual cupom L'Amazonie vale para quem já é cliente?",
        answer: 'O CECILIA. Ele dá 12% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: "O CECILIA é cupom de influenciadora da L'Amazonie?",
        answer:
          "Sim. CECILIA é o cupom do Em Casa com Cecília na L'Amazonie e dá 12% OFF no site oficial para clientes novos e antigos. Veja o print do checkout em “Como usar o cupom CECILIA”.",
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No nosso teste, o kit de 2 Desodorantes Clareadores estava em promoção, de R$ 258,00 por R$ 219,00, e o cupom tirou os 12% dele também: o total caiu para R$ 192,72.',
      },
      {
        question: 'O cupom CECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o CECILIA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: "Onde coloco o cupom na L'Amazonie?",
        answer:
          'No checkout do site oficial, que abre pelo botão Finalizar compra do carrinho: digite CECILIA no campo Tem um cupom?, no resumo, e clique em Adicionar. Aparecem o aviso Cupom adicionado e a etiqueta Desconto com o valor abatido, e o resumo passa a mostrar a linha Descontos.',
      },
      {
        question: "Tem cupom L'Amazonie na Black Friday?",
        answer:
          "Tem. O cupom L'Amazonie CECILIA dá 12% OFF no site oficial, em todas as formas de pagamento, e é o mesmo código do resto do ano.",
      },
      {
        question: "O cupom L'Amazonie vale na Black Friday?",
        answer:
          'Vale. No nosso teste, os 12% entraram num kit que já estava em promoção. Confira a linha Descontos no resumo antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não mexe no frete, mas a loja dá frete grátis acima de R$ 199 para quase todo o Brasil, e acima de R$ 500 no Acre, no Piauí, em Rondônia e em Roraima. Abaixo disso, o frete e o prazo aparecem no checkout depois do CEP. A loja envia pelos Correios, com PAC e SEDEX, e pela Total Express.',
      },
      {
        question: "Como funciona a troca na L'Amazonie?",
        answer:
          'Pela política da loja, a devolução é pedida pelo e-mail sac@lamazonie.com.br em até 7 dias depois do recebimento, com a caixa lacrada e o produto sem uso. A loja agenda a coleta no endereço da entrega, e o frete da devolução fica por conta do cliente.',
      },
      {
        question: 'O que fazer se o cupom CECILIA não funcionar?',
        answer:
          "Confira se a barra de endereço mostra seguro.lamazonie.com.br, o checkout da própria loja, que abre pelo botão Finalizar compra do carrinho: o código só vale lá. Depois, veja se ele foi digitado no campo Tem um cupom?, sem espaços, e se apareceram o aviso Cupom adicionado e a etiqueta Desconto com o valor abatido. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.",
      },
      {
        question: 'O cupom CECILIA vale no Mercado Livre?',
        answer:
          "Não. O cupom CECILIA vale só no site oficial da L'Amazonie (lamazonie.com.br), no checkout aberto pelo botão Finalizar compra. Nos anúncios de marketplace valem apenas o preço e as condições publicados lá.",
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Soma com os preços em promoção do site e com os 3% do Pix',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'rituaria',
    cartPrint: { src: '/images/reviews/rituaria/cupom-rituaria-checkout-brain-7191-0412.webp', alt: 'Resumo do checkout da Rituária com a Fórmula Brain+ 30 dias, o cupom EMCASA no campo Tem um cupom?, o aviso Desconto (- R$ 7,99), produtos de R$ 79,90 e o total de R$ 71,91', aspectRatio: 0.67 },
    brand: 'Rituária',
    officialUrl: 'https://www.rituaria.com.br/',
    // A parceria não tem link próprio (Bruno, 17/11/2026): o botão leva ao site oficial.
    offerUrl: 'https://www.rituaria.com.br/',
    brandIcon: 'R',
    brandLogo: '/images/about/partners/rituaria.png',
    brandLogoAlt: 'Marca Rituária',
    bubble: { src: '/images/logos/bolinhas/rituaria.png', background: '#8E7396' },
    brandWatermark: '/images/logos/watermarks/rituaria.webp',
    brandColor: '#8E7396',
    code: 'EMCASA',
    codeFieldLabel: 'Tem um cupom?',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Suplementos, superfoods e skincare: magnésio, complexo B, colágeno, prebióticos e maca peruana',
    hubCategory: 'saude',
    hubCard: 'reduzido',
    shortDescription: 'todo o site da Rituária, inclusive os produtos em promoção',
    longDescription:
      'O cupom Rituária EMCASA dá 10% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com os preços em promoção: no nosso teste, os 10% entraram também em fórmulas que já estavam com desconto. Vale em todas as formas de pagamento.',
    metaTitle: 'Cupom Rituária: EMCASA 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Rituária: EMCASA dá 10% OFF em suplementos e skincare, para cliente novo ou antigo, e soma com as promoções do site. Testado no checkout.',
    eligibleCategories: 'Produtos do site oficial da Rituária, inclusive os que estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping:
      'Frete grátis acima de R$ 159,90 em SP, ES, RJ e MG, de R$ 169,90 no Sul e no Centro-Oeste (PR, SC, RS, DF, GO, MS e MT) e de R$ 189,90 no Nordeste e no Norte, segundo a central de ajuda da loja, que não diz se o mínimo conta antes ou depois do cupom; abaixo disso, frete e prazo saem no checkout pelo CEP',
    combinable:
      'Soma com as promoções vigentes do site e vale com todas as formas de pagamento; pelos termos da loja, não junta com o cashback',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre os preços promocionais e os kits do site: no teste, o Brain+, de R$ 99,90 por R$ 79,90, caiu para R$ 71,91 com os 10% do código' },
      { benefit: 'pix', stacks: 'sim', condition: 'O checkout mostra o aviso de 5% no Pix, e o código vale em todas as formas de pagamento; confira o total final na etapa de pagamento' },
      { benefit: 'cashback', stacks: 'nao', condition: 'O cashback de 10% chega como cupom para a compra seguinte, e os termos da loja dizem que desconto e cashback não são cumulativos: um benefício por compra' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis acima de R$ 159,90 no Sudeste, R$ 169,90 no Sul e no Centro-Oeste e R$ 189,90 no Nordeste e no Norte; a loja não diz se conta antes ou depois do cupom' },
    ],
    paymentPerks: ['Até 3x sem juros no cartão de crédito'],
    relatedContent: [
      {
        url: '/reviews/cupom-rituaria-como-usar',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/rituaria-e-boa',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/black-friday-rituaria',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/rituaria-brain-para-que-serve',
        type: 'review',
        publishedAt: '2026-11-21',
      },
      {
        url: '/reviews/cupom-rituaria-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/rituaria-e-confiavel',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/rituaria-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-11-18',
      },
    ],
    lastVerified: '2026-12-04',
    testedAt: '2026-12-04',
    testNote:
      'Aplicamos o EMCASA na Fórmula Brain+ 30 dias, em promoção por R$ 79,90: o cupom tirou R$ 7,99, os 10% exatos, e o total caiu para R$ 71,91. Num carrinho com Greens Maçã Verde, Mov Nutri e Fórmula Fabulosa, os R$ 199,70 caíram para R$ 179,73.',
    codeInstructions: [
      'Copie o código EMCASA no card acima.',
      'Acesse o site oficial da Rituária pelo botão indicado, coloque os produtos no carrinho e siga para o checkout.',
      'No checkout da própria loja, em seguro.rituaria.com.br, digite o código no campo Tem um cupom?, no resumo, e clique em Adicionar.',
      'Confira o aviso Desconto em verde e a linha Descontos no resumo antes de pagar.',
    ],
    aboutBrand:
      'A Rituária é uma marca brasileira de suplementos, superfoods e dermocosméticos, criada em 2021, com a proposta de cuidado de dentro para fora: fórmulas de magnésio, complexo B, colágeno e prebióticos, maca peruana e produtos de skincare, vendidos no site oficial. O cupom EMCASA é o benefício da parceria para quem acompanha o Em Casa com Cecília: 10% OFF, com qualquer forma de pagamento e também sobre os produtos em promoção.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Rituária?',
        answer:
          'O cupom da Rituária da nossa parceria é o EMCASA, com 10% OFF em todo o site oficial, em todas as formas de pagamento, para clientes novos e antigos, somando com as promoções. A loja anuncia 5% de desconto no Pix; confira o total no checkout antes de pagar.',
      },
      {
        question: 'Quanto de desconto o cupom EMCASA dá na Rituária?',
        answer:
          '10% OFF nos produtos do site oficial. No nosso teste de 04/12/2026, a Fórmula Brain+ 30 dias, em promoção por R$ 79,90, caiu para R$ 71,91 com o EMCASA (- R$ 7,99), desconto mostrado na linha Descontos.',
      },
      {
        question: 'Existe cupom Rituária de 20%?',
        answer:
          'Sites de cupom anunciam códigos com percentuais maiores, que nós não testamos. O cupom da Cecília é o EMCASA: 10% OFF, aceito no checkout no nosso teste mais recente, inclusive sobre os produtos em promoção.',
      },
      {
        question: 'O cupom EMCASA soma com o desconto do Pix na Rituária?',
        answer:
          'Sim. O cupom vale com todas as formas de pagamento e, no Pix, a Rituária mostra no checkout um desconto de 5%. No cartão de crédito, a loja parcela em até 3x sem juros.',
      },
      {
        question: 'O cupom Rituária vale na primeira compra?',
        answer: 'Sim. O EMCASA vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom Rituária vale para quem já é cliente?',
        answer: 'O EMCASA. Ele dá 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O EMCASA é cupom de influenciadora da Rituária?',
        answer:
          'Sim. EMCASA é o cupom do Em Casa com Cecília na Rituária e dá 10% OFF no site oficial para clientes novos e antigos.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No nosso teste de 04/12/2026, a Fórmula Brain+ 30 dias estava em promoção, de R$ 99,90 por R$ 79,90, e caiu para R$ 71,91 com o cupom. Num carrinho com Greens Maçã Verde, Mov Nutri e Fórmula Fabulosa, os R$ 199,70 caíram para R$ 179,73, os 10% do código.',
      },
      {
        question: 'O cupom EMCASA soma com o cashback da Rituária?',
        answer:
          'Não. O cashback de 10% da Rituária chega como cupom para a compra seguinte, e os termos da loja dizem que descontos e cashback não são cumulativos: vale um benefício por compra. No nosso teste de 04/12/2026, o checkout seguiu mostrando o aviso de 10% de cashback com o EMCASA aplicado, mas o que vale é a regra dos termos.',
      },
      {
        question: 'O cupom EMCASA está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o EMCASA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na Rituária?',
        answer:
          'No checkout do site oficial, em seguro.rituaria.com.br, que abre quando você segue do carrinho: digite EMCASA no campo Tem um cupom?, no resumo, e clique em Adicionar. Aparece o aviso Desconto em verde, e o resumo passa a mostrar a linha Descontos.',
      },
      {
        question: 'Tem cupom Rituária na Black Friday?',
        answer:
          'A Black November de 2026 da Rituária já acabou, e o cupom segue o mesmo: o EMCASA dá 10% OFF no site oficial o ano todo, em todas as formas de pagamento, também sobre as promoções e os kits.',
      },
      {
        question: 'O cupom Rituária vale na Black Friday?',
        answer:
          'Valeu na Black November de 2026, que já acabou: nos testes, os 10% entraram em fórmulas que estavam em promoção. O EMCASA segue ativo com os mesmos 10% sobre as promoções e os kits do site; confira a linha Descontos no resumo antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não mexe no frete, mas a loja dá frete grátis acima de R$ 159,90 em SP, ES, RJ e MG, de R$ 169,90 no Sul e no Centro-Oeste (PR, SC, RS, DF, GO, MS e MT) e de R$ 189,90 no Nordeste e no Norte. A central de ajuda não diz se o mínimo conta antes ou depois do cupom. Abaixo disso, o frete é calculado pelo peso e pelo volume e aparece no checkout depois do CEP. A loja envia pelos Correios, com PAC e SEDEX.',
      },
      {
        question: 'Como funciona a troca na Rituária?',
        answer:
          'Pela central de ajuda da loja, a desistência pode ser pedida em até 7 dias corridos depois do recebimento, com o produto completo e sem uso, e a devolução é gratuita, com reembolso integral, frete incluído. Produto com defeito, avaria ou errado pode ser informado em até 30 dias. A loja não troca por insatisfação depois do uso. O pedido é aberto no portal de trocas da Rituária.',
      },
      {
        question: 'O que fazer se o cupom EMCASA não funcionar?',
        answer:
          'Confira se o código foi digitado no campo Tem um cupom?, no resumo do checkout, sem espaços, e se o aviso Desconto apareceu em verde. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Soma com os preços em promoção do site e com os 5% do Pix',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'adaptogen',
    brand: 'Adaptogen',
    officialUrl: 'https://www.adaptogen.com.br/',
    // Link de afiliado da parceria (Bruno, 18/11/2026): o parâmetro parceiro marca a compra; não aplica o cupom.
    offerUrl: 'https://www.adaptogen.com.br/?parceiro=CECILIA',
    brandIcon: 'A',
    brandLogo: '/images/about/partners/adaptogen.png',
    brandLogoAlt: 'Marca Adaptogen Science',
    bubble: { src: '/images/logos/bolinhas/adaptogen.png', background: '#000000' },
    brandWatermark: '/images/logos/watermarks/adaptogen.webp',
    brandColor: '#FFE412',
    cartPrint: {
      article: 'cupom-adaptogen-como-usar',
      src: '/images/reviews/adaptogen/cupom-adaptogen-checkout-cecilia-creatina-flavor.webp',
      alt: 'Resumo do checkout da Adaptogen com a Creatina Flavor 300 g, o código CECILIA no campo Cupom de desconto, o aviso Cupom aplicado, a linha Cupom de menos R$ 9,78 e o total de R$ 87,97',
      aspectRatio: 1.927,
    },
    code: 'CECILIA',
    codeFieldLabel: 'Cupom de desconto',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Suplementos esportivos: whey protein, creatina, pré-treino, vitaminas, snacks proteicos e roupas de treino',
    hubCategory: 'saude',
    hubCard: 'reduzido',
    shortDescription: 'todo o site da Adaptogen, inclusive os produtos em promoção',
    longDescription:
      'O cupom Adaptogen CECILIA dá 10% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com os preços em promoção: no nosso teste, os 10% entraram sobre o preço promocional da Creatina Flavor. Vale em todas as formas de pagamento.',
    metaTitle: 'Cupom Adaptogen: CECILIA 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Adaptogen: CECILIA dá 10% OFF em whey, creatina e pré-treino, para cliente novo ou antigo, e soma com as promoções do site. Testado no checkout.',
    eligibleCategories: 'Produtos do site oficial da Adaptogen, inclusive os que estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping:
      'Frete grátis acima de R$ 199 no Sudeste, de R$ 249 no Sul e no Centro-Oeste, de R$ 399 no Nordeste e de R$ 599 no Norte, segundo a política de entrega da loja; abaixo disso, frete e prazo saem no checkout pelo CEP',
    combinable: 'Soma com as promoções vigentes do site e vale com todas as formas de pagamento',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Os 10% entraram sobre o preço promocional da Creatina Flavor no checkout' },
      { benefit: 'pix', stacks: 'sim', condition: 'No Pix e no boleto, a loja dá 5% de desconto, que soma com o código' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis acima de R$ 199 no Sudeste, de R$ 249 no Sul e no Centro-Oeste, de R$ 399 no Nordeste e de R$ 599 no Norte' },
    ],
    paymentPerks: ['Até 6x sem juros no cartão de crédito, com parcela mínima de R$ 50', 'Pix parcelado em até 4x sem juros'],
    relatedContent: [
      {
        url: '/reviews/cupom-adaptogen-como-usar',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/adaptogen-e-boa',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/black-friday-adaptogen',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/tasty-iso-adaptogen-vale-a-pena',
        type: 'review',
        publishedAt: '2026-11-21',
      },
      {
        url: '/reviews/adaptogen-ou-growth',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/adaptogen-ou-dux',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/cupom-adaptogen-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-18',
      },
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'A Creatina Flavor 300 g, sabor Limonada, estava em promoção por R$ 92,00. Aplicamos o CECILIA e o checkout mostrou R$ 9,20 de desconto, com subtotal final de R$ 82,80 antes da entrega.',
    codeInstructions: [
      'Copie o código CECILIA no card acima.',
      'Acesse o site oficial da Adaptogen pelo botão indicado, coloque os produtos na sacola e clique em Finalizar Compra.',
      'No resumo do checkout, digite o código no campo Cupom de desconto e clique em Aplicar.',
      'Confira o aviso Cupom aplicado, em verde, e a linha Cupom no resumo antes de seguir para o pagamento.',
    ],
    aboutBrand:
      'A Adaptogen Science é uma marca de suplementos esportivos criada em 2014 nos Estados Unidos, na Flórida, e vendida no Brasil pelo site oficial: whey protein como a Tasty Whey e o HIT Protein, creatina, pré-treinos como o Panic e o Muscle Bunny, vitaminas, snacks proteicos e roupas de treino. O cupom CECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília: 10% OFF, com qualquer forma de pagamento e também sobre os produtos em promoção.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Adaptogen?',
        answer:
          'O cupom da Adaptogen da nossa parceria é o CECILIA, com 10% OFF em todo o site oficial, em todas as formas de pagamento, para clientes novos e antigos, somando com as promoções. A loja anuncia 5% de desconto no Pix e no boleto; confira o total no checkout antes de pagar.',
      },
      {
        question: 'Quanto de desconto o cupom CECILIA dá na Adaptogen?',
        answer:
          '10% OFF nos produtos do site oficial. No nosso teste, a Creatina Flavor de 300 g em promoção saiu de R$ 92,00 por R$ 82,80 com o código.',
      },
      {
        question: 'Existe cupom Adaptogen de 20%?',
        answer:
          'Sites de cupom anunciam códigos com percentuais maiores, que nós não testamos. O cupom da Cecília é o CECILIA: 10% OFF, aceito no checkout no nosso teste mais recente, inclusive sobre os produtos em promoção.',
      },
      {
        question: 'O cupom CECILIA soma com o desconto do Pix na Adaptogen?',
        answer:
          'Sim. O cupom vale com todas as formas de pagamento, e no Pix e no boleto a Adaptogen dá 5% de desconto. No cartão de crédito, a loja parcela em até 6x sem juros, com parcela mínima de R$ 50.',
      },
      {
        question: 'O cupom Adaptogen vale na primeira compra?',
        answer: 'Sim. O CECILIA vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom Adaptogen vale para quem já é cliente?',
        answer: 'O CECILIA. Ele dá 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O CECILIA é cupom de influenciadora da Adaptogen?',
        answer:
          'Sim. CECILIA é o cupom do Em Casa com Cecília na Adaptogen e dá 10% OFF no site oficial para clientes novos e antigos.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. Os 10% entraram sobre o preço promocional da Creatina Flavor de 300 g.',
      },
      {
        question: 'O cupom CECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o CECILIA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na Adaptogen?',
        answer:
          'No checkout do site oficial, que abre quando você clica em Finalizar Compra na sacola: digite CECILIA no campo Cupom de desconto e clique em Aplicar. Aparece o aviso Cupom aplicado, em verde, e o resumo passa a mostrar a linha Cupom.',
      },
      {
        question: 'Tem cupom Adaptogen na Black Friday?',
        answer:
          'Tem. O cupom Adaptogen CECILIA dá 10% OFF no site oficial, em todas as formas de pagamento, e é o mesmo código do resto do ano.',
      },
      {
        question: 'O cupom Adaptogen vale na Black Friday?',
        answer:
          'Vale enquanto as condições da parceria estiverem vigentes. O cupom entra sobre o preço promocional. Confira a linha Cupom no resumo antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não mexe no frete, mas a loja dá frete grátis acima de R$ 199 no Sudeste, de R$ 249 no Sul e no Centro-Oeste, de R$ 399 no Nordeste e de R$ 599 no Norte. Abaixo disso, o valor e o prazo aparecem no checkout depois do CEP.',
      },
      {
        question: 'Como funciona a troca na Adaptogen?',
        answer:
          'Pela política da loja, a desistência pode ser pedida ao atendimento em até 7 dias corridos depois do recebimento, com o produto lacrado e sem uso, na embalagem original e com a nota fiscal. Produto com defeito pode ser informado em até 30 dias. Se a caixa chegar avariada ou violada, a loja pede para recusar a entrega e avisar o atendimento.',
      },
      {
        question: 'O que fazer se o cupom CECILIA não funcionar?',
        answer:
          'Confira se o código foi digitado no campo Cupom de desconto do checkout, sem espaços, e se apareceu o aviso Cupom aplicado. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Soma com os preços em promoção do site e com os 5% do Pix',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'barbours',
    brand: "Barbour's Beauty",
    officialUrl: 'https://www.thebarboursbeauty.com.br/',
    // Link de afiliado da parceria, pela GoGroup (Bruno, 18/11/2026). Nunca abrir o link para conferir.
    offerUrl: 'https://barbours.gogroup.com.br/emcasacomcecilia',
    brandIcon: 'B',
    brandLogo: '/images/about/partners/barbours.png',
    brandLogoAlt: "Marca Barbour's Beauty",
    bubble: { src: '/images/logos/bolinhas/barbours.png', background: '#CD2D2F' },
    brandWatermark: '/images/logos/watermarks/barbours.webp',
    brandColor: '#CD2D2F',
    cartPrint: {
      article: 'cupom-barbours-como-usar',
      src: '/images/reviews/barbours/cupom-barbours-checkout-com-cupom.webp',
      alt: "Resumo da compra no checkout da Barbour's Beauty com o código CECILIALINHARES no campo Cupom (opcional), a linha Descontos com R$ 21,98 a menos e o total de R$ 197,82",
      aspectRatio: 0.79,
    },
    code: 'CECILIALINHARES',
    codeFieldLabel: 'Cupom (opcional)',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Fragrâncias para o corpo: body splash, perfume para cabelo, hidratantes, óleo de banho e a linha masculina Homme',
    hubCategory: 'beleza',
    shortDescription: "todo o site da Barbour's Beauty, inclusive os kits em promoção",
    longDescription:
      "O cupom Barbour's Beauty CECILIALINHARES dá 10% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com os preços em promoção: no nosso teste, os 10% entraram num kit em promoção e num produto pelo preço cheio. Vale em todas as formas de pagamento.",
    metaTitle: "Cupom Barbour's: CECILIALINHARES 10% OFF",
    metaTitleMonth: true,
    metaDescription:
      "Cupom Barbour's: CECILIALINHARES dá 10% OFF em body splash e perfume capilar, para cliente novo ou antigo, e soma com as promoções. Testado no checkout.",
    eligibleCategories: "Produtos do site oficial da Barbour's Beauty, inclusive os kits em promoção",
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping:
      'O valor do frete, o prazo e o frete grátis aparecem pelo CEP na etapa de entrega do checkout. A política da loja informa frete grátis acima de R$ 119 em São Paulo, de R$ 149 no Espírito Santo, no Rio de Janeiro e em Minas Gerais, de R$ 169 no Sul e no Centro-Oeste, de R$ 199 no Nordeste e de R$ 259 no Norte',
    combinable: 'Soma com as promoções vigentes do site e vale com todas as formas de pagamento',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional: no teste, os 10% entraram num kit de R$ 179,70 por R$ 139,90, que saiu por R$ 125,91' },
      { benefit: 'pix', stacks: 'sim', condition: 'O cupom vale no Pix; não vimos desconto extra para o Pix nas páginas de produto nem no começo do checkout' },
      { benefit: 'frete', stacks: 'depende', condition: 'Política da loja: grátis acima de R$ 119 em SP, R$ 149 no ES, RJ e MG, R$ 169 no Sul e no Centro-Oeste, R$ 199 no Nordeste e R$ 259 no Norte; confira pelo CEP no checkout' },
    ],
    paymentPerks: ['Até 4x sem juros no cartão de crédito, conforme o valor da compra', 'Pix e cartões Visa, Mastercard, Elo, American Express, Hipercard, Diners, Discover e Aura'],
    lastVerified: '2026-12-02',
    testedAt: '2026-12-02',
    testNote:
      'Aplicamos o CECILIALINHARES em três carrinhos e ele tirou 10% em todos. No Body Splash Bold Homme de 200 ml, de R$ 59,90, saíram R$ 5,99 e o total foi a R$ 53,91. No Kit Clássicos Masculinos (Bold Homme, Seduction Homme e Ocean Homme) em promoção, de R$ 179,70 por R$ 139,90, saíram R$ 13,99 e o total foi a R$ 125,91. Com o kit e um Body Splash Midnight Homme juntos, R$ 199,80, saíram R$ 19,98 e o total foi a R$ 179,82.',
    codeInstructions: [
      'Copie o código CECILIALINHARES no card acima.',
      "Acesse o site oficial da Barbour's Beauty pelo botão indicado, coloque os produtos no carrinho e clique em Finalizar a compra.",
      'No checkout da própria loja, em seguro.thebarboursbeauty.com.br, clique em Inserir cupom de desconto, no resumo da compra, digite o código no campo Cupom (opcional) e clique em Adicionar.',
      'Confira a linha Descontos e o total no resumo antes de pagar.',
    ],
    aboutBrand:
      "A Barbour's Beauty é uma marca brasileira de fragrâncias para o corpo: body splash, perfume para cabelo, geleias e cremes hidratantes, óleo de banho, iluminador corporal e a linha masculina Homme, vendidos em unidades e em kits no site oficial, thebarboursbeauty.com.br. O cupom CECILIALINHARES é o benefício da parceria para quem acompanha o Em Casa com Cecília: 10% OFF, com qualquer forma de pagamento e também sobre os kits em promoção.",
    faqs: [
      {
        question: "Quanto de desconto o cupom CECILIALINHARES dá na Barbour's?",
        answer:
          '10% OFF nos produtos do site oficial. No nosso teste, o cupom tirou R$ 5,99 de um body splash de R$ 59,90 e R$ 13,99 de um kit em promoção de R$ 139,90, e o resumo da compra mostrou o valor na linha Descontos.',
      },
      {
        question: "Existe cupom Barbour's de 20%?",
        answer:
          'Sites de cupom anunciam códigos com percentuais maiores, que nós não testamos. O cupom da Cecília é o CECILIALINHARES: 10% OFF, aceito no checkout no nosso teste mais recente, inclusive sobre os kits em promoção.',
      },
      {
        question: "O cupom CECILIALINHARES vale no Pix na Barbour's?",
        answer:
          'Vale. O cupom vale com todas as formas de pagamento: a loja aceita Pix e cartão de crédito, com parcelamento em até 4x sem juros conforme o valor da compra. Nas páginas de produto e no começo do checkout, não vimos desconto extra para o Pix.',
      },
      {
        question: "O cupom Barbour's vale na primeira compra?",
        answer: 'Sim. O CECILIALINHARES vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: "Qual cupom Barbour's vale para quem já é cliente?",
        answer: 'O CECILIALINHARES. Ele dá 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: "O CECILIALINHARES é cupom de influenciadora da Barbour's?",
        answer:
          "Sim. CECILIALINHARES é o cupom do Em Casa com Cecília na Barbour's Beauty e dá 10% OFF no site oficial para clientes novos e antigos.",
      },
      {
        question: "Cupom Barbours e cupom Barbour's Beauty são o mesmo?",
        answer:
          "São. Barbours, Barbour's e The Barbours Beauty são a mesma loja, no site thebarboursbeauty.com.br, e o cupom é um só: CECILIALINHARES, com 10% OFF.",
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. No nosso teste, o Kit Clássicos Masculinos estava em promoção, de R$ 179,70 por R$ 139,90, e o cupom tirou os 10% dele também: o kit saiu por R$ 125,91.',
      },
      {
        question: 'O cupom CECILIALINHARES está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o CECILIALINHARES foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: "Onde coloco o cupom na Barbour's?",
        answer:
          'No checkout da própria loja, que abre quando você clica em Finalizar a compra no carrinho: no resumo da compra, clique em Inserir cupom de desconto, digite CECILIALINHARES no campo Cupom (opcional) e clique em Adicionar. O resumo passa a mostrar a linha Descontos.',
      },
      {
        question: "Tem cupom Barbour's na Black Friday?",
        answer:
          "Tem. O cupom Barbour's CECILIALINHARES dá 10% OFF no site oficial, em todas as formas de pagamento, e é o mesmo código do resto do ano.",
      },
      {
        question: "O cupom Barbour's vale na Black Friday?",
        answer:
          'Vale. No nosso teste, os 10% entraram também num kit em promoção. Confira a linha Descontos no resumo antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não mexe no frete. A política da loja informa frete grátis acima de R$ 119 em São Paulo, de R$ 149 no Espírito Santo, no Rio de Janeiro e em Minas Gerais, de R$ 169 no Sul e no Centro-Oeste, de R$ 199 no Nordeste e de R$ 259 no Norte. O valor do frete, o prazo e o frete grátis do seu pedido aparecem pelo CEP na etapa de entrega do checkout.',
      },
      {
        question: "Como funciona a troca na Barbour's?",
        answer:
          'Pela política da loja, a desistência por arrependimento pode ser pedida em até 7 dias depois do recebimento. Depois que o pedido sai para entrega, ele não pode mais ser cancelado: dá para recusar o recebimento, e o valor é devolvido quando o pacote volta para a loja. As trocas e devoluções são pedidas pelo portal de trocas indicado no rodapé do site.',
      },
      {
        question: 'O que fazer se o cupom CECILIALINHARES não funcionar?',
        answer:
          'Confira se o código foi digitado no campo Cupom (opcional) do checkout que abre pelo botão Finalizar a compra do carrinho, sem espaços, e se apareceu a linha Descontos. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    relatedContent: [
      {
        title: "Body splash Barbour's: a inspiração de cada fragrância",
        url: '/reviews/barbours-body-splash-inspiracoes',
        type: 'review',
        publishedAt: '2026-11-21',
      },
      {
        url: '/reviews/cupom-barbours-como-usar',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/cupom-barbours-primeira-compra',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/barbours-e-boa',
        type: 'review',
        publishedAt: '2026-11-18',
      },
      {
        url: '/reviews/barbours-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-11-18',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Soma com os preços em promoção do site',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'bold',
    brand: 'BOLD Snacks',
    officialUrl: 'https://www.boldsnacks.com.br/',
    // Link da parceria (Bruno, 18/11/2026): o /discount/ do Shopify já leva o código ao carrinho. Nunca abrir para conferir.
    offerUrl: 'https://www.boldsnacks.com.br/discount/CECILIA15',
    brandIcon: 'B',
    brandLogo: '/images/about/partners/bold.png',
    brandLogoAlt: 'Marca BOLD Snacks',
    bubble: { src: '/images/logos/bolinhas/bold.png', background: '#00A0B1' },
    brandWatermark: '/images/logos/watermarks/bold.webp',
    brandColor: '#00A0B1',
    cartPrint: {
      article: 'cupom-bold-snacks-como-usar',
      src: '/images/reviews/bold/cupom-bold-checkout-com-cupom.webp',
      alt: 'Resumo do checkout da BOLD Snacks com o cupom CECILIA15 aplicado e o código mostrado embaixo de cada produto, com o valor do desconto',
      aspectRatio: 0.92,
    },
    code: 'CECILIA15',
    codeFieldLabel: 'Código de desconto ou cartão-presente',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Barras de proteína, whey protein, creatina e snacks proteicos (Crunch, Tube e Wafer)',
    hubCategory: 'saude',
    hubCard: 'reduzido',
    shortDescription: 'todo o site da BOLD Snacks, inclusive os produtos em promoção',
    longDescription:
      'O cupom BOLD Snacks CECILIA15 dá 10% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com os preços em promoção: aplicamos o código num BOLD Whey Chocolate ao Leite 450 g já em promoção, de R$ 189,00 por R$ 170,10.',
    metaTitle: 'Cupom BOLD Snacks: CECILIA15 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom BOLD Snacks: CECILIA15 dá 10% OFF em barra de proteína e whey, para cliente novo ou antigo, e soma com as promoções. Testado no checkout.',
    eligibleCategories: 'Produtos do site oficial da BOLD Snacks, inclusive os que estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente; o percentual pode mudar com as campanhas da loja',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping: 'Entrega para todo o Brasil; o valor e o prazo do frete saem no checkout pelo CEP, segundo a política de entrega da loja. O cupom não dá frete grátis; a faixa do topo do site anuncia frete grátis acima de R$ 249',
    combinable: 'Soma com as promoções vigentes do site; vale com todas as formas de pagamento, e a loja aceita um cupom por pedido',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional: no teste, o BOLD Whey 450 g, de R$ 209 por R$ 189, saiu por R$ 170,10; no mesmo pedido, a Caixa Mista de R$ 179 saiu por R$ 161,10' },
      { benefit: 'assinatura', stacks: 'depende', condition: 'No teste, tirou 10% da Caixa Mista mensal (R$ 152,00 por R$ 136,80); a política da BOLD Club não garante o acúmulo, confira no resumo' },
      { benefit: 'pix', stacks: 'sim', condition: 'O cupom vale no Pix, como nas outras formas de pagamento' },
      { benefit: 'outro-cupom', stacks: 'nao', condition: 'A loja aceita um cupom promocional por pedido' },
      { benefit: 'cashback', stacks: 'nao', condition: 'Pela política da loja, o cashback não soma automaticamente com cupons promocionais' },
      { benefit: 'frete', stacks: 'nao', condition: 'O cupom não dá frete grátis; no teste, um pedido de R$ 268,00 que caiu para R$ 241,20 manteve a entrega grátis do site num CEP de São Paulo' },
    ],
    paymentPerks: ['Até 3x sem juros no cartão de crédito'],
    lastVerified: '2026-12-02',
    testedAt: '2026-12-02',
    testNote:
      'Aplicamos o CECILIA15 no checkout em três pedidos de compra única. Na BOLD Caixa Mista, os R$ 179,00 caíram para R$ 161,10, R$ 17,90 a menos, os 10%, antes do frete. Com a Caixa Mista e o BOLD Whey Chocolate ao Leite 450 g, em promoção por R$ 189,00, o pedido de R$ 368,00 saiu por R$ 331,20, com frete grátis. Com a Caixa Mista e a BOLD Creatina 300 g, o pedido de R$ 268,00 saiu por R$ 241,20 e manteve o frete grátis num CEP de São Paulo. Na assinatura mensal da Caixa Mista, o código tirou R$ 15,20 dos R$ 152,00.',
    codeInstructions: [
      'Copie o código CECILIA15 no card acima.',
      'Acesse o site oficial da BOLD Snacks pelo botão indicado, coloque os produtos no carrinho e clique em Finalizar.',
      'No resumo do checkout, digite o código no campo Código de desconto ou cartão-presente e clique em Aplicar.',
      'Confira o código CECILIA15 embaixo de cada produto, com o valor do desconto, e o total antes de pagar.',
    ],
    aboutBrand:
      'A BOLD Snacks é uma marca brasileira de snacks proteicos criada em 2018: barras de proteína BOLD em caixas de um sabor ou mistas, as linhas Crunch, Tube e Wafer, whey protein em potes e sachês e creatina, vendidos no site oficial. O cupom CECILIA15 é o benefício da parceria para quem acompanha o Em Casa com Cecília: 10% OFF no nosso teste, com qualquer forma de pagamento e também sobre os produtos em promoção.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da BOLD?',
        answer:
          'O cupom BOLD (BOLD Snacks) é o CECILIA15, que deu 10% OFF no nosso teste no site oficial, em todas as formas de pagamento, para quem compra pela primeira vez e para quem já é cliente, somando com os produtos em promoção.',
      },
      {
        question: 'Quanto de desconto o cupom CECILIA15 dá na BOLD Snacks?',
        answer:
          '10% OFF nos produtos do site oficial. No teste, o cupom tirou R$ 17,90 da BOLD Caixa Mista de R$ 179,00, que saiu por R$ 161,10.',
      },
      {
        question: 'Por que o cupom se chama CECILIA15 e dá 10%?',
        answer:
          'O 15 do nome vem da faixa anterior da parceria. Na Black Friday, o código chegou a dar 20%, e 25% no pico da campanha. No teste atual, fora de campanha, ele dá 10% OFF. Percentuais maiores, como 15% e 20%, podem voltar em novas ações promocionais da loja: vale sempre o desconto que aparece no resumo do checkout na hora da compra.',
      },
      {
        question: 'O cupom CECILIA15 vale na primeira compra?',
        answer: 'Sim. O CECILIA15 vale na primeira compra e também para quem já comprou na BOLD.',
      },
      {
        question: 'Qual cupom BOLD vale para quem já é cliente?',
        answer: 'O CECILIA15. Ele dá 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O CECILIA15 é cupom de influenciadora da BOLD?',
        answer:
          'Sim. CECILIA15 é o cupom do Em Casa com Cecília na BOLD Snacks e deu 10% OFF no site oficial no nosso teste, para clientes novos e antigos.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. Com o CECILIA15, o BOLD Whey Chocolate ao Leite 450 g que já estava em promoção, de R$ 209,00 por R$ 189,00, ficou em R$ 170,10.',
      },
      {
        question: 'O cupom CECILIA15 vale na assinatura da BOLD?',
        answer:
          'No nosso teste, valeu: na assinatura mensal da BOLD Caixa Mista, de R$ 152,00, o CECILIA15 tirou R$ 15,20 e o valor ficou em R$ 136,80. A política de assinatura diz que as condições dela não se acumulam automaticamente com cupons, então confira o código no resumo do checkout antes de assinar. A assinatura tem frete grátis nas entregas recorrentes e pede permanência mínima de 2 ciclos.',
      },
      {
        question: 'Dá para usar o CECILIA15 junto com outro cupom?',
        answer:
          'Não. Pela política de promoções da BOLD, vale um cupom promocional por pedido. O cashback da loja também não soma automaticamente com os cupons.',
      },
      {
        question: 'O cupom CECILIA15 está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o CECILIA15 foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na BOLD?',
        answer:
          'No checkout do site oficial, que abre quando você clica em Finalizar no carrinho: digite CECILIA15 no campo Código de desconto ou cartão-presente e clique em Aplicar. O código aparece embaixo de cada produto, com o valor do desconto.',
      },
      {
        question: 'Tem cupom BOLD na Black Friday?',
        answer:
          'A campanha de Black Friday de novembro terminou, e o cupom BOLD Snacks CECILIA15 continua ativo no site oficial, em todas as formas de pagamento. Na campanha, o código chegou a dar 25%; no teste atual, dá 10%, e o desconto aparece antes de pagar.',
      },
      {
        question: 'O cupom BOLD vale na Black Friday?',
        answer:
          'Valeu na Black Friday de novembro, que já terminou, e segue ativo no site oficial enquanto a parceria estiver vigente. Confira o desconto no resumo do checkout antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'Não por conta própria. A BOLD entrega em todo o Brasil, e o valor e o prazo aparecem no checkout depois do CEP. A faixa do topo do site anuncia frete grátis acima de R$ 249; no nosso teste, num CEP de São Paulo, um pedido de R$ 268,00 que caiu para R$ 241,20 com o código manteve a entrega grátis.',
      },
      {
        question: 'Como funciona a troca na BOLD?',
        answer:
          'Pela política da loja, a desistência pode ser pedida em até 7 dias depois da entrega, com o produto na embalagem original, sem violação do lacre, acompanhado da nota fiscal e de todos os produtos do pedido. A troca e o cancelamento são pedidos pelo atendimento da loja.',
      },
      {
        question: 'O que fazer se o cupom CECILIA15 não funcionar?',
        answer:
          'Confira se o código foi digitado no campo Código de desconto ou cartão-presente do checkout, sem espaços, e se ele apareceu embaixo dos produtos. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Soma com os preços em promoção do site',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'pinkcheeks',
    brand: 'Pink Cheeks',
    officialUrl: 'https://pinkcheeks.com.br/',
    // A parceria não tem link próprio (Bruno, 19/11/2026): o botão abre o site oficial.
    offerUrl: 'https://pinkcheeks.com.br/',
    brandIcon: 'PC',
    brandLogo: '/images/about/partners/pinkcheeks.png',
    brandLogoAlt: 'Marca Pink Cheeks',
    bubble: { src: '/images/logos/bolinhas/pinkcheeks.png', background: '#FF7800' },
    brandWatermark: '/images/logos/watermarks/pinkcheeks.webp',
    brandColor: '#FF7800',
    cartPrint: {
      src: '/images/reviews/pinkcheeks/cupom-pinkcheeks-checkout-cupom-18882-0312.webp',
      alt: 'Resumo do checkout da Pink Cheeks com o Antiatrito Redless 18 g e o Pink Stick 21 KM, o código PNK-EMCASACOMCECILIA aplicado, a linha Desconto no pedido de menos R$ 20,98, frete de R$ 9,77 e o total de R$ 198,59',
      aspectRatio: 0.8,
    },
    code: 'PNK-EMCASACOMCECILIA',
    codeFieldLabel: 'Código de desconto ou cartão-presente',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Protetor solar, maquiagem com FPS, antiatrito e cabelos',
    hubCategory: 'beleza',
    shortDescription: 'todo o site da Pink Cheeks, inclusive os produtos em promoção',
    longDescription:
      'O cupom Pink Cheeks PNK-EMCASACOMCECILIA dá 10% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com as promoções: no nosso teste na Black Friday, um carrinho com o Kit Natação e o Pink Stick 21 KM caiu de R$ 234,75 para R$ 211,28. Vale em todas as formas de pagamento.',
    metaTitle: 'Cupom Pink Cheeks: PNK-EMCASACOMCECILIA 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Pink Cheeks: PNK-EMCASACOMCECILIA dá 10% OFF em protetor solar e maquiagem com FPS, para cliente novo ou antigo. Testado no checkout.',
    eligibleCategories: 'Produtos do site oficial da Pink Cheeks, inclusive os que estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping: 'Frete grátis na Entrega Normal a partir de R$ 199 em produtos, contados depois do cupom; abaixo disso e na Entrega Expressa, o valor e o prazo saem pelo CEP no checkout',
    combinable: 'Soma com as promoções vigentes do site e vale com todas as formas de pagamento, inclusive o Pix',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional: no teste, o blush de R$ 89,90 por R$ 69,90 também ganhou os 10%' },
      { benefit: 'pix', stacks: 'sim', condition: 'No teste, o código seguiu aplicado com o Pix escolhido no checkout e o total não mudou: a loja não dá desconto próprio no Pix' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis na Entrega Normal a partir de R$ 199 depois do cupom: com R$ 221,12 ou mais em produtos, os 10% não tiram o frete grátis; confira o CEP no checkout' },
    ],
    paymentPerks: ['Até 5x sem juros no cartão de crédito'],
    relatedContent: [
      {
        url: '/reviews/cupom-pinkcheeks-como-usar',
        type: 'review',
        publishedAt: '2026-11-19',
      },
      {
        url: '/reviews/pink-stick-qual-cor-escolher',
        type: 'review',
        publishedAt: '2026-11-21',
      },
      {
        url: '/reviews/pinkcheeks-e-boa',
        type: 'review',
        publishedAt: '2026-11-19',
      },
      {
        url: '/reviews/black-friday-pinkcheeks',
        type: 'review',
        publishedAt: '2026-11-19',
      },
      {
        url: '/reviews/pinkcheeks-e-confiavel',
        type: 'review',
        publishedAt: '2026-11-19',
      },
      {
        url: '/reviews/pinkcheeks-reclame-aqui-nota-reputacao',
        type: 'review',
        publishedAt: '2026-11-19',
      },
    ],
    lastVerified: '2026-12-03',
    testedAt: '2026-12-03',
    testNote:
      'Aplicamos o PNK-EMCASACOMCECILIA no Pink Stick Para Presente 21 KM, de R$ 119,90: o código tirou R$ 11,99, 10% do pedido, os produtos ficaram em R$ 107,91 e o desconto continuou aplicado com o Pix escolhido, sem desconto extra no Pix. Num segundo carrinho, o Pink Stick 21 KM e o Antiatrito Redless 18 g passaram de R$ 209,80 para R$ 188,82 (-R$ 20,98).',
    codeInstructions: [
      'Copie o código PNK-EMCASACOMCECILIA no card acima.',
      'Acesse o site oficial da Pink Cheeks pelo botão indicado, adicione os produtos ao carrinho e clique em Finalizar pedido.',
      'No resumo do checkout, digite o código no campo Código de desconto ou cartão-presente e clique em Aplicar.',
      'Confira a linha Desconto no pedido, com o código e o valor, e o total antes de pagar.',
    ],
    aboutBrand:
      'A Pink Cheeks é uma marca brasileira nascida no esporte há mais de uma década e criada por atletas: protetores solares, maquiagens com FPS, como blush, pó translúcido e batom, além de produtos antiatrito e para cabelos, vendidos no site oficial. O cupom PNK-EMCASACOMCECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília: 10% OFF, com qualquer forma de pagamento e também sobre os produtos em promoção.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Pink Cheeks?',
        answer:
          'O cupom da Pink Cheeks da nossa parceria é PNK-EMCASACOMCECILIA, com 10% OFF em todo o site oficial, para clientes novos e antigos, somando com as promoções em todas as formas de pagamento.',
      },
      {
        question: 'Quanto de desconto o cupom PNK-EMCASACOMCECILIA dá na Pink Cheeks?',
        answer:
          '10% OFF nos produtos do site oficial. No nosso teste, o Pink Stick Para Presente 21 KM caiu de R$ 119,90 para R$ 107,91 (-R$ 11,99), e um carrinho com o Pink Stick 21 KM e o Antiatrito Redless 18 g, de R$ 209,80 para R$ 188,82 (-R$ 20,98), mostrado na linha Desconto no pedido.',
      },
      {
        question: 'O cupom Pink Cheeks vale na primeira compra?',
        answer: 'Sim. O PNK-EMCASACOMCECILIA vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom Pink Cheeks vale para quem já é cliente?',
        answer: 'O PNK-EMCASACOMCECILIA. Ele dá 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O PNK-EMCASACOMCECILIA é cupom de influenciadora da Pink Cheeks?',
        answer:
          'Sim. PNK-EMCASACOMCECILIA é o cupom do Em Casa com Cecília na Pink Cheeks e dá 10% OFF no site oficial para clientes novos e antigos.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. Na Black Friday, um carrinho com o Kit Natação e o Pink Stick 21 KM em promoção caiu de R$ 234,75 para R$ 211,28 com o PNK-EMCASACOMCECILIA. Em 03/12, o Pink Stick Para Presente, a R$ 119,90 (o avulso custa R$ 129,90), caiu para R$ 107,91.',
      },
      {
        question: 'O cupom vale no Pix?',
        answer:
          'Vale. No teste de 03/12/2026, o código seguiu aplicado com o Pix escolhido no checkout, e o total não mudou: a Pink Cheeks não dá desconto próprio no Pix. No cartão de crédito, a loja parcela em até 5x sem juros.',
      },
      {
        question: 'O cupom PNK-EMCASACOMCECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o PNK-EMCASACOMCECILIA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na Pink Cheeks?',
        answer:
          'No checkout do site oficial, que abre pelo botão Finalizar pedido do carrinho: digite PNK-EMCASACOMCECILIA no campo Código de desconto ou cartão-presente e clique em Aplicar. O resumo passa a mostrar a linha Desconto no pedido, com o valor.',
      },
      {
        question: 'Tem cupom Pink Cheeks na Black Friday?',
        answer:
          'Tem. O cupom Pink Cheeks PNK-EMCASACOMCECILIA dá 10% OFF no site oficial, em todas as formas de pagamento, e é o mesmo código do resto do ano.',
      },
      {
        question: 'O cupom Pink Cheeks vale na Black Friday?',
        answer:
          'Vale. No nosso teste, os 10% entraram também num blush em promoção de Black Friday. Confira a linha Desconto no pedido no resumo antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'A loja dá frete grátis na Entrega Normal a partir de R$ 199 em produtos, contados depois do cupom, então o desconto pode deixar o pedido abaixo do mínimo. No nosso teste, um carrinho de R$ 209,80 tinha frete grátis; com o código, foi a R$ 188,82 e passou a pagar frete para São Paulo: R$ 11,09 na Entrega Normal ou R$ 9,77 na Expressa. Com a Expressa, o total ficou em R$ 198,59, ainda menos que sem o cupom. Com R$ 221,12 ou mais em produtos, os 10% não tiram o frete grátis. Confira sempre o frete do seu CEP no checkout.',
      },
      {
        question: 'Como funciona a troca na Pink Cheeks?',
        answer:
          'Pela política da loja, a desistência da compra pode ser pedida em até 7 dias depois do recebimento, e o produto com defeito, em até 30 dias. O pedido de troca ou devolução é feito no portal de trocas indicado na página Trocas e Devoluções do site, com o e-mail ou o CPF e o número do pedido.',
      },
      {
        question: 'O que fazer se o cupom PNK-EMCASACOMCECILIA não funcionar?',
        answer:
          'Confira se o código foi digitado inteiro, com o hífen depois de PNK e sem espaços, no campo Código de desconto ou cartão-presente do checkout. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Soma com os preços em promoção do site',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'gocase',
    brand: 'Gocase',
    officialUrl: 'https://www.gocase.com.br/',
    // Link de afiliado da GoGroup (Bruno, 19/11/2026). Nunca abrir para conferir. Desde 02/12/2026 o painel da parceria
    // informa 12% em compras a partir de R$ 99,90, o que bate com o teste de 01/12 (R$ 20,36 de R$ 169,70).
    offerUrl: 'https://gocase.gogroup.com.br/emcasacomcecilia',
    brandIcon: 'G',
    brandLogo: '/images/about/partners/gocase.png',
    brandLogoAlt: 'Marca Gocase',
    bubble: { src: '/images/logos/bolinhas/gocase.png', background: '#005BAA' },
    brandWatermark: '/images/logos/watermarks/gocase.webp',
    brandColor: '#005BAA',
    code: 'CECILIAA',
    codeFieldLabel: 'Tem um cupom?',
    discount: '12% OFF',
    discountNumber: 12,
    category: 'Capinhas de celular, garrafas e copos térmicos, bolsas, mochilas, malas e acessórios',
    hubCategory: 'diversos',
    shortDescription: 'todo o site da Gocase em compras a partir de R$ 99,90, inclusive os produtos em promoção',
    longDescription:
      'O cupom Gocase CECILIAA dá 12% OFF no site oficial em compras a partir de R$ 99,90, para quem compra pela primeira vez e para quem já é cliente, e soma com os preços em promoção: no nosso teste, um carrinho de R$ 169,70 com um copo térmico e um organizador já em promoção caiu para R$ 149,34. Vale em todas as formas de pagamento.',
    metaTitle: 'Cupom Gocase: CECILIAA 12% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Gocase: CECILIAA dá 12% OFF em capinhas, garrafas térmicas e bolsas, em compras a partir de R$ 99,90, e soma com as promoções. Testado no checkout.',
    eligibleCategories: 'Produtos do site oficial da Gocase, inclusive os que estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente, em compras a partir de R$ 99,90',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping:
      'Frete grátis na entrega Normal pelo valor final com os descontos: o regulamento e a faixa do site informam R$ 229,90 no DF, ES, GO, MG, MS, PR, RJ, RS, SC e SP, enquanto a Central de Ajuda cita R$ 199,90 para esses estados; nos demais, R$ 399,00. Pedidos com mala de bordo ou mochila de rodinhas ficam fora, e o valor que vale para o seu estado aparece no carrinho',
    combinable: 'Soma com as promoções vigentes do site e vale com todas as formas de pagamento. A exceção é o Compre 1 e Leve 2 das capinhas, que pelo regulamento não soma com cupom',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional: no teste, um copo de R$ 239,90 por R$ 99,90 entrou nos 12%. O Compre 1 e Leve 2 das capinhas não soma com cupom' },
      { benefit: 'pix', stacks: 'sim', condition: 'O cupom vale no Pix, como nas outras formas de pagamento' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis acima de R$ 229,90 pelo regulamento (a Central de Ajuda cita R$ 199,90) no Sul, no Sudeste e em parte do Centro-Oeste; R$ 399,00 nos demais' },
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'Aplicamos o CECILIAA num carrinho de R$ 169,70, com o Copo Térmico Life de 880 ml em promoção, de R$ 239,90 por R$ 99,90, o Organizador Tote Bag, de R$ 79,90 por R$ 39,90, e a Base de Silicone Fit, de R$ 29,90: o código tirou R$ 20,36 e o total caiu para R$ 149,34, os 12%.',
    codeInstructions: [
      'Copie o código CECILIAA no card acima.',
      'Acesse o site oficial da Gocase pelo botão indicado, adicione os produtos ao carrinho e clique em Finalizar compra.',
      'No checkout, informe primeiro o seu e-mail e o CPF: antes dessa etapa, o campo Tem um cupom? recusa o CECILIAA.',
      'No resumo do checkout, digite o código no campo Tem um cupom? e clique em Aplicar.',
      'Confira o aviso Cupom CECILIAA aplicado e a linha Desconto (CECILIAA) antes de pagar.',
    ],
    aboutBrand:
      'A Gocase é uma marca brasileira com mais de 10 anos de capinhas de celular, garrafas e copos térmicos, bolsas, mochilas, malas, acessórios e linha pet, muitos deles personalizáveis, vendidos no site oficial e em lojas em Fortaleza, Brasília e São Paulo. O cupom CECILIAA é o benefício da parceria para quem acompanha o Em Casa com Cecília: 12% OFF em compras a partir de R$ 99,90, com qualquer forma de pagamento e também sobre os preços em promoção.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Gocase?',
        answer:
          'O cupom da Gocase (também buscada como Go Case) é o CECILIAA, com dois A no fim, que dá 12% OFF no site oficial em compras a partir de R$ 99,90, em todas as formas de pagamento, para clientes novos e antigos, somando com as promoções. No checkout, informe o e-mail e o CPF antes de digitar o código no campo Tem um cupom?.',
      },
      {
        question: 'Quanto de desconto o cupom CECILIAA dá na Gocase?',
        answer:
          '12% OFF nos produtos do site oficial, em compras a partir de R$ 99,90. No nosso teste, o cupom tirou R$ 20,36 de um carrinho de R$ 169,70 (fechando em R$ 149,34), mostrado na linha Desconto (CECILIAA).',
      },
      {
        question: 'O cupom Gocase somou com os preços da GoBlack?',
        answer:
          'Somou. Na GoBlack, a campanha de Black Friday da loja, que já terminou, o código entrou sobre os preços da campanha nos nossos testes. Fora dela, ele soma com as promoções do site: no teste mais recente, entrou sobre produtos já em promoção, o Copo Térmico Life, de R$ 239,90 por R$ 99,90, e o Organizador Tote Bag, de R$ 79,90 por R$ 39,90, num carrinho de R$ 169,70 que caiu para R$ 149,34.',
      },
      {
        question: 'O cupom Gocase vale na primeira compra?',
        answer: 'Sim. O CECILIAA vale na primeira compra e também para quem já comprou na Gocase.',
      },
      {
        question: 'Qual cupom Gocase vale para quem já é cliente?',
        answer: 'O CECILIAA. Ele dá 12% no site oficial, em compras a partir de R$ 99,90, para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O CECILIAA é cupom de influenciadora da Gocase?',
        answer:
          'Sim. CECILIAA, com dois A no fim, é o cupom do Em Casa com Cecília na Gocase e dá 12% OFF no site oficial, em compras a partir de R$ 99,90, para clientes novos e antigos.',
      },
      {
        question: 'O cupom CECILIAA está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o CECILIAA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na Gocase?',
        answer:
          'No checkout do site oficial, que abre pelo botão Finalizar compra do carrinho. Informe primeiro o e-mail e o CPF; depois, digite CECILIAA no campo Tem um cupom?, no resumo, e clique em Aplicar. Aparece o aviso Cupom CECILIAA aplicado, e o resumo passa a mostrar a linha Desconto (CECILIAA).',
      },
      {
        question: 'O cupom soma com o Compre 1 e Leve 2 das capinhas?',
        answer:
          'Não. Pelo regulamento da Gocase, a promoção Compre 1 e Leve 2 das capinhas não soma com cupom. Nas outras promoções do site, o CECILIAA entra normalmente.',
      },
      {
        question: 'Tem cupom Gocase na Black Friday?',
        answer:
          'Teve. Na Black Friday de novembro, que já terminou, o cupom Gocase CECILIAA somou com os preços da GoBlack, a campanha da loja. O código segue ativo no site oficial, em todas as formas de pagamento, e soma com as promoções.',
      },
      {
        question: 'O cupom Gocase vale na Black Friday?',
        answer:
          'Valeu. Nos nossos testes, o desconto entrou também em produtos com o preço da GoBlack, que já terminou. Fora da campanha, o código segue ativo: confira a linha Desconto (CECILIAA) no resumo antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não mexe no frete. O regulamento e a faixa do site da Gocase informam frete grátis na entrega Normal acima de R$ 229,90 no DF, ES, GO, MG, MS, PR, RJ, RS, SC e SP, enquanto a Central de Ajuda cita R$ 199,90 para esses estados; nos demais, o valor é R$ 399,00. Conta o valor final do pedido com os descontos, e pedidos com mala de bordo ou mochila de rodinhas ficam fora. O valor que vale para o seu estado aparece no carrinho.',
      },
      {
        question: 'Como funciona a troca na Gocase?',
        answer:
          'Pela política da loja, os produtos sem personalização podem ser trocados ou devolvidos em até 7 dias corridos depois do recebimento, sem sinais de uso. Os personalizados, com estampa, nome ou foto, não são trocados por arrependimento, só em caso de defeito de fabricação.',
      },
      {
        question: 'O que fazer se o cupom CECILIAA não funcionar?',
        answer:
          'Confira se o código foi digitado com dois A no fim, sem espaços, no campo Tem um cupom? do checkout, e se apareceu o aviso Cupom CECILIAA aplicado. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Em compras a partir de R$ 99,90; soma com as promoções',
    },
    relatedContent: [
      { url: '/reviews/cupom-gocase-como-usar', type: 'review', publishedAt: '2026-11-19' },
      { url: '/reviews/black-friday-gocase', type: 'review', publishedAt: '2026-11-19' },
      { url: '/reviews/gocase-e-boa', type: 'review', publishedAt: '2026-11-19' },
      { url: '/reviews/garrafa-termica-qual-escolher-parceiras', type: 'review', publishedAt: '2026-11-21' },
      { url: '/reviews/cupom-gocase-primeira-compra', type: 'review', publishedAt: '2026-11-19' },
      { url: '/reviews/gocase-reclame-aqui-nota-reputacao', type: 'review', publishedAt: '2026-11-19' },
    ],
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'colaedecora',
    brand: 'Cola e Decora',
    officialUrl: 'https://www.lojacolaedecora.com.br/',
    // A parceria não tem link próprio (Bruno, 19/11/2026): o botão abre o site oficial.
    offerUrl: 'https://www.lojacolaedecora.com.br/',
    brandIcon: 'CD',
    brandLogo: '/images/about/partners/colaedecora.png',
    brandLogoAlt: 'Marca Cola e Decora',
    bubble: { src: '/images/logos/bolinhas/colaedecora.png', background: '#DF7D66' },
    brandWatermark: '/images/logos/watermarks/colaedecora.webp',
    brandColor: '#DF7D66',
    cartPrint: {
      article: 'cupom-colaedecora-como-usar',
      src: '/images/reviews/colaedecora/cupom-colaedecora-carrinho-com-cupom.webp',
      alt: 'Carrinho da Cola e Decora com o cupom EMCASACOMCECILIA aplicado, desconto de R$ 13,98 sobre R$ 139,80 e subtotal de R$ 125,82',
      aspectRatio: 1.28,
    },
    code: 'EMCASACOMCECILIA',
    codeFieldLabel: 'Tem um cupom?',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Decoração infantil: móveis, quadros, almofadas, prateleiras, tapetes, enfeites e brinquedos',
    hubCategory: 'casa',
    shortDescription: 'todo o site da Cola e Decora, inclusive os produtos em promoção',
    longDescription:
      'O cupom Cola e Decora EMCASACOMCECILIA dá 10% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com as promoções: no nosso teste, os 10% entraram numa prateleira de livros que já estava em promoção. Vale em todas as formas de pagamento.',
    metaTitle: 'Cupom Cola e Decora: EMCASACOMCECILIA 10% OFF',
    // Sem o mês: com ele o título iria a cerca de 656 px e o corte comeria o percentual (exceção, #1677).
    metaTitleMonth: false,
    metaDescription:
      'Cupom Cola e Decora: EMCASACOMCECILIA dá 10% OFF em decoração infantil, quadros e móveis e soma com as promoções. Testado no carrinho.',
    eligibleCategories: 'Produtos do site oficial da Cola e Decora, inclusive os que estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping: 'Frete grátis a partir de R$ 599, valor que o carrinho conta depois do cupom; abaixo disso, o valor e o prazo saem no checkout pelo CEP',
    combinable: 'Soma com as promoções vigentes do site e vale com todas as formas de pagamento',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional: no teste, a prateleira de R$ 199,90 por R$ 59,90 também ganhou os 10%' },
      { benefit: 'pix', stacks: 'sim', condition: 'No teste, o código seguiu aplicado com o Pix escolhido no pagamento; a loja não dá desconto próprio no Pix' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis a partir de R$ 599 em produtos após o desconto do cupom, conforme a região' },
    ],
    paymentPerks: ['Até 10x sem juros no cartão de crédito, conforme o valor do pedido'],
    lastVerified: '2026-12-05',
    testedAt: '2026-12-05',
    testNote:
      'No carrinho do site, o EMCASACOMCECILIA tirou 10% sobre os preços promocionais: a Luminária Nuvem com a Prateleira Nuvem caiu de R$ 139,80 para R$ 125,82 antes do frete, e a Mini Cozinha Pocket, de R$ 649,90 para R$ 584,91. Como os R$ 584,91 ficaram abaixo do mínimo do frete grátis, o pedido da Mini Cozinha fechou em R$ 620,21 com o frete para São Paulo e em R$ 627,50 para Salvador.',
    codeInstructions: [
      'Copie o código EMCASACOMCECILIA no card acima.',
      'Acesse o site oficial da Cola e Decora pelo botão indicado e clique em Comprar nos produtos: o carrinho abre ao lado.',
      'No carrinho, toque em aplicar, ao lado de Tem um cupom?, digite o código e clique em aplicar.',
      'Confira o aviso Cupom aplicado, com os 10% OFF, e o subtotal antes de clicar em Finalizar compra.',
    ],
    aboutBrand:
      'A Cola e Decora é uma loja brasileira de decoração para o quarto das crianças: móveis montessorianos, quadros, almofadas, prateleiras, tapetes, móbiles, enfeites e brinquedos, muitos com o nome da criança, vendidos no site oficial. O cupom EMCASACOMCECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília: 10% OFF, com qualquer forma de pagamento e também sobre os produtos em promoção.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Cola e Decora?',
        answer:
          'O cupom de desconto da Loja Cola e Decora (também buscada como Colaedecora) da nossa parceria é o EMCASACOMCECILIA, com 10% OFF em todo o site oficial para clientes novos e antigos, em todas as formas de pagamento, somando com os preços em promoção.',
      },
      {
        question: 'Quanto de desconto o cupom EMCASACOMCECILIA dá na Cola e Decora?',
        answer:
          '10% OFF nos produtos do site oficial. Na prateleira Theo em oferta, o carrinho mostrou o aviso Cupom aplicado e o subtotal caiu de R$ 59,90 para R$ 53,91.',
      },
      {
        question: 'O cupom Cola e Decora vale na primeira compra?',
        answer: 'Sim. O EMCASACOMCECILIA vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom Cola e Decora vale para quem já é cliente?',
        answer: 'O EMCASACOMCECILIA. Ele dá 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O EMCASACOMCECILIA é cupom de influenciadora da Cola e Decora?',
        answer:
          'Sim. EMCASACOMCECILIA é o cupom do Em Casa com Cecília na Cola e Decora e dá 10% OFF no site oficial para clientes novos e antigos.',
      },
      {
        question: 'O cupom soma com produtos em promoção?',
        answer:
          'Sim. Os 10% entraram sobre o preço promocional da prateleira Theo.',
      },
      {
        question: 'O cupom vale no Pix?',
        answer:
          'Vale. O desconto do código continua ao pagar com Pix. A Cola e Decora não dá desconto próprio no Pix; no cartão de crédito, parcela em até 10x sem juros, conforme o valor do pedido.',
      },
      {
        question: 'O cupom EMCASACOMCECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o EMCASACOMCECILIA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na Cola e Decora?',
        answer:
          'No carrinho, que abre ao lado da página quando você clica em Comprar: toque em aplicar, ao lado de Tem um cupom?, digite EMCASACOMCECILIA e clique em aplicar. O desconto aparece no carrinho e segue para o resumo do checkout, como cupom ativo.',
      },
      {
        question: 'Tem cupom Cola e Decora na Black Friday?',
        answer:
          'Tem. O cupom Cola e Decora EMCASACOMCECILIA dá 10% OFF no site oficial, em todas as formas de pagamento, e soma com os preços de Black Friday.',
      },
      {
        question: 'O cupom Cola e Decora vale na Black Friday?',
        answer:
          'Vale enquanto a parceria estiver vigente. O código entra sobre o preço promocional. Confira o aviso Cupom aplicado no carrinho antes de finalizar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'Não, e num pedido perto do mínimo ele pode tirar o frete grátis. A loja dá frete grátis a partir de R$ 599, e o carrinho conta esse valor depois do cupom. Para alcançar o mínimo com os 10%, o pedido precisa somar cerca de R$ 666 em produtos antes do cupom. A página de frete da loja fala em todo o Brasil, mas o carrinho avisa que o frete grátis vale para o Sul e o Sudeste: informe o CEP para conferir se a entrega grátis vale no seu endereço.',
      },
      {
        question: 'Como funciona a troca na Cola e Decora?',
        answer:
          'Pela política da loja, a troca ou devolução é pedida em até 7 dias corridos depois do recebimento, pelo sistema de trocas indicado na página Trocas e Devoluções. O produto volta na embalagem original, sem sinais de uso, com as etiquetas e a nota fiscal.',
      },
      {
        question: 'O que fazer se o cupom EMCASACOMCECILIA não funcionar?',
        answer:
          'Confira se o código foi digitado inteiro, sem espaços, no campo do carrinho e se apareceu o aviso Cupom aplicado. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no carrinho quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Soma com os preços em promoção do site',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'denavita',
    brand: 'Denavita',
    officialUrl: 'https://www.denavita.com.br/',
    // Link de afiliado da GoGroup (Bruno, 19/11/2026). Nunca abrir para conferir. O teste foi pelo site oficial.
    offerUrl: 'https://denavita.gogroup.com.br/emcasacomcecilia',
    brandIcon: 'D',
    brandLogo: '/images/about/partners/denavita.png',
    brandLogoAlt: 'Marca Denavita',
    bubble: { src: '/images/logos/bolinhas/denavita-folhas.png', background: '#54B101' },
    brandWatermark: '/images/logos/watermarks/denavita.webp',
    brandColor: '#54B101',
    cartPrint: {
      article: 'cupom-denavita-como-usar',
      src: '/images/reviews/denavita/cupom-denavita-checkout-com-cupom.webp',
      alt: 'Resumo do checkout da Denavita com o código EMCASA no campo Tem um cupom?: desconto de R$ 39,98 sobre R$ 399,80 em produtos e total de R$ 359,82',
      aspectRatio: 0.54,
    },
    code: 'EMCASA',
    codeFieldLabel: 'Tem um cupom?',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Vitaminas e suplementos: laranja moro, magnésio, ômega 3, colágeno, creatina e kits',
    hubCategory: 'saude',
    hubCard: 'reduzido',
    shortDescription: 'todo o site da Denavita, inclusive os produtos em promoção',
    longDescription:
      'O cupom Denavita EMCASA dá 10% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com os preços em promoção: nos nossos testes, os 10% entraram sobre vitaminas, suplementos e kits que já estavam com desconto. Vale em todas as formas de pagamento, inclusive no Pix.',
    metaTitle: 'Cupom Denavita: EMCASA 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Denavita: EMCASA dá 10% OFF em vitaminas e suplementos, para cliente novo ou antigo, e soma com as promoções do site. Testado no checkout.',
    eligibleCategories: 'Produtos do site oficial da Denavita, inclusive os que estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping:
      'O site anuncia frete grátis em compras a partir de R$ 139, com regras próprias; o valor do frete e o prazo saem no checkout depois do CEP',
    // O "Leve 3, Pague 2" do carrinho não apareceu junto com o cupom em nenhum teste: só os preços em promoção.
    combinable: 'Soma com as promoções de preço do site e vale com todas as formas de pagamento, inclusive o Pix',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional, combos e kits: no teste, abateu 10% na Laranja Moro (R$ 76,90 para R$ 69,21) e no Trio de Favoritos (R$ 138,90 para R$ 125,01)' },
      { benefit: 'pix', stacks: 'sim', condition: 'No teste, o desconto do cupom se manteve com o Pix escolhido' },
      { benefit: 'frete', stacks: 'depende', condition: 'O site anuncia frete grátis a partir de R$ 139; confira a opção no checkout depois do CEP' },
    ],
    paymentPerks: ['Parcelamento em até 12x no cartão de crédito, como mostra o resumo do checkout'],
    lastVerified: '2026-12-04',
    testedAt: '2026-12-04',
    testNote:
      'Retestamos o EMCASA no resumo do checkout oficial depois da Black Friday, e o código voltou aos 10% OFF de sempre: abateu R$ 7,69 na Laranja Moro avulsa (R$ 76,90 por R$ 69,21), R$ 15,38 na opção de 3 meses, com 90 cápsulas (R$ 153,80 por R$ 138,42), e R$ 13,89 no kit Trio de Favoritos (R$ 138,90 por R$ 125,01), antes da entrega.',
    codeInstructions: [
      'Copie o código EMCASA no card acima.',
      'Acesse o site oficial da Denavita pelo botão indicado, adicione os produtos ao carrinho e clique em Finalizar compra.',
      'No resumo do checkout, digite o código no campo Tem um cupom? e clique em Adicionar.',
      'Confira a linha Cupom de desconto, em Descontos, antes de seguir para a entrega e o pagamento.',
    ],
    aboutBrand:
      'A Denavita é uma marca de vitaminas e suplementos vendida pelo site oficial, com cápsulas de laranja moro, magnésio, ômega 3, coenzima Q10, colágeno tipo II, NAC com polivitamínico, vinagre de maçã em gomas, creatina, colágeno em pó e kits. O cupom EMCASA é o benefício da parceria para quem acompanha o Em Casa com Cecília: 10% OFF, com qualquer forma de pagamento e também sobre os produtos em promoção.',
    faqs: [
      {
        question: 'Quanto de desconto o cupom EMCASA dá na Denavita?',
        answer:
          '10% OFF nos produtos do site oficial. No nosso teste mais recente, a linha Cupom de desconto abateu R$ 7,69 na Laranja Moro de R$ 76,90, que saiu por R$ 69,21, e R$ 15,38 na opção de 90 cápsulas, de R$ 153,80 por R$ 138,42.',
      },
      {
        question: 'Os cupons de 15% e 20% que aparecem por aí funcionam na Denavita?',
        answer:
          'O EMCASA é o código da parceria e dá 10% OFF: no nosso teste mais recente, abateu 10% na Laranja Moro, na opção de 90 cápsulas e no Trio de Favoritos. Confira a linha de desconto no resumo do pedido antes de pagar.',
      },
      {
        question: 'O cupom Denavita soma com os produtos em promoção?',
        answer:
          'Sim. No nosso teste, o código abateu 10% sobre o preço promocional e também no kit: a Laranja Moro de R$ 76,90 saiu por R$ 69,21, e o Trio de Favoritos de R$ 138,90, por R$ 125,01.',
      },
      {
        question: 'O cupom EMCASA vale no Pix?',
        answer:
          'Vale. Confira o total depois de escolher o Pix. No cartão de crédito, o resumo do checkout mostra o parcelamento em até 12x.',
      },
      {
        question: 'O cupom Denavita vale na primeira compra?',
        answer: 'Sim. O EMCASA vale na primeira compra e também para quem já comprou na Denavita.',
      },
      {
        question: 'Qual cupom Denavita vale para quem já é cliente?',
        answer: 'O EMCASA. Ele dá 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O EMCASA é cupom de influenciadora da Denavita?',
        answer:
          'Sim. EMCASA é o cupom do Em Casa com Cecília na Denavita e dá 10% OFF no site oficial para clientes novos e antigos.',
      },
      {
        question: 'O cupom EMCASA está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o EMCASA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na Denavita?',
        answer:
          'No checkout do site oficial, que abre pelo botão Finalizar compra do carrinho: digite EMCASA no campo Tem um cupom?, no resumo, e clique em Adicionar. O resumo passa a mostrar o desconto na linha Cupom de desconto, antes mesmo de preencher a entrega.',
      },
      {
        question: 'Tem cupom Denavita na Black Friday?',
        answer:
          'Tem. O cupom Denavita EMCASA dá 10% OFF no site oficial, em todas as formas de pagamento, e é o mesmo código do resto do ano.',
      },
      {
        question: 'O cupom Denavita vale na Black Friday?',
        answer:
          'Vale enquanto a parceria estiver vigente. O cupom também entra sobre o preço promocional. Confira a linha Cupom de desconto no resumo antes de pagar.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não mexe no frete. O site da Denavita anuncia frete grátis em compras a partir de R$ 139, com regras próprias: confira a opção no checkout, depois de informar o CEP.',
      },
      {
        question: 'Como funciona a troca na Denavita?',
        answer:
          'Pela central de ajuda da loja, a desistência pode ser pedida pelo portal de trocas em até 7 dias corridos depois do recebimento, sem abrir a caixa, e produto com defeito ou diferente do pedido, em até 30 dias, com o número do pedido em mãos.',
      },
      {
        question: 'O que fazer se o cupom EMCASA não funcionar?',
        answer:
          'Confira se o código foi digitado no campo Tem um cupom? do checkout, sem espaços, e se a linha Cupom de desconto apareceu no resumo. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Soma com os preços em promoção do site e com o Pix',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'hostinger',
    cartPrint: { article: 'cupom-hostinger-indicacao', src: '/images/reviews/hostinger/cupom-hostinger-carrinho-com-cupom.webp', alt: 'Resumo do pedido no carrinho da Hostinger com a linha Cupom aplicado e a etiqueta SONAR20', aspectRatio: 1.096 },
    brand: 'Hostinger',
    officialUrl: 'https://www.hostinger.com/',
    // Programa de agências do Bruno (29/10/2026): o SONAR20 vale digitado no carrinho e também vai no link de
    // indicação. Não editar o link.
    offerUrl: 'https://www.hostinger.com/br?REFERRALCODE=SONAR20',
    brandIcon: 'H',
    brandLogo: '/images/about/partners/hostinger-icon.png',
    brandLogoAlt: 'Marca Hostinger',
    bubble: { src: '/images/logos/bolinhas/hostinger.png', background: '#673DE6' },
    brandWatermark: '/images/logos/watermarks/hostinger.webp',
    brandColor: '#673DE6',
    code: 'SONAR20',
    discount: '20% OFF',
    discountNumber: 20,
    category: 'Hospedagem de sites e domínios',
    hubCategory: 'diversos',
    hubCard: 'destaque',
    shortDescription: 'compra nova de planos da Hostinger, para clientes novos e antigos',
    longDescription:
      'O cupom Hostinger SONAR20 dá 20% OFF no primeiro período de uma compra nova, para quem está chegando e para quem já é cliente. Nos planos de 12, 24 e 48 meses ele entra; no de 1 mês, depende do plano. Cole o código no campo de cupom do carrinho e confira a linha "Cupom aplicado". O Em Casa com Cecília roda na Hostinger desde 2024.',
    metaTitle: 'Cupom e indicação Hostinger: SONAR20 20% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom e indicação Hostinger SONAR20: 20% OFF na compra nova para quem chega e para quem já é cliente, inclusive na Black Friday (12 a 48 meses).',
    eligibleCategories: 'Compra nova de planos da Hostinger, para clientes novos e antigos, nos ciclos de 12, 24 e 48 meses; no ciclo de 1 mês, depende do plano; a renovação e o domínio avulso saem sem desconto',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Vale em compra nova, para clientes novos e para quem já tem conta na Hostinger; na renovação, não há desconto',
    shipping: 'Não se aplica',
    combinable:
      'Soma com as promoções da Hostinger: no nosso teste mais recente, os 20% entraram sobre o preço de Black Friday; a soma com outros cupons não foi testada',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Os 20% entram sobre o preço promocional que a Hostinger já mostra no carrinho' },
    ],
    paymentPerks: [
      'O total do plano pode ser dividido em até 12 parcelas no cartão',
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'Digitamos o SONAR20 no campo "Tem um cupom de desconto?" do carrinho da Hostinger, sem o link e sem login. No Premium de 48 meses, o total foi de R$ 479,52 para R$ 383,62; no Premium de 12 meses, de R$ 119,88 para R$ 95,90: 20% nos dois, com o aviso "Cupom aplicado: SONAR20". O carrinho ainda mostrava o preço de Black Friday.',
    codeFieldLabel: 'Tem um cupom de desconto?',
    codeInstructions: [
      'Copie o código SONAR20 no card acima.',
      'Abra a Hostinger pelo botão desta página, escolha o plano e o período e siga para o carrinho.',
      'No resumo do pedido, clique em "Tem um cupom de desconto?", cole o SONAR20 e clique em Aplicar.',
      'Confira a linha "Cupom aplicado" antes de pagar: no plano de 1 mês, o cupom pode ser recusado. A renovação, no fim do período, sai pelo preço de tabela que aparece abaixo do plano.',
    ],
    aboutBrand:
      'A Hostinger é uma empresa de hospedagem de sites, com planos de hospedagem, criador de sites, VPS, domínios e e-mail. O Em Casa com Cecília roda na Hostinger desde 2024, como aplicação Node.js. O SONAR20 é o cupom da parceria: dá 20% OFF no primeiro período da compra nova, para clientes novos e antigos.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Hostinger?',
        answer:
          'O cupom e código de indicação da Hostinger é o SONAR20, com 20% OFF no primeiro período de uma compra nova elegível, para clientes novos e antigos. No nosso teste, o Premium de 12 meses caiu de R$ 119,88 para R$ 95,90 no campo "Tem um cupom de desconto?" do carrinho. A renovação sai pelo preço de tabela, sem desconto.',
      },
      {
        question: 'O cupom SONAR20 da Hostinger está funcionando hoje?',
        answer:
          'Sim. No teste mais recente, o SONAR20 tirou 20% do plano Single de 12 meses no site brasileiro. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'O SONAR20 vale para quem já é cliente da Hostinger?',
        answer: 'Sim, em compra nova: o cupom vale para quem está chegando e para quem já tem conta na Hostinger e contrata um plano novo. Na renovação de um plano, não há desconto.',
      },
      {
        question: 'Tem cupom de primeira compra na Hostinger?',
        answer:
          'Sim. O SONAR20 dá 20% OFF já no primeiro plano, nos ciclos de 12 meses ou mais, e vale também para quem já é cliente.',
      },
      {
        question: 'Existe cupom Hostinger de 15%?',
        answer:
          'O SONAR20 dá mais: 20% OFF na compra nova, para clientes novos e antigos. No teste, os 20% entraram sobre o preço de Black Friday que a Hostinger já mostrava.',
      },
      {
        question: 'O cupom vale no plano mensal?',
        answer:
          'Depende do plano. Num teste anterior, o Cloud Startup de 1 mês caiu de R$ 139,99 para R$ 111,99 e o VPS KVM 2 de 1 mês, de R$ 56,99 para R$ 45,59, mas o carrinho recusou o código no Single e no Premium de 1 mês. Nos ciclos de 12, 24 e 48 meses, os 20% entraram. Confira a linha "Cupom aplicado" antes de pagar.',
      },
      {
        question: 'Onde coloco o cupom na Hostinger?',
        answer:
          'No carrinho, no resumo do pedido: clique em "Tem um cupom de desconto?", cole o SONAR20 e clique em Aplicar. O desconto aparece na linha "Cupom aplicado".',
      },
      {
        question: 'Preciso colar o cupom se eu entrar pelo link?',
        answer:
          'Confira o resumo do pedido: se não aparecer "Cupom aplicado", cole o SONAR20 no campo de cupom. O link desta página abre a Hostinger com a indicação do mesmo código.',
      },
      {
        question: 'O cupom Hostinger vale na Black Friday?',
        answer:
          'Vale. O cupom Hostinger SONAR20 dá 20% OFF em compra nova e, no nosso teste mais recente, entrou sobre o preço de Black Friday que a Hostinger já mostrava no carrinho.',
      },
      {
        question: 'O desconto vale na renovação?',
        answer:
          'Não. Os 20% do SONAR20 valem só na compra nova: pela regra do programa de indicação da Hostinger, a renovação sai pelo preço de tabela, sem desconto. Na compra nova, ele vale também no VPS; só não vale no registro de domínio. O carrinho mostra o preço de renovação abaixo do plano; confira esse valor antes de pagar.',
      },
      {
        question: 'O Em Casa com Cecília usa a Hostinger?',
        answer: 'Sim. O site roda na Hostinger desde 2024, como aplicação Node.js.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra com o SONAR20 pode gerar comissão para o Em Casa com Cecília, sem custo extra para você.',
      },
    ],
    monthlyHighlight: {
      scope: 'na compra nova',
      note: 'Vale na compra nova, para clientes novos e antigos, nos planos de 12 meses ou mais (no de 1 mês, depende do plano); a renovação sai sem desconto',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'affiliate-link',
    slug: 'starlink',
    brand: 'Starlink',
    officialUrl: 'https://www.starlink.com/br',
    // Link de indicação da conta do Bruno, como veio dele (19/11/2026): R$ 200 para quem assina pela primeira vez, e o
    // mesmo valor para quem indicou. Não editar nem conferir clicando: a indicação só conta para o pedido feito pelo link.
    offerUrl: 'https://starlink.com/?referral=RC-DF-17132118-63432-88',
    brandIcon: 'S',
    brandLogo: '/images/about/partners/starlink.png',
    brandLogoAlt: 'Marca Starlink',
    // O letreiro é largo e não tem símbolo à parte: ocupa o disco preto quase inteiro, como o selo da Dolce Gusto.
    bubble: { src: '/images/logos/bolinhas/starlink.png', background: '#000000', round: true },
    brandWatermark: '/images/logos/watermarks/starlink.webp',
    brandColor: '#000000',
    discount: 'R$ 200 de bônus',
    offerTypeLabel: 'indicação',
    offerTypeLabelPlural: 'indicações',
    offerActionLabel: 'Receba seus R$ 200',
    cutoutNote: 'Aplicado automaticamente pelo link da Cecília.',
    category: 'Internet via satélite',
    hubCategory: 'diversos',
    hubCard: 'reduzido',
    shortDescription: 'cliente novo: receba R$ 200 do programa oficial de indicação da Starlink pelo link da Cecília',
    longDescription:
      'Cliente novo: receba R$ 200 do programa oficial de indicação da Starlink assinando pelo link da Cecília. A indicação só conta no pedido feito pelo link, em starlink.com, nos planos Residencial e Viagem, e o valor entra depois de dois meses de assinatura, por padrão como crédito na fatura. A Starlink dá 30 dias de teste com reembolso integral.',
    metaTitle: 'Cupom Starlink? Bônus de R$ 200 por indicação',
    metaDescription:
      'Bônus por indicação Starlink: R$ 200 após dois meses de assinatura para novos clientes pelo link da Cecília, em crédito na fatura. Residencial e Viagem.',
    eligibleCategories:
      'Primeira assinatura de um plano Residencial (Lite, 100 Mbps, 200 Mbps, Residencial e Máx) ou Viagem (100 GB, 300 GB e Ilimitado), pedida em starlink.com pelo link',
    validity: 'Indicação ativa enquanto o programa de indicação da Starlink estiver valendo; o valor é o que a Starlink paga no Brasil',
    reusable: 'Só para quem nunca foi cliente da Starlink: clientes atuais e antigos não recebem o valor',
    shipping: 'O preço do kit e da entrega aparece no pedido, em starlink.com, depois do endereço',
    combinable:
      'Os R$ 200 não são desconto no pedido: entram depois de dois meses de assinatura, e o pedido segue com o preço e as promoções que a Starlink mostrar no dia',
    lastVerified: '2026-12-01',
    linkInstructions: [
      'Toque em “Receba seus R$ 200”: o link da Cecília abre o site oficial da Starlink, sem código para copiar.',
      'Informe o endereço, escolha um plano Residencial ou Viagem e faça o pedido pelo próprio link: pedido sem o link, por revendedor ou em marketplace não conta como indicação, e ela não pode ser incluída depois.',
      'Pague o primeiro mês e ative o kit.',
      'Com dois meses de assinatura, os R$ 200 entram na conta, por padrão como crédito descontado da fatura seguinte.',
    ],
    linkNote:
      'A indicação vale só para quem nunca foi cliente da Starlink e só no pedido feito em starlink.com pelo link. Quem indicou recebe o mesmo valor.',
    aboutBrand:
      'A Starlink é a internet via satélite da SpaceX, com planos residenciais e de viagem e um kit de configuração plug and play. No Brasil, o pedido é feito em starlink.com, com 30 dias de teste e reembolso integral. Esta página traz o link de indicação da Cecília: quem assina por ele pela primeira vez recebe R$ 200, e o Em Casa com Cecília recebe o mesmo valor, sem custo adicional para quem assina.',
    faqs: [
      {
        question: 'Tem cupom de desconto da Starlink?',
        answer:
          'Não há código para colar: o benefício é o link de indicação da Cecília. Quem assina a Starlink pela primeira vez por ele recebe R$ 200 depois de dois meses de assinatura, por padrão como crédito na fatura.',
      },
      {
        question: 'Como funciona a indicação da Starlink?',
        answer:
          'Pela central de ajuda da Starlink, lida em 01/12/2026, quem assina pelo link e quem indicou recebem o mesmo valor depois que a nova assinatura completa dois meses. No Brasil, o valor é R$ 200. Por padrão, o valor entra como crédito de serviço e é descontado da fatura seguinte. Onde a Starlink oferece, dá para trocar por dinheiro na aba Indicações da conta.',
      },
      {
        question: 'Quem pode receber os R$ 200 da indicação?',
        answer:
          'Quem nunca foi cliente da Starlink e assina um plano Residencial ou Viagem em starlink.com pelo link. Clientes atuais e antigos não recebem, e kits de revendedor, compras em marketplace e transferências de conta não entram.',
      },
      {
        question: 'O link de indicação da Starlink vale fora do Brasil?',
        answer:
          'Vale. Pela central de ajuda da Starlink, a indicação funciona na maioria dos países onde a Starlink está disponível, sempre com o pedido feito em starlink.com pelo link. O valor depende do país em que a pessoa se cadastra: os R$ 200 valem para o Brasil, e em outro país o valor pode ser diferente.',
      },
      {
        question: 'Comprei a Starlink sem o link. Dá para incluir a indicação depois?',
        answer:
          'Não. Pela central de ajuda da Starlink, a indicação só é registrada quando o pedido é feito pelo link; pedido sem ele, ou pelo link de outra pessoa, não pode ser ajustado depois.',
      },
      {
        question: 'A Starlink tem período de teste?',
        answer:
          'Tem. Pela página da Starlink, são 30 dias de teste: se não ficar satisfeito, a Starlink devolve o valor integral.',
      },
      {
        question: 'A Starlink tem fidelidade de 12 meses?',
        answer:
          'Depende do pedido. No pedido que lemos, o Residencial 100 Mbps com o Mini X comprado não trazia contrato de 12 meses; o Residencial Max com o kit subsidiado exige 12 meses, com taxa de rescisão antecipada para quem cancelar antes. O resumo do pedido mostra a regra e o que volta no teste de 30 dias antes de pagar; o kit alugado precisa voltar em bom estado.',
      },
      {
        question: 'Preciso copiar algum código para receber os R$ 200?',
        answer:
          'Não. Basta fazer o pedido em starlink.com pelo botão desta página: o link já leva a indicação, e o valor aparece depois na aba Indicações da sua conta Starlink.',
      },
      {
        question: 'Assinar pelo link apoia o Em Casa com Cecília?',
        answer:
          'Sim. Pelo programa da Starlink, quem indicou recebe o mesmo valor de quem assina, sem custo adicional para você.',
      },
    ],
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'biobio',
    brand: 'BioBio',
    officialUrl: 'https://biobio.com.br/',
    // A parceria não tem link próprio (Bruno, 20/11/2026): o botão abre o site oficial.
    offerUrl: 'https://biobio.com.br/',
    brandIcon: 'BB',
    brandLogo: '/images/about/partners/biobio.png',
    brandLogoAlt: 'Marca BioBio',
    // O letreiro é largo e não tem símbolo à parte: ocupa o disco laranja quase inteiro, como o da Starlink.
    bubble: { src: '/images/logos/bolinhas/biobio.png', background: '#F09604', round: true },
    brandWatermark: '/images/logos/watermarks/biobio.webp',
    brandColor: '#F09604',
    cartPrint: {
      article: 'cupom-biobio-como-usar',
      src: '/images/reviews/biobio/cupom-biobio-checkout-com-cupom.webp',
      alt: 'Resumo da compra no checkout da BioBio com o cupom EMCASABIOBIO aplicado: desconto de R$ 10,49 sobre R$ 104,93, total de R$ 94,44 e 10% de cashback para a próxima compra',
      aspectRatio: 0.64,
    },
    code: 'EMCASABIOBIO',
    codeFieldLabel: 'Cupom (opcional)',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Protetor solar, maquiagem com FPS e skincare naturais',
    hubCategory: 'beleza',
    shortDescription: 'protetor solar, maquiagem com FPS e skincare da BioBio, inclusive os produtos em promoção',
    longDescription:
      'O cupom BioBio EMCASABIOBIO dá 10% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com as promoções e com o cashback da loja: no nosso teste, os 10% entraram num carrinho com protetor solar em promoção, e o checkout seguiu mostrando os 10% de cashback para a próxima compra.',
    metaTitle: 'Cupom BioBio: EMCASABIOBIO 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom BioBio: EMCASABIOBIO dá 10% OFF em protetor solar e maquiagem com FPS, soma com promoção e com o cashback da loja. Testado no checkout.',
    eligibleCategories: 'Produtos do site oficial da BioBio, inclusive os que estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping: 'Frete grátis para o Sul e o Sudeste em compras acima de R$ 279, segundo a loja; nas outras regiões e abaixo disso, o frete sai pelo CEP',
    combinable: 'Soma com as promoções do site e com o cashback de 10% da loja',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'O código também entrou no carrinho com protetor em oferta' },
      { benefit: 'cashback', stacks: 'sim', condition: 'Com o cupom, o checkout seguiu mostrando os 10% de cashback para a próxima compra; a loja diz que saldo e cupom entram na mesma compra' },
      { benefit: 'pix', stacks: 'sim', condition: 'O cupom vale no Pix e nas outras formas de pagamento; desconto próprio no Pix é critério da loja' },
      { benefit: 'frete', stacks: 'depende', condition: 'Grátis para o Sul e o Sudeste acima de R$ 279, segundo a loja; abaixo disso e nas outras regiões, o frete sai pelo CEP' },
    ],
    paymentPerks: ['Até 3x sem juros no cartão de crédito'],
    lastVerified: '2026-12-04',
    testedAt: '2026-12-04',
    testNote:
      'No checkout do site oficial, o EMCASABIOBIO tirou R$ 29,97 do Trio Essencial BioBio, que passou de R$ 299,70 para R$ 269,73, e R$ 21,98 do Leve 2 do Sunnature Facial FPS 30, que passou de R$ 219,80 para R$ 197,82. Nos dois carrinhos, o aviso de 10% de cashback para a próxima compra continuou no checkout.',
    codeInstructions: [
      'Copie o código EMCASABIOBIO no card acima.',
      'Acesse o site oficial da BioBio pelo botão indicado, adicione os produtos ao carrinho e clique em Finalizar compra.',
      'No Resumo da compra, ao lado dos seus dados, clique em Inserir cupom de desconto, digite o código no campo Cupom (opcional) e clique em Adicionar.',
      'Confira a linha Cupom de desconto, com o valor, e o total antes de seguir para a entrega e o pagamento.',
    ],
    aboutBrand:
      'A BioBio é uma marca brasileira de dermocosméticos de origem natural e veganos: protetores solares minerais, maquiagens com FPS em bastão, como a base multifuncional e o BBS, pó facial com FPS e skincare, vendidos no site oficial. O cupom EMCASABIOBIO é o benefício da parceria para quem acompanha o Em Casa com Cecília: 10% OFF, também sobre os produtos em promoção.',
    faqs: [
      {
        question: 'Quanto de desconto o cupom EMCASABIOBIO dá na BioBio?',
        answer:
          '10% OFF nos produtos do site oficial. No nosso teste mais recente, o Trio Essencial BioBio passou de R$ 299,70 para R$ 269,73, com R$ 29,97 na linha Cupom de desconto.',
      },
      {
        question: 'O cupom BioBio vale na primeira compra?',
        answer: 'Sim. O EMCASABIOBIO vale na primeira compra e também para quem já comprou na loja.',
      },
      {
        question: 'Qual cupom BioBio vale para quem já é cliente?',
        answer: 'O EMCASABIOBIO. Ele dá 10% no site oficial para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O EMCASABIOBIO é cupom de influenciadora da BioBio?',
        answer: 'Sim. EMCASABIOBIO é o cupom do Em Casa com Cecília na BioBio e dá 10% OFF no site oficial.',
      },
      {
        question: 'O cupom BioBio soma com produtos em promoção?',
        answer:
          'Sim. O código entrou num carrinho que incluía o protetor Sunnature FPS 30 em promoção.',
      },
      {
        question: 'O cupom BioBio soma com o cashback?',
        answer:
          'Soma. Com o EMCASABIOBIO aplicado, o resumo da compra seguiu mostrando 10% de cashback para a próxima compra, e a página de cashback da loja diz que saldo e cupom entram na mesma compra. Segundo a loja, o cashback vale em pedidos a partir de R$ 99,90, e o saldo fica disponível por 45 dias.',
      },
      {
        question: 'O cupom EMCASABIOBIO está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o EMCASABIOBIO foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na BioBio?',
        answer:
          'No checkout do site oficial, que abre pelo botão Finalizar compra do carrinho: no Resumo da compra, clique em Inserir cupom de desconto, digite EMCASABIOBIO no campo Cupom (opcional) e clique em Adicionar. O cupom entra antes mesmo de você preencher os dados de entrega.',
      },
      {
        question: 'Tem cupom BioBio na Black Friday?',
        answer:
          'Tem. O cupom BioBio EMCASABIOBIO dá 10% OFF no site oficial e soma com os preços promocionais elegíveis.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não mexe no frete, mas a loja dá frete grátis para o Sul e o Sudeste em compras acima de R$ 279. Nas outras regiões, e abaixo desse valor, o frete aparece no checkout depois do CEP.',
      },
      {
        question: 'Como funciona a troca na BioBio?',
        answer:
          'Pela política da loja, a desistência pode ser pedida em até 7 dias corridos depois do recebimento, com o produto na embalagem original, sem uso e com o lacre inviolado. O pedido é feito pelo e-mail sac@biobio.com.br ou pelo WhatsApp do SAC, com o número do pedido.',
      },
      {
        question: 'O que fazer se o cupom EMCASABIOBIO não funcionar?',
        answer:
          'Confira se o código foi digitado inteiro, sem espaços, no campo Cupom (opcional) do resumo da compra, e se clicou em Adicionar. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no checkout quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Soma com os preços em promoção e com o cashback da loja',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'oceane',
    brand: 'Océane',
    officialUrl: 'https://www.oceane.com.br/',
    // Link da parceria como veio (Bruno, 23/11/2026): o site oficial com o parâmetro da campanha.
    offerUrl: 'https://www.oceane.com.br/?utmi_pc=emcasa',
    brandIcon: 'OC',
    brandLogo: '/images/about/partners/oceane.png',
    brandLogoAlt: 'Marca Océane',
    // O letreiro é largo: ocupa o disco grafite quase inteiro, como o da BioBio.
    bubble: { src: '/images/logos/bolinhas/oceane.png', background: '#383935', round: true },
    brandWatermark: '/images/logos/watermarks/oceane.webp',
    brandColor: '#383935',
    cartPrint: {
      src: '/images/reviews/oceane/cupom-oceane-sacola-site-cupom-14718-0312.webp',
      alt: 'Sacola do site da Océane com a Esponja Flat Blend, o Kit Presente Minis Edition e o Batom Glossy, o cupom EMCASA aplicado, subtotal de R$ 181,70, a linha Descontos de menos R$ 34,52, que junta o desconto progressivo e o cupom, e o total de R$ 147,18',
      aspectRatio: 1.6,
    },
    code: 'EMCASA',
    codeFieldLabel: 'Cupom de desconto',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Maquiagem, skincare, cabelos e bem-estar',
    hubCategory: 'beleza',
    shortDescription: 'maquiagem, skincare e cabelos da Océane, no site e no app, inclusive os produtos com preço especial',
    longDescription:
      'O cupom Océane EMCASA dá 10% OFF no site oficial e no aplicativo, para quem compra pela primeira vez e para quem já é cliente, e soma com os preços especiais: no nosso teste no app, os 10% entraram em duas peças da Océane Edition que já estavam com preço especial.',
    metaTitle: 'Cupom Océane: EMCASA 10% OFF no site e app',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Océane: EMCASA dá 10% OFF em maquiagem e skincare, no site e no app, e soma com os preços especiais. Vale para clientes novos e antigos.',
    eligibleCategories: 'Produtos do site oficial e do aplicativo da Océane, inclusive os que estão com preço especial',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping: 'Frete grátis acima de um valor mínimo que varia por estado e região, segundo a loja, contado depois dos descontos, como os brindes automáticos; aplique o cupom, informe o CEP e confira o total com frete',
    combinable: 'Soma com as promoções testadas: preços especiais do app, itens remarcados, kits Minis Edition e os 10% do desconto progressivo de Natal, na compra de 3 ou mais itens selecionados no site. Nos 15% que a loja anuncia no app para 4 itens ou mais, que não testamos com o código, confira na Sacola se o desconto continua aplicado antes de pagar',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço promocional: no site, somou com os 10% do progressivo de Natal em 3 itens; no app, com o preço especial de peças da Océane Edition' },
      { benefit: 'pix', stacks: 'sim', condition: 'O cupom vale no Pix e nas outras formas de pagamento; desconto próprio no Pix é critério da loja' },
      { benefit: 'frete', stacks: 'depende', condition: 'Mínimo varia por região e conta depois dos descontos: em SP, R$ 307,35 tinham frete grátis; com o cupom, R$ 276,62 + R$ 14,92 de frete = R$ 291,54, ainda menos' },
    ],
    paymentPerks: ['Até 6x sem juros no cartão de crédito, com parcela mínima de R$ 30, segundo a loja'],
    lastVerified: '2026-12-03',
    testedAt: '2026-12-03',
    testNote:
      'Na sacola do site, três itens do desconto progressivo de Natal (Esponja Flat Blend Rosa Claro, a R$ 41,90, Kit Presente Minis Edition Blush + Iluminador 6 g, a R$ 79,90, e Batom Glossy Rosé Pink 3,2 g, a R$ 59,90) somavam R$ 181,70 e caíram para R$ 163,53 com os 10% automáticos da promoção. Com o EMCASA, o total dos produtos ficou em R$ 147,18: R$ 34,52 a menos que a vitrine, cerca de 19%.',
    codeInstructions: [
      'Copie o código EMCASA no card acima.',
      'Acesse o site oficial da Océane pelo botão indicado, adicione os produtos à sacola e siga para a sacola de compras.',
      'Na sacola, digite o código no campo Cupom de desconto e clique em Adicionar.',
      'Confira a linha Descontos e o total antes de clicar em Continuar pagamento. No aplicativo, o cupom entra na Sacola, antes de Finalizar Compra.',
    ],
    aboutBrand:
      'A Océane é uma marca brasileira de beleza com quinze anos, vendida no site oficial, no aplicativo e nas lojas próprias: maquiagem, como as paletas e os pós da linha Océane Edition, skincare com produtos feitos na Coreia do Sul, cuidados para cabelos e acessórios de bem-estar. O cupom EMCASA é o benefício da parceria para quem acompanha o Em Casa com Cecília: 10% OFF, também sobre os preços especiais.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Océane?',
        answer:
          'O cupom da Océane (também buscada como Oceane) da nossa parceria é EMCASA, com 10% OFF no site oficial e no aplicativo, para clientes novos e antigos, somando com os preços especiais.',
      },
      {
        question: 'Quanto de desconto o cupom EMCASA dá na Océane?',
        answer:
          '10% OFF no site oficial e no aplicativo. No nosso teste de 03/12/2026 no site, três itens do desconto progressivo de Natal somavam R$ 181,70, caíram para R$ 163,53 com os 10% automáticos da promoção e para R$ 147,18 com o EMCASA, R$ 34,52 a menos que a vitrine.',
      },
      {
        question: 'O cupom Océane vale na primeira compra?',
        answer: 'Sim. O EMCASA vale na primeira compra e também para quem já comprou na Océane.',
      },
      {
        question: 'Qual cupom Océane vale para quem já é cliente?',
        answer: 'O EMCASA. Ele dá 10% no site e no aplicativo para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O EMCASA é cupom de influenciadora da Océane?',
        answer: 'Sim. EMCASA é o cupom do Em Casa com Cecília na Océane e dá 10% OFF no site oficial e no aplicativo.',
      },
      {
        question: 'O cupom Océane vale no aplicativo?',
        answer:
          'Vale. No nosso teste no aplicativo da Océane, o EMCASA entrou na Sacola e tirou 10% do pedido, inclusive dos produtos com preço especial do app.',
      },
      {
        question: 'O cupom Océane soma com produtos em promoção?',
        answer:
          'Sim. No teste de 03/12/2026 no site, o EMCASA somou com os 10% automáticos do desconto progressivo de Natal, que vale na compra de 3 ou mais itens selecionados, inclusive no kit Minis Edition: os produtos caíram de R$ 181,70 para R$ 147,18. No app, o cupom também entrou em peças da Océane Edition com preço especial. A loja anuncia 15% no aplicativo para 4 itens ou mais; essa faixa não testamos com o código, então confira na Sacola se o EMCASA continua aplicado antes de pagar.',
      },
      {
        question: 'O cupom EMCASA está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o EMCASA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Onde coloco o cupom na Océane?',
        answer:
          'Na sacola: no site, digite EMCASA no campo Cupom de desconto e clique em Adicionar, antes de Continuar pagamento; no aplicativo, o cupom entra na Sacola, antes de Finalizar Compra. O desconto aparece no resumo antes de você preencher os dados de entrega.',
      },
      {
        question: 'Tem cupom Océane na Black Friday?',
        answer:
          'Tem. O cupom Océane EMCASA dá 10% OFF no site e no aplicativo o ano todo e, nos nossos testes, entrou também nos itens da Black Month de 2026 e nos produtos com preço especial do app.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'Segundo a política de entrega da Océane, o frete grátis vale acima de um valor mínimo que varia por estado e região, e esse valor é contado depois dos descontos, assim como os brindes automáticos. No nosso teste de 03/12/2026, para o CEP 01001-000, em São Paulo, uma sacola de R$ 307,35 tinha frete grátis; com o EMCASA, os produtos caíram para R$ 276,62 e o pedido passou a cobrar R$ 14,92 de frete, num total de R$ 291,54, ainda menos que sem o cupom. Aplique o cupom, informe o CEP e confira o total com frete.',
      },
      {
        question: 'Como funciona a troca na Océane?',
        answer:
          'Pela política da loja, a devolução pode ser pedida em até 7 dias corridos depois do recebimento, e o produto com defeito, em até 30 dias, sem sinais de uso, na embalagem original e com a nota fiscal. O pedido é feito pelo e-mail info@oceane.com.br, e a troca sai como vale-compras. Pelo Código de Defesa do Consumidor, a desistência da compra online em até 7 dias dá direito a reembolso, e o prazo para reclamar de defeito é de 30 dias para produto não durável e de 90 para durável.',
      },
      {
        question: 'O que fazer se o cupom EMCASA não funcionar?',
        answer:
          'Confira se o código foi digitado inteiro, sem espaços, no campo Cupom de desconto da sacola, e se a linha Descontos apareceu no resumo. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece na sacola quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial e no app',
      note: 'Soma com os preços especiais do site e do aplicativo',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'zz-mall',
    brand: 'ZZ Mall',
    officialUrl: 'https://www.zzmall.com.br/',
    // Link da parceria como veio (Bruno, 28/11/2026): o site com os parâmetros do programa ZZInflu.
    offerUrl: 'https://zzmall.com.br/?influ=zzcecilia&utm_source=flipnet&utm_content=zzcecilia',
    brandIcon: 'ZZ',
    brandLogo: '/images/about/partners/zz-mall.png',
    brandLogoAlt: 'Marca ZZ Mall',
    bubble: { src: '/images/logos/bolinhas/zz-mall.png', background: '#000000' },
    brandWatermark: '/images/logos/watermarks/zz-mall.webp',
    brandColor: '#000000',
    cartPrint: {
      src: '/images/reviews/zz-mall/cupom-zz-mall-sacola-com-voucher.webp',
      alt: 'Sacola da ZZ Mall com o voucher ZZCUPOM43177 aplicado: sandália de R$ 199,90 por R$ 169,92, a linha Desconto Influ e o total de R$ 169,92',
      aspectRatio: 2.802,
    },
    code: 'ZZCUPOM43177',
    codeFieldLabel: 'Possui voucher?',
    discount: 'Até 15% OFF',
    discountNumber: 15,
    category: 'Sapatos, bolsas, roupas e acessórios de Arezzo, Schutz, Vans e Vicenza',
    hubCategory: 'moda',
    shortDescription: 'sapatos, bolsas e roupas de Arezzo, Schutz, Vans e Vicenza no site da ZZ Mall',
    longDescription:
      'O cupom ZZ Mall ZZCUPOM43177 dá até 15% OFF nas peças elegíveis de marcas como Arezzo, Schutz, Vans e Vicenza, para quem compra pela primeira vez e para quem já é cliente. Nem toda marca do site dá desconto pelo voucher. O código vai no campo "Possui voucher?" da sacola, e o desconto aparece em cada peça antes do pagamento. O parcelamento vai até 10x sem juros no cartão.',
    metaTitle: 'Cupom ZZ Mall: ZZCUPOM43177 até 15% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom ZZ Mall: ZZCUPOM43177 dá até 15% OFF em Arezzo, Schutz, Vans e Vicenza, para cliente novo ou antigo. O código vai no campo de voucher da sacola.',
    eligibleCategories: 'Produtos sem remarcação das marcas que dão desconto pelo voucher, segundo o programa; a lista de marcas pode variar, e a sacola mostra o desconto em cada peça',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping: 'Frete e prazo simulados na sacola pelo CEP; um mesmo pedido pode ter entregas com valores diferentes, conforme quem vende e entrega cada peça',
    combinable:
      'No teste da sacola, soma com as promoções da loja, inclusive em peça remarcada; a regra do programa fala em produtos sem remarcação, então confira o desconto em cada peça. Vale com cartão e Pix',
    stacking: [
      { benefit: 'promocoes', stacks: 'depende', condition: 'A regra do programa é desconto nos produtos sem remarcação; no teste, o código entrou também numa bolsa remarcada' },
      { benefit: 'pix', stacks: 'sim', condition: 'O cupom vale no Pix e no cartão; desconto próprio no Pix é critério da loja' },
      { benefit: 'cashback', stacks: 'depende', condition: 'Pela central da loja, o ZZPay tem taxa base de 8%, que pode variar em campanhas, sobre o valor pago depois dos vouchers e sem o frete; não testamos com o ZZCUPOM43177' },
      { benefit: 'frete', stacks: 'depende', condition: 'O frete sai na simulação da sacola, pelo CEP, à parte do cupom; um mesmo pedido pode ter entregas com valores diferentes' },
    ],
    paymentPerks: ['Até 10x sem juros no cartão de crédito, com parcela mínima de R$ 60'],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'O ZZCUPOM43177 tirou 15% de cada uma das três bolsas Arezzo da sacola, com o aviso "Voucher aplicado" e a linha Desconto Influ: a hobo de R$ 489,90 saiu por R$ 416,42, a de R$ 599,90, por R$ 509,92, e uma tiracolo remarcada, de R$ 819,90, por R$ 696,92. O degrau de 20% com duas peças, que valia na Black Friday, não apareceu mais.',
    codeInstructions: [
      'Copie o código ZZCUPOM43177 no card acima.',
      'Acesse o site da ZZ Mall pelo botão indicado, escolha o tamanho e adicione a peça à sacola.',
      'Na sacola, abra "Possui voucher?", digite o código e toque em Aplicar.',
      'Confira o aviso "Voucher aplicado" e o preço novo de cada peça antes de concluir a compra.',
    ],
    aboutBrand:
      'A ZZ Mall é a loja online que reúne as marcas do grupo da Arezzo, como Arezzo, Schutz, Anacapri, Vans e Vicenza: sapatos, bolsas, roupas e acessórios vendidos e entregues pelo site zzmall.com.br. O cupom ZZCUPOM43177 é o benefício do Em Casa com Cecília no ZZInflu, o programa de influenciadores da loja.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da ZZ Mall?',
        answer:
          'É o ZZCUPOM43177, com até 15% OFF no site da ZZ Mall, nas peças elegíveis de marcas como Arezzo, Schutz, Vans e Vicenza. O código vai no campo "Possui voucher?" da sacola.',
      },
      {
        question: 'Quanto de desconto o cupom ZZCUPOM43177 dá?',
        answer:
          'Até 15% OFF. No nosso teste mais recente, o código tirou 15% de cada peça em que entrou, também com três peças na sacola: uma bolsa de R$ 489,90 saiu por R$ 416,42. O degrau de 20% com duas peças valia na Black Friday e não apareceu mais.',
      },
      {
        question: 'O cupom ZZ Mall vale em produto em promoção?',
        answer:
          'Pela regra do programa, o código vale nos produtos sem remarcação. No nosso teste mais recente, ele entrou também numa bolsa remarcada, de R$ 819,90, que saiu por R$ 696,92. A sacola mostra o desconto em cada peça: confira antes de pagar.',
      },
      {
        question: 'O cupom ZZ Mall vale na primeira compra e para quem já é cliente?',
        answer:
          'Vale nos dois casos, com o mesmo percentual: o ZZCUPOM43177 dá o desconto para quem compra na ZZ Mall pela primeira vez e para quem já comprou.',
      },
      {
        question: 'Onde coloco o cupom na ZZ Mall?',
        answer:
          'Na sacola: abra "Possui voucher?", digite ZZCUPOM43177 e toque em Aplicar. Aparece o aviso "Voucher aplicado", e cada peça passa a mostrar o preço com o desconto.',
      },
      {
        question: 'O cupom ZZCUPOM43177 vale na Arezzo, na Schutz e na Anacapri?',
        answer:
          'Na Arezzo e na Schutz, sim: o código entrou nos nossos testes de sacola, assim como na Vans e na Vicenza. Num teste anterior, em duas peças da Anacapri e numa polo da Hering, o desconto não entrou. A ZZ Mall informa que diversas marcas parceiras dão desconto pelo voucher e que a lista pode variar: confira o preço de cada peça na sacola.',
      },
      {
        question: 'O cupom ZZCUPOM43177 está funcionando hoje?',
        answer:
          'Sim. No teste de sacola mais recente, o ZZCUPOM43177 foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'Quais são as formas de pagamento da ZZ Mall?',
        answer:
          'Cartão de crédito Visa, Mastercard, Diners, American Express, Hipercard e Elo, com parcelamento em até 10x sem juros e parcela mínima de R$ 60, e Pix à vista. O cupom vale nas duas formas.',
      },
      {
        question: 'O cupom dá frete grátis?',
        answer:
          'O cupom não dá frete grátis. O frete e o prazo saem na simulação da sacola, pelo CEP, e um mesmo pedido pode ter entregas com valores diferentes, conforme quem vende e entrega cada peça.',
      },
      {
        question: 'O cupom soma com o cashback do ZZPay?',
        answer:
          'Não testamos o ZZPay com o ZZCUPOM43177. Pela central de atendimento da loja, o cashback tem taxa base de 8%, que pode variar em campanhas, calculada sobre o valor pago depois dos vouchers e sem o frete, e vale por 90 dias. No resgate, cobre até 20% do valor total do pedido, em produtos sem remarcação das marcas participantes.',
      },
      {
        question: 'Como funciona a troca na ZZ Mall?',
        answer:
          'Pela política da loja, a devolução por desistência ou numeração é pedida em até 7 dias corridos depois da entrega, com reembolso na forma de pagamento usada ou crédito na loja. A troca direta por outro produto só vale em caso de defeito, em até 90 dias.',
      },
      {
        question: 'O que fazer se o cupom ZZCUPOM43177 não funcionar?',
        answer:
          'Confira se o código foi digitado sem espaços no campo "Possui voucher?" da sacola e se o aviso "Voucher aplicado" apareceu. Se a peça for remarcada ou de uma marca que não dá desconto pelo voucher, o desconto pode não entrar. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece na sacola quando o voucher é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site da ZZ Mall',
      note: 'Até 15% OFF em cada peça elegível da sacola',
    },
    relatedContent: [
      { url: '/reviews/cupom-zz-mall-como-usar', type: 'review', publishedAt: '2026-11-28' },
      { url: '/reviews/cupom-zz-mall-primeira-compra', type: 'review', publishedAt: '2026-11-28' },
      { url: '/reviews/cupom-arezzo-schutz-vans-zz-mall', type: 'review', publishedAt: '2026-11-28' },
      { url: '/reviews/bolsas-arezzo-schutz-zz-mall', type: 'review', publishedAt: '2026-12-01' },
      { url: '/reviews/sandalia-reveillon-arezzo-schutz-zz-mall', type: 'review', publishedAt: '2026-12-01' },
      { url: '/reviews/zz-mall-e-boa', type: 'review', publishedAt: '2026-11-28' },
      { url: '/reviews/zz-mall-reclame-aqui-nota-reputacao', type: 'review', publishedAt: '2026-11-28' },
    ],
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'arm-fitness',
    brand: 'Arm Fitness',
    officialUrl: 'https://www.armfitness.com.br/',
    // A parceria veio sem link com UTM (Bruno, 01/12/2026): o botão abre o site oficial.
    offerUrl: 'https://www.armfitness.com.br/',
    brandIcon: 'AF',
    brandLogo: '/images/about/partners/arm-fitness.png',
    brandLogoAlt: 'Marca Arm Fitness',
    // O letreiro é largo: em branco, ocupa o disco preto quase inteiro, como o da Océane.
    bubble: { src: '/images/logos/bolinhas/arm-fitness.png', background: '#111111', round: true },
    brandWatermark: '/images/logos/watermarks/arm-fitness.webp',
    brandColor: '#111111',
    cartPrint: {
      src: '/images/reviews/arm-fitness/cupom-arm-fitness-carrinho-com-cupom.webp',
      alt: 'Carrinho da Arm Fitness com o aviso Cupom aplicado com sucesso, o código EMCASARM, a linha Descontos de R$ 12,44, frete grátis e total de R$ 236,36',
      aspectRatio: 1.547,
    },
    code: 'EMCASARM',
    codeFieldLabel: 'Cupom de desconto',
    discount: '5% OFF',
    discountNumber: 5,
    category: 'Moda fitness feminina',
    hubCategory: 'moda',
    shortDescription: 'leggings, tops, shorts e conjuntos da Arm Fitness, inclusive as peças em promoção',
    longDescription:
      'O cupom Arm Fitness EMCASARM dá 5% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com as peças em promoção. No carrinho que testamos, com duas leggings e um top da Black Friday, o pedido de R$ 248,80 passou para R$ 236,36, com frete grátis.',
    metaTitle: 'Cupom Arm Fitness: EMCASARM 5% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Arm Fitness: use EMCASARM e ganhe 5% OFF em leggings, tops, shorts e conjuntos, cliente novo ou antigo, somando com as peças em promoção.',
    eligibleCategories: 'Peças do site oficial da Arm Fitness: leggings, tops, shorts, conjuntos e macaquinhos, inclusive as que estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping:
      'Frete grátis para todo o Brasil em pedidos acima de R$ 199, segundo a loja; abaixo disso, o frete sai pelo CEP no carrinho. No nosso teste, o frete grátis continuou depois do cupom, com o pedido em R$ 236,36',
    combinable: 'Soma com as promoções do site: no teste, os 5% entraram também no top que estava com preço de Black Friday. Vale no Pix e no cartão',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Os 5% entram sobre o preço promocional: no teste, o top de R$ 89 da Black Friday também ganhou o desconto' },
      { benefit: 'pix', stacks: 'sim', condition: 'O EMCASARM vale no Pix. No carrinho testado, o total no Pix era o mesmo do cartão' },
      { benefit: 'frete', stacks: 'sim', condition: 'Frete grátis acima de R$ 199 em produtos. No teste, o pedido de R$ 248,80 manteve o frete grátis depois do cupom' },
    ],
    paymentPerks: [
      'Até 10x sem juros no cartão, com parcela mínima de R$ 35, segundo a loja',
      'Pix ou cartão de crédito',
    ],
    lastVerified: '2026-12-01',
    testedAt: '2026-12-01',
    testNote:
      'Em 01/12/2026, aplicamos o EMCASARM no carrinho do site da Arm Fitness com duas Leggings Darkness preta (R$ 79,90 cada) e um Top Faixa Alça Premium Amarelo Solar, que estava a R$ 89,00 na Black Friday. O carrinho mostrou "Cupom aplicado com sucesso!", o cupom tirou R$ 12,44 (5%) do subtotal de R$ 248,80 e o total ficou em R$ 236,36, com frete grátis para o CEP de São Paulo que simulamos.',
    codeInstructions: [
      'Copie o código EMCASARM no card acima.',
      'Acesse o site oficial da Arm Fitness pelo botão indicado, escolha o tamanho, clique em "Comprar" e depois em "Finalizar compra".',
      'No carrinho, em "Resumo da compra", digite o código no campo "Cupom de desconto" e clique em "Aplicar".',
      'Confira o aviso "Cupom aplicado com sucesso!" e a linha "Descontos" antes de seguir para o pagamento.',
    ],
    aboutBrand:
      'A Arm Fitness é uma marca brasileira de moda fitness feminina, de Gaspar, em Santa Catarina (CNPJ 30.844.523/0001-85), que vende no site oficial e no aplicativo: leggings, tops, shorts, conjuntos e macaquinhos. O cupom EMCASARM é o benefício da parceria para quem acompanha o Em Casa com Cecília: dá 5% OFF e soma com as peças em promoção. A recomendação é conferir a linha "Descontos" no carrinho antes de pagar.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Arm Fitness?',
        answer:
          'O cupom da Arm Fitness (também buscada como ARM Fitness ou Armfitness) da nossa parceria é o EMCASARM, com 5% OFF no site oficial, para clientes novos e antigos, somando com as peças em promoção.',
      },
      {
        question: 'Quanto de desconto o cupom EMCASARM dá na Arm Fitness?',
        answer:
          '5% OFF no site oficial. No nosso teste, um carrinho com duas leggings e um top caiu de R$ 248,80 para R$ 236,36 (-R$ 12,44).',
      },
      {
        question: 'O cupom Arm Fitness vale na primeira compra?',
        answer: 'Sim. O EMCASARM vale na primeira compra e também para quem já comprou na Arm Fitness.',
      },
      {
        question: 'Qual cupom Arm Fitness vale para quem já é cliente?',
        answer: 'O EMCASARM. Ele dá 5% no site da Arm Fitness para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O EMCASARM é cupom de influenciadora da Arm Fitness?',
        answer:
          'Sim. É o código da Cecília, do Em Casa com Cecília, testado por nós no carrinho. Não testamos a soma com o cupom de outra pessoa; o resumo do pedido mostra qual código ficou aplicado.',
      },
      {
        question: 'O cupom Arm Fitness soma com peças em promoção?',
        answer:
          'Sim. No nosso teste, o Top Faixa Alça Premium estava a R$ 89,00 na Black Friday da loja, e o cupom tirou os 5% dele também, junto com as leggings a preço normal.',
      },
      {
        question: 'Onde coloco o cupom na Arm Fitness?',
        answer:
          'No carrinho, que abre quando você clica em "Finalizar compra" depois de escolher a peça: em "Resumo da compra", digite EMCASARM no campo "Cupom de desconto" e clique em "Aplicar". O desconto aparece na linha "Descontos" antes de você entrar na sua conta.',
      },
      {
        question: 'O cupom EMCASARM está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o EMCASARM foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'A Arm Fitness tem frete grátis?',
        answer:
          'Tem: segundo a loja, o frete é grátis para todo o Brasil em pedidos acima de R$ 199. No nosso teste, o pedido de R$ 248,80 seguiu com frete grátis depois do cupom, quando o total caiu para R$ 236,36. Abaixo de R$ 199, o frete é calculado pelo CEP no carrinho, onde também aparece o prazo.',
      },
      {
        question: 'A Arm Fitness tem desconto no Pix e parcela no cartão?',
        answer:
          'A loja aceita Pix e cartão de crédito e, segundo a política de pagamento, parcela em até 10x sem juros, com parcela mínima de R$ 35. No carrinho que testamos, o total no Pix era o mesmo do cartão; o EMCASARM vale nas duas formas de pagamento.',
      },
      {
        question: 'Como funciona a troca na Arm Fitness?',
        answer:
          'Pela política da loja, a troca ou a devolução deve ser pedida em até 7 dias depois do recebimento, pelo sistema de trocas do site ou por e-mail, com a peça nova, sem uso ou lavagem e com a etiqueta. O frete de envio da troca é pago pela loja, com código de postagem dos Correios, e o reembolso sai por estorno no cartão ou por Pix. O Item Misterioso das promoções não tem troca, salvo defeito de fabricação.',
      },
      {
        question: 'O site oficial da Arm Fitness é armfitness.com.br?',
        answer:
          'Sim. O site oficial é armfitness.com.br, e o carrinho e o pagamento ficam no mesmo endereço. É lá que o EMCASARM dá 5% OFF.',
      },
      {
        question: 'O que fazer se o cupom EMCASARM não funcionar?',
        answer:
          'Confira se o código foi digitado inteiro, sem espaços, no campo "Cupom de desconto" do carrinho, e se você clicou em "Aplicar". Se outro cupom já estiver aplicado, clique em "Remover cupom" antes. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no carrinho quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Soma com as peças em promoção',
    },
    status: 'ativo',
    featured: false,
  },
  {
    offerMode: 'discount-code',
    slug: 'cicatribem',
    brand: 'Cicatribem',
    officialUrl: 'https://cicatribem.com.br/',
    // Link da parceria como veio (Bruno, 04/12/2026): o site oficial com os parâmetros da Inbazz.
    offerUrl: 'https://cicatribem.com.br/?utm_source=inbazz&utm_medium=EMCASACOMCECILIA&utm_campaign=CAMPANHA',
    brandIcon: 'CB',
    brandLogo: '/images/about/partners/cicatribem.png',
    brandLogoAlt: 'Marca Cicatribem',
    // O letreiro é largo: em branco, ocupa o disco azul-petróleo quase inteiro, como o da Arm Fitness.
    bubble: { src: '/images/logos/bolinhas/cicatribem.png', background: '#007ca0', round: true },
    brandWatermark: '/images/logos/watermarks/cicatribem.webp',
    brandColor: '#007ca0',
    cartPrint: {
      src: '/images/reviews/cicatribem/cupom-cicatribem-checkout-33309-0412.webp',
      alt: 'Resumo do checkout da Cicatribem com o Kit Duplinha Regenerador e Esfoliante Corporal a R$ 210,44 e o Creme Clareador a R$ 143,91, o cupom EMCASACOMCECILIA aplicado nos dois, a linha 6% OFF - 2 UNIDADES de menos R$ 21,26 e o total de R$ 333,09',
      aspectRatio: 0.883,
    },
    code: 'EMCASACOMCECILIA',
    codeFieldLabel: 'Código de desconto',
    discount: '10% OFF',
    discountNumber: 10,
    category: 'Dermocosméticos para manchas, estrias e skincare',
    hubCategory: 'beleza',
    shortDescription: 'clareadores, antiestrias, séruns e kits da Cicatribem, inclusive os kits em promoção',
    longDescription:
      'O cupom Cicatribem EMCASACOMCECILIA dá 10% OFF no site oficial, para quem compra pela primeira vez e para quem já é cliente, e soma com os kits em promoção e com o desconto por quantidade. No nosso teste, o Creme Clareador de R$ 159,90 saiu por R$ 143,91.',
    metaTitle: 'Cupom Cicatribem: EMCASACOMCECILIA 10% OFF',
    metaTitleMonth: true,
    metaDescription:
      'Cupom Cicatribem: EMCASACOMCECILIA dá 10% OFF em clareadores, antiestrias e kits, cliente novo ou antigo, e soma com o desconto por quantidade.',
    eligibleCategories: 'Produtos do site oficial da Cicatribem, inclusive os kits que estão em promoção',
    validity: 'Cupom ativo enquanto a parceria estiver vigente',
    reusable: 'Pode ser usado por clientes novos e antigos',
    shipping:
      'Sem frete grátis: segundo a loja, o frete é de R$ 4,90 no Sul, no Sudeste e no Centro-Oeste acima de R$ 124,90 e de R$ 9,90 no Norte e no Nordeste acima de R$ 199, e abaixo disso sai pela cotação da transportadora. O valor conta depois do cupom; informe o CEP no checkout e confira o total',
    combinable:
      'Soma com as promoções do site, como os kits com desconto e o desconto por quantidade do carrinho: no teste, os 10% entraram no Kit Duplinha que já estava com desconto e o pedido ainda ganhou os 6% de 2 unidades. Vale no Pix e no cartão',
    stacking: [
      { benefit: 'promocoes', stacks: 'sim', condition: 'Entra sobre o preço dos kits em promoção e soma com o desconto por quantidade: no teste, o pedido de 2 itens ganhou os 10% e depois os 6% de 2 unidades' },
      { benefit: 'pix', stacks: 'sim', condition: 'O cupom vale no Pix e no cartão; a loja anuncia 5% no Pix, e o total final aparece na etapa de pagamento' },
      { benefit: 'cashback', stacks: 'depende', condition: 'A loja devolve 25% em cashback; pelo regulamento, o cupom de resgate não soma com outros cupons, e o acúmulo junto com o código não testamos' },
      { benefit: 'frete', stacks: 'depende', condition: 'Sem frete grátis: R$ 4,90 no Sul, Sudeste e Centro-Oeste acima de R$ 124,90 e R$ 9,90 no Norte e Nordeste acima de R$ 199, depois do cupom' },
    ],
    lastVerified: '2026-12-04',
    testedAt: '2026-12-04',
    testNote:
      'Na gaveta do carrinho do site, o EMCASACOMCECILIA tirou R$ 15,99 do Creme Clareador para Rosto, Corpo e Área Íntima, que saiu de R$ 159,90 por R$ 143,91. Com o Kit Duplinha Regenerador e Esfoliante Corporal, que estava a R$ 233,82 em vez de R$ 259,80, o cupom tirou mais R$ 23,38, e o desconto por quantidade de 6% em 2 unidades entrou depois: o pedido de R$ 393,72 ficou em R$ 333,09 no checkout, R$ 60,63 a menos.',
    codeInstructions: [
      'Copie o código EMCASACOMCECILIA no card acima.',
      'Acesse o site oficial da Cicatribem pelo botão indicado e clique em "Comprar agora" no produto. Se aparecer uma oferta extra, você pode recusar em "Não quero, seguir sem".',
      'Na gaveta "Seu carrinho", digite o código no campo "Código de desconto" e clique em "Aplicar".',
      'Confira a linha "Desconto" e o total antes de clicar em "Finalizar compra". O código segue aplicado no checkout.',
    ],
    aboutBrand:
      'A Cicatribem é uma marca brasileira de dermocosméticos vendida no site oficial (FACCO E F Comércio de Cosméticos e Suplemento e Serviços, CNPJ 39.420.373/0001-57, segundo os termos da loja): clareadores para manchas no rosto, no corpo e na área íntima, cremes e esfoliantes para estrias, gel redutor, séruns faciais, protetor solar mineral e kits de rotina. O cupom EMCASACOMCECILIA é o benefício da parceria para quem acompanha o Em Casa com Cecília: 10% OFF, também nos kits em promoção.',
    faqs: [
      {
        question: 'Qual é o cupom de desconto da Cicatribem?',
        answer:
          'O cupom da Cicatribem da nossa parceria é o EMCASACOMCECILIA, com 10% OFF no site oficial, para clientes novos e antigos, somando com os kits em promoção e com o desconto por quantidade.',
      },
      {
        question: 'Quanto de desconto o cupom EMCASACOMCECILIA dá na Cicatribem?',
        answer:
          '10% OFF no site oficial. No nosso teste, o Creme Clareador para Rosto, Corpo e Área Íntima caiu de R$ 159,90 para R$ 143,91 (-R$ 15,99).',
      },
      {
        question: 'O cupom Cicatribem vale na primeira compra?',
        answer: 'Sim. O EMCASACOMCECILIA vale na primeira compra e também para quem já comprou na Cicatribem.',
      },
      {
        question: 'Qual cupom Cicatribem vale para quem já é cliente?',
        answer: 'O EMCASACOMCECILIA. Ele dá 10% no site da Cicatribem para quem compra pela primeira vez e para quem já comprou.',
      },
      {
        question: 'O EMCASACOMCECILIA é cupom de influenciadora da Cicatribem?',
        answer:
          'Sim. É o código da Cecília, do Em Casa com Cecília, testado por nós no carrinho. Não testamos a soma com o cupom de outra pessoa; o resumo do pedido mostra qual código ficou aplicado.',
      },
      {
        question: 'O cupom Cicatribem soma com o desconto por quantidade?',
        answer:
          'Sim. No nosso teste, com o Creme Clareador e o Kit Duplinha Regenerador e Esfoliante Corporal, o EMCASACOMCECILIA tirou 10% de cada item, e o desconto de 6% por 2 unidades entrou sobre o valor já com o cupom: o pedido de R$ 393,72 ficou em R$ 333,09. O carrinho mostra a faixa seguinte do desconto por quantidade; confira o total antes de pagar.',
      },
      {
        question: 'O cupom Cicatribem vale nos kits em promoção?',
        answer:
          'Vale. No nosso teste, o Kit Duplinha Regenerador e Esfoliante Corporal estava a R$ 233,82 em vez de R$ 259,80, e o EMCASACOMCECILIA tirou mais 10%: o kit saiu por R$ 210,44.',
      },
      {
        question: 'Onde coloco o cupom na Cicatribem?',
        answer:
          'Na gaveta "Seu carrinho", que abre quando você clica em "Comprar agora": digite EMCASACOMCECILIA no campo "Código de desconto" e clique em "Aplicar". O desconto aparece em cada produto e na linha "Desconto", e o código segue aplicado no checkout, antes de você preencher os dados de entrega.',
      },
      {
        question: 'O cupom EMCASACOMCECILIA está funcionando hoje?',
        answer:
          'Sim. No teste de carrinho mais recente, o EMCASACOMCECILIA foi aceito. A data e os valores do teste estão em "Como testamos o cupom", nesta página.',
      },
      {
        question: 'O cupom dá frete grátis na Cicatribem?',
        answer:
          'Não, e a loja também não tem frete grátis. Pelas condições de frete da Cicatribem, a entrega custa R$ 4,90 no Sul, no Sudeste e no Centro-Oeste em compras acima de R$ 124,90 e R$ 9,90 no Norte e no Nordeste acima de R$ 199; abaixo disso, o frete sai pela cotação da transportadora. O valor considerado é o total dos produtos depois dos descontos, então um pedido perto do mínimo pode passar para a cotação com o cupom. Informe o CEP no checkout e confira o total.',
      },
      {
        question: 'A Cicatribem tem desconto no Pix e parcela no cartão?',
        answer:
          'Segundo a página de formas de pagamento da loja, o Pix tem 5% de desconto, e o cartão de crédito parcela em até 12x, conforme o valor do pedido, com juros a partir de 2x. A loja também aceita Apple Pay e Google Pay. O EMCASACOMCECILIA vale no Pix e no cartão.',
      },
      {
        question: 'O cupom Cicatribem soma com o cashback?',
        answer:
          'Pelo regulamento da loja, cada compra gera 25% do valor dos produtos em cashback, que chega como um cupom pelo WhatsApp, vale por 60 dias e pede um pedido de pelo menos 4 vezes o valor do cashback. Esse cupom de resgate não é cumulativo com outros cupons, salvo indicação em contrário, então o EMCASACOMCECILIA e o cashback não entram juntos na mesma compra. Não testamos se uma compra com o EMCASACOMCECILIA acumula o cashback.',
      },
      {
        question: 'Como funciona a troca na Cicatribem?',
        answer:
          'Pela política da loja, a troca ou a desistência pode ser pedida em até 7 dias corridos depois do recebimento, com reembolso em até 10 dias úteis ou troca por outro produto em estoque. O produto com defeito que não foi causado pelo uso é trocado pelo contato com a equipe, com o número e a data do pedido. Pelo Código de Defesa do Consumidor, o fornecedor tem até 30 dias para resolver o defeito.',
      },
      {
        question: 'O site oficial da Cicatribem é cicatribem.com.br?',
        answer:
          'Sim. O site oficial é cicatribem.com.br, e o carrinho e o checkout ficam no mesmo endereço. É lá que o EMCASACOMCECILIA dá 10% OFF; a própria loja avisa que os preços e as condições valem para as compras feitas no site oficial.',
      },
      {
        question: 'O que fazer se o cupom EMCASACOMCECILIA não funcionar?',
        answer:
          'Confira se o código foi digitado inteiro, sem espaços, no campo "Código de desconto" do carrinho, e se você clicou em "Aplicar". Se outro código já estiver aplicado, remova-o antes. Se ainda assim não funcionar, avise pelo contato do site para revisarmos a informação.',
      },
      {
        question: 'Comprar com o cupom apoia o Em Casa com Cecília?',
        answer:
          'Sim, a compra pode gerar comissão para o Em Casa com Cecília, sem custo extra para você. O desconto aparece no carrinho quando o cupom é aceito.',
      },
    ],
    monthlyHighlight: {
      scope: 'no site oficial',
      note: 'Soma com os kits em promoção e com o desconto por quantidade',
    },
    status: 'ativo',
    featured: false,
  },
];

export const COUPONS: Coupon[] = STORE_COUPONS.map(withMercadoLivreCouponsFaq);

export function getActiveCoupons(): Coupon[] {
  return COUPONS.filter((coupon) => coupon.status === 'ativo');
}

export function getCouponBySlug(slug: string): Coupon | undefined {
  return COUPONS.find((coupon) => coupon.slug === slug && coupon.status === 'ativo');
}

// O tipo do código que um artigo mostra quando ele é o da loja em /cupons: o de recompensa da
// loja (YesStyle), o de indicação (SHEIN) ou nenhum, que é cupom comum. Outro código, ou outra
// loja, também não tem tipo.
export function getStoreCodeKind(store: Coupon | undefined, code: string | undefined): CouponCodeKind | undefined {
  if (!store || !code) return undefined;
  if (store.offerMode === 'discount-code') return store.code === code ? store.codeKind : undefined;
  return store.referral?.code === code ? 'referral' : undefined;
}

export function getOtherActiveCoupons(currentSlug: string): Coupon[] {
  return getActiveCoupons().filter((coupon) => coupon.slug !== currentSlug);
}

export function getAllActiveCouponSlugs(): string[] {
  return getActiveCoupons().map((coupon) => coupon.slug);
}

const HUB_CARD_ORDER = { destaque: 0, auto: 1, reduzido: 2 } as const;

export function getCouponHubSections() {
  const activeCoupons = getActiveCoupons();

  return {
    featured: activeCoupons.filter((coupon) => coupon.featured),
    categories: COUPON_HUB_CATEGORIES.map((category) => ({
      ...category,
      coupons: activeCoupons
        .filter((coupon) => coupon.hubCategory === category.id)
        .sort((a, b) => HUB_CARD_ORDER[a.hubCard ?? 'auto'] - HUB_CARD_ORDER[b.hubCard ?? 'auto']),
    })).filter((category) => category.coupons.length > 0),
  };
}
