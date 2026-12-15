import { Component, Injector, inject, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { WhyReason } from '../../core/why-soficloud';

export function openWhyReason(injector: Injector, reason: WhyReason): void {
  injector.get(MatDialog).open(WhyReasonDialog, {
    data: reason,
    width: '640px',
    maxWidth: 'calc(100vw - 32px)',
    autoFocus: 'dialog',
    panelClass: 'why-dialog-panel',
  });
}

@Component({
  selector: 'app-why-reason-dialog',
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="why-dialog" [attr.data-tone]="reason.tone">
      <div mat-dialog-title class="head">
        <span class="icon"><mat-icon [fontIcon]="reason.icon" /></span>
        <h2>{{ reason.title }}</h2>
      </div>
      <mat-dialog-content>
        @for (p of reason.detail; track $index) {
          <p>{{ p }}</p>
        }
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button mat-dialog-close i18n="dialog button|Closes the dialog">Close</button>
      </mat-dialog-actions>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './why-soficloud.scss',
})
export class WhyReasonDialog {
  protected readonly reason = inject<WhyReason>(MAT_DIALOG_DATA);
}
