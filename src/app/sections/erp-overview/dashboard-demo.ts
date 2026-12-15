import {
  Component,
  ElementRef,
  ViewEncapsulation,
  afterRenderEffect,
  computed,
  signal,
  viewChild,
  ChangeDetectionStrategy,
} from '@angular/core';
import { DemoChart } from './demo-chart';
import {
  DEMO_DRILLS,
  DEMO_VIEWS,
  DemoView,
  DrillEntry,
  FINANCE_POSITION,
  INCOME_CHART,
} from '../../core/dashboard-demo';

interface OpenDrill {
  entry: DrillEntry;
  description: string;
  trigger: HTMLElement;
  scroll: number;
}

/** Interactive ERP workspace demo, ported from SOFICloud v75 dashboard-demo.js. */
@Component({
  selector: 'app-dashboard-demo',
  imports: [DemoChart],
  templateUrl: './dashboard-demo.html',
  styleUrl: './dashboard-demo.scss',
  // Shared by the nested chart component; every selector is prefixed with dd- / .dashboard-demo.
  changeDetection: ChangeDetectionStrategy.Eager,
  encapsulation: ViewEncapsulation.None,
})
export class DashboardDemo {
  protected readonly views = DEMO_VIEWS;
  protected readonly drills = DEMO_DRILLS;
  protected readonly position = FINANCE_POSITION;
  protected readonly incomeChart = INCOME_CHART;
  protected readonly balanceSheetNote = $localize`Balance sheet summary · Rp million`;
  protected readonly tableHint = $localize`Click a document or account to see its detail.`;

  protected readonly activeKey = signal('dashboard');
  protected readonly view = computed<DemoView>(() =>
    this.views.find((v) => v.key === this.activeKey())!,
  );
  protected readonly drill = signal<OpenDrill | null>(null);
  protected readonly query = signal('');
  protected readonly status = signal('');

  /** Whether the workspace is scrolled to the analysis part (controls the jump button). */
  protected readonly atAnalysis = signal(false);
  protected readonly canScroll = signal(false);

  private readonly workspace = viewChild.required<ElementRef<HTMLElement>>('workspace');
  private readonly drillBack = viewChild<ElementRef<HTMLButtonElement>>('drillBack');

  constructor() {
    // Re-measure after a module or drill change has rendered.
    afterRenderEffect(() => {
      this.activeKey();
      this.drill();
      this.updateJump();
    });
  }

  protected valueOf(label: string): string {
    return this.drills.get(label)?.value ?? '';
  }

  protected matches(row: string[]): boolean {
    const q = this.query().trim().toLowerCase();
    return !q || row[0].toLowerCase().includes(q);
  }

  protected noMatches(rows: string[][]): boolean {
    return !rows.some((row) => this.matches(row));
  }

  protected showModule(view: DemoView): void {
    this.drill.set(null);
    this.query.set('');
    this.activeKey.set(view.key);
    this.workspace().nativeElement.scrollTop = 0;
    this.status.set($localize`${view.title}:module: opened.`);
  }

  protected openDrill(label: string, description: string, event: Event): void {
    const entry = this.drills.get(label);
    if (!entry) return;
    const ws = this.workspace().nativeElement;
    this.drill.set({
      entry,
      description,
      trigger: event.currentTarget as HTMLElement,
      scroll: ws.scrollTop,
    });
    ws.scrollTop = 0;
    queueMicrotask(() => this.drillBack()?.nativeElement.focus({ preventScroll: true }));
  }

  protected closeDrill(): void {
    const open = this.drill();
    if (!open) return;
    this.drill.set(null);
    const ws = this.workspace().nativeElement;
    // Restore the summary scroll position and focus once the summary is back.
    setTimeout(() => {
      ws.scrollTop = open.scroll;
      open.trigger.isConnected && open.trigger.focus({ preventScroll: true });
    });
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.drill()) {
      event.preventDefault();
      this.closeDrill();
    }
  }

  protected updateJump(): void {
    const ws = this.workspace().nativeElement;
    this.canScroll.set(!this.drill() && ws.scrollHeight > ws.clientHeight + 2);
    const next = ws.querySelector<HTMLElement>('[data-analysis]');
    if (!next) return;
    const target = next.getBoundingClientRect().top - ws.getBoundingClientRect().top;
    this.atAnalysis.set(target <= 24 || ws.scrollTop + ws.clientHeight >= ws.scrollHeight - 2);
  }

  protected jump(): void {
    const ws = this.workspace().nativeElement;
    const next = ws.querySelector<HTMLElement>('[data-analysis]');
    if (!next) return;
    const top = this.atAnalysis()
      ? 0
      : ws.scrollTop + next.getBoundingClientRect().top - ws.getBoundingClientRect().top - 16;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    ws.scrollTo({ top, behavior: reduce ? 'instant' : 'smooth' });
  }
}
