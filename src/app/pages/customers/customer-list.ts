import { Component, computed, signal, ChangeDetectionStrategy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Cta } from '../../sections/cta/cta';
import { CUSTOMERS } from '../../core/customers';

/** Sort key that ignores the "PT " company prefix. */
const sortKey = (name: string) => name.replace(/^PT\s+/i, '').toLowerCase();

/** /customers: every customer logo with its name, filterable by name. */
@Component({
  selector: 'app-customer-list',
  imports: [MatIconModule, Cta],
  templateUrl: './customer-list.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './customer-list.scss',
})
export class CustomerList {
  protected readonly all = [...CUSTOMERS].sort((a, b) =>
    sortKey(a.name).localeCompare(sortKey(b.name)),
  );
  protected readonly query = signal('');
  protected readonly shown = computed(() => {
    const q = this.query().trim().toLowerCase();
    return q ? this.all.filter((c) => c.name.toLowerCase().includes(q)) : this.all;
  });
}
