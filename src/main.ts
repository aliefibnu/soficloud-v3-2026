/// <reference types="@angular/localize" />

import { loadTranslations } from '@angular/localize';
import {
  COUNTRY_LANGUAGE_KEY,
  LANGUAGE_STORAGE_KEY,
  Language,
  languageFor,
  languageForCountry,
  pickLanguage,
} from './app/core/languages';

/*
 * Multi-language without language URLs (as on inforsys-angular): every page has one URL.
 * The language is the visitor's own pick from the menu, else the language of their country
 * (Indonesia, China, Korea, Japan), else English. Content files call $localize when they are
 * first imported, so the app is imported only after the translations are loaded.
 */

/** How long to wait for the country lookup before falling back to English. */
const COUNTRY_LOOKUP_TIMEOUT_MS = 2000;

function storage(kind: 'localStorage' | 'sessionStorage'): Storage | null {
  try {
    return window[kind];
  } catch {
    return null; // blocked (e.g. some private modes)
  }
}

/**
 * The language of the visitor's country, looked up by IP once per visit (sessionStorage).
 * Crawlers and failed or slow lookups get English.
 */
async function countryLanguage(): Promise<string> {
  const session = storage('sessionStorage');
  const known = session?.getItem(COUNTRY_LANGUAGE_KEY);
  if (known) return known;
  if (/bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent)) return 'en';

  let code = 'en';
  try {
    const response = await fetch('https://api.country.is/', {
      signal: AbortSignal.timeout(COUNTRY_LOOKUP_TIMEOUT_MS),
    });
    if (response.ok) {
      const { country } = (await response.json()) as { country?: string };
      code = languageForCountry(country).code;
    }
  } catch {
    // Lookup failed or timed out: English for this visit.
  }
  session?.setItem(COUNTRY_LANGUAGE_KEY, code);
  return code;
}

async function loadLanguage(lang: Language): Promise<Language> {
  if (lang.code === 'en') return lang;
  try {
    const response = await fetch(`i18n/messages.${lang.code}.json`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { translations } = (await response.json()) as { translations: Record<string, string> };
    loadTranslations(translations);
    $localize.locale = lang.code;
    return lang;
  } catch (err) {
    console.error(`Could not load the ${lang.name} translations; showing English.`, err);
    return languageFor('en');
  }
}

async function start(): Promise<void> {
  const picked = storage('localStorage')?.getItem(LANGUAGE_STORAGE_KEY) ?? null;
  const wanted = await pickLanguage(picked, countryLanguage);
  const lang = await loadLanguage(wanted);
  document.documentElement.lang = lang.tag;
  const { bootstrap } = await import('./bootstrap');
  await bootstrap(lang);
  document.documentElement.classList.remove('lang-loading');
}

start().catch((err) => {
  document.documentElement.classList.remove('lang-loading');
  console.error(err);
});
