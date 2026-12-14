import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { browserConfig } from './app/app.config';
import { Language } from './app/core/languages';

/** Starts the browser app; imported by main.ts after the language's translations are loaded. */
export function bootstrap(lang: Language) {
  return bootstrapApplication(App, browserConfig(lang));
}
