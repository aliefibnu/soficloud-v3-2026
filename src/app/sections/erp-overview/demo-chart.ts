import {
  Component,
  computed,
  input,
  linkedSignal,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import {
  ChartConfig,
  ChartMode,
  ChartSeries,
  formatAmount,
  formatNumber,
} from '../../core/dashboard-demo';

const W = 600;
const BASE = 176;
const GRID_ROWS = [4, 47, 90, 133, 176];

interface Bar {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
}
interface Line {
  points: string;
  area: string | null;
  color: string;
  dashed: boolean;
  dots: { cx: number; cy: number }[];
}

/** SVG chart ported from SOFICloud v75 dashboard-demo.js renderChart(). */
@Component({
  selector: 'app-demo-chart',
  templateUrl: './demo-chart.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  host: { class: 'dd-panel dd-chart-panel', '[style.--chart-periods]': 'config().dates.length' },
})
export class DemoChart {
  readonly config = input.required<ChartConfig>();

  protected readonly W = W;
  protected readonly gridRows = GRID_ROWS;

  protected readonly modes = computed<[ChartMode, string][]>(() => {
    const modes: [ChartMode, string][] = [
      ['line', $localize`Line`],
      ['bar', $localize`Bar`],
    ];
    if (this.config().allowArea) modes.push(['area', $localize`Area detail`]);
    return modes;
  });

  protected readonly mode = linkedSignal<ChartMode>(() => this.config().initialMode ?? 'line');
  protected readonly withPrevious = signal(false);
  protected readonly selected = linkedSignal(() => this.config().dates.length - 1);

  protected readonly series = computed<ChartSeries[]>(() => {
    const c = this.config();
    return this.withPrevious() && c.previous ? [...c.series, ...c.previous] : c.series;
  });

  protected readonly subtitle = computed(() => {
    const c = this.config();
    return this.withPrevious() && c.previousLabel
      ? `${c.subtitle} · ${c.previousLabel}`
      : c.subtitle;
  });

  protected readonly scale = computed(() => {
    const c = this.config();
    return [4, 3, 2, 1, 0].map((i) => formatNumber((c.max * i) / 4) + (c.unit === '%' ? '%' : ''));
  });

  private readonly spacing = computed(() => W / this.config().dates.length);
  private x(i: number) {
    return (i + 0.5) * this.spacing();
  }
  private y(v: number) {
    return BASE - (v * 172) / this.config().max;
  }

  protected readonly targets = computed(() =>
    this.series()
      .filter((s) => s.role === 'target')
      .map((s) => ({ y: this.y(s.values[0]), color: s.color })),
  );

  protected readonly bars = computed<Bar[]>(() => {
    if (this.mode() !== 'bar') return [];
    const plotted = this.series().filter((s) => s.role !== 'target');
    const groupWidth = this.spacing() * 0.72;
    const pitch = groupWidth / plotted.length;
    return plotted.flatMap((s, si) =>
      s.values.map((v, i) => ({
        x: this.x(i) - groupWidth / 2 + si * pitch,
        y: this.y(v),
        w: pitch * 0.82,
        h: BASE - this.y(v),
        color: s.color,
      })),
    );
  });

  protected readonly lines = computed<Line[]>(() => {
    if (this.mode() === 'bar') return [];
    const primary = this.config().series.length;
    return this.series()
      .map((s, si) => ({ s, si }))
      .filter(({ s }) => s.role !== 'target')
      .map(({ s, si }) => {
        const pts = s.values.map((v, i) => `${this.x(i)},${this.y(v)}`).join(' ');
        const last = s.values.length - 1;
        return {
          points: pts,
          area:
            this.mode() === 'area' ? `${this.x(0)},${BASE} ${pts} ${this.x(last)},${BASE}` : null,
          color: s.color,
          dashed: si >= primary,
          dots: s.values.map((v, i) => ({ cx: this.x(i), cy: this.y(v) })),
        };
      });
  });

  protected readonly pointLabels = computed(() => {
    if (this.mode() !== 'area') return [];
    return this.series()[0].values.map((v, i) => ({
      left: this.x(i) / 6,
      top: this.y(v) / 1.8,
      text: `${Math.round(v)}%`,
    }));
  });

  protected readonly readout = computed(() => {
    const c = this.config();
    const i = this.selected();
    return {
      label: c.dates[i][1],
      values: this.series().map((s) => ({
        name: s.name,
        value: formatAmount(s.values[i], c.unit),
      })),
    };
  });

  protected fmt(v: number) {
    return formatAmount(v, this.config().unit);
  }
}
