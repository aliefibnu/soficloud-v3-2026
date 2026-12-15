import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MODULES } from '../../core/site-content';

@Component({
  selector: 'app-modules',
  imports: [RouterLink, MatCardModule, MatIconModule],
  templateUrl: './modules.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './modules.scss',
})
export class Modules {
  protected readonly items = MODULES;
}
