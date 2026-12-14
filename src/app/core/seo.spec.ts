import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Route, TitleStrategy, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../app.routes';
import { SeoTitleStrategy, SITE_URL, snippet } from './seo';
import { APP_LANGUAGE, languageFor } from './languages';

globalThis.IntersectionObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
} as unknown as typeof IntersectionObserver;

describe('SEO', () => {
  let doc: Document;
  const meta = (key: string) =>
    doc.head.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.getAttribute('content');
  const canonical = () => doc.head.querySelector('link[rel="canonical"]')?.getAttribute('href');
  const jsonLd = () => JSON.parse(doc.head.querySelector('script#structured-data')!.textContent!);

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding()), { provide: TitleStrategy, useClass: SeoTitleStrategy }],
    });
    doc = TestBed.inject(DOCUMENT);
  });

  it('sets home tags with Organization, WebSite and SoftwareApplication data', async () => {
    await RouterTestingHarness.create('/');
    expect(doc.title).toBe('SOFICloud | Integrated Cloud ERP Software for Indonesia');
    expect(canonical()).toBe(`${SITE_URL}/`);
    expect(meta('og:image')).toBe(`${SITE_URL}/images/og/soficloud-erp.jpg`);
    expect(meta('robots')).toContain('index');
    const types = jsonLd()['@graph'].map((n: { '@type': string }) => n['@type']);
    expect(types).toEqual(['Organization', 'WebSite', 'SoftwareApplication']);
  });

  it('uses the page hero as description and adds breadcrumbs on feature pages', async () => {
    await RouterTestingHarness.create('/features/sales');
    expect(doc.title).toBe('Sales | SOFICloud');
    expect(canonical()).toBe(`${SITE_URL}/features/sales`);
    expect(meta('og:url')).toBe(`${SITE_URL}/features/sales`);
    const description = meta('description')!;
    expect(description.length).toBeGreaterThan(50);
    expect(description.length).toBeLessThanOrEqual(160);
    const crumbs = jsonLd()['@graph'].find((n: { '@type': string }) => n['@type'] === 'BreadcrumbList');
    expect(crumbs.itemListElement.map((i: { name: string }) => i.name)).toEqual(['Home', 'Sales']);
  });

  it('includes the price offer on the pricing page', async () => {
    await RouterTestingHarness.create('/pricing');
    const app = jsonLd()['@graph'].find((n: { '@type': string }) => n['@type'] === 'SoftwareApplication');
    expect(app.offers).toMatchObject({ price: '2500000', priceCurrency: 'IDR' });
    expect(meta('description')).toContain('Rp 2,500,000');
  });

  it('renders a noindex 404 page without a canonical URL for unknown paths', async () => {
    const harness = await RouterTestingHarness.create('/no-such-page');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Not Found');
    expect(meta('robots')).toBe('noindex, follow');
    expect(canonical()).toBeUndefined();
  });

  it('gives every page a unique title and description', async () => {
    const paths = routes.filter((r: Route) => r.path !== '**').map((r) => '/' + r.path);
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const harness = await RouterTestingHarness.create();
    for (const path of paths) {
      await harness.navigateByUrl(path);
      titles.add(doc.title);
      descriptions.add(meta('description')!);
    }
    expect(titles.size).toBe(paths.length);
    expect(descriptions.size).toBe(paths.length);
  });

  it('lists every page in sitemap.xml', () => {
    const sitemap = readFileSync(join(process.cwd(), 'public/sitemap.xml'), 'utf8');
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const expected = routes.filter((r) => r.path !== '**').map((r) => `${SITE_URL}/${r.path}`);
    expect(locs.sort()).toEqual(expected.sort());
  });

  it('uses one URL for every language, with the language in og:locale and JSON-LD', async () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useClass: SeoTitleStrategy },
        { provide: APP_LANGUAGE, useValue: languageFor('ja') },
      ],
    });
    doc = TestBed.inject(DOCUMENT);
    await RouterTestingHarness.create('/features/sales');
    expect(canonical()).toBe(`${SITE_URL}/features/sales`);
    expect(doc.head.querySelectorAll('link[rel="alternate"][hreflang]').length).toBe(0);
    expect(meta('og:locale')).toBe('ja_JP');
    const page = jsonLd()['@graph'].find((n: { '@type': string }) => n['@type'] === 'WebPage');
    expect(page.inLanguage).toBe('ja');
  });

  it('cuts CJK descriptions without spaces', () => {
    const out = snippet('数'.repeat(200), 90);
    expect(out.length).toBe(90);
    expect(out.endsWith('…')).toBe(true);
  });

  it('trims long descriptions on a word boundary', () => {
    const text = 'word '.repeat(60);
    const out = snippet(text);
    expect(out.length).toBeLessThanOrEqual(160);
    expect(out.endsWith('word…')).toBe(true);
  });
});
