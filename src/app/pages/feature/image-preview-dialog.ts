import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  signal,
  viewChild,
  inject,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

export interface ImagePreviewData {
  src: string;
  alt: string;
  title: string;
}

const ZOOM_STEPS = [100, 125, 150, 175, 200, 250] as const;

export function openImagePreview(injector: Injector, data: ImagePreviewData): void {
  injector.get(MatDialog).open(ImagePreviewDialog, {
    data,
    width: '1120px',
    maxWidth: 'calc(100vw - 32px)',
    maxHeight: 'calc(100vh - 32px)',
    autoFocus: 'dialog',
    panelClass: 'image-preview-dialog-panel',
  });
}

@Component({
  selector: 'app-image-preview-dialog',
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  host: { '(keydown)': 'onKeydown($event)' },
  template: `
    <header class="preview-head">
      <h2>{{ data.title }}</h2>
      <div class="preview-actions">
        <div class="zoom-controls" role="group" aria-label="Zoom controls" i18n-aria-label>
          <button
            type="button"
            class="zoom-btn"
            [disabled]="zoom() <= minZoom"
            (click)="zoomOut()"
            aria-label="Zoom out"
            i18n-aria-label
          >
            <mat-icon fontIcon="bi-dash-lg" />
          </button>
          <button
            type="button"
            class="zoom-level"
            (click)="resetZoom()"
            [attr.aria-label]="'Reset zoom (' + zoom() + '%)'"
            title="Reset to fit"
            i18n-title
          >
            {{ zoom() }}%
          </button>
          <button
            type="button"
            class="zoom-btn"
            [disabled]="zoom() >= maxZoom"
            (click)="zoomIn()"
            aria-label="Zoom in"
            i18n-aria-label
          >
            <mat-icon fontIcon="bi-plus-lg" />
          </button>
        </div>

        <button
          type="button"
          class="close-btn"
          mat-dialog-close
          aria-label="Close image preview"
          i18n-aria-label
        >
          <mat-icon fontIcon="bi-x-lg" />
        </button>
      </div>
    </header>

    <div class="preview-stage" [class.zoomed]="zoom() > 100">
      <img
        #previewImg
        [src]="data.src"
        [alt]="data.alt"
        [style.width.px]="scaledWidth()"
        (dblclick)="toggleZoom()"
      />
    </div>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      max-height: calc(100vh - 32px);
      background: #fff;
      border-radius: 16px;
      overflow: hidden;
    }

    .preview-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 12px 16px 12px 20px;
      border-bottom: 1px solid var(--border);
      background: #fff;
      flex: none;
    }

    h2 {
      margin: 0;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 15px;
      font-weight: 700;
      color: var(--dark);
      letter-spacing: -0.01em;
    }

    .preview-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: none;
    }

    .zoom-controls {
      display: inline-flex;
      align-items: center;
      height: 36px;
      padding: 2px;
      border: 1px solid var(--border);
      border-radius: 8px;
      background: var(--light);
    }

    .zoom-btn,
    .zoom-level,
    .close-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      background: transparent;
      color: var(--dark);
      font: inherit;
      cursor: pointer;
      transition: background-color 0.15s ease, color 0.15s ease;

      &:focus-visible {
        outline: 2px solid var(--primary);
        outline-offset: 2px;
      }
    }

    .zoom-btn {
      width: 30px;
      height: 30px;
      border-radius: 6px;
      font-size: 14px;

      &:hover:not(:disabled) {
        background: var(--tint);
        color: var(--primary);
      }

      &:disabled {
        opacity: 0.35;
        cursor: default;
      }
    }

    .zoom-level {
      min-width: 50px;
      height: 30px;
      padding: 0 6px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: var(--dark);

      &:hover {
        background: var(--tint);
        color: var(--primary);
      }
    }

    .close-btn {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      font-size: 15px;
      color: var(--muted);

      &:hover {
        background: var(--tint);
        color: var(--primary);
      }
    }

    .preview-stage {
      flex: 1 1 auto;
      min-height: 220px;
      max-height: calc(100vh - 96px);
      overflow: auto;
      display: flex;
      padding: 20px;
      background: var(--light);
    }

    .preview-stage img {
      display: block;
      margin: auto;
      max-width: 100%;
      max-height: calc(100vh - 136px);
      width: auto;
      height: auto;
      object-fit: contain;
      cursor: zoom-in;
      user-select: none;
    }

    .preview-stage.zoomed img {
      max-width: none;
      max-height: none;
      cursor: zoom-out;
    }

    @media (max-width: 600px) {
      .preview-head {
        padding: 10px 12px 10px 14px;
        gap: 10px;
      }
      h2 {
        font-size: 14px;
      }
      .zoom-level {
        min-width: 44px;
        font-size: 11px;
      }
      .preview-stage {
        padding: 12px;
      }
    }
  `,
})
export class ImagePreviewDialog {
  protected readonly data = inject<ImagePreviewData>(MAT_DIALOG_DATA);
  protected readonly minZoom = ZOOM_STEPS[0];
  protected readonly maxZoom = ZOOM_STEPS[ZOOM_STEPS.length - 1];
  protected readonly zoom = signal<number>(ZOOM_STEPS[0]);
  protected readonly scaledWidth = signal<number | null>(null);

  private baseWidth: number | null = null;
  private readonly imgRef = viewChild<ElementRef<HTMLImageElement>>('previewImg');

  protected zoomIn(): void {
    const idx = ZOOM_STEPS.findIndex((s) => s > this.zoom());
    if (idx >= 0) this.applyZoom(ZOOM_STEPS[idx]);
  }

  protected zoomOut(): void {
    const next = [...ZOOM_STEPS].reverse().find((s) => s < this.zoom());
    if (next !== undefined) this.applyZoom(next);
  }

  protected resetZoom(): void {
    this.applyZoom(this.minZoom);
  }

  protected toggleZoom(): void {
    this.applyZoom(this.zoom() > this.minZoom ? this.minZoom : 175);
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      this.zoomIn();
    } else if (event.key === '-') {
      event.preventDefault();
      this.zoomOut();
    } else if (event.key === '0') {
      event.preventDefault();
      this.resetZoom();
    }
  }

  private applyZoom(next: number): void {
    if (next <= this.minZoom) {
      this.baseWidth = null;
      this.scaledWidth.set(null);
      this.zoom.set(this.minZoom);
      return;
    }
    if (this.baseWidth === null) {
      const el = this.imgRef()?.nativeElement;
      const measured = el ? el.getBoundingClientRect().width : 0;
      if (measured > 0) this.baseWidth = measured;
    }
    this.zoom.set(next);
    this.scaledWidth.set(this.baseWidth ? Math.round((this.baseWidth * next) / 100) : null);
  }
}
