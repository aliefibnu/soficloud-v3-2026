import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { BENEFITS } from '../../core/site-content';

@Component({
  selector: 'app-benefits',
  imports: [MatCardModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './benefits.html',
})
export class Benefits {
  protected readonly items = BENEFITS;
}
