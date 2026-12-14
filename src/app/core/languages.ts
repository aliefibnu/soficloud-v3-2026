import { InjectionToken } from '@angular/core';

/**
 * Site languages. Same URLs for every language (as on inforsys-angular): the browser
 * loads the chosen language's translations (public i18n/messages.<code>.json, copied
 * from src/locale) before the app starts — see src/main.ts. The server renders English.
 */
export interface Language {
  code: 'en' | 'id' | 'zh' | 'ko' | 'ja';
  /** Name shown in the language menu (as on inforsys-angular). */
  label: string;
  /** The language's full native name. */
  name: string;
  flag: string;
  /** Open Graph locale. */
  og: string;
  /** BCP 47 tag for <html lang> and JSON-LD. */
  tag: string;
}

export const LANGUAGES: Language[] = [
  { code: 'en', label: 'English', name: 'English', flag: '🇺🇸', og: 'en_US', tag: 'en' },
  { code: 'id', label: 'Bahasa', name: 'Bahasa Indonesia', flag: '🇮🇩', og: 'id_ID', tag: 'id' },
  { code: 'zh', label: '中文', name: '简体中文', flag: '🇨🇳', og: 'zh_CN', tag: 'zh-Hans' },
  { code: 'ko', label: '한국어', name: '한국어', flag: '🇰🇷', og: 'ko_KR', tag: 'ko' },
  { code: 'ja', label: '日本語', name: '日本語', flag: '🇯🇵', og: 'ja_JP', tag: 'ja' },
];

/**
 * localStorage key for a language the visitor picked in the menu; it always wins.
 * Also read by the inline script in src/index.html.
 */
export const LANGUAGE_STORAGE_KEY = 'soficloud_lang';

/**
 * sessionStorage key for the visitor's country language, detected once per visit.
 * Also read by the inline script in src/index.html.
 */
export const COUNTRY_LANGUAGE_KEY = 'soficloud_lang_country';

/** Default language by country (IP lookup), as on inforsys-angular; every other country gets English. */
export const LANGUAGE_BY_COUNTRY: Partial<Record<string, Language['code']>> = {
  ID: 'id',
  CN: 'zh',
  KR: 'ko',
  JP: 'ja',
};

export function languageFor(code: string | null | undefined): Language {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}

/** The default language for a country code (ISO 3166 alpha-2): its language if supported, else English. */
export function languageForCountry(country: string | null | undefined): Language {
  return languageFor(LANGUAGE_BY_COUNTRY[(country ?? '').toUpperCase()]);
}

/**
 * The language to show: the visitor's own pick from the menu, else their country's language
 * (detected this visit), else English.
 */
export async function pickLanguage(
  picked: string | null,
  countryLanguage: () => Promise<string>,
): Promise<Language> {
  if (LANGUAGES.some((l) => l.code === picked)) return languageFor(picked);
  return languageFor(await countryLanguage());
}

/** The language the app is running in (English on the server and by default). */
export const APP_LANGUAGE = new InjectionToken<Language>('APP_LANGUAGE', {
  providedIn: 'root',
  factory: () => LANGUAGES[0],
});
