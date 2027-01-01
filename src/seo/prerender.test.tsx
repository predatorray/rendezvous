import { renderPage, renderSite, renderSitemap } from './prerender';
import { SUPPORTED_LANGUAGES } from '../i18n/translations.type';
import { getTranslations } from '../i18n/translations';

const SITE = 'https://example.com/app';
const TEMPLATE =
  '<!doctype html><html lang="en"><head><title>Rendezvous</title></head>' +
  '<body><div id="root"></div></body></html>';

function parse(html: string): Document {
  return new DOMParser().parseFromString(html, 'text/html');
}

function attr(doc: Document, selector: string, name: string) {
  return doc.querySelector(selector)?.getAttribute(name);
}

describe('renderPage', () => {
  it.each(SUPPORTED_LANGUAGES)('writes localized tags and content for %s', (lang) => {
    const t = getTranslations(lang);
    const url = lang === 'en' ? `${SITE}/` : `${SITE}/${lang}/`;
    const doc = parse(renderPage(TEMPLATE, lang, { siteUrl: SITE }));

    expect(doc.documentElement.lang).toBe(lang);
    expect(doc.title).toBe(t.seo_title);
    expect(attr(doc, 'meta[name="description"]', 'content')).toBe(t.seo_description);
    expect(attr(doc, 'link[rel="canonical"]', 'href')).toBe(url);
    expect(attr(doc, 'meta[property="og:url"]', 'content')).toBe(url);
    expect(doc.querySelectorAll('h1')).toHaveLength(1);
    expect(doc.querySelector('#root')?.textContent).toContain(t.landing_faq_zoom_a);

    const data = JSON.parse(
      doc.querySelector('script[type="application/ld+json"]')?.textContent ?? ''
    );
    expect(data).toMatchObject({ '@type': 'WebApplication', url, inLanguage: lang });
  });

  it('lists every language and a fallback as alternates', () => {
    const doc = parse(renderPage(TEMPLATE, 'de', { siteUrl: SITE }));
    const codes = Array.from(
      doc.querySelectorAll('link[rel="alternate"]')
    ).map((link) => link.getAttribute('hreflang'));
    expect(codes).toEqual([...SUPPORTED_LANGUAGES, 'x-default']);
  });

  it('links to the other languages with crawlable anchors', () => {
    const doc = parse(renderPage(TEMPLATE, 'en', { siteUrl: SITE }));
    expect(doc.querySelectorAll('nav a[href][hreflang]')).toHaveLength(
      SUPPORTED_LANGUAGES.length
    );
  });

  it('marks noindex builds and leaves out canonical and alternates', () => {
    const doc = parse(
      renderPage(TEMPLATE, 'en', { siteUrl: SITE, noindex: true })
    );
    expect(attr(doc, 'meta[name="robots"]', 'content')).toBe('noindex');
    expect(doc.querySelector('link[rel="canonical"]')).toBeNull();
    expect(doc.querySelector('link[rel="alternate"]')).toBeNull();
  });

  it('fails when the template lacks an expected tag', () => {
    expect(() =>
      renderPage(TEMPLATE.replace('<div id="root"></div>', ''), 'en', {
        siteUrl: SITE,
      })
    ).toThrow('<div id="root"></div>');
  });
});

describe('renderSitemap', () => {
  it('lists each language page once, with all alternates', () => {
    const doc = new DOMParser().parseFromString(renderSitemap(SITE), 'text/xml');
    const locs = Array.from(doc.getElementsByTagName('loc')).map(
      (loc) => loc.textContent
    );
    expect(locs).toHaveLength(SUPPORTED_LANGUAGES.length);
    expect(locs).toContain(`${SITE}/`);
    expect(locs).toContain(`${SITE}/de/`);
    expect(doc.getElementsByTagName('xhtml:link')).toHaveLength(
      SUPPORTED_LANGUAGES.length * (SUPPORTED_LANGUAGES.length + 1)
    );
  });
});

describe('renderSite', () => {
  it('writes one page per language and a sitemap', () => {
    const files = Object.keys(renderSite(TEMPLATE, { siteUrl: SITE }));
    expect(files).toHaveLength(SUPPORTED_LANGUAGES.length + 1);
    expect(files).toEqual(
      expect.arrayContaining(['index.html', 'de/index.html', 'sitemap.xml'])
    );
  });

  it('leaves out the sitemap for noindex builds', () => {
    const files = renderSite(TEMPLATE, { siteUrl: SITE, noindex: true });
    expect(files['sitemap.xml']).toBeUndefined();
  });
});
