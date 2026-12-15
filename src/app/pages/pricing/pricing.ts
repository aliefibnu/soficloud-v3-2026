import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Cta } from '../../sections/cta/cta';
import { PRICING, PRICING_FACTORS, PRICING_INCLUSIONS } from '../../core/pricing';

@Component({
  selector: 'app-pricing',
  imports: [RouterLink, MatButtonModule, MatCardModule, MatIconModule, Cta],
  templateUrl: './pricing.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './pricing.scss',
})
export class Pricing {
  protected readonly pricing = PRICING;
  protected readonly inclusions = PRICING_INCLUSIONS;
  protected readonly factors = PRICING_FACTORS;
}
