import { Component, Injector, computed, inject, input, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Cta } from '../../sections/cta/cta';
import { FeatureDetail, FeaturePageContent } from '../../core/features/feature-page';
import { ImagePreviewSlot, isImagePreviewEnabled } from '../../core/features/image-preview-config';
import { FEATURE_LINKS } from '../../core/site-content';

/** Split a title so its accent phrase can be rendered in the brand colour. */
function splitTitle(d: FeatureDetail): [string, string, string] {
  const i = d.title.indexOf(d.accent);
  if (i < 0) return [d.title, '', ''];
  return [d.title.slice(0, i), d.accent, d.title.slice(i + d.accent.length)];
}

/**
 * Template for every /features/* and /solutions/* page. The route resolves `content`
 * (see app.routes.ts), which is bound here through component input binding.
 */
@Component({
  selector: 'app-feature-page',
  imports: [RouterLink, MatButtonModule, MatCardModule, MatIconModule, Cta],
  templateUrl: './feature-page.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './feature-page.scss',
})
export class FeaturePage {
  private readonly injector = inject(Injector);
  readonly content = input.required<FeaturePageContent>();

  /** Related feature pages, resolved to their menu entries. */
  protected readonly related = computed(() =>
    (this.content().related?.routes ?? [])
      .map((route) => FEATURE_LINKS.find((f) => f.route === route))
      .filter((f) => f !== undefined),
  );

  /** Where "Explore Features" scrolls: the section right under the hero. */
  protected readonly exploreTarget = computed(() => {
    const c = this.content();
    const relatedOnTop = this.related().length > 0 && c.related?.position !== 'bottom';
    return c.highlights || relatedOnTop ? 'features' : c.details[0]?.id;
  });

  /** Label of the hero's secondary button when the page does not set its own. */
  protected readonly exploreFallback = $localize`Explore Features`;

  protected readonly details = computed(() =>
    this.content().details.map((d) => ({ ...d, titleParts: splitTitle(d) })),
  );

  protected canPreview(slot: ImagePreviewSlot, image?: string): boolean {
    return isImagePreviewEnabled(slot, image);
  }

  /** Loaded on first click so MatDialog stays out of the initial bundle. */
  protected async openPreview(src: string, title: string, alt: string): Promise<void> {
    const { openImagePreview } = await import('./image-preview-dialog');
    openImagePreview(this.injector, { src, title, alt });
  }
}
