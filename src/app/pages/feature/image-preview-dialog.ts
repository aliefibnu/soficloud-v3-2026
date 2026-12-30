import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

export interface ImagePreviewData {
  src: string;
  alt: string;
  title: string;
}

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const STEP = 0.25;

export function openImagePreview(injector: Injector, data: ImagePreviewData): void {
  injector.get(MatDialog).open(ImagePreviewDialog, {
    data,
    width: '100vw',
    height: '100vh',
    maxWidth: '100vw',
    maxHeight: '100vh',
    autoFocus: 'dialog',
    panelClass: 'whatsapp-preview-panel',
    backdropClass: 'whatsapp-preview-backdrop',
  });
}

/** Full-viewport WhatsApp-style image lightbox with wheel zoom, double-click zoom, and drag-to-pan. */
@Component({
  selector: 'app-image-preview-dialog',
  imports: [MatDialogModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  host: {
    '(keydown)': 'onKeydown($event)',
    '(window:pointermove)': 'onPointerMove($event)',
    '(window:pointerup)': 'onPointerUp()',
    '(window:pointercancel)': 'onPointerUp()',
  },
  template: `
    <div class="viewer" (click)="onBackdropClick($event)">
      <header class="topbar" (click)="$event.stopPropagation()">
        <span class="title">{{ data.title }}</span>

        <div class="controls" role="group" aria-label="Zoom controls" i18n-aria-label>
          <button
            type="button"
            class="icon-btn"
            [disabled]="scale() <= minScale"
            (click)="zoomBy(-STEP)"
            aria-label="Zoom out"
            i18n-aria-label
          >
            <mat-icon fontIcon="bi-zoom-out" />
          </button>

          <button
            type="button"
            class="pct-btn"
            (click)="reset()"
            [attr.aria-label]="'Reset zoom (' + zoomPercent() + '%)'"
            title="Reset zoom"
            i18n-title
          >
            {{ zoomPercent() }}%
          </button>

          <button
            type="button"
            class="icon-btn"
            [disabled]="scale() >= maxScale"
            (click)="zoomBy(STEP)"
            aria-label="Zoom in"
            i18n-aria-label
          >
            <mat-icon fontIcon="bi-zoom-in" />
          </button>

          <span class="sep" aria-hidden="true"></span>

          <button
            type="button"
            class="icon-btn close-btn"
            (click)="close()"
            aria-label="Close image preview"
            i18n-aria-label
          >
            <mat-icon fontIcon="bi-x-lg" />
          </button>
        </div>
      </header>

      <div
        #stage
        class="stage"
        [class.zoomed]="scale() > 1"
        [class.dragging]="dragging()"
        (wheel)="onWheel($event)"
      >
        <img
          #img
          [src]="data.src"
          [alt]="data.alt"
          draggable="false"
          [style.transform]="transform()"
          [class.no-transition]="dragging()"
          (click)="$event.stopPropagation()"
          (dblclick)="onDoubleClick($event)"
          (pointerdown)="onPointerDown($event)"
        />
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      width: 100vw;
      height: 100vh;
    }

    .viewer {
      position: relative;
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 100%;
      color: #f1f5f9;
      user-select: none;
    }

    .topbar {
      position: relative;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      height: 60px;
      padding: 0 20px;
      background: linear-gradient(180deg, rgba(11, 20, 26, 0.78), rgba(11, 20, 26, 0));
      flex: none;
    }

    .title {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 14px;
      font-weight: 600;
      color: rgba(255, 255, 255, 0.92);
    }

    .controls {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      flex: none;
    }

    .icon-btn,
    .pct-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      background: transparent;
      color: rgba(255, 255, 255, 0.9);
      font: inherit;
      cursor: pointer;
      border-radius: 999px;
      transition: background-color 0.15s ease, opacity 0.15s ease;

      &:hover:not(:disabled) {
        background: rgba(255, 255, 255, 0.12);
      }

      &:focus-visible {
        outline: 2px solid rgba(255, 255, 255, 0.75);
        outline-offset: 2px;
      }

      &:disabled {
        opacity: 0.32;
        cursor: default;
      }
    }

    .icon-btn {
      width: 38px;
      height: 38px;
      font-size: 17px;
    }

    .pct-btn {
      min-width: 52px;
      height: 32px;
      padding: 0 8px;
      font-size: 12px;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      color: rgba(255, 255, 255, 0.88);
    }

    .sep {
      width: 1px;
      height: 20px;
      margin: 0 6px;
      background: rgba(255, 255, 255, 0.2);
    }

    .stage {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 12px 28px 28px;
      touch-action: none;
    }

    .stage img {
      display: block;
      max-width: min(1160px, 100%);
      max-height: 100%;
      width: auto;
      height: auto;
      object-fit: contain;
      background: #fff;
      border-radius: 10px;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
      transform-origin: center center;
      transition: transform 0.2s cubic-bezier(0.2, 0, 0, 1);
      cursor: zoom-in;
      will-change: transform;
    }

    .stage img.no-transition {
      transition: none;
    }

    .stage.zoomed img {
      cursor: grab;
    }

    .stage.zoomed.dragging img {
      cursor: grabbing;
    }

    @media (max-width: 600px) {
      .topbar {
        height: 54px;
        padding: 0 10px 0 14px;
      }
      .title {
        font-size: 13px;
      }
      .icon-btn {
        width: 34px;
        height: 34px;
        font-size: 16px;
      }
      .pct-btn {
        min-width: 44px;
        font-size: 11px;
      }
      .stage {
        padding: 8px 12px 16px;
      }
    }
  `,
})
export class ImagePreviewDialog {
  private readonly dialogRef = inject(MatDialogRef<ImagePreviewDialog>);
  protected readonly data = inject<ImagePreviewData>(MAT_DIALOG_DATA);
  protected readonly minScale = MIN_SCALE;
  protected readonly maxScale = MAX_SCALE;
  protected readonly STEP = STEP;

  protected readonly scale = signal(1);
  protected readonly panX = signal(0);
  protected readonly panY = signal(0);
  protected readonly dragging = signal(false);

  protected readonly zoomPercent = computed(() => Math.round(this.scale() * 100));
  protected readonly transform = computed(
    () => `translate3d(${this.panX()}px, ${this.panY()}px, 0) scale(${this.scale()})`,
  );

  private readonly stageRef = viewChild<ElementRef<HTMLElement>>('stage');
  private readonly imgRef = viewChild<ElementRef<HTMLImageElement>>('img');

  private dragStartX = 0;
  private dragStartY = 0;
  private originPanX = 0;
  private originPanY = 0;
  private pointerId: number | null = null;

  protected close(): void {
    this.dialogRef.close();
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget || event.target === this.stageRef()?.nativeElement) {
      this.close();
    }
  }

  protected zoomBy(delta: number, clientX?: number, clientY?: number): void {
    this.setScale(this.scale() + delta, clientX, clientY);
  }

  protected reset(): void {
    this.scale.set(1);
    this.panX.set(0);
    this.panY.set(0);
  }

  protected onDoubleClick(event: MouseEvent): void {
    event.stopPropagation();
    if (this.scale() > 1) {
      this.reset();
    } else {
      this.setScale(2, event.clientX, event.clientY);
    }
  }

  protected onWheel(event: WheelEvent): void {
    event.preventDefault();
    const delta = event.deltaY < 0 ? STEP : -STEP;
    this.zoomBy(delta, event.clientX, event.clientY);
  }

  protected onPointerDown(event: PointerEvent): void {
    if (this.scale() <= 1 || event.button !== 0) return;
    event.preventDefault();
    this.dragging.set(true);
    this.pointerId = event.pointerId;
    this.dragStartX = event.clientX;
    this.dragStartY = event.clientY;
    this.originPanX = this.panX();
    this.originPanY = this.panY();
  }

  protected onPointerMove(event: PointerEvent): void {
    if (!this.dragging() || event.pointerId !== this.pointerId) return;
    const nextX = this.originPanX + (event.clientX - this.dragStartX);
    const nextY = this.originPanY + (event.clientY - this.dragStartY);
    const clamped = this.clampPan(nextX, nextY, this.scale());
    this.panX.set(clamped.x);
    this.panY.set(clamped.y);
  }

  protected onPointerUp(): void {
    this.dragging.set(false);
    this.pointerId = null;
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      this.zoomBy(STEP);
    } else if (event.key === '-') {
      event.preventDefault();
      this.zoomBy(-STEP);
    } else if (event.key === '0') {
      event.preventDefault();
      this.reset();
    }
  }

  private setScale(raw: number, clientX?: number, clientY?: number): void {
    const prev = this.scale();
    const next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.round(raw * 100) / 100));
    if (next === prev) return;
    if (next === 1) {
      this.reset();
      return;
    }

    let nextX = this.panX();
    let nextY = this.panY();
    const stage = this.stageRef()?.nativeElement;
    if (stage && clientX !== undefined && clientY !== undefined) {
      // Keep the clicked/wheeled point visually anchored while zooming, like WhatsApp.
      const rect = stage.getBoundingClientRect();
      const offsetX = clientX - (rect.left + rect.width / 2);
      const offsetY = clientY - (rect.top + rect.height / 2);
      const ratio = next / prev;
      nextX = offsetX - (offsetX - nextX) * ratio;
      nextY = offsetY - (offsetY - nextY) * ratio;
    } else {
      const ratio = next / prev;
      nextX *= ratio;
      nextY *= ratio;
    }

    const clamped = this.clampPan(nextX, nextY, next);
    this.scale.set(next);
    this.panX.set(clamped.x);
    this.panY.set(clamped.y);
  }

  private clampPan(x: number, y: number, scale: number): { x: number; y: number } {
    const stage = this.stageRef()?.nativeElement;
    const img = this.imgRef()?.nativeElement;
    if (!stage || !img) return { x, y };

    const sRect = stage.getBoundingClientRect();
    const baseW = img.offsetWidth;
    const baseH = img.offsetHeight;
    const maxX = Math.max(0, (baseW * scale - sRect.width + 48) / 2);
    const maxY = Math.max(0, (baseH * scale - sRect.height + 48) / 2);
    return {
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y)),
    };
  }
}
