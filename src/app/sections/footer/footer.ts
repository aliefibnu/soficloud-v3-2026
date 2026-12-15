import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import {
  COMPANY,
  FEATURE_LINKS,
  NAV_LINKS,
  RESOURCE_LINKS,
  SOLUTION_LINKS,
  WHATSAPP_LINK,
} from '../../core/site-content';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, MatDividerModule, MatIconModule],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './footer.scss',
})
export class Footer {
  protected readonly links = NAV_LINKS.map((l) =>
    l.route === '/about' ? { ...l, label: $localize`About SOFICloud` } : l,
  );
  protected readonly features = FEATURE_LINKS;
  protected readonly solutions = SOLUTION_LINKS;
  protected readonly resources = RESOURCE_LINKS;
  protected readonly company = COMPANY;
  protected readonly whatsapp = WHATSAPP_LINK;
  protected readonly year = new Date().getFullYear();
}
