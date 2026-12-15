import { Component, Injector, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { WHY_REASONS, WhyReason } from '../../core/why-soficloud';

@Component({
  selector: 'app-why-soficloud',
  imports: [RouterLink, MatButtonModule, MatIconModule],
  templateUrl: './why-soficloud.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './why-soficloud.scss',
})
export class WhySoficloud {
  private readonly injector = inject(Injector);
  protected readonly reasons = WHY_REASONS;

  /** The dialog code is loaded on first click, keeping MatDialog out of the initial bundle. */
  protected async open(reason: WhyReason): Promise<void> {
    const { openWhyReason } = await import('./why-reason-dialog');
    openWhyReason(this.injector, reason);
  }
}
