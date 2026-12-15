import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CUSTOMERS } from '../../core/customers';

/** Running customer logo strip (two rows moving in opposite directions). */
@Component({
  selector: 'app-customers',
  imports: [MatIconModule, RouterLink],
  templateUrl: './customers.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './customers.scss',
})
export class Customers {
  private readonly half = Math.ceil(CUSTOMERS.length / 2);
  protected readonly rows = [CUSTOMERS.slice(0, this.half), CUSTOMERS.slice(this.half)];
  protected readonly paused = signal(false);
}
