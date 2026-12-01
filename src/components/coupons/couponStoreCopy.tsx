import type { ReactNode } from 'react';
import { inStore, ofStore, theStore, type StoreName } from '@/lib/storeNames';
import type { StackingBenefit, StackingRow, StoreVideoPlatform } from '@/lib/couponsData';
import type { Locale } from '@/lib/i18n/locales';
import { SECTION_LABELS } from '@/lib/i18n/sectionLabels';
import { couponCopyLabels } from '@/components/review/couponCopyLocale';

type TierLimit = { discount: string; minPurchase: string };

// O que a página de loja escreve em volta dos dados da marca. Descrição, regras, FAQ e passos
// próprios da marca vêm de couponsData (ou da tradução do cupom, fora do PT).
export type CouponStoreCopy = {
  // Idioma passado ao toLocaleDateString.
  dateLocale: string;
  // Formato das datas curtas; sem ele, vale o numérico do idioma.
  shortDate?: Intl.DateTimeFormatOptions;
  breadcrumbLabel: string;
  homeLabel: string;
  couponsLabel: string;
  otherLanguagesLabel: string;
  offerType: { code: string; link: string };
  offerTypePlural: { code: string; link: string };
  heroTitle: (offerType: string, brand: string) => string;
  heroCode: (code: string) => string;
  cutoutLabel: {
    code: (offerType: string, brand: string) => string;
    link: (offerType: string, brand: string) => string;
  };
  copyAndGo: string;
  codeCopied: string;
  copyOnly: string;
  copy: string;
  copied: string;
  copyCodeAria: (code: string) => string;
  copiedStatus: (code: string) => string;
  copiedAndOpenedStatus: (code: string) => string;
  tiersSummary: (count: number, first: TierLimit, last: TierLimit) => string;
  chooseMyTier: string;
  chooseTier: string;
  goToStore: string;
  viewOffer: string;
  noCodeToCopy: string;
  seeReferralCode: string;
  verifiedOn: (date: string) => string;
  pageUpdatedOn: (date: string) => string;
  // Lojas com testNote: a seção "Como testamos" conta o último teste no carrinho, com a data dele.
  testTitle: string;
  testedBy: (date: string) => string;
  // Fim da seção, só em português (a /sobre não tem tradução): o link do método.
  testFooter?: { methodLabel: string; methodHref: string };
  // "O que acumula com o cupom" (#o-que-acumula): a tabela vem do `stacking` da loja, no idioma da página.
  stacking: {
    title: string;
    caption: (brand: string) => string;
    headers: { benefit: string; stacks: string; condition: string };
    benefits: Record<StackingBenefit, string>;
    answers: Record<StackingRow['stacks'], string>;
    // A frase de "Regras sem letra miúda" que leva à tabela.
    rulesPointer: string;
  };
  // "Vantagens além do cupom" (#vantagens), só em português: pagamento e frete, a partir do `paymentPerks` da loja.
  perks?: { title: string; groups: { payment: string; shipping: string } };
  // O print do carrinho no fim de "Como usar": é exemplo, não o teste do mês.
  cartPrint: { caption: string; stepsLabel: string };
  // "Vídeos" (#videos): cada vídeo abre na rede em que foi publicado, em nova aba.
  videos: { title: string; platforms: Record<StoreVideoPlatform, string>; watchOn: (platform: string) => string; newTab: string };
  // "Por que o cupom não funcionou?" (#nao-funcionou), só em português: três causas e o canal de aviso no /contato.
  failed?: {
    title: string;
    field: (fieldLabel: string) => string;
    eligible: (eligibleCategories: string) => string;
    otherBenefit: string;
    stackingLinkLabel: string;
    reportPrompt: string;
    reportLabel: string;
    reportHref: string;
  };
  highlight: {
    code: (offer: { offerType: string; brand: string; code: string; discount: string; scope: string; monthYear: string }) => string;
    link: (offer: { brand: string; discount: string; scope: string; monthYear: string }) => string;
    note: (note: string) => string;
  };
  tiersTitle: (brand: string) => string;
  tiersIntro: string;
  tiersCaption: (brand: string) => string;
  tiersHeaders: { discount: string; code: string };
  tiersMinPurchase: (minPurchase: string) => string;
  rulesTitle: string;
  rules: { eligible: string; combinable: string; validity: string; reusable: string; shipping: string };
  referralVerified: (date: string) => string;
  howToTitle: { code: (offerType: string, code: string) => string; link: (store: StoreName) => string };
  instructions: {
    code: (offer: { code: string; brand: string; discount: string }) => string[];
    link: (store: StoreName) => string[];
  };
  defaultCodeField: string;
  codeFieldNote: (field: ReactNode) => ReactNode;
  defaultLinkNote: string;
  // "Links por produto" da loja de link com productLinks.
  productLinks: { title: (brand: string) => string; cta: (name: string) => string };
  aboutTitle: (store: StoreName) => string;
  relatedTitle: string;
  relatedType: { review: string; post: string };
  faqTitle: { code: (offerTypePlural: string, brand: string) => string; link: (offerTypePlural: string, store: StoreName) => string };
  historyTitle: (brand: string) => string;
  historyIntro: (code: ReactNode) => ReactNode;
  otherCouponsTitle: string;
  transparencyTitle: string;
  transparency: { code: (offerType: string, code: ReactNode) => ReactNode; link: string };
  // Nome da oferta no JSON-LD.
  offerName: {
    code: (offer: { discount: string; brand: string; offerType: string; code: string }) => string;
    link: (discount: string, store: StoreName) => string;
  };
};

// "Produtos do site…" vira "produtos do site…" no meio da frase; sigla ou nome próprio no começo fica como está.
function lowerFirst(text: string) {
  return /^[A-ZÀ-Ú][a-zà-ú]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

// O francês pede espaço antes de : ; ? e %, e ele não pode quebrar a linha.
const NBSP = '\u00a0';

export const COUPON_STORE_COPY: Record<Locale, CouponStoreCopy> = {
  pt: {
    dateLocale: 'pt-BR',
    breadcrumbLabel: 'Você está em',
    homeLabel: 'Início',
    couponsLabel: SECTION_LABELS.pt.couponsLabel,
    otherLanguagesLabel: 'Outros idiomas',
    offerType: { code: 'cupom', link: 'oferta' },
    offerTypePlural: { code: 'cupons', link: 'ofertas' },
    heroTitle: (offerType, brand) => `${capitalize(offerType)} ${brand}:`,
    heroCode: (code) => `com ${code}`,
    cutoutLabel: {
      code: (offerType, brand) => `Código do ${offerType} ${brand}`,
      link: (offerType, brand) => `Como acessar a ${offerType} ${brand}`,
    },
    copyAndGo: couponCopyLabels.pt.copyAndGo,
    codeCopied: 'Código copiado',
    copyOnly: couponCopyLabels.pt.copyOnly,
    copy: 'Copiar',
    copied: 'Copiado',
    copyCodeAria: (code) => `Copiar o código ${code}`,
    copiedStatus: (code) => `Código ${code} copiado.`,
    copiedAndOpenedStatus: (code) => `Código ${code} copiado. A loja abriu em outra aba.`,
    tiersSummary: (count, first, last) =>
      `${count} códigos: de ${first.discount} em compras a partir de ${first.minPurchase} até ${last.discount} a partir de ${last.minPurchase}.`,
    chooseMyTier: 'Escolher minha faixa',
    chooseTier: 'Escolher faixa',
    goToStore: 'Ir para a loja',
    viewOffer: 'Ver oferta',
    noCodeToCopy: 'Sem cupom para copiar: a oferta abre pelo link da Cecília.',
    seeReferralCode: 'Ver o código de indicação',
    verifiedOn: (date) => `Conferido em ${date}`,
    pageUpdatedOn: (date) => `Página atualizada em ${date}`,
    testTitle: 'Como testamos o cupom',
    testedBy: (date) => `Testado pela equipe do Em Casa com Cecília em ${date}.`,
    testFooter: {
      methodLabel: 'Veja como testamos e escolhemos',
      methodHref: '/sobre#titulo-como-testamos',
    },
    stacking: {
      title: 'O que acumula com o cupom',
      caption: (brand) => `O que acumula com o cupom ${brand}`,
      headers: { benefit: 'Benefício', stacks: 'Acumula?', condition: 'Condição' },
      benefits: {
        promocoes: 'Promoções',
        assinatura: 'Assinatura',
        retirada: 'Retirada na loja',
        pix: 'Pix',
        cashback: 'Cashback',
        'outro-cupom': 'Outro cupom',
        frete: 'Frete grátis',
      },
      answers: { sim: 'Sim', nao: 'Não', depende: 'Depende' },
      rulesPointer: 'Veja o que acumula com o cupom',
    },
    perks: {
      title: 'Vantagens além do cupom',
      groups: { payment: 'Pagamento', shipping: 'Frete e retirada' },
    },
    cartPrint: {
      // Sem o nome da loja: "da DAMIE" e "do Magalu" pediriam o artigo por loja.
      caption: 'Exemplo do código aplicado no carrinho. Os valores mudam conforme o pedido.',
      stepsLabel: 'Veja o passo a passo com imagens',
    },
    videos: {
      title: 'Vídeos',
      platforms: { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook' },
      watchOn: (platform) => `Assistir no ${platform}`,
      newTab: 'abre em nova aba',
    },
    failed: {
      title: 'Por que o cupom não funcionou?',
      // O rótulo padrão já diz "campo de cupom/desconto"; o da loja é o texto do campo, entre aspas.
      field: (fieldLabel) =>
        `O código vai no ${fieldLabel.startsWith('campo ') ? fieldLabel : `campo "${fieldLabel}"`}, no carrinho ou no checkout, sem espaços antes ou depois.`,
      eligible: (eligibleCategories) => `O item precisa entrar na regra do cupom: ${lowerFirst(eligibleCategories)}.`,
      otherBenefit: 'Outro cupom ou uma campanha que não soma pode já estar aplicado ao pedido.',
      stackingLinkLabel: 'Veja o que acumula com o cupom',
      reportPrompt: 'Ainda assim não funcionou?',
      reportLabel: 'Avise a gente',
      reportHref: '/contato',
    },
    highlight: {
      code: ({ offerType, brand, code, discount, scope, monthYear }) =>
        `${capitalize(offerType)} ${brand} atualizado: ${code} — ${discount} ${scope} (${monthYear}).`,
      link: ({ brand, discount, scope, monthYear }) => `Atualização da oferta ${brand}: ${discount} ${scope} (${monthYear}).`,
      note: (note) => `${note}. Confirme as condições e o valor final antes de finalizar.`,
    },
    tiersTitle: (brand) => `Faixas de desconto do ${brand}`,
    tiersIntro:
      'Escolha o código conforme o valor total do seu carrinho — quanto maior a faixa alcançada, maior o desconto em reais. Clique no código para copiá-lo.',
    tiersCaption: (brand) => `Faixas de cupom ${brand}: desconto, compra mínima e código`,
    tiersHeaders: { discount: 'Desconto', code: 'Código' },
    tiersMinPurchase: (minPurchase) => `a partir de ${minPurchase}`,
    rulesTitle: 'Regras sem letra miúda',
    rules: {
      eligible: 'Vale para',
      combinable: 'Junta com outras promoções?',
      validity: 'Validade',
      reusable: 'Mais de um uso',
      shipping: 'Frete',
    },
    referralVerified: (date) => `Verificado em ${date}.`,
    howToTitle: {
      code: (offerType, code) => `Como usar o ${offerType} ${code}`,
      link: (store) => `Como acessar a oferta ${ofStore(store)}`,
    },
    instructions: {
      code: ({ code, brand, discount }) => [
        `Copie o código ${code} no card acima.`,
        `Acesse a loja ${brand} pelo botão indicado.`,
        'Adicione os produtos desejados ao carrinho.',
        'Cole o código no campo de cupom/desconto antes de finalizar.',
        `Confira se o desconto de ${discount.replace(/^Até /, 'até ')} apareceu no resumo do pedido.`,
      ],
      link: (store) => [
        `Acesse a oferta ${ofStore(store)} pelo botão indicado.`,
        'Confira os produtos e condições disponíveis na página da loja.',
        'Verifique o valor final antes de concluir a compra.',
      ],
    },
    defaultCodeField: 'campo de cupom/desconto',
    codeFieldNote: (field) => <>Campo correto: {field}. Confirme sempre o resumo do pedido antes de pagar.</>,
    defaultLinkNote:
      'Esta oferta é acessada pelo link indicado e não exige código para copiar. Confirme as condições na loja antes de pagar.',
    productLinks: { title: (brand) => `Links da ${brand} por produto`, cta: (name) => `Ver ${name}` },
    aboutTitle: (store) => `Sobre ${theStore(store)}`,
    relatedTitle: 'Leia antes de comprar',
    relatedType: { review: 'Review', post: 'Post' },
    faqTitle: {
      code: (offerTypePlural, brand) => `Perguntas frequentes sobre ${offerTypePlural} ${brand}`,
      link: (offerTypePlural, store) => `Perguntas frequentes sobre ${offerTypePlural} ${ofStore(store)}`,
    },
    historyTitle: (brand) => `Histórico de cupons da ${brand}`,
    historyIntro: (code) => <>Cupons anteriores já usados nessa parceria. O cupom ativo atual é {code}.</>,
    otherCouponsTitle: 'Outros cupons',
    transparencyTitle: 'Transparência',
    transparency: {
      code: (offerType, code) => (
        <>
          Esta página pode conter links de afiliado. Quando você compra usando o {offerType} {code} ou acessa a loja pelo
          link indicado, o Em Casa com Cecília pode receber comissão da marca, sem custo extra para você.
        </>
      ),
      link: 'Esta página contém um link de afiliado. Quando você acessa a oferta e compra pelo link indicado, o Em Casa com Cecília pode receber comissão da marca, sem custo extra para você.',
    },
    offerName: {
      code: ({ discount, brand, offerType, code }) => `${discount} na ${brand} com ${offerType} ${code}`,
      link: (discount, store) => `${discount} ${inStore(store)} pelo link indicado`,
    },
  },
  en: {
    dateLocale: 'en-US',
    // 9/1/2026 é 9 de janeiro para quem lê inglês fora dos EUA; com o mês escrito não há dúvida.
    shortDate: { month: 'short', day: 'numeric', year: 'numeric' },
    breadcrumbLabel: 'You are here',
    homeLabel: 'Em Casa com Cecília',
    couponsLabel: SECTION_LABELS.en.couponsLabel,
    otherLanguagesLabel: 'Other languages',
    offerType: { code: 'coupon', link: 'offer' },
    offerTypePlural: { code: 'coupons', link: 'offers' },
    heroTitle: (offerType, brand) => `${brand} ${offerType}:`,
    heroCode: (code) => `with ${code}`,
    cutoutLabel: {
      code: (offerType, brand) => `${brand} ${offerType} code`,
      link: (offerType, brand) => `How to get the ${brand} ${offerType}`,
    },
    copyAndGo: couponCopyLabels.en.copyAndGo,
    codeCopied: 'Code copied',
    copyOnly: couponCopyLabels.en.copyOnly,
    copy: 'Copy',
    copied: 'Copied',
    copyCodeAria: (code) => `Copy the code ${code}`,
    copiedStatus: (code) => `Code ${code} copied.`,
    copiedAndOpenedStatus: (code) => `Code ${code} copied. The store opened in a new tab.`,
    tiersSummary: (count, first, last) =>
      `${count} codes: from ${first.discount} on orders from ${first.minPurchase} up to ${last.discount} on orders from ${last.minPurchase}.`,
    chooseMyTier: 'Choose my tier',
    chooseTier: 'Choose tier',
    goToStore: 'Go to the store',
    viewOffer: 'See offer',
    noCodeToCopy: "No coupon to copy: the offer opens through Cecília's link.",
    seeReferralCode: 'See the referral code',
    verifiedOn: (date) => `Checked on ${date}`,
    pageUpdatedOn: (date) => `Page updated on ${date}`,
    testTitle: 'How we tested the coupon',
    testedBy: (date) => `Tested by the Em Casa com Cecília team on ${date}.`,
    stacking: {
      title: 'What stacks with the coupon',
      caption: (brand) => `What stacks with the ${brand} coupon`,
      headers: { benefit: 'Benefit', stacks: 'Stacks?', condition: 'Condition' },
      benefits: {
        promocoes: 'Promotions',
        assinatura: 'Subscription',
        retirada: 'In-store pickup',
        pix: 'Pix',
        cashback: 'Cashback',
        'outro-cupom': 'Another coupon',
        frete: 'Free shipping',
      },
      answers: { sim: 'Yes', nao: 'No', depende: 'It depends' },
      rulesPointer: 'See what stacks with the coupon',
    },
    cartPrint: { caption: 'Example of the code applied in the cart. Values change depending on the order.', stepsLabel: 'See the step-by-step with images' },
    videos: {
      title: 'Videos',
      platforms: { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook' },
      watchOn: (platform) => `Watch on ${platform}`,
      newTab: 'opens in a new tab',
    },
    highlight: {
      code: ({ offerType, brand, code, discount, scope, monthYear }) =>
        `Updated ${brand} ${offerType}: ${code} — ${discount} ${scope} (${monthYear}).`,
      link: ({ brand, discount, scope, monthYear }) => `${brand} offer update: ${discount} ${scope} (${monthYear}).`,
      note: (note) => `${note}. Check the conditions and the final price before checking out.`,
    },
    tiersTitle: (brand) => `${brand} discount tiers`,
    tiersIntro:
      'Pick the code that matches your cart total — the higher the tier you reach, the bigger the discount. Tap a code to copy it.',
    tiersCaption: (brand) => `${brand} coupon tiers: discount, minimum purchase and code`,
    tiersHeaders: { discount: 'Discount', code: 'Code' },
    tiersMinPurchase: (minPurchase) => `from ${minPurchase}`,
    rulesTitle: 'Rules without the fine print',
    rules: {
      eligible: 'Valid for',
      combinable: 'Stacks with other promotions?',
      validity: 'Validity',
      reusable: 'More than one use',
      shipping: 'Shipping',
    },
    referralVerified: (date) => `Checked on ${date}.`,
    howToTitle: {
      code: (offerType, code) => `How to use the ${offerType} ${code}`,
      link: ({ brand }) => `How to get the ${brand} offer`,
    },
    instructions: {
      code: ({ code, brand, discount }) => [
        `Copy the code ${code} from the card above.`,
        `Open the ${brand} store with the button provided.`,
        'Add the products you want to your cart.',
        'Paste the code into the coupon/discount field before checking out.',
        `Check that the ${discount} discount shows up in the order summary.`,
      ],
      link: ({ brand }) => [
        `Open the ${brand} offer with the button provided.`,
        'Check the products and conditions on the store page.',
        'Check the final price before completing your purchase.',
      ],
    },
    defaultCodeField: 'coupon/discount code field',
    codeFieldNote: (field) => <>Right field: {field}. Always check the order summary before paying.</>,
    defaultLinkNote:
      'This offer opens through the link provided and needs no code. Check the conditions in the store before paying.',
    productLinks: { title: (brand) => `${brand} links by product`, cta: (name) => `See ${name}` },
    aboutTitle: ({ brand }) => `About ${brand}`,
    relatedTitle: 'Read before you buy',
    relatedType: { review: 'Review', post: 'Post' },
    faqTitle: {
      code: (offerTypePlural, brand) => `Frequently asked questions about ${brand} ${offerTypePlural}`,
      link: (offerTypePlural, { brand }) => `Frequently asked questions about ${brand} ${offerTypePlural}`,
    },
    historyTitle: (brand) => `${brand} coupon history`,
    historyIntro: (code) => <>Previous coupons used in this partnership. The current active coupon is {code}.</>,
    otherCouponsTitle: 'Other coupons',
    transparencyTitle: 'Transparency',
    transparency: {
      code: (offerType, code) => (
        <>
          This page may contain affiliate links. When you buy using the {offerType} {code} or open the store through the
          link provided, Em Casa com Cecília may earn a commission from the brand, at no extra cost to you.
        </>
      ),
      link: 'This page contains an affiliate link. When you open the offer and buy through the link provided, Em Casa com Cecília may earn a commission from the brand, at no extra cost to you.',
    },
    offerName: {
      code: ({ discount, brand, offerType, code }) => `${discount} at ${brand} with ${offerType} ${code}`,
      link: (discount, { brand }) => `${discount} at ${brand} through the link provided`,
    },
  },
  es: {
    dateLocale: 'es-ES',
    breadcrumbLabel: 'Estás en',
    homeLabel: 'Em Casa com Cecília',
    couponsLabel: SECTION_LABELS.es.couponsLabel,
    otherLanguagesLabel: 'Otros idiomas',
    offerType: { code: 'cupón', link: 'oferta' },
    offerTypePlural: { code: 'cupones', link: 'ofertas' },
    heroTitle: (offerType, brand) => `${capitalize(offerType)} ${brand}:`,
    heroCode: (code) => `con ${code}`,
    cutoutLabel: {
      code: (offerType, brand) => `Código del ${offerType} ${brand}`,
      link: (offerType, brand) => `Cómo acceder a la ${offerType} ${brand}`,
    },
    copyAndGo: couponCopyLabels.es.copyAndGo,
    codeCopied: 'Código copiado',
    copyOnly: couponCopyLabels.es.copyOnly,
    copy: 'Copiar',
    copied: 'Copiado',
    copyCodeAria: (code) => `Copiar el código ${code}`,
    copiedStatus: (code) => `Código ${code} copiado.`,
    copiedAndOpenedStatus: (code) => `Código ${code} copiado. La tienda se abrió en otra pestaña.`,
    tiersSummary: (count, first, last) =>
      `${count} códigos: desde ${first.discount} en compras a partir de ${first.minPurchase} hasta ${last.discount} a partir de ${last.minPurchase}.`,
    chooseMyTier: 'Elegir mi tramo',
    chooseTier: 'Elegir tramo',
    goToStore: 'Ir a la tienda',
    viewOffer: 'Ver oferta',
    noCodeToCopy: 'Sin cupón que copiar: la oferta se abre con el enlace de Cecília.',
    seeReferralCode: 'Ver el código de referido',
    verifiedOn: (date) => `Comprobado el ${date}`,
    pageUpdatedOn: (date) => `Página actualizada el ${date}`,
    testTitle: 'Cómo probamos el cupón',
    testedBy: (date) => `Probado por el equipo de Em Casa com Cecília el ${date}.`,
    stacking: {
      title: 'Qué se acumula con el cupón',
      caption: (brand) => `Qué se acumula con el cupón ${brand}`,
      headers: { benefit: 'Beneficio', stacks: '¿Se acumula?', condition: 'Condición' },
      benefits: {
        promocoes: 'Promociones',
        assinatura: 'Suscripción',
        retirada: 'Recogida en tienda',
        pix: 'Pix',
        cashback: 'Cashback',
        'outro-cupom': 'Otro cupón',
        frete: 'Envío gratis',
      },
      answers: { sim: 'Sí', nao: 'No', depende: 'Depende' },
      rulesPointer: 'Mira qué se acumula con el cupón',
    },
    cartPrint: { caption: 'Ejemplo del código aplicado en el carrito. Los valores cambian según el pedido.', stepsLabel: 'Mira el paso a paso con imágenes' },
    videos: {
      title: 'Vídeos',
      platforms: { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook' },
      watchOn: (platform) => `Ver en ${platform}`,
      newTab: 'se abre en una pestaña nueva',
    },
    highlight: {
      code: ({ offerType, brand, code, discount, scope, monthYear }) =>
        `${capitalize(offerType)} ${brand} actualizado: ${code} — ${discount} ${scope} (${monthYear}).`,
      link: ({ brand, discount, scope, monthYear }) => `Actualización de la oferta ${brand}: ${discount} ${scope} (${monthYear}).`,
      note: (note) => `${note}. Comprueba las condiciones y el precio final antes de pagar.`,
    },
    tiersTitle: (brand) => `Tramos de descuento de ${brand}`,
    tiersIntro:
      'Elige el código según el total de tu carrito: cuanto más alto sea el tramo que alcances, mayor será el descuento. Toca un código para copiarlo.',
    tiersCaption: (brand) => `Tramos de cupón ${brand}: descuento, compra mínima y código`,
    tiersHeaders: { discount: 'Descuento', code: 'Código' },
    tiersMinPurchase: (minPurchase) => `a partir de ${minPurchase}`,
    rulesTitle: 'Reglas sin letra pequeña',
    rules: {
      eligible: 'Válido para',
      combinable: '¿Se combina con otras promociones?',
      validity: 'Validez',
      reusable: 'Más de un uso',
      shipping: 'Envío',
    },
    referralVerified: (date) => `Comprobado el ${date}.`,
    howToTitle: {
      code: (offerType, code) => `Cómo usar el ${offerType} ${code}`,
      link: ({ brand }) => `Cómo acceder a la oferta de ${brand}`,
    },
    instructions: {
      code: ({ code, brand, discount }) => [
        `Copia el código ${code} de la tarjeta de arriba.`,
        `Entra en la tienda ${brand} con el botón indicado.`,
        'Añade al carrito los productos que quieras.',
        'Pega el código en el campo de cupón/descuento antes de pagar.',
        `Comprueba que el descuento de ${discount} aparece en el resumen del pedido.`,
      ],
      link: ({ brand }) => [
        `Entra en la oferta de ${brand} con el botón indicado.`,
        'Revisa los productos y las condiciones en la página de la tienda.',
        'Comprueba el precio final antes de completar la compra.',
      ],
    },
    defaultCodeField: 'campo de cupón/descuento',
    codeFieldNote: (field) => <>Campo correcto: {field}. Revisa siempre el resumen del pedido antes de pagar.</>,
    defaultLinkNote:
      'Esta oferta se abre con el enlace indicado y no necesita código. Comprueba las condiciones en la tienda antes de pagar.',
    productLinks: { title: (brand) => `Enlaces de ${brand} por producto`, cta: (name) => `Ver ${name}` },
    aboutTitle: ({ brand }) => `Sobre ${brand}`,
    relatedTitle: 'Lee antes de comprar',
    relatedType: { review: 'Reseña', post: 'Post' },
    faqTitle: {
      code: (offerTypePlural, brand) => `Preguntas frecuentes sobre ${offerTypePlural} ${brand}`,
      link: (offerTypePlural, { brand }) => `Preguntas frecuentes sobre ${offerTypePlural} de ${brand}`,
    },
    historyTitle: (brand) => `Historial de cupones de ${brand}`,
    historyIntro: (code) => <>Cupones anteriores de esta colaboración. El cupón activo ahora es {code}.</>,
    otherCouponsTitle: 'Otros cupones',
    transparencyTitle: 'Transparencia',
    transparency: {
      code: (offerType, code) => (
        <>
          Esta página puede contener enlaces de afiliado. Cuando compras con el {offerType} {code} o entras en la tienda con
          el enlace indicado, Em Casa com Cecília puede recibir una comisión de la marca, sin coste adicional para ti.
        </>
      ),
      link: 'Esta página contiene un enlace de afiliado. Cuando entras en la oferta y compras con el enlace indicado, Em Casa com Cecília puede recibir una comisión de la marca, sin coste adicional para ti.',
    },
    offerName: {
      code: ({ discount, brand, offerType, code }) => `${discount} en ${brand} con ${offerType} ${code}`,
      link: (discount, { brand }) => `${discount} en ${brand} con el enlace indicado`,
    },
  },
  fr: {
    dateLocale: 'fr-FR',
    breadcrumbLabel: 'Vous êtes ici',
    homeLabel: 'Em Casa com Cecília',
    couponsLabel: SECTION_LABELS.fr.couponsLabel,
    otherLanguagesLabel: 'Autres langues',
    offerType: { code: 'code promo', link: 'offre' },
    offerTypePlural: { code: 'codes promo', link: 'offres' },
    heroTitle: (offerType, brand) => `${capitalize(offerType)} ${brand}${NBSP}:`,
    heroCode: (code) => `avec ${code}`,
    cutoutLabel: {
      code: (offerType, brand) => `${capitalize(offerType)} ${brand}`,
      link: (offerType, brand) => `Comment accéder à l'${offerType} ${brand}`,
    },
    copyAndGo: couponCopyLabels.fr.copyAndGo,
    codeCopied: 'Code copié',
    copyOnly: couponCopyLabels.fr.copyOnly,
    copy: 'Copier',
    copied: 'Copié',
    copyCodeAria: (code) => `Copier le code ${code}`,
    copiedStatus: (code) => `Code ${code} copié.`,
    copiedAndOpenedStatus: (code) => `Code ${code} copié. La boutique s'est ouverte dans un nouvel onglet.`,
    tiersSummary: (count, first, last) =>
      `${count} codes${NBSP}: de ${first.discount} dès ${first.minPurchase} d'achat jusqu'à ${last.discount} dès ${last.minPurchase}.`,
    chooseMyTier: 'Choisir mon palier',
    chooseTier: 'Choisir un palier',
    goToStore: 'Aller sur la boutique',
    viewOffer: "Voir l'offre",
    noCodeToCopy: `Pas de code à copier${NBSP}: l'offre s'ouvre via le lien de Cecília.`,
    seeReferralCode: 'Voir le code de parrainage',
    verifiedOn: (date) => `Vérifié le ${date}`,
    pageUpdatedOn: (date) => `Page mise à jour le ${date}`,
    testTitle: 'Comment nous avons testé le code promo',
    testedBy: (date) => `Testé par l'équipe d'Em Casa com Cecília le ${date}.`,
    stacking: {
      title: 'Ce qui se cumule avec le code promo',
      caption: (brand) => `Ce qui se cumule avec le code promo ${brand}`,
      headers: { benefit: 'Avantage', stacks: 'Cumulable ?', condition: 'Condition' },
      benefits: {
        promocoes: 'Promotions',
        assinatura: 'Abonnement',
        retirada: 'Retrait en magasin',
        pix: 'Pix',
        cashback: 'Cashback',
        'outro-cupom': 'Autre code promo',
        frete: 'Livraison gratuite',
      },
      answers: { sim: 'Oui', nao: 'Non', depende: 'Ça dépend' },
      rulesPointer: 'Voir ce qui se cumule avec le code promo',
    },
    cartPrint: { caption: 'Exemple du code appliqué dans le panier. Les montants changent selon la commande.', stepsLabel: 'Voir le pas à pas en images' },
    videos: {
      title: 'Vidéos',
      platforms: { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook' },
      watchOn: (platform) => `Regarder sur ${platform}`,
      newTab: 's’ouvre dans un nouvel onglet',
    },
    highlight: {
      code: ({ offerType, brand, code, discount, scope, monthYear }) =>
        `${capitalize(offerType)} ${brand} mis à jour${NBSP}: ${code} — ${discount} ${scope} (${monthYear}).`,
      link: ({ brand, discount, scope, monthYear }) => `Mise à jour de l'offre ${brand}${NBSP}: ${discount} ${scope} (${monthYear}).`,
      note: (note) => `${note}. Vérifiez les conditions et le prix final avant de valider.`,
    },
    tiersTitle: (brand) => `Paliers de réduction ${brand}`,
    tiersIntro: `Choisissez le code selon le total de votre panier${NBSP}: plus le palier atteint est élevé, plus la réduction est grande. Touchez un code pour le copier.`,
    tiersCaption: (brand) => `Paliers de code promo ${brand}${NBSP}: réduction, achat minimum et code`,
    tiersHeaders: { discount: 'Réduction', code: 'Code' },
    tiersMinPurchase: (minPurchase) => `dès ${minPurchase}`,
    rulesTitle: 'Les règles, sans petits caractères',
    rules: {
      eligible: 'Valable pour',
      combinable: `Cumulable avec d'autres promotions${NBSP}?`,
      validity: 'Validité',
      reusable: 'Plusieurs utilisations',
      shipping: 'Livraison',
    },
    referralVerified: (date) => `Vérifié le ${date}.`,
    howToTitle: {
      code: (offerType, code) => `Comment utiliser le ${offerType} ${code}`,
      link: ({ brand }) => `Comment accéder à l'offre ${brand}`,
    },
    instructions: {
      code: ({ code, brand, discount }) => [
        `Copiez le code ${code} dans la carte ci-dessus.`,
        `Ouvrez la boutique ${brand} avec le bouton indiqué.`,
        'Ajoutez les produits souhaités au panier.',
        'Collez le code dans le champ code promo/réduction avant de valider.',
        `Vérifiez que la réduction de ${discount} apparaît dans le récapitulatif de la commande.`,
      ],
      link: ({ brand }) => [
        `Ouvrez l'offre ${brand} avec le bouton indiqué.`,
        'Consultez les produits et les conditions sur la page de la boutique.',
        "Vérifiez le prix final avant de finaliser l'achat.",
      ],
    },
    defaultCodeField: 'champ code promo/réduction',
    codeFieldNote: (field) => (
      <>
        Bon champ{NBSP}: {field}. Vérifiez toujours le récapitulatif de la commande avant de payer.
      </>
    ),
    defaultLinkNote:
      "Cette offre s'ouvre via le lien indiqué et ne demande aucun code. Vérifiez les conditions sur la boutique avant de payer.",
    productLinks: { title: (brand) => `Liens ${brand} par produit`, cta: (name) => `Voir ${name}` },
    aboutTitle: ({ brand }) => `À propos de ${brand}`,
    relatedTitle: "À lire avant d'acheter",
    relatedType: { review: 'Avis', post: 'Article' },
    faqTitle: {
      code: (offerTypePlural, brand) => `Questions fréquentes sur les ${offerTypePlural} ${brand}`,
      link: (offerTypePlural, { brand }) => `Questions fréquentes sur les ${offerTypePlural} ${brand}`,
    },
    historyTitle: (brand) => `Historique des codes promo ${brand}`,
    historyIntro: (code) => <>Codes promo déjà utilisés dans ce partenariat. Le code actif actuel est {code}.</>,
    otherCouponsTitle: 'Autres codes promo',
    transparencyTitle: 'Transparence',
    transparency: {
      code: (offerType, code) => (
        <>
          Cette page peut contenir des liens affiliés. Quand vous achetez avec le {offerType} {code} ou ouvrez la boutique via
          le lien indiqué, Em Casa com Cecília peut recevoir une commission de la marque, sans surcoût pour vous.
        </>
      ),
      link: "Cette page contient un lien affilié. Quand vous ouvrez l'offre et achetez via le lien indiqué, Em Casa com Cecília peut recevoir une commission de la marque, sans surcoût pour vous.",
    },
    offerName: {
      code: ({ discount, brand, offerType, code }) => `${discount} chez ${brand} avec le ${offerType} ${code}`,
      link: (discount, { brand }) => `${discount} chez ${brand} via le lien indiqué`,
    },
  },
  de: {
    dateLocale: 'de-DE',
    breadcrumbLabel: 'Du bist hier',
    homeLabel: 'Em Casa com Cecília',
    couponsLabel: SECTION_LABELS.de.couponsLabel,
    otherLanguagesLabel: 'Andere Sprachen',
    offerType: { code: 'Gutschein', link: 'Angebot' },
    offerTypePlural: { code: 'Gutscheine', link: 'Angebote' },
    heroTitle: (offerType, brand) => `${brand}-${offerType}:`,
    heroCode: (code) => `mit ${code}`,
    cutoutLabel: {
      code: (offerType, brand) => `Code für den ${brand}-${offerType}`,
      link: (offerType, brand) => `So nutzt du das ${brand}-${offerType}`,
    },
    copyAndGo: couponCopyLabels.de.copyAndGo,
    codeCopied: 'Code kopiert',
    copyOnly: couponCopyLabels.de.copyOnly,
    copy: 'Kopieren',
    copied: 'Kopiert',
    copyCodeAria: (code) => `Code ${code} kopieren`,
    copiedStatus: (code) => `Code ${code} kopiert.`,
    copiedAndOpenedStatus: (code) => `Code ${code} kopiert. Der Shop wurde in einem neuen Tab geöffnet.`,
    tiersSummary: (count, first, last) =>
      `${count} Codes: von ${first.discount} ab ${first.minPurchase} Einkaufswert bis ${last.discount} ab ${last.minPurchase}.`,
    chooseMyTier: 'Meine Stufe wählen',
    chooseTier: 'Stufe wählen',
    goToStore: 'Zum Shop',
    viewOffer: 'Angebot ansehen',
    noCodeToCopy: 'Kein Code zum Kopieren: Das Angebot öffnet sich über Cecílias Link.',
    seeReferralCode: 'Empfehlungscode ansehen',
    verifiedOn: (date) => `Geprüft am ${date}`,
    pageUpdatedOn: (date) => `Seite aktualisiert am ${date}`,
    testTitle: 'So haben wir den Gutschein getestet',
    testedBy: (date) => `Getestet vom Team von Em Casa com Cecília am ${date}.`,
    stacking: {
      title: 'Was sich mit dem Gutschein kombinieren lässt',
      caption: (brand) => `Was sich mit dem ${brand}-Gutschein kombinieren lässt`,
      headers: { benefit: 'Vorteil', stacks: 'Kombinierbar?', condition: 'Bedingung' },
      benefits: {
        promocoes: 'Aktionen',
        assinatura: 'Abo',
        retirada: 'Abholung im Geschäft',
        pix: 'Pix',
        cashback: 'Cashback',
        'outro-cupom': 'Weiterer Gutschein',
        frete: 'Kostenloser Versand',
      },
      answers: { sim: 'Ja', nao: 'Nein', depende: 'Kommt darauf an' },
      rulesPointer: 'Sieh dir an, was sich mit dem Gutschein kombinieren lässt',
    },
    cartPrint: { caption: 'Beispiel für den im Warenkorb eingelösten Code. Die Beträge ändern sich je nach Bestellung.', stepsLabel: 'Die Schritt-für-Schritt-Anleitung mit Bildern ansehen' },
    videos: {
      title: 'Videos',
      platforms: { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook' },
      watchOn: (platform) => `Auf ${platform} ansehen`,
      newTab: 'öffnet in neuem Tab',
    },
    highlight: {
      code: ({ offerType, brand, code, discount, scope, monthYear }) =>
        `${brand}-${offerType} aktualisiert: ${code} — ${discount} ${scope} (${monthYear}).`,
      link: ({ brand, discount, scope, monthYear }) => `Update zum ${brand}-Angebot: ${discount} ${scope} (${monthYear}).`,
      note: (note) => `${note}. Prüfe die Bedingungen und den Endpreis, bevor du bestellst.`,
    },
    tiersTitle: (brand) => `${brand}-Rabattstufen`,
    tiersIntro:
      'Wähle den Code passend zu deinem Warenkorbwert – je höher die erreichte Stufe, desto größer der Rabatt. Tippe auf einen Code, um ihn zu kopieren.',
    tiersCaption: (brand) => `${brand}-Gutscheinstufen: Rabatt, Mindestbestellwert und Code`,
    tiersHeaders: { discount: 'Rabatt', code: 'Code' },
    tiersMinPurchase: (minPurchase) => `ab ${minPurchase}`,
    rulesTitle: 'Regeln ohne Kleingedrucktes',
    rules: {
      eligible: 'Gilt für',
      combinable: 'Mit anderen Aktionen kombinierbar?',
      validity: 'Gültigkeit',
      reusable: 'Mehrfach nutzbar',
      shipping: 'Versand',
    },
    referralVerified: (date) => `Geprüft am ${date}.`,
    howToTitle: {
      code: (offerType, code) => `So nutzt du den ${offerType} ${code}`,
      link: ({ brand }) => `So nutzt du das ${brand}-Angebot`,
    },
    instructions: {
      code: ({ code, brand, discount }) => [
        `Kopiere den Code ${code} aus der Karte oben.`,
        `Öffne den ${brand}-Shop über den angegebenen Button.`,
        'Lege die gewünschten Produkte in den Warenkorb.',
        'Füge den Code vor dem Bezahlen in das Gutschein-/Rabattfeld ein.',
        `Prüfe, ob der Rabatt von ${discount} in der Bestellübersicht erscheint.`,
      ],
      link: ({ brand }) => [
        `Öffne das ${brand}-Angebot über den angegebenen Button.`,
        'Sieh dir Produkte und Bedingungen auf der Shopseite an.',
        'Prüfe den Endpreis, bevor du den Kauf abschließt.',
      ],
    },
    defaultCodeField: 'Gutschein-/Rabattfeld',
    codeFieldNote: (field) => <>Richtiges Feld: {field}. Prüfe vor dem Bezahlen immer die Bestellübersicht.</>,
    defaultLinkNote:
      'Dieses Angebot öffnet sich über den angegebenen Link und braucht keinen Code. Prüfe die Bedingungen im Shop, bevor du bezahlst.',
    productLinks: { title: (brand) => `${brand}-Links nach Produkt`, cta: (name) => `${name} ansehen` },
    aboutTitle: ({ brand }) => `Über ${brand}`,
    relatedTitle: 'Vor dem Kauf lesen',
    relatedType: { review: 'Test', post: 'Beitrag' },
    // "zu" verlangt den Dativ ("zu SHEIN-Angeboten"); mit Doppelpunkt bleibt der Plural im Nominativ.
    faqTitle: {
      code: (offerTypePlural, brand) => `${brand}-${offerTypePlural}: häufige Fragen`,
      link: (offerTypePlural, { brand }) => `${brand}-${offerTypePlural}: häufige Fragen`,
    },
    historyTitle: (brand) => `Bisherige ${brand}-Gutscheine`,
    historyIntro: (code) => <>Frühere Gutscheine aus dieser Partnerschaft. Der aktuell gültige Gutschein ist {code}.</>,
    otherCouponsTitle: 'Weitere Gutscheine',
    transparencyTitle: 'Transparenz',
    transparency: {
      code: (offerType, code) => (
        <>
          Diese Seite kann Affiliate-Links enthalten. Wenn du mit dem {offerType} {code} einkaufst oder den Shop über den
          angegebenen Link öffnest, kann Em Casa com Cecília eine Provision von der Marke erhalten – ohne Mehrkosten für dich.
        </>
      ),
      link: 'Diese Seite enthält einen Affiliate-Link. Wenn du das Angebot über den angegebenen Link öffnest und dort einkaufst, kann Em Casa com Cecília eine Provision von der Marke erhalten – ohne Mehrkosten für dich.',
    },
    offerName: {
      code: ({ discount, brand, offerType, code }) => `${discount} bei ${brand} mit ${offerType} ${code}`,
      link: (discount, { brand }) => `${discount} bei ${brand} über den angegebenen Link`,
    },
  },
  it: {
    dateLocale: 'it-IT',
    breadcrumbLabel: 'Sei qui',
    homeLabel: 'Em Casa com Cecília',
    couponsLabel: SECTION_LABELS.it.couponsLabel,
    otherLanguagesLabel: 'Altre lingue',
    offerType: { code: 'coupon', link: 'offerta' },
    offerTypePlural: { code: 'coupon', link: 'offerte' },
    heroTitle: (offerType, brand) => `${capitalize(offerType)} ${brand}:`,
    heroCode: (code) => `con ${code}`,
    cutoutLabel: {
      code: (offerType, brand) => `Codice del ${offerType} ${brand}`,
      link: (offerType, brand) => `Come accedere all'${offerType} ${brand}`,
    },
    copyAndGo: couponCopyLabels.it.copyAndGo,
    codeCopied: 'Codice copiato',
    copyOnly: couponCopyLabels.it.copyOnly,
    copy: 'Copia',
    copied: 'Copiato',
    copyCodeAria: (code) => `Copia il codice ${code}`,
    copiedStatus: (code) => `Codice ${code} copiato.`,
    copiedAndOpenedStatus: (code) => `Codice ${code} copiato. Il negozio si è aperto in un'altra scheda.`,
    tiersSummary: (count, first, last) =>
      `${count} codici: da ${first.discount} per acquisti da ${first.minPurchase} fino a ${last.discount} da ${last.minPurchase}.`,
    chooseMyTier: 'Scegli la mia fascia',
    chooseTier: 'Scegli la fascia',
    goToStore: 'Vai al negozio',
    viewOffer: "Vedi l'offerta",
    noCodeToCopy: "Nessun coupon da copiare: l'offerta si apre con il link di Cecília.",
    seeReferralCode: 'Vedi il codice invito',
    verifiedOn: (date) => `Verificato il ${date}`,
    pageUpdatedOn: (date) => `Pagina aggiornata il ${date}`,
    testTitle: 'Come abbiamo testato il coupon',
    testedBy: (date) => `Testato dal team di Em Casa com Cecília il ${date}.`,
    stacking: {
      title: 'Cosa si cumula con il coupon',
      caption: (brand) => `Cosa si cumula con il coupon ${brand}`,
      headers: { benefit: 'Vantaggio', stacks: 'Si cumula?', condition: 'Condizione' },
      benefits: {
        promocoes: 'Promozioni',
        assinatura: 'Abbonamento',
        retirada: 'Ritiro in negozio',
        pix: 'Pix',
        cashback: 'Cashback',
        'outro-cupom': 'Un altro coupon',
        frete: 'Spedizione gratuita',
      },
      answers: { sim: 'Sì', nao: 'No', depende: 'Dipende' },
      rulesPointer: 'Scopri cosa si cumula con il coupon',
    },
    cartPrint: { caption: 'Esempio del codice applicato nel carrello. Gli importi cambiano in base all’ordine.', stepsLabel: 'Guarda il passo passo con le immagini' },
    videos: {
      title: 'Video',
      platforms: { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook' },
      watchOn: (platform) => `Guarda su ${platform}`,
      newTab: 'si apre in una nuova scheda',
    },
    highlight: {
      code: ({ offerType, brand, code, discount, scope, monthYear }) =>
        `${capitalize(offerType)} ${brand} aggiornato: ${code} — ${discount} ${scope} (${monthYear}).`,
      link: ({ brand, discount, scope, monthYear }) => `Aggiornamento dell'offerta ${brand}: ${discount} ${scope} (${monthYear}).`,
      note: (note) => `${note}. Controlla le condizioni e il prezzo finale prima di concludere.`,
    },
    tiersTitle: (brand) => `Fasce di sconto ${brand}`,
    tiersIntro:
      'Scegli il codice in base al totale del carrello: più alta è la fascia raggiunta, maggiore è lo sconto. Tocca un codice per copiarlo.',
    tiersCaption: (brand) => `Fasce coupon ${brand}: sconto, acquisto minimo e codice`,
    tiersHeaders: { discount: 'Sconto', code: 'Codice' },
    tiersMinPurchase: (minPurchase) => `da ${minPurchase}`,
    rulesTitle: 'Regole senza clausole nascoste',
    rules: {
      eligible: 'Valido per',
      combinable: 'Cumulabile con altre promozioni?',
      validity: 'Validità',
      reusable: 'Più di un utilizzo',
      shipping: 'Spedizione',
    },
    referralVerified: (date) => `Verificato il ${date}.`,
    howToTitle: {
      code: (offerType, code) => `Come usare il ${offerType} ${code}`,
      link: ({ brand }) => `Come accedere all'offerta ${brand}`,
    },
    instructions: {
      code: ({ code, brand, discount }) => [
        `Copia il codice ${code} dalla scheda qui sopra.`,
        `Apri il negozio ${brand} con il pulsante indicato.`,
        'Aggiungi al carrello i prodotti che vuoi.',
        'Incolla il codice nel campo coupon/sconto prima di concludere.',
        `Controlla che lo sconto di ${discount} compaia nel riepilogo dell'ordine.`,
      ],
      link: ({ brand }) => [
        `Apri l'offerta ${brand} con il pulsante indicato.`,
        'Controlla i prodotti e le condizioni nella pagina del negozio.',
        "Verifica il prezzo finale prima di completare l'acquisto.",
      ],
    },
    defaultCodeField: 'campo coupon/sconto',
    codeFieldNote: (field) => <>Campo giusto: {field}. Controlla sempre il riepilogo dell&apos;ordine prima di pagare.</>,
    defaultLinkNote:
      'Questa offerta si apre con il link indicato e non richiede codici. Controlla le condizioni nel negozio prima di pagare.',
    productLinks: { title: (brand) => `Link di ${brand} per prodotto`, cta: (name) => `Vedi ${name}` },
    aboutTitle: ({ brand }) => `Informazioni su ${brand}`,
    relatedTitle: 'Da leggere prima di comprare',
    relatedType: { review: 'Recensione', post: 'Articolo' },
    faqTitle: {
      code: (offerTypePlural, brand) => `Domande frequenti sui ${offerTypePlural} ${brand}`,
      link: (offerTypePlural, { brand }) => `Domande frequenti sulle ${offerTypePlural} ${brand}`,
    },
    historyTitle: (brand) => `Storico dei coupon ${brand}`,
    historyIntro: (code) => <>Coupon già usati in questa collaborazione. Il coupon attivo adesso è {code}.</>,
    otherCouponsTitle: 'Altri coupon',
    transparencyTitle: 'Trasparenza',
    transparency: {
      code: (offerType, code) => (
        <>
          Questa pagina può contenere link di affiliazione. Quando acquisti con il {offerType} {code} o apri il negozio dal
          link indicato, Em Casa com Cecília può ricevere una commissione dal marchio, senza costi aggiuntivi per te.
        </>
      ),
      link: "Questa pagina contiene un link di affiliazione. Quando apri l'offerta e acquisti dal link indicato, Em Casa com Cecília può ricevere una commissione dal marchio, senza costi aggiuntivi per te.",
    },
    offerName: {
      code: ({ discount, brand, offerType, code }) => `${discount} su ${brand} con il ${offerType} ${code}`,
      link: (discount, { brand }) => `${discount} su ${brand} con il link indicato`,
    },
  },
  ko: {
    dateLocale: 'ko-KR',
    breadcrumbLabel: '현재 위치',
    homeLabel: 'Em Casa com Cecília',
    couponsLabel: SECTION_LABELS.ko.couponsLabel,
    otherLanguagesLabel: '다른 언어',
    offerType: { code: '쿠폰', link: '혜택' },
    offerTypePlural: { code: '쿠폰', link: '혜택' },
    heroTitle: (offerType, brand) => `${brand} ${offerType}:`,
    heroCode: (code) => `코드 ${code}`,
    cutoutLabel: {
      code: (offerType, brand) => `${brand} ${offerType} 코드`,
      link: (offerType, brand) => `${brand} ${offerType} 이용 방법`,
    },
    copyAndGo: couponCopyLabels.ko.copyAndGo,
    codeCopied: '코드 복사 완료',
    copyOnly: couponCopyLabels.ko.copyOnly,
    copy: '복사',
    copied: '복사 완료',
    copyCodeAria: (code) => `코드 ${code} 복사`,
    copiedStatus: (code) => `코드 ${code} 복사 완료.`,
    copiedAndOpenedStatus: (code) => `코드 ${code} 복사 완료. 스토어가 새 탭에서 열렸습니다.`,
    tiersSummary: (count, first, last) =>
      `코드 ${count}개: ${first.minPurchase} 이상 구매 시 ${first.discount}부터 ${last.minPurchase} 이상 구매 시 ${last.discount}까지.`,
    chooseMyTier: '내 구간 선택',
    chooseTier: '구간 선택',
    goToStore: '스토어로 이동',
    viewOffer: '혜택 보기',
    noCodeToCopy: '복사할 쿠폰이 없습니다. Cecília의 링크로 혜택이 열립니다.',
    seeReferralCode: '추천 코드 보기',
    verifiedOn: (date) => `${date} 확인`,
    pageUpdatedOn: (date) => `페이지 업데이트 ${date}`,
    testTitle: '쿠폰 테스트 방법',
    testedBy: (date) => `Em Casa com Cecília 팀이 ${date}에 테스트했습니다.`,
    stacking: {
      title: '쿠폰과 함께 쓸 수 있는 혜택',
      caption: (brand) => `${brand} 쿠폰과 함께 쓸 수 있는 혜택`,
      headers: { benefit: '혜택', stacks: '중복 적용', condition: '조건' },
      benefits: {
        promocoes: '프로모션',
        assinatura: '정기 구독',
        retirada: '매장 수령',
        pix: 'Pix',
        cashback: '캐시백',
        'outro-cupom': '다른 쿠폰',
        frete: '무료 배송',
      },
      answers: { sim: '가능', nao: '불가', depende: '경우에 따라 다름' },
      rulesPointer: '쿠폰과 함께 쓸 수 있는 혜택 보기',
    },
    cartPrint: { caption: '장바구니에 코드를 적용한 예시입니다. 금액은 주문에 따라 달라집니다.', stepsLabel: '이미지와 함께 단계별 방법 보기' },
    videos: {
      title: '동영상',
      platforms: { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook' },
      watchOn: (platform) => `${platform}에서 보기`,
      newTab: '새 탭에서 열림',
    },
    highlight: {
      code: ({ offerType, brand, code, discount, scope, monthYear }) =>
        `${brand} ${offerType} 업데이트: ${code} — ${discount} ${scope} (${monthYear}).`,
      link: ({ brand, discount, scope, monthYear }) => `${brand} 혜택 업데이트: ${discount} ${scope} (${monthYear}).`,
      note: (note) => `${note}. 결제 전에 조건과 최종 금액을 확인하세요.`,
    },
    tiersTitle: (brand) => `${brand} 할인 구간`,
    tiersIntro: '장바구니 총액에 맞는 코드를 고르세요. 높은 구간일수록 할인도 커집니다. 코드를 누르면 복사됩니다.',
    tiersCaption: (brand) => `${brand} 쿠폰 구간: 할인, 최소 구매 금액, 코드`,
    tiersHeaders: { discount: '할인', code: '코드' },
    tiersMinPurchase: (minPurchase) => `${minPurchase} 이상`,
    rulesTitle: '숨은 조건 없는 이용 규칙',
    rules: {
      eligible: '적용 대상',
      combinable: '다른 프로모션과 중복 적용되나요?',
      validity: '유효기간',
      reusable: '여러 번 사용',
      shipping: '배송비',
    },
    referralVerified: (date) => `${date} 확인.`,
    howToTitle: {
      code: (offerType, code) => `${offerType} ${code} 사용 방법`,
      link: ({ brand }) => `${brand} 혜택 이용 방법`,
    },
    instructions: {
      code: ({ code, brand, discount }) => [
        `위 카드에서 ${code} 코드를 복사하세요.`,
        `안내된 버튼으로 ${brand} 스토어에 접속하세요.`,
        '원하는 상품을 장바구니에 담으세요.',
        '결제 전에 쿠폰/할인 코드 입력란에 코드를 붙여넣으세요.',
        `주문 요약에 ${discount} 할인이 적용되었는지 확인하세요.`,
      ],
      link: ({ brand }) => [
        `안내된 버튼으로 ${brand} 혜택 페이지를 여세요.`,
        '스토어 페이지에서 상품과 조건을 확인하세요.',
        '구매를 완료하기 전에 최종 금액을 확인하세요.',
      ],
    },
    defaultCodeField: '쿠폰/할인 코드 입력란',
    codeFieldNote: (field) => <>입력란: {field}. 결제 전에 항상 주문 요약을 확인하세요.</>,
    defaultLinkNote: '이 혜택은 안내된 링크로 열리며 코드가 필요하지 않습니다. 결제 전에 스토어에서 조건을 확인하세요.',
    productLinks: { title: (brand) => `제품별 ${brand} 링크`, cta: (name) => `${name} 보기` },
    aboutTitle: ({ brand }) => `${brand} 소개`,
    relatedTitle: '구매 전에 읽어 보세요',
    relatedType: { review: '리뷰', post: '포스트' },
    faqTitle: {
      code: (offerTypePlural, brand) => `${brand} ${offerTypePlural} 자주 묻는 질문`,
      link: (offerTypePlural, { brand }) => `${brand} ${offerTypePlural} 자주 묻는 질문`,
    },
    historyTitle: (brand) => `${brand} 쿠폰 이력`,
    historyIntro: (code) => <>이 파트너십에서 사용된 이전 쿠폰입니다. 현재 사용 가능한 쿠폰은 {code}입니다.</>,
    otherCouponsTitle: '다른 쿠폰',
    transparencyTitle: '투명성 안내',
    transparency: {
      code: (offerType, code) => (
        <>
          이 페이지에는 제휴 링크가 포함될 수 있습니다. {offerType} {code} 사용 또는 안내된 링크를 통한 구매 시 Em Casa com
          Cecília가 브랜드로부터 수수료를 받을 수 있으며, 추가 비용은 없습니다.
        </>
      ),
      link: '이 페이지에는 제휴 링크가 포함되어 있습니다. 안내된 링크로 혜택에 접속해 구매하면 Em Casa com Cecília가 브랜드로부터 수수료를 받을 수 있으며, 추가 비용은 없습니다.',
    },
    offerName: {
      code: ({ discount, brand, offerType, code }) => `${brand} ${offerType} ${code}: ${discount}`,
      link: (discount, { brand }) => `${brand}: ${discount} (안내된 링크)`,
    },
  },
  ja: {
    dateLocale: 'ja-JP',
    breadcrumbLabel: '現在位置',
    homeLabel: 'Em Casa com Cecília',
    couponsLabel: SECTION_LABELS.ja.couponsLabel,
    otherLanguagesLabel: 'ほかの言語',
    offerType: { code: 'クーポン', link: 'オファー' },
    offerTypePlural: { code: 'クーポン', link: 'オファー' },
    heroTitle: (offerType, brand) => `${brand} の${offerType}：`,
    heroCode: (code) => `コード ${code}`,
    cutoutLabel: {
      code: (offerType, brand) => `${brand} の${offerType}コード`,
      link: (offerType, brand) => `${brand} の${offerType}の使い方`,
    },
    copyAndGo: couponCopyLabels.ja.copyAndGo,
    codeCopied: 'コードをコピーしました',
    copyOnly: couponCopyLabels.ja.copyOnly,
    copy: 'コピー',
    copied: 'コピー済み',
    copyCodeAria: (code) => `コード ${code} をコピー`,
    copiedStatus: (code) => `コード ${code} をコピーしました。`,
    copiedAndOpenedStatus: (code) => `コード ${code} をコピーしました。ストアが新しいタブで開きました。`,
    tiersSummary: (count, first, last) =>
      `コード${count}種類：${first.minPurchase}以上で${first.discount}から、${last.minPurchase}以上で${last.discount}まで。`,
    chooseMyTier: '自分の金額帯を選ぶ',
    chooseTier: '金額帯を選ぶ',
    goToStore: 'ストアへ',
    viewOffer: 'オファーを見る',
    noCodeToCopy: 'コピーするクーポンはありません。Cecília のリンクからオファーが開きます。',
    seeReferralCode: '紹介コードを見る',
    verifiedOn: (date) => `${date}に確認`,
    pageUpdatedOn: (date) => `ページ更新日 ${date}`,
    testTitle: 'クーポンのテスト方法',
    testedBy: (date) => `Em Casa com Cecília チームが${date}にテストしました。`,
    stacking: {
      title: 'クーポンと併用できるもの',
      caption: (brand) => `${brand}のクーポンと併用できるもの`,
      headers: { benefit: '特典', stacks: '併用', condition: '条件' },
      benefits: {
        promocoes: 'プロモーション',
        assinatura: '定期購入',
        retirada: '店舗受け取り',
        pix: 'Pix',
        cashback: 'キャッシュバック',
        'outro-cupom': 'ほかのクーポン',
        frete: '送料無料',
      },
      answers: { sim: '可', nao: '不可', depende: '場合による' },
      rulesPointer: 'クーポンと併用できるものを見る',
    },
    cartPrint: { caption: 'カートでコードを適用した例です。金額は注文内容によって変わります。', stepsLabel: '画像つきの手順を見る' },
    videos: {
      title: '動画',
      platforms: { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook' },
      watchOn: (platform) => `${platform}で見る`,
      newTab: '新しいタブで開きます',
    },
    highlight: {
      code: ({ offerType, brand, code, discount, scope, monthYear }) =>
        `${brand} の${offerType}を更新：${code} — ${discount} ${scope}（${monthYear}）。`,
      link: ({ brand, discount, scope, monthYear }) => `${brand} のオファーを更新：${discount} ${scope}（${monthYear}）。`,
      note: (note) => `${note}。お支払い前に条件と最終金額をご確認ください。`,
    },
    tiersTitle: (brand) => `${brand} の割引金額帯`,
    tiersIntro:
      'カートの合計金額に合ったコードを選んでください。到達した金額帯が高いほど割引も大きくなります。コードをタップするとコピーできます。',
    tiersCaption: (brand) => `${brand} のクーポン金額帯：割引、最低購入金額、コード`,
    tiersHeaders: { discount: '割引', code: 'コード' },
    tiersMinPurchase: (minPurchase) => `${minPurchase}以上`,
    rulesTitle: '細かい字のない利用条件',
    rules: {
      eligible: '対象',
      combinable: 'ほかのキャンペーンと併用できる？',
      validity: '有効期限',
      reusable: '複数回の利用',
      shipping: '送料',
    },
    referralVerified: (date) => `${date}に確認。`,
    howToTitle: {
      code: (offerType, code) => `${offerType} ${code} の使い方`,
      link: ({ brand }) => `${brand} のオファーの使い方`,
    },
    instructions: {
      code: ({ code, brand, discount }) => [
        `上のカードからコード ${code} をコピーします。`,
        `案内のボタンから ${brand} のストアを開きます。`,
        '欲しい商品をカートに入れます。',
        'お支払い前に、クーポン／割引コードの入力欄にコードを貼り付けます。',
        `注文内容の確認画面に ${discount} の割引が反映されているか確認します。`,
      ],
      link: ({ brand }) => [
        `案内のボタンから ${brand} のオファーを開きます。`,
        'ストアのページで商品と条件を確認します。',
        '購入を確定する前に最終金額を確認します。',
      ],
    },
    defaultCodeField: 'クーポン／割引コードの入力欄',
    codeFieldNote: (field) => <>入力欄：{field}。お支払い前に必ず注文内容をご確認ください。</>,
    defaultLinkNote: 'このオファーは案内のリンクから開き、コードは不要です。お支払い前にストアで条件をご確認ください。',
    productLinks: { title: (brand) => `製品別の ${brand} リンク`, cta: (name) => `${name} を見る` },
    aboutTitle: ({ brand }) => `${brand} について`,
    relatedTitle: '購入前に読む',
    relatedType: { review: 'レビュー', post: '記事' },
    faqTitle: {
      code: (offerTypePlural, brand) => `${brand} の${offerTypePlural}に関するよくある質問`,
      link: (offerTypePlural, { brand }) => `${brand} の${offerTypePlural}に関するよくある質問`,
    },
    historyTitle: (brand) => `${brand} のクーポン履歴`,
    historyIntro: (code) => <>このパートナーシップで使われた過去のクーポンです。現在有効なクーポンは {code} です。</>,
    otherCouponsTitle: 'ほかのクーポン',
    transparencyTitle: '透明性について',
    transparency: {
      // Em JSX a quebra de linha vira espaço, que sobraria entre as frases em japonês: fica numa linha só.
      code: (offerType, code) => (
        <>このページにはアフィリエイトリンクが含まれる場合があります。{offerType} {code} を使って購入したり、案内のリンクからストアを開いたりすると、Em Casa com Cecília がブランドから報酬を受け取ることがあります。お客様の追加負担はありません。</>
      ),
      link: 'このページにはアフィリエイトリンクが含まれています。案内のリンクからオファーを開いて購入すると、Em Casa com Cecília がブランドから報酬を受け取ることがあります。お客様の追加負担はありません。',
    },
    offerName: {
      code: ({ discount, brand, offerType, code }) => `${brand} の${offerType} ${code}：${discount}`,
      link: (discount, { brand }) => `${brand}：${discount}（案内のリンク経由）`,
    },
  },
  'zh-hant': {
    dateLocale: 'zh-HK',
    breadcrumbLabel: '目前位置',
    homeLabel: 'Em Casa com Cecília',
    couponsLabel: SECTION_LABELS['zh-hant'].couponsLabel,
    otherLanguagesLabel: '其他語言',
    offerType: { code: '優惠碼', link: '優惠' },
    offerTypePlural: { code: '優惠碼', link: '優惠' },
    heroTitle: (offerType, brand) => `${brand} ${offerType}：`,
    heroCode: (code) => `使用 ${code}`,
    cutoutLabel: {
      code: (offerType, brand) => `${brand} ${offerType}`,
      link: (offerType, brand) => `如何取得 ${brand} ${offerType}`,
    },
    copyAndGo: couponCopyLabels['zh-hant'].copyAndGo,
    codeCopied: '已複製代碼',
    copyOnly: couponCopyLabels['zh-hant'].copyOnly,
    copy: '複製',
    copied: '已複製',
    copyCodeAria: (code) => `複製代碼 ${code}`,
    copiedStatus: (code) => `已複製代碼 ${code}。`,
    copiedAndOpenedStatus: (code) => `已複製代碼 ${code}。商店已在新分頁開啟。`,
    tiersSummary: (count, first, last) =>
      `共 ${count} 個代碼：消費滿 ${first.minPurchase} 減 ${first.discount}，最高消費滿 ${last.minPurchase} 減 ${last.discount}。`,
    chooseMyTier: '選擇我的級別',
    chooseTier: '選擇級別',
    goToStore: '前往商店',
    viewOffer: '查看優惠',
    noCodeToCopy: '無需複製優惠碼：優惠會透過 Cecília 的連結開啟。',
    seeReferralCode: '查看推薦碼',
    verifiedOn: (date) => `已於 ${date} 核實`,
    pageUpdatedOn: (date) => `頁面更新於 ${date}`,
    testTitle: '我們如何測試優惠碼',
    testedBy: (date) => `Em Casa com Cecília 團隊於 ${date} 測試。`,
    stacking: {
      title: '可與優惠碼同時使用的項目',
      caption: (brand) => `可與 ${brand} 優惠碼同時使用的項目`,
      headers: { benefit: '優惠', stacks: '可同時使用？', condition: '條件' },
      benefits: {
        promocoes: '促銷活動',
        assinatura: '訂閱',
        retirada: '門市取貨',
        pix: 'Pix',
        cashback: '現金回饋',
        'outro-cupom': '其他優惠碼',
        frete: '免運費',
      },
      answers: { sim: '可以', nao: '不可以', depende: '視情況而定' },
      rulesPointer: '查看可與優惠碼同時使用的項目',
    },
    cartPrint: { caption: '在購物車套用代碼的範例。金額會依訂單而不同。', stepsLabel: '查看附圖的操作步驟' },
    videos: {
      title: '影片',
      platforms: { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook' },
      watchOn: (platform) => `在${platform}觀看`,
      newTab: '在新分頁開啟',
    },
    highlight: {
      code: ({ offerType, brand, code, discount, scope, monthYear }) =>
        `${brand} ${offerType}已更新：${code} — ${discount} ${scope}（${monthYear}）。`,
      link: ({ brand, discount, scope, monthYear }) => `${brand} 優惠更新：${discount} ${scope}（${monthYear}）。`,
      note: (note) => `${note}。付款前請確認條件及最終金額。`,
    },
    tiersTitle: (brand) => `${brand} 折扣級別`,
    tiersIntro: '請按購物車總額選擇代碼：達到的級別越高，折扣越多。點按代碼即可複製。',
    tiersCaption: (brand) => `${brand} 優惠碼級別：折扣、最低消費及代碼`,
    tiersHeaders: { discount: '折扣', code: '代碼' },
    tiersMinPurchase: (minPurchase) => `滿 ${minPurchase}`,
    rulesTitle: '沒有細字的使用規則',
    rules: {
      eligible: '適用範圍',
      combinable: '可否與其他優惠同時使用？',
      validity: '有效期',
      reusable: '可否重複使用',
      shipping: '運費',
    },
    referralVerified: (date) => `已於 ${date} 核實。`,
    howToTitle: {
      code: (offerType, code) => `如何使用${offerType} ${code}`,
      link: ({ brand }) => `如何取得 ${brand} 優惠`,
    },
    instructions: {
      code: ({ code, brand, discount }) => [
        `在上方卡片複製代碼 ${code}。`,
        `透過指定按鈕前往 ${brand} 商店。`,
        '把想買的商品加入購物車。',
        '結帳前，把代碼貼到優惠碼／折扣欄位。',
        `確認訂單摘要已顯示 ${discount} 折扣。`,
      ],
      link: ({ brand }) => [
        `透過指定按鈕開啟 ${brand} 優惠。`,
        '在商店頁面查看商品及條件。',
        '完成購買前確認最終金額。',
      ],
    },
    defaultCodeField: '優惠碼／折扣欄位',
    codeFieldNote: (field) => <>正確欄位：{field}。付款前請務必確認訂單摘要。</>,
    defaultLinkNote: '此優惠透過指定連結開啟，無需代碼。付款前請在商店確認條件。',
    productLinks: { title: (brand) => `${brand} 各產品連結`, cta: (name) => `查看 ${name}` },
    aboutTitle: ({ brand }) => `關於 ${brand}`,
    relatedTitle: '購買前先看',
    relatedType: { review: '評測', post: '文章' },
    faqTitle: {
      code: (offerTypePlural, brand) => `${brand} ${offerTypePlural}常見問題`,
      link: (offerTypePlural, { brand }) => `${brand} ${offerTypePlural}常見問題`,
    },
    historyTitle: (brand) => `${brand} 優惠碼紀錄`,
    historyIntro: (code) => <>此合作過往使用過的優惠碼。目前有效的優惠碼是 {code}。</>,
    otherCouponsTitle: '其他優惠碼',
    transparencyTitle: '透明聲明',
    transparency: {
      code: (offerType, code) => (
        <>
          此頁面可能包含聯盟連結。當你使用{offerType} {code} 購物，或透過指定連結前往商店，Em Casa com Cecília
          可能會從品牌獲得佣金，你無需支付額外費用。
        </>
      ),
      link: '此頁面包含聯盟連結。當你透過指定連結開啟優惠並購物，Em Casa com Cecília 可能會從品牌獲得佣金，你無需支付額外費用。',
    },
    offerName: {
      code: ({ discount, brand, offerType, code }) => `${brand} ${offerType} ${code}：${discount}`,
      link: (discount, { brand }) => `${brand}：${discount}（透過指定連結）`,
    },
  },
  'zh-hans': {
    dateLocale: 'zh-CN',
    breadcrumbLabel: '当前位置',
    homeLabel: 'Em Casa com Cecília',
    couponsLabel: SECTION_LABELS['zh-hans'].couponsLabel,
    otherLanguagesLabel: '其他语言',
    offerType: { code: '优惠码', link: '优惠' },
    offerTypePlural: { code: '优惠码', link: '优惠' },
    heroTitle: (offerType, brand) => `${brand} ${offerType}：`,
    heroCode: (code) => `使用 ${code}`,
    cutoutLabel: {
      code: (offerType, brand) => `${brand} ${offerType}`,
      link: (offerType, brand) => `如何获取 ${brand} ${offerType}`,
    },
    copyAndGo: couponCopyLabels['zh-hans'].copyAndGo,
    codeCopied: '已复制代码',
    copyOnly: couponCopyLabels['zh-hans'].copyOnly,
    copy: '复制',
    copied: '已复制',
    copyCodeAria: (code) => `复制代码 ${code}`,
    copiedStatus: (code) => `已复制代码 ${code}。`,
    copiedAndOpenedStatus: (code) => `已复制代码 ${code}。商店已在新标签页打开。`,
    tiersSummary: (count, first, last) =>
      `共 ${count} 个代码：满 ${first.minPurchase} 减 ${first.discount}，最高满 ${last.minPurchase} 减 ${last.discount}。`,
    chooseMyTier: '选择我的档位',
    chooseTier: '选择档位',
    goToStore: '前往商店',
    viewOffer: '查看优惠',
    noCodeToCopy: '无需复制优惠码：优惠会通过 Cecília 的链接打开。',
    seeReferralCode: '查看推荐码',
    verifiedOn: (date) => `已于 ${date} 核实`,
    pageUpdatedOn: (date) => `页面更新于 ${date}`,
    testTitle: '我们如何测试优惠码',
    testedBy: (date) => `Em Casa com Cecília 团队于 ${date} 测试。`,
    stacking: {
      title: '可与优惠码同时使用的项目',
      caption: (brand) => `可与 ${brand} 优惠码同时使用的项目`,
      headers: { benefit: '优惠', stacks: '可叠加？', condition: '条件' },
      benefits: {
        promocoes: '促销活动',
        assinatura: '订阅',
        retirada: '门店自提',
        pix: 'Pix',
        cashback: '现金返还',
        'outro-cupom': '其他优惠码',
        frete: '免运费',
      },
      answers: { sim: '可以', nao: '不可以', depende: '视情况而定' },
      rulesPointer: '查看可与优惠码同时使用的项目',
    },
    cartPrint: { caption: '在购物车应用代码的示例。金额会因订单而不同。', stepsLabel: '查看带图片的操作步骤' },
    videos: {
      title: '视频',
      platforms: { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook' },
      watchOn: (platform) => `在${platform}观看`,
      newTab: '在新标签页打开',
    },
    highlight: {
      code: ({ offerType, brand, code, discount, scope, monthYear }) =>
        `${brand} ${offerType}已更新：${code} — ${discount} ${scope}（${monthYear}）。`,
      link: ({ brand, discount, scope, monthYear }) => `${brand} 优惠更新：${discount} ${scope}（${monthYear}）。`,
      note: (note) => `${note}。付款前请确认条件和最终金额。`,
    },
    tiersTitle: (brand) => `${brand} 折扣档位`,
    tiersIntro: '请根据购物车总额选择代码：达到的档位越高，折扣越大。点击代码即可复制。',
    tiersCaption: (brand) => `${brand} 优惠码档位：折扣、最低消费和代码`,
    tiersHeaders: { discount: '折扣', code: '代码' },
    tiersMinPurchase: (minPurchase) => `满 ${minPurchase}`,
    rulesTitle: '没有小字的使用规则',
    rules: {
      eligible: '适用范围',
      combinable: '能否与其他优惠叠加？',
      validity: '有效期',
      reusable: '能否重复使用',
      shipping: '运费',
    },
    referralVerified: (date) => `已于 ${date} 核实。`,
    howToTitle: {
      code: (offerType, code) => `如何使用${offerType} ${code}`,
      link: ({ brand }) => `如何获取 ${brand} 优惠`,
    },
    instructions: {
      code: ({ code, brand, discount }) => [
        `在上方卡片复制代码 ${code}。`,
        `通过指定按钮前往 ${brand} 商店。`,
        '把想买的商品加入购物车。',
        '结账前，把代码粘贴到优惠码／折扣栏。',
        `确认订单摘要中已显示 ${discount} 折扣。`,
      ],
      link: ({ brand }) => [
        `通过指定按钮打开 ${brand} 优惠。`,
        '在商店页面查看商品和条件。',
        '完成购买前确认最终金额。',
      ],
    },
    defaultCodeField: '优惠码／折扣栏',
    codeFieldNote: (field) => <>正确栏位：{field}。付款前请务必确认订单摘要。</>,
    defaultLinkNote: '此优惠通过指定链接打开，无需代码。付款前请在商店确认条件。',
    productLinks: { title: (brand) => `${brand} 各产品链接`, cta: (name) => `查看 ${name}` },
    aboutTitle: ({ brand }) => `关于 ${brand}`,
    relatedTitle: '购买前先看',
    relatedType: { review: '测评', post: '文章' },
    faqTitle: {
      code: (offerTypePlural, brand) => `${brand} ${offerTypePlural}常见问题`,
      link: (offerTypePlural, { brand }) => `${brand} ${offerTypePlural}常见问题`,
    },
    historyTitle: (brand) => `${brand} 优惠码记录`,
    historyIntro: (code) => <>此合作以往使用过的优惠码。当前有效的优惠码是 {code}。</>,
    otherCouponsTitle: '其他优惠码',
    transparencyTitle: '透明声明',
    transparency: {
      code: (offerType, code) => (
        <>
          此页面可能包含联盟链接。当你使用{offerType} {code} 购物，或通过指定链接前往商店时，Em Casa com Cecília
          可能会从品牌获得佣金，你无需支付额外费用。
        </>
      ),
      link: '此页面包含联盟链接。当你通过指定链接打开优惠并购物时，Em Casa com Cecília 可能会从品牌获得佣金，你无需支付额外费用。',
    },
    offerName: {
      code: ({ discount, brand, offerType, code }) => `${brand} ${offerType} ${code}：${discount}`,
      link: (discount, { brand }) => `${brand}：${discount}（通过指定链接）`,
    },
  },
  ar: {
    dateLocale: 'ar-u-nu-latn',
    // O formato numérico do árabe vem com marcas de direção e fica ambíguo; com o mês escrito não há dúvida.
    shortDate: { day: 'numeric', month: 'long', year: 'numeric' },
    breadcrumbLabel: 'مسار التنقل',
    homeLabel: 'Em Casa com Cecília',
    couponsLabel: SECTION_LABELS.ar.couponsLabel,
    otherLanguagesLabel: 'لغات أخرى',
    offerType: { code: 'كوبون', link: 'عرض' },
    offerTypePlural: { code: 'كوبونات', link: 'عروض' },
    heroTitle: (offerType, brand) => `${offerType} ${brand}:`,
    heroCode: (code) => `باستخدام ${code}`,
    cutoutLabel: {
      code: (offerType, brand) => `رمز ${offerType} ${brand}`,
      link: (offerType, brand) => `كيف تحصل على ${offerType} ${brand}`,
    },
    copyAndGo: couponCopyLabels.ar.copyAndGo,
    codeCopied: 'تم نسخ الرمز',
    copyOnly: couponCopyLabels.ar.copyOnly,
    copy: 'انسخ',
    copied: 'تم النسخ',
    copyCodeAria: (code) => `انسخ الرمز ${code}`,
    copiedStatus: (code) => `تم نسخ الرمز ${code}.`,
    copiedAndOpenedStatus: (code) => `تم نسخ الرمز ${code}. فُتح المتجر في علامة تبويب جديدة.`,
    tiersSummary: (count, first, last) =>
      `عدد الرموز ${count}: من خصم ${first.discount} على الطلبات ابتداءً من ${first.minPurchase} إلى خصم ${last.discount} ابتداءً من ${last.minPurchase}.`,
    chooseMyTier: 'اختر فئتي',
    chooseTier: 'اختر الفئة',
    goToStore: 'اذهب إلى المتجر',
    viewOffer: 'شاهد العرض',
    noCodeToCopy: 'لا يوجد كوبون للنسخ: يُفتح العرض عبر رابط Cecília.',
    seeReferralCode: 'عرض رمز الإحالة',
    verifiedOn: (date) => `تم التحقق في ${date}`,
    pageUpdatedOn: (date) => `تحديث الصفحة في ${date}`,
    testTitle: 'كيف اختبرنا الكوبون',
    testedBy: (date) => `اختبره فريق Em Casa com Cecília في ${date}.`,
    stacking: {
      title: 'ما الذي يُجمع مع الكوبون',
      caption: (brand) => `ما يُجمع مع كوبون ${brand}`,
      headers: { benefit: 'الميزة', stacks: 'هل يُجمع؟', condition: 'الشرط' },
      benefits: {
        promocoes: 'العروض الترويجية',
        assinatura: 'الاشتراك',
        retirada: 'الاستلام من المتجر',
        pix: 'Pix',
        cashback: 'استرداد نقدي (كاش باك)',
        'outro-cupom': 'كوبون آخر',
        frete: 'شحن مجاني',
      },
      answers: { sim: 'نعم', nao: 'لا', depende: 'حسب الحالة' },
      rulesPointer: 'تعرّف على ما يُجمع مع الكوبون',
    },
    cartPrint: { caption: 'مثال على الرمز بعد تطبيقه في السلة. تتغير القيم بحسب الطلب.', stepsLabel: 'شاهد الخطوات مدعومة بالصور' },
    videos: {
      title: 'الفيديوهات',
      platforms: { youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook' },
      watchOn: (platform) => `شاهد على ${platform}`,
      newTab: 'يُفتح في علامة تبويب جديدة',
    },
    highlight: {
      code: ({ offerType, brand, code, discount, scope, monthYear }) =>
        `${offerType} ${brand} محدَّث: ${code} — ${discount} ${scope} (${monthYear}).`,
      link: ({ brand, discount, scope, monthYear }) => `تحديث عرض ${brand}: ${discount} ${scope} (${monthYear}).`,
      note: (note) => `${note}. تحقق من الشروط والسعر النهائي قبل إتمام الشراء.`,
    },
    tiersTitle: (brand) => `فئات خصم ${brand}`,
    tiersIntro:
      'اختر الرمز الذي يناسب إجمالي سلتك: كلما ارتفعت الفئة التي تبلغها زاد الخصم. اضغط على الرمز لنسخه.',
    tiersCaption: (brand) => `فئات كوبونات ${brand}: الخصم والحد الأدنى للشراء والرمز`,
    tiersHeaders: { discount: 'الخصم', code: 'الرمز' },
    tiersMinPurchase: (minPurchase) => `ابتداءً من ${minPurchase}`,
    rulesTitle: 'قواعد واضحة بلا بنود خفية',
    rules: {
      eligible: 'يسري على',
      combinable: 'هل يُجمع مع عروض أخرى؟',
      validity: 'الصلاحية',
      reusable: 'الاستخدام أكثر من مرة',
      shipping: 'الشحن',
    },
    referralVerified: (date) => `تم التحقق في ${date}.`,
    howToTitle: {
      code: (offerType, code) => `كيف تستخدم ${offerType} ${code}`,
      link: ({ brand }) => `كيف تحصل على عرض ${brand}`,
    },
    instructions: {
      code: ({ code, brand, discount }) => [
        `انسخ الرمز ${code} من البطاقة أعلاه.`,
        `افتح متجر ${brand} عبر الزر المخصص.`,
        'أضف المنتجات التي تريدها إلى السلة.',
        'الصق الرمز في خانة الكوبون/الخصم قبل إتمام الطلب.',
        `تأكد من ظهور خصم ${discount} في ملخص الطلب.`,
      ],
      link: ({ brand }) => [
        `افتح عرض ${brand} عبر الزر المخصص.`,
        'راجع المنتجات والشروط في صفحة المتجر.',
        'تحقق من السعر النهائي قبل إتمام الشراء.',
      ],
    },
    defaultCodeField: 'خانة الكوبون/الخصم',
    codeFieldNote: (field) => <>الخانة الصحيحة: {field}. راجع ملخص الطلب دائمًا قبل الدفع.</>,
    defaultLinkNote:
      'يُفتح هذا العرض عبر الرابط المحدد ولا يحتاج إلى رمز. تحقق من الشروط في المتجر قبل الدفع.',
    productLinks: { title: (brand) => `روابط ${brand} حسب المنتج`, cta: (name) => `شاهد ${name}` },
    aboutTitle: ({ brand }) => `عن ${brand}`,
    relatedTitle: 'اقرأ قبل الشراء',
    relatedType: { review: 'مراجعة', post: 'مقال' },
    faqTitle: {
      code: (offerTypePlural, brand) => `الأسئلة الشائعة عن ${offerTypePlural} ${brand}`,
      link: (offerTypePlural, { brand }) => `الأسئلة الشائعة عن ${offerTypePlural} ${brand}`,
    },
    historyTitle: (brand) => `سجل كوبونات ${brand}`,
    historyIntro: (code) => <>كوبونات سابقة استُخدمت في هذه الشراكة. الكوبون الساري حاليًا هو {code}.</>,
    otherCouponsTitle: 'كوبونات أخرى',
    transparencyTitle: 'الشفافية',
    transparency: {
      code: (offerType, code) => (
        <>
          قد تحتوي هذه الصفحة على روابط تسويق بالعمولة. عندما تشتري باستخدام {offerType} {code} أو تفتح المتجر عبر
          الرابط المحدد، قد يحصل Em Casa com Cecília على عمولة من العلامة التجارية، دون أي تكلفة إضافية عليك.
        </>
      ),
      link: 'تحتوي هذه الصفحة على رابط تسويق بالعمولة. عندما تفتح العرض وتشتري عبر الرابط المحدد، قد يحصل Em Casa com Cecília على عمولة من العلامة التجارية، دون أي تكلفة إضافية عليك.',
    },
    offerName: {
      code: ({ discount, brand, offerType, code }) => `${discount} من ${brand} مع ${offerType} ${code}`,
      link: (discount, { brand }) => `${discount} من ${brand} عبر الرابط المحدد`,
    },
  },
};
