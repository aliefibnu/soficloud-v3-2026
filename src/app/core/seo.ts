import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { FeaturePageContent } from './features/feature-page';
import { CONTACT_EMAIL } from './site-content';
import { APP_LANGUAGE, Language } from './languages';

/** The public origin used for canonical URLs, Open Graph and the sitemap. */
export const SITE_URL = 'https://soficloud.com';
export const SITE_NAME = 'SOFICloud';
export const DEFAULT_DESCRIPTION =
  $localize`SOFICloud is an integrated cloud ERP from PT Inforsys Indonesia: finance, procurement, sales, inventory, manufacturing and project costing in one dedicated system.`;
const SHARE_IMAGE = `${SITE_URL}/images/og/soficloud-erp.jpg`;

/** Route data read by the SEO strategy. Feature pages get their description from the resolved content. */
export interface SeoData {
  description?: string;
  /** Keep the page out of search results (the 404 page). */
  noindex?: boolean;
}

/** Trims a description to search-snippet length on a word boundary. */
export function snippet(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  // Cut on a space when there is one near the end; CJK text has none, so cut on a character.
  const space = cut.lastIndexOf(' ');
  const end = space > max * 0.7 ? space : cut.length;
  return cut.slice(0, end).replace(/[,;:.、，。]$/, '') + '…';
}

/** Search snippets fit about half as many CJK characters. */
const snippetLength = (lang: Language) => (['ko', 'ja', 'zh'].includes(lang.code) ? 90 : 160);

const ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'PT Inforsys Indonesia',
  url: SITE_URL,
  logo: `${SITE_URL}/images/soficloud.png`,
  email: CONTACT_EMAIL,
  telephone: '+62-811-7774-744',
  foundingDate: '1998',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Orchard Park Blok C No.18',
    addressLocality: 'Batam',
    addressRegion: 'Kepulauan Riau',
    postalCode: '29464',
    addressCountry: 'ID',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: '+62-811-7774-744',
      email: CONTACT_EMAIL,
      areaServed: 'ID',
      availableLanguage: ['en', 'id'],
    },
  ],
};

const SOFTWARE = {
  '@type': 'SoftwareApplication',
  '@id': `${SITE_URL}/#software`,
  name: SITE_NAME,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Enterprise Resource Planning (ERP)',
  operatingSystem: $localize`Web browser`,
  description: DEFAULT_DESCRIPTION,
  image: SHARE_IMAGE,
  publisher: { '@id': `${SITE_URL}/#organization` },
  offers: {
    '@type': 'Offer',
    price: '2500000',
    priceCurrency: 'IDR',
    url: `${SITE_URL}/pricing`,
    description: $localize`Starting price per month; the quote depends on modules, users and implementation scope.`,
  },
};

/**
 * Sets the title plus description, canonical URL, Open Graph, Twitter card and
 * JSON-LD for every navigation. Runs on the server too, so prerendered HTML has them.
 */
@Injectable({ providedIn: 'root' })
export class SeoTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly lang = inject(APP_LANGUAGE);

  override updateTitle(state: RouterStateSnapshot): void {
    const title = this.buildTitle(state) ?? $localize`SOFICloud | Integrated Cloud ERP Software for Indonesia`;
    let route: ActivatedRouteSnapshot = state.root;
    while (route.firstChild) route = route.firstChild;

    const data = route.data as SeoData & { content?: FeaturePageContent };
    const description = snippet(
      data.description ?? data.content?.hero.description ?? DEFAULT_DESCRIPTION,
      snippetLength(this.lang),
    );
    const path = '/' + route.pathFromRoot.flatMap((r) => r.url.map((s) => s.path)).join('/');
    const url = SITE_URL + path;

    this.title.setTitle(title);
    const tags: [string, string, string][] = [
      ['name', 'description', description],
      ['name', 'robots', data.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
      ['property', 'og:type', 'website'],
      ['property', 'og:site_name', SITE_NAME],
      ['property', 'og:locale', this.lang.og],
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['property', 'og:url', url],
      ['property', 'og:image', SHARE_IMAGE],
      ['property', 'og:image:width', '1200'],
      ['property', 'og:image:height', '630'],
      ['property', 'og:image:alt', $localize`SOFICloud ERP for manufacturing, trading, construction and services`],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', title],
      ['name', 'twitter:description', description],
      ['name', 'twitter:image', SHARE_IMAGE],
    ];
    for (const [attr, key, content] of tags) {
      this.meta.updateTag({ [attr]: key, content }, `${attr}="${key}"`);
    }

    this.setCanonical(data.noindex ? null : url);
    this.setJsonLd(this.structuredData(path, url, title, description));
  }

  private structuredData(path: string, url: string, title: string, description: string) {
    const graph: object[] = [ORGANIZATION];
    if (path === '/') {
      graph.push(
        { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url, inLanguage: this.lang.tag, publisher: { '@id': `${SITE_URL}/#organization` } },
        SOFTWARE,
      );
    } else {
      if (path === '/pricing') graph.push(SOFTWARE);
      const name = title.replace(/ \| SOFICloud$/, '');
      graph.push(
        { '@type': 'WebPage', '@id': url, url, name, description, inLanguage: this.lang.tag, isPartOf: { '@id': `${SITE_URL}/#website` } },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: $localize`Home`, item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name, item: url },
          ],
        },
      );
    }
    return { '@context': 'https://schema.org', '@graph': graph };
  }

  private setCanonical(url: string | null): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(data: object): void {
    let script = this.document.head.querySelector<HTMLScriptElement>('script#structured-data');
    if (!script) {
      script = this.document.createElement('script');
      script.id = 'structured-data';
      script.type = 'application/ld+json';
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }
}
