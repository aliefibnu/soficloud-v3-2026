import { Component, Injector, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DashboardDemo } from './dashboard-demo';
import { WHATSAPP_LINK } from '../../core/site-content';

/** v75 "#erp-overview": intro + interactive workspace demo. */
@Component({
  selector: 'app-erp-overview',
  imports: [RouterLink, MatButtonModule, MatIconModule, DashboardDemo],
  templateUrl: './erp-overview.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './erp-overview.scss',
})
export class ErpOverview {
  private readonly injector = inject(Injector);
  protected readonly whatsapp = WHATSAPP_LINK;

  protected async openVideo(): Promise<void> {
    const { openBrandVideo } = await import('./brand-video-dialog');
    openBrandVideo(this.injector);
  }
}
