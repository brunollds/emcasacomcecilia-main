export type Locale = 'pt' | 'en' | 'es' | 'fr' | 'de' | 'it' | 'ko' | 'ja' | 'zh-hant' | 'zh-hans' | 'ar';

export interface LocaleConfig {
  locale: Locale;
  htmlLang: string;
  // Locale passed to Intl when it differs from htmlLang (Arabic keeps the digits 0-9).
  intlLocale?: string;
  hreflang: string;
  openGraphLocale: string;
  label: string;
  shortLabel: string;
  flag: string;
  dir: 'ltr' | 'rtl';
  // A escrita decide o que cabe no resultado de busca: um ideograma ocupa o dobro de uma letra latina.
  script: 'latin' | 'hangul' | 'japanese' | 'han' | 'arabic';
}

export const LOCALES: Record<Locale, LocaleConfig> = {
  pt: { locale: 'pt', htmlLang: 'pt-BR', hreflang: 'pt-BR', openGraphLocale: 'pt_BR', label: 'Português', shortLabel: 'BR', flag: '🇧🇷', dir: 'ltr', script: 'latin' },
  en: { locale: 'en', htmlLang: 'en', hreflang: 'en', openGraphLocale: 'en_US', label: 'English', shortLabel: 'US', flag: '🇺🇸', dir: 'ltr', script: 'latin' },
  es: { locale: 'es', htmlLang: 'es', hreflang: 'es', openGraphLocale: 'es_ES', label: 'Español', shortLabel: 'ES', flag: '🇪🇸', dir: 'ltr', script: 'latin' },
  fr: { locale: 'fr', htmlLang: 'fr', hreflang: 'fr', openGraphLocale: 'fr_FR', label: 'Français', shortLabel: 'FR', flag: '🇫🇷', dir: 'ltr', script: 'latin' },
  de: { locale: 'de', htmlLang: 'de', hreflang: 'de', openGraphLocale: 'de_DE', label: 'Deutsch', shortLabel: 'DE', flag: '🇩🇪', dir: 'ltr', script: 'latin' },
  it: { locale: 'it', htmlLang: 'it', hreflang: 'it', openGraphLocale: 'it_IT', label: 'Italiano', shortLabel: 'IT', flag: '🇮🇹', dir: 'ltr', script: 'latin' },
  ko: { locale: 'ko', htmlLang: 'ko', hreflang: 'ko', openGraphLocale: 'ko_KR', label: '한국어', shortLabel: 'KR', flag: '🇰🇷', dir: 'ltr', script: 'hangul' },
  ja: { locale: 'ja', htmlLang: 'ja', hreflang: 'ja', openGraphLocale: 'ja_JP', label: '日本語', shortLabel: 'JP', flag: '🇯🇵', dir: 'ltr', script: 'japanese' },
  'zh-hant': { locale: 'zh-hant', htmlLang: 'zh-Hant', hreflang: 'zh-Hant', openGraphLocale: 'zh_HK', label: '繁體中文', shortLabel: 'HK', flag: '🇭🇰', dir: 'ltr', script: 'han' },
  'zh-hans': { locale: 'zh-hans', htmlLang: 'zh-Hans', hreflang: 'zh-Hans', openGraphLocale: 'zh_CN', label: '简体中文', shortLabel: 'CN', flag: '🇨🇳', dir: 'ltr', script: 'han' },
  ar: { locale: 'ar', htmlLang: 'ar', intlLocale: 'ar-u-nu-latn', hreflang: 'ar', openGraphLocale: 'ar_AR', label: 'العربية', shortLabel: 'AR', flag: '🌐', dir: 'rtl', script: 'arabic' },
};

export const LOCALE_KEYS: Locale[] = [...RUNTIME_LOCALE_KEYS] as Locale[];

export function getLocaleConfig(localeStr: string): LocaleConfig {
  const config = LOCALES[localeStr as Locale];
  if (!config) {
    throw new Error(`[locales] Locale inválido ou não registrado: "${localeStr}"`);
  }
  return config;
}

export function getIntlLocale(locale: Locale): string {
  const config = LOCALES[locale];
  return config.intlLocale ?? config.htmlLang;
}

export function findLocaleByHtmlLang(htmlLang: string): Locale | null {
  return Object.values(LOCALES).find((config) => config.htmlLang === htmlLang)?.locale ?? null;
}
import { LOCALE_KEYS as RUNTIME_LOCALE_KEYS } from './locale-keys.mjs';
