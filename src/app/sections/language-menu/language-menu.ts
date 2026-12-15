import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { APP_LANGUAGE, LANGUAGES, LANGUAGE_STORAGE_KEY, Language } from '../../core/languages';

/**
 * Language switcher, as on inforsys-angular: flag + name, same URL for every language.
 * Picking one saves it and reloads the page; src/main.ts loads that language's
 * translations before the app starts.
 */
@Component({
  selector: 'app-language-menu',
  imports: [NgTemplateOutlet, MatButtonModule, MatIconModule, MatMenuModule],
  templateUrl: './language-menu.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './language-menu.scss',
})
export class LanguageMenu {
  protected readonly languages = LANGUAGES;
  protected readonly current = inject(APP_LANGUAGE);

  protected select(lang: Language): void {
    if (lang === this.current) return;
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang.code);
    } catch {
      return; // storage blocked: the choice can't be kept across the reload
    }
    location.reload();
  }
}
