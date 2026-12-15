import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { ViewportScroller } from '@angular/common';
import { provideHttpClient, withFetch } from '@angular/common/http';
import {
  TitleStrategy,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';
import { MatIconRegistry } from '@angular/material/icon';
import { routes } from './app.routes';
import { SeoTitleStrategy } from './core/seo';
import { APP_LANGUAGE, Language } from './core/languages';
import {
  provideClientHydration,
  withEventReplay,
  withNoIncrementalHydration,
} from '@angular/platform-browser';

/** Providers for every language, on the server and in the browser. */
const sharedProviders = [
  provideBrowserGlobalErrorListeners(),
  provideRouter(
    routes,
    withComponentInputBinding(),
    withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
  ),
  // Make <mat-icon fontIcon="bi-..."> render Bootstrap Icons by default.
  provideAppInitializer(() => {
    inject(MatIconRegistry).setDefaultFontSetClass('bi');
  }),
  // Router anchor scrolling ignores CSS scroll-margin: keep targets clear of the fixed navbar.
  provideAppInitializer(() => {
    inject(ViewportScroller).setOffset(() => {
      const nav = getComputedStyle(document.documentElement).getPropertyValue('--nav-height');
      return [0, parseInt(nav, 10) || 72];
    });
  }),
  // Use fetch on the server and in the browser (recommended with SSR).
  provideHttpClient(withFetch()),
  // Title, description, canonical, Open Graph and JSON-LD per route (server and browser).
  { provide: TitleStrategy, useClass: SeoTitleStrategy },
];

/** English: the server render and the browser hydrate the same markup. */
export const appConfig: ApplicationConfig = {
  providers: [
    ...sharedProviders,
    provideClientHydration(withEventReplay(), withNoIncrementalHydration()),
  ],
};

/**
 * Browser config. The server always renders English, so other languages skip
 * hydration and render fresh over it (src/index.html hides the page until then).
 */
export function browserConfig(lang: Language): ApplicationConfig {
  if (lang.code === 'en') return appConfig;
  return { providers: [...sharedProviders, { provide: APP_LANGUAGE, useValue: lang }] };
}
