import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { mailto } from '../../core/site-content';

@Component({
  selector: 'app-cta',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './cta.html',
  styleUrl: './cta.scss',
})
export class Cta {
  protected readonly contactLink = mailto($localize`SOFICloud Product Inquiry`);
}
