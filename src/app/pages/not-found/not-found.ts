import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

/** Served with HTTP 404 by the server (see app.routes.server.ts) and marked noindex. */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink, MatButtonModule, MatIconModule],
  template: `
    <section class="hero not-found">
      <div class="container">
        <span class="hero-label">404</span>
        <h1 i18n>Page <span>Not Found.</span></h1>
        <p i18n>The page you are looking for has moved or no longer exists.</p>
        <div class="actions">
          <a mat-flat-button routerLink="/" i18n
            >Go to Home <mat-icon iconPositionEnd fontIcon="bi-arrow-right"
          /></a>
          <a mat-stroked-button routerLink="/pricing" i18n>See Pricing</a>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    .not-found {
      padding: calc(var(--nav-height) + 96px) 0 120px;
      text-align: center;
    }
    .hero-label {
      display: inline-block;
      padding: 6px 14px;
      border-radius: 999px;
      background: #e8f0fe;
      color: var(--brand, #0d47a1);
      font-weight: 700;
      letter-spacing: 0.12em;
      font-size: 0.8rem;
    }
    h1 {
      font-size: clamp(2.2rem, 5vw, 3.4rem);
      margin: 18px 0 12px;
    }
    h1 span {
      color: var(--brand, #0d47a1);
    }
    p {
      color: #5b6472;
      margin: 0 auto 28px;
      max-width: 520px;
    }
    .actions {
      display: flex;
      gap: 12px;
      justify-content: center;
      flex-wrap: wrap;
    }
  `,
})
export class NotFound {}
