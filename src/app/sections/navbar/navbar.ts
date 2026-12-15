import { Component, computed, inject, ChangeDetectionStrategy } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { LanguageMenu } from '../language-menu/language-menu';
import {
  FEATURE_GROUPS,
  NAV_LINKS,
  SOLUTION_LINKS,
  WHATSAPP_LINK,
  WHY_LINKS,
} from '../../core/site-content';

@Component({
  selector: 'app-navbar',
  imports: [
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    MatMenuModule,
    LanguageMenu,
  ],
  templateUrl: './navbar.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navbar.scss',
})
export class Navbar {
  private readonly router = inject(Router);

  /** Home-page section links kept out of the header (they stay in the footer's Explore column). */
  private static readonly HIDDEN = ['/about', '/customers', 'modules', 'infrastructure', 'access'];
  protected readonly otherLinks = NAV_LINKS.filter(
    (l) => !Navbar.HIDDEN.includes(l.fragment ?? l.route),
  );
  protected readonly featureGroups = FEATURE_GROUPS;
  protected readonly solutions = SOLUTION_LINKS;
  protected readonly whyLinks = WHY_LINKS;
  protected readonly whatsapp = WHATSAPP_LINK;

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: '' },
  );

  /** Highlight the matching dropdown trigger while one of its pages is open. */
  protected readonly onFeaturePage = computed(() => this.url().startsWith('/features/'));
  protected readonly onSolutionPage = computed(() => this.url().startsWith('/solutions/'));
  protected readonly onWhyPage = computed(() => this.url().startsWith('/about'));
}
