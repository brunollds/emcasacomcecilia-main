import type { TranslatedLocale } from '@/lib/couponTranslations';

// Os textos da seção da data comercial nas homes dos outros idiomas, por edição (o `id` em content/home-events.json,
// em events ou localeEvents): uma data sem textos aqui não aparece fora do PT. `{days}` e `{total}` são trocados pelo número.
export type LocaleEventCopy = {
  title: string;
  countdown: { days: string; tomorrow: string; today: string; last: string };
  guideSuffix: string;
  showAll: string;
  showLess: string;
};

const BLACK_FRIDAY_2026: Record<TranslatedLocale, LocaleEventCopy> = {
  en: {
    title: 'Black Friday',
    countdown: { days: '{days} days to go', tomorrow: 'it’s tomorrow', today: 'it’s today', last: 'last days' },
    guideSuffix: ', Black Friday guide',
    showAll: 'Show all {total} guides',
    showLess: 'Show less',
  },
  es: {
    title: 'Black Friday',
    countdown: { days: 'faltan {days} días', tomorrow: 'es mañana', today: 'es hoy', last: 'últimos días' },
    guideSuffix: ', guía del Black Friday',
    showAll: 'Mostrar las {total} guías',
    showLess: 'Mostrar menos',
  },
  fr: {
    title: 'Black Friday',
    countdown: { days: 'dans {days} jours', tomorrow: 'c’est demain', today: 'c’est aujourd’hui', last: 'derniers jours' },
    guideSuffix: ', guide du Black Friday',
    showAll: 'Afficher les {total} guides',
    showLess: 'Afficher moins',
  },
  de: {
    title: 'Black Friday',
    countdown: { days: 'noch {days} Tage', tomorrow: 'schon morgen', today: 'heute', last: 'letzte Tage' },
    guideSuffix: ', Black-Friday-Ratgeber',
    showAll: 'Alle {total} Ratgeber anzeigen',
    showLess: 'Weniger anzeigen',
  },
  it: {
    title: 'Black Friday',
    countdown: { days: 'mancano {days} giorni', tomorrow: 'è domani', today: 'è oggi', last: 'ultimi giorni' },
    guideSuffix: ', guida al Black Friday',
    showAll: 'Mostra tutte le {total} guide',
    showLess: 'Mostra meno',
  },
  ja: {
    title: 'ブラックフライデー',
    countdown: { days: 'あと{days}日', tomorrow: '明日です', today: '今日です', last: 'まもなく終了' },
    guideSuffix: '、ブラックフライデーガイド',
    showAll: '全{total}件のガイドを表示',
    showLess: '表示を減らす',
  },
  ko: {
    title: '블랙프라이데이',
    countdown: { days: '{days}일 남음', tomorrow: '내일입니다', today: '오늘입니다', last: '마지막 며칠' },
    guideSuffix: ', 블랙프라이데이 가이드',
    showAll: '가이드 {total}개 모두 보기',
    showLess: '간략히 보기',
  },
  'zh-hant': {
    title: '黑色星期五',
    countdown: { days: '還有 {days} 天', tomorrow: '就在明天', today: '就是今天', last: '最後幾天' },
    guideSuffix: '，黑色星期五指南',
    showAll: '顯示全部 {total} 篇指南',
    showLess: '收合',
  },
  'zh-hans': {
    title: '黑色星期五',
    countdown: { days: '还有 {days} 天', tomorrow: '就在明天', today: '就是今天', last: '最后几天' },
    guideSuffix: '，黑色星期五指南',
    showAll: '显示全部 {total} 篇指南',
    showLess: '收起',
  },
  ar: {
    title: 'الجمعة البيضاء',
    countdown: { days: 'الأيام المتبقية: {days}', tomorrow: 'غدًا', today: 'اليوم', last: 'الأيام الأخيرة' },
    guideSuffix: '، دليل الجمعة البيضاء',
    showAll: 'عرض جميع الأدلة ({total})',
    showLess: 'عرض أقل',
  },
};

// A faixa própria de fim de ano (localeEvents): contagem até 31/12. O `last` só aparece em 01/01, o último dia da
// faixa, e é uma saudação de Ano Novo: "último dia" ao lado dos descontos sugeriria que eles vencem ali.
const YEAR_END_2026: Record<TranslatedLocale, LocaleEventCopy> = {
  en: {
    title: 'Holiday & Year-End',
    countdown: { days: '{days} days to New Year’s Eve', tomorrow: 'New Year’s Eve tomorrow', today: 'New Year’s Eve', last: 'Happy New Year!' },
    guideSuffix: ', year-end guide',
    showAll: 'Show all {total} guides',
    showLess: 'Show less',
  },
  es: {
    title: 'Fiestas y Fin de Año',
    countdown: { days: 'faltan {days} días para Nochevieja', tomorrow: 'mañana es Nochevieja', today: 'hoy es Nochevieja', last: '¡Feliz Año Nuevo!' },
    guideSuffix: ', guía de fin de año',
    showAll: 'Mostrar las {total} guías',
    showLess: 'Mostrar menos',
  },
  fr: {
    title: 'Fêtes et fin d’année',
    countdown: { days: 'encore {days} jours avant la Saint-Sylvestre', tomorrow: 'Saint-Sylvestre demain', today: 'c’est la Saint-Sylvestre', last: 'Bonne année !' },
    guideSuffix: ', guide de fin d’année',
    showAll: 'Afficher les {total} guides',
    showLess: 'Afficher moins',
  },
  de: {
    title: 'Feiertage & Jahresende',
    countdown: { days: 'noch {days} Tage bis Silvester', tomorrow: 'morgen ist Silvester', today: 'heute ist Silvester', last: 'Frohes neues Jahr!' },
    guideSuffix: ', Jahresend-Ratgeber',
    showAll: 'Alle {total} Ratgeber anzeigen',
    showLess: 'Weniger anzeigen',
  },
  it: {
    title: 'Feste e fine anno',
    countdown: { days: 'mancano {days} giorni a San Silvestro', tomorrow: 'domani è San Silvestro', today: 'oggi è San Silvestro', last: 'Buon anno!' },
    guideSuffix: ', guida di fine anno',
    showAll: 'Mostra tutte le {total} guide',
    showLess: 'Mostra meno',
  },
  ja: {
    title: 'ホリデー・年末年始',
    countdown: { days: '大晦日まであと{days}日', tomorrow: '明日は大晦日', today: '今日は大晦日', last: 'あけましておめでとうございます' },
    guideSuffix: '、年末年始ガイド',
    showAll: '全{total}件のガイドを表示',
    showLess: '表示を減らす',
  },
  ko: {
    title: '연말·홀리데이',
    countdown: { days: '12월 31일까지 {days}일 남음', tomorrow: '내일은 12월 31일', today: '오늘은 12월 31일', last: '새해 복 많이 받으세요' },
    guideSuffix: ', 연말 가이드',
    showAll: '가이드 {total}개 모두 보기',
    showLess: '간략히 보기',
  },
  'zh-hant': {
    title: '歲末節慶',
    countdown: { days: '距離跨年還有 {days} 天', tomorrow: '明天跨年', today: '今天跨年', last: '新年快樂' },
    guideSuffix: '，歲末指南',
    showAll: '顯示全部 {total} 篇指南',
    showLess: '收合',
  },
  'zh-hans': {
    title: '年末节庆',
    countdown: { days: '距离跨年还有 {days} 天', tomorrow: '明天跨年', today: '今天跨年', last: '新年快乐' },
    guideSuffix: '，年末指南',
    showAll: '显示全部 {total} 篇指南',
    showLess: '收起',
  },
  ar: {
    title: 'موسم نهاية العام',
    countdown: { days: 'الأيام المتبقية حتى ليلة رأس السنة: {days}', tomorrow: 'غدًا ليلة رأس السنة', today: 'اليوم ليلة رأس السنة', last: 'سنة جديدة سعيدة!' },
    guideSuffix: '، دليل نهاية العام',
    showAll: 'عرض جميع الأدلة ({total})',
    showLess: 'عرض أقل',
  },
};

// Uma edição pode ter só parte dos idiomas: a home do idioma sem texto não mostra a seção.
export const LOCALE_EVENT_COPY: Record<string, Partial<Record<TranslatedLocale, LocaleEventCopy>>> = {
  'black-friday-2026': BLACK_FRIDAY_2026,
  'year-end-2026': YEAR_END_2026,
};
