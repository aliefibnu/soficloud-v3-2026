import { DeferBlockState, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

// jsdom has no IntersectionObserver; @defer (on viewport) needs one to register.
globalThis.IntersectionObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
} as unknown as typeof IntersectionObserver;

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the hero heading on the home route', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Keep Growing');
  });

  it('should render the procurement page', async () => {
    const harness = await RouterTestingHarness.create('/features/procurement');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('Professionally Manage Procurement');
    expect(el.querySelector('#purchase-order')).toBeTruthy();
  });

  it('should render the fixed asset page', async () => {
    const harness = await RouterTestingHarness.create('/features/fixed-asset');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('Manage Fixed Assets');
    expect(el.querySelector('#revaluation')).toBeTruthy();
  });

  it('should render the sales page', async () => {
    const harness = await RouterTestingHarness.create('/features/sales');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('Win New Customers');
    expect(el.querySelector('#credit-limit')).toBeTruthy();
  });

  it('should render the cash & bank page', async () => {
    const harness = await RouterTestingHarness.create('/features/cash-bank');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('Effective Internal Control');
    expect(el.querySelector('#billing-payment')).toBeTruthy();
  });

  it('should render the transaction analysis page', async () => {
    const harness = await RouterTestingHarness.create('/features/transaction-analysis-report');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('Accurate Reports');
    expect(el.querySelectorAll('#financial-statements .checklist li').length).toBe(9);
  });

  it.each([
    ['/features/accounting-process', 'Accurate, Automatic Journals', '#period-13'],
    ['/features/inventory', 'Track Inventory in Real Time', '#lot-number'],
    ['/features/ar-ap-module', 'Manage Receivables and Payables', '#aging-analysis'],
    ['/features/forex-gain-loss', 'Calculate and Journal Exchange Differences', '#forex-reversal'],
    ['/features/recurring-journal', 'Close the Monthly Books', '#template-journal'],
  ])('should render %s', async (url, heading, section) => {
    const harness = await RouterTestingHarness.create(url);
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain(heading);
    expect(el.querySelector(section)).toBeTruthy();
  });

  it.each([
    ['/solutions/manufacture-companies', 'Run Your Factory', '#mrp'],
    ['/solutions/construction-companies', 'Control Every Project', '#project-budgeting'],
    ['/solutions/distribution-companies', 'Sell and Deliver', '#delivery-planning'],
    ['/solutions/service-companies', 'Run Your Service Business', '#cost-center'],
  ])('should render %s with related feature links', async (url, heading, section) => {
    const harness = await RouterTestingHarness.create(url);
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain(heading);
    expect(el.querySelector(section)).toBeTruthy();
    expect(el.querySelectorAll('.related-card').length).toBe(6);
  });

  it('should render the manufacturing feature page with examples and key features', async () => {
    const harness = await RouterTestingHarness.create('/features/manufacturing');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('Control Production');
    expect(el.querySelectorAll('.detail .example').length).toBe(6);
    expect(el.querySelectorAll('.key-feature').length).toBe(12);
    expect(el.querySelectorAll('#connected .related-card').length).toBe(5);
  });

  it('should render the workflow & approval page', async () => {
    const harness = await RouterTestingHarness.create('/features/workflow-approval');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('Clear Authority');
    expect(el.querySelectorAll('.detail .example').length).toBe(5);
  });

  it('should render the project costing page', async () => {
    const harness = await RouterTestingHarness.create('/features/project-costing');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('Control Projects, Costs');
    expect(el.querySelectorAll('.detail .example').length).toBe(6);
    expect(el.querySelectorAll('.key-feature').length).toBe(12);
  });

  it.each([
    ['/resources/implementation', 'A Proven Path', '#business-blueprint'],
    ['/resources/re-training', 'Keep Your Team Confident', '#re-implementation'],
  ])('should render %s', async (url, heading, section) => {
    const harness = await RouterTestingHarness.create(url);
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain(heading);
    expect(el.querySelector(section)).toBeTruthy();
  });

  it('should render the pricing page', async () => {
    const harness = await RouterTestingHarness.create('/pricing');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('SOFICloud ERP');
    expect(el.querySelector('.price-head strong')?.textContent).toContain('Rp 2,500,000');
    expect(el.querySelectorAll('.included dl > div').length).toBe(10);
  });

  it('should switch industry slides on the home hero', async () => {
    const harness = await RouterTestingHarness.create('/');
    const el = harness.routeNativeElement!;
    const visibleTitle = () =>
      el.querySelector('#industries .panel:not([hidden]) h2')?.textContent ?? '';
    expect(el.querySelectorAll('#industries [role=tab]').length).toBe(5);
    expect(visibleTitle()).toContain('From Production Plan');

    (el.querySelector('#industries [aria-label="Next industry"]') as HTMLButtonElement).click();
    await harness.fixture.whenStable();
    expect(visibleTitle()).toContain('Track Progress');

    (el.querySelector('#industry-tab-customization') as HTMLButtonElement).click();
    await harness.fixture.whenStable();
    expect(visibleTitle()).toContain('Follows the Way You Work');
    expect(el.querySelector('#industry-tab-customization')?.getAttribute('aria-selected')).toBe('true');
  });

  it('should open a Why SOFICloud reason in a dialog', async () => {
    const harness = await RouterTestingHarness.create('/');
    const el = harness.routeNativeElement!;
    for (const block of await harness.fixture.getDeferBlocks()) {
      await block.render(DeferBlockState.Complete);
    }
    const cards = el.querySelectorAll<HTMLButtonElement>('#why-soficloud .reason');
    expect(cards.length).toBe(9);

    cards[0].click();
    // the dialog code is loaded on demand
    await vi.waitFor(() => expect(document.querySelector('mat-dialog-container')).toBeTruthy());
    await harness.fixture.whenStable();
    const dialog = document.querySelector('mat-dialog-container');
    expect(dialog?.querySelector('h2')?.textContent).toContain('Developed and Refined Since 1998');
    expect(dialog?.querySelectorAll('p').length).toBe(2);
  });

  it('should drive the ERP workspace demo on the home page', async () => {
    const harness = await RouterTestingHarness.create('/');
    for (const block of await harness.fixture.getDeferBlocks()) {
      await block.render(DeferBlockState.Complete);
    }
    const demo = harness.routeNativeElement!.querySelector('#demo-dashboard')!;
    const stable = () => harness.fixture.whenStable();
    const button = (selector: string, text: string) =>
      [...demo.querySelectorAll<HTMLButtonElement>(selector)].find((b) => b.textContent?.trim().endsWith(text))!;

    expect(demo.querySelector('.dd-heading h2')?.textContent).toContain('Executive Dashboard');
    expect(demo.querySelector('.dd-metric-value')?.textContent).toContain('Rp 8.45 bn');

    // drill into a card and back
    demo.querySelector<HTMLButtonElement>('.dd-metric')!.click();
    await stable();
    expect(demo.querySelector('#dd-drill-title')?.textContent).toContain('Accounts Receivable');
    expect(demo.querySelectorAll('#dd-drill tbody tr').length).toBe(6);
    demo.querySelector<HTMLButtonElement>('.dd-drill-back')!.click();
    await stable();
    expect(demo.querySelector('#dd-drill')).toBeNull();

    // chart: switch to bars (2 series x 12 months)
    button('app-demo-chart .dd-controls button', 'Bar').click();
    await stable();
    expect(demo.querySelector('app-demo-chart svg')!.querySelectorAll('rect').length).toBe(24);

    // project module: stages and account search
    button('.dd-nav button', 'Project').click();
    await stable();
    expect(demo.querySelectorAll('.dd-stage-button').length).toBe(6);
    expect(demo.querySelector('.dd-stage-button strong')?.textContent).toBe('32');
    const search = demo.querySelector<HTMLInputElement>('.dd-table-filter input')!;
    search.value = 'material';
    search.dispatchEvent(new Event('input'));
    await stable();
    const visible = demo.querySelectorAll('.dd-table tbody tr:not([hidden])');
    expect(visible.length).toBe(1);
    expect(visible[0].textContent).toContain('Project Materials');
  });

  it('should render the about page without the team section', async () => {
    const harness = await RouterTestingHarness.create('/about');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('Strong, Reliable ERP');
    expect(el.querySelectorAll('.flow li').length).toBe(5);
    expect(el.querySelector('.flow small')).toBeNull();
    for (const id of ['since-1998', 'vision', 'mission']) {
      expect(el.querySelector('#' + id)).toBeTruthy();
    }
    expect(el.textContent).not.toContain('Meet Our Team');
  });

  it('should render the after-sales support page', async () => {
    const harness = await RouterTestingHarness.create('/resources/after-sales-support');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('That Built Your ERP');
    for (const id of ['direct-support', 'support-channels', 'right-people', 'ongoing-care']) {
      expect(el.querySelector('#' + id)).toBeTruthy();
    }
    expect(el.textContent).toContain('Not a Third Party');
    expect(el.textContent).toContain('WhatsApp group');
  });

  it('should render the security, authorization & audit trail page', async () => {
    const harness = await RouterTestingHarness.create('/features/security');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('Protect Data After Posting');
    for (const id of ['authorization', 'audit-trail', 'posting-period-controls', 'inventory-document-controls', 'payable-receivable-controls']) {
      expect(el.querySelector('#' + id)).toBeTruthy();
    }
    expect(el.querySelectorAll('#connected .related-card').length).toBe(5);
  });

  it('should open WhatsApp from the Contact Us buttons', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const contact = fixture.nativeElement.querySelector('app-navbar a.contact') as HTMLAnchorElement;
    expect(contact.textContent).toContain('Contact Us');
    expect(contact.getAttribute('href')).toBe('https://wa.me/628117774744');
    expect(contact.getAttribute('target')).toBe('_blank');

    const pse = fixture.nativeElement.querySelector('app-footer a.pse-link') as HTMLAnchorElement;
    expect(pse.getAttribute('href')).toBe('https://pse.komdigi.go.id/pse');
    expect(pse.querySelector('img')?.getAttribute('src')).toBe('images/pse-terdaftar.webp');
  });

  it('should offer English, Bahasa, 中文, 한국어 and 日本語 before Contact Us, without language URLs', async () => {
    const harness = await RouterTestingHarness.create('/features/sales');
    const root = harness.fixture.nativeElement.ownerDocument as Document;
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const nav = fixture.nativeElement.querySelector('app-navbar nav.links') as HTMLElement;
    const children = [...nav.children].map((c) => c.tagName.toLowerCase() + '.' + (c.className || ''));
    const langIndex = children.findIndex((c) => c.startsWith('app-language-menu'));
    const contactIndex = children.findIndex((c) => c.includes('contact'));
    expect(langIndex).toBe(contactIndex - 1);

    const trigger = nav.querySelector<HTMLButtonElement>('app-language-menu button')!;
    expect(trigger.querySelector('.flag')?.getAttribute('data-flag')).toBe('en');
    expect(trigger.querySelector('.flag svg')).toBeTruthy();
    expect(trigger.textContent).toContain('English');
    trigger.click();
    await fixture.whenStable();
    const items = [...root.querySelectorAll<HTMLButtonElement>('.language-menu button.language-item')];
    expect(items.map((b) => b.querySelector('.name')!.textContent)).toEqual(['English', 'Bahasa', '中文', '한국어', '日本語']);
    expect(items.map((b) => b.querySelector('.flag')!.getAttribute('data-flag'))).toEqual(['en', 'id', 'zh', 'ko', 'ja']);
    expect(items.every((b) => b.querySelector('.flag svg') !== null)).toBe(true);
    expect(items[0].getAttribute('aria-current')).toBe('true');

    // same URL for every language: picking one saves it and reloads the page
    const store = new Map<string, string>();
    const reload = vi.fn();
    vi.stubGlobal('localStorage', { setItem: (k: string, v: string) => store.set(k, v) });
    vi.stubGlobal('location', { ...location, reload });
    items[3].click();
    expect(store.get('soficloud_lang')).toBe('ko');
    expect(reload).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it('should show the running customer logos on the home page', async () => {
    const harness = await RouterTestingHarness.create('/');
    const section = harness.routeNativeElement!.querySelector('#customers')!;
    const logos = section.querySelectorAll('.track:not([aria-hidden]) img');
    expect(logos.length).toBe(54);
    expect(logos[0].getAttribute('alt')).toBe('PT Katsuyama Finetech Indonesia');
    // the duplicated track (for the seamless loop) is hidden from assistive tech
    expect(section.querySelectorAll('.track[aria-hidden="true"] img[alt=""]').length).toBe(54);

    const pause = section.querySelector<HTMLButtonElement>('.pause')!;
    pause.click();
    await harness.fixture.whenStable();
    expect(section.classList).toContain('paused');
    expect(section.querySelector('a.all')?.getAttribute('href')).toBe('/customers');
  });

  it('should list and filter all customers, linked from the footer Explore column', async () => {
    const harness = await RouterTestingHarness.create('/customers');
    const el = harness.routeNativeElement!;
    expect(el.querySelector('h1')?.textContent).toContain('Run on SOFICloud');
    expect(el.querySelectorAll('.grid li:not(.empty)').length).toBe(54);
    // sorted by name, ignoring the "PT " prefix
    expect(el.querySelector('.grid .name')?.textContent?.trim()).toBe('Amber Karya');

    const input = el.querySelector<HTMLInputElement>('.search input')!;
    input.value = 'shipyard';
    input.dispatchEvent(new Event('input'));
    await harness.fixture.whenStable();
    const names = [...el.querySelectorAll('.grid .name')].map((n) => n.textContent!.trim());
    expect(names).toEqual(['Bahtera Bahari Shipyard', 'Cemara Intan Shipyard']);
    expect(el.querySelector('.count')?.textContent).toContain('Showing 2 of 54');

    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const explore = [...fixture.nativeElement.querySelectorAll('app-footer h6')].find(
      (h: Element) => h.textContent === 'Explore',
    )!.parentElement!;
    expect(explore.querySelector('a[href="/customers"]')?.textContent?.trim()).toBe('Customers');
    // footer only: not in the header
    expect(fixture.nativeElement.querySelector('app-navbar a[href="/customers"]')).toBeNull();
  });

  it('should open and zoom feature images in a popup dialog, respecting disabled slots', async () => {
    const harness = await RouterTestingHarness.create('/features/accounting-process');
    const el = harness.routeNativeElement!;
    const trigger = el.querySelector<HTMLButtonElement>('#month-end-closing .preview-trigger')!;
    expect(trigger).toBeTruthy();

    trigger.click();
    await vi.waitFor(() => expect(document.querySelector('mat-dialog-container app-image-preview-dialog')).toBeTruthy());
    await harness.fixture.whenStable();

    const dialog = document.querySelector('mat-dialog-container app-image-preview-dialog')!;
    expect(dialog.querySelector('img')?.getAttribute('src')).toBe('images/accounting-process/detail-01-month-end-closing.svg');
    expect(dialog.querySelector('.pct-btn')?.textContent?.trim()).toBe('100%');

    dialog.querySelector<HTMLButtonElement>('[aria-label="Zoom in"]')!.click();
    await harness.fixture.whenStable();
    expect(dialog.querySelector('.pct-btn')?.textContent?.trim()).toBe('125%');

    dialog.querySelector<HTMLButtonElement>('[aria-label="Zoom out"]')!.click();
    await harness.fixture.whenStable();
    expect(dialog.querySelector('.pct-btn')?.textContent?.trim()).toBe('100%');

    // close dialog cleanly
    dialog.querySelector<HTMLButtonElement>('.close-btn')!.click();
    await harness.fixture.whenStable();

    // illustrations (detail-04-period-13.svg) must NOT have popup/zoom
    expect(el.querySelector('#period-13 .preview-trigger')).toBeNull();

    // project-costing uses illustrations & 3D icons — NONE should have popup/zoom
    await harness.navigateByUrl('/features/project-costing');
    const pc = harness.routeNativeElement!;
    expect(pc.querySelector('#project-master .preview-trigger')).toBeNull();
    expect(pc.querySelector('#key-features .preview-trigger')).toBeNull();

    // stock photos must NOT have popup/zoom either
    await harness.navigateByUrl('/features/ar-ap-module');
    const arap = harness.routeNativeElement!;
    expect(arap.querySelector('#aging-analysis .preview-trigger')).toBeTruthy();
    expect(arap.querySelector('#due-overdue .preview-trigger')).toBeNull();
  });
});
