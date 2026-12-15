import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { OPERATIONS } from '../../core/site-content';

@Component({
  selector: 'app-operations',
  imports: [MatIconModule],
  templateUrl: './operations.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './operations.scss',
})
export class Operations {
  protected readonly items = OPERATIONS;
}
