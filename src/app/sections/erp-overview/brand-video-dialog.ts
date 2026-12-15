import { Component, Injector, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

/** Loaded on demand by ErpOverview, so MatDialog stays out of the initial bundle. */
export function openBrandVideo(injector: Injector): void {
  injector.get(MatDialog).open(BrandVideoDialog, {
    width: '960px',
    maxWidth: 'calc(100vw - 32px)',
    panelClass: 'video-dialog-panel',
    autoFocus: 'dialog',
  });
}

@Component({
  selector: 'app-brand-video-dialog',
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <button mat-icon-button mat-dialog-close class="close" aria-label="Close video" i18n-aria-label>
      <mat-icon fontIcon="bi-x-lg" />
    </button>
    <video
      controls
      autoplay
      playsinline
      preload="metadata"
      aria-label="SOFICloud ERP introduction video"
      i18n-aria-label
    >
      <source src="videos/soficloud-brand-film.mp4" type="video/mp4" />
    </video>
    <div class="copy">
      <span i18n>SOFICLOUD VIDEO</span>
      <h2 i18n>Get to Know SOFICloud ERP</h2>
      <p i18n>
        See how production, warehouse, projects, services and finance connect in SOFICloud.
      </p>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: `
    :host {
      display: block;
      position: relative;
    }
    video {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 9;
      background: #0d1b2c;
    }
    .close {
      position: absolute;
      top: 8px;
      right: 8px;
      z-index: 1;
      color: #fff;
      background: rgba(0, 0, 0, 0.45);
    }
    .copy {
      padding: 18px 24px 22px;
    }
    span {
      color: var(--primary);
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.5px;
    }
    h2 {
      margin: 6px 0 4px;
      font-size: 20px;
      font-weight: 800;
      color: var(--dark);
    }
    p {
      margin: 0;
      color: var(--muted);
      font-size: 14px;
    }
  `,
})
export class BrandVideoDialog {}
