import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { DIFFERENCES } from '../../core/site-content';

@Component({
  selector: 'app-difference',
  imports: [MatCardModule, MatIconModule],
  templateUrl: './difference.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './difference.scss',
})
export class Difference {
  protected readonly items = DIFFERENCES;
}
