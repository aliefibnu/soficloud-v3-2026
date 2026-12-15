import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ARCHITECTURE, CUSTOM_MODULES, mailto } from '../../core/site-content';

@Component({
  selector: 'app-infrastructure',
  imports: [MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './infrastructure.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './infrastructure.scss',
})
export class Infrastructure {
  protected readonly architecture = ARCHITECTURE;
  protected readonly customModules = CUSTOM_MODULES;
  protected readonly requestLink = mailto($localize`SOFICloud Custom Module Request`);
}
