import { Component, DestroyRef, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { INDUSTRY_SLIDES } from '../../core/industry-hero';

const AUTOPLAY_MS = 7000;

@Component({
  selector: 'app-industry-hero',
  imports: [RouterLink, MatButtonModule, MatIconModule],
  templateUrl: './industry-hero.html',
  styleUrl: './industry-hero.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  host: {
    '(mouseenter)': 'paused.set(true)',
    '(mouseleave)': 'paused.set(false)',
    '(focusin)': 'paused.set(true)',
    '(focusout)': 'paused.set(false)',
  },
})
export class IndustryHero {
  protected readonly slides = INDUSTRY_SLIDES;
  protected readonly active = signal(0);
  protected readonly paused = signal(false);

  constructor() {
    const reduceMotion =
      typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof window === 'undefined') return;

    const timer = setInterval(() => {
      if (!this.paused()) this.step(1);
    }, AUTOPLAY_MS);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  protected select(index: number): void {
    this.active.set(index);
  }

  protected step(delta: number): void {
    const n = this.slides.length;
    this.active.update((i) => (i + delta + n) % n);
  }
}
