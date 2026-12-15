import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { LOCATIONS } from '../../core/site-content';

@Component({
  selector: 'app-access',
  imports: [MatCardModule, MatIconModule],
  templateUrl: './access.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './access.scss',
})
export class Access {
  protected readonly locations = LOCATIONS;
}
