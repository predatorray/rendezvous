import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import { LangContext } from '../i18n/useLangContext';
import { getTranslations } from '../i18n/translations';
import { ROOT_LOCALE, localePath } from '../i18n/localePath';
import { SUPPORTED_LANGUAGES, SupportedLanguages } from '../i18n/translations.type';
import { ThemeModeProvider } from '../util/themeMode';

// Build-time only: scripts/prerender.cjs runs this in Node to write one static
// page per language. It is not part of the browser bundle.

export interface SiteOptions {
  /** Absolute URL of the deployed site, without a trailing slash. */
  siteUrl: string;
  /** Keep the pages out of search results (PR previews). */
  noindex?: boolean;
}

const OG_LOCALES: Record<SupportedLanguages, string> = {
  en: 'en_US',
  zh: 'zh_CN',
  fr: 'fr_FR',
  es: 'es_ES',
  ja: 'ja_JP',
  de: 'de_DE',
  pt: 'pt_BR',
  ko: 'ko_KR',
  ru: 'ru_RU',
};

const TITLE_TAG = '<title>Rendezvous</title>';
const ROOT_TAG = '<div id="root"></div>';
const HTML_LANG = '<html lang="en">';

// The static markup is the dark-mode home page in the page's own language.
// Empty it before the first paint when the app is about to render something
// else (a meeting link, light mode, another language), to avoid a flash of the
// wrong page. The storage keys match util/themeMode and LocalLanguagePreference.
const CLEAR_IF_STALE = `(function(){try{
var s=localStorage,l=s.getItem('rendezvous.lang')||navigator.language||'';
if(location.hash.length>2||/[?&]lang=/.test(location.search)||
s.getItem('rendezvous.themeMode')==='light'||
(__ROOT__&&l.slice(0,2)!=='${ROOT_LOCALE}'))
document.getElementById('root').textContent='';
}catch(e){}})()`.replace(/\n/g, '');

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pageUrl(siteUrl: string, lang: SupportedLanguages): string {
  return lang === ROOT_LOCALE ? `${siteUrl}/` : `${siteUrl}/${lang}/`;
}

/** hreflang code and URL of every version of the page, plus the fallback. */
function alternates(siteUrl: string): [string, string][] {
  return [
    ...SUPPORTED_LANGUAGES.map((lang): [string, string] => [
      lang,
      pageUrl(siteUrl, lang),
    ]),
    ['x-default', pageUrl(siteUrl, ROOT_LOCALE)],
  ];
}

function renderHead(lang: SupportedLanguages, options: SiteOptions): string {
  const { siteUrl, noindex } = options;
  const t = getTranslations(lang);
  const url = pageUrl(siteUrl, lang);
  const image = `${siteUrl}/og-image.png`;

  const meta = (attr: 'name' | 'property', key: string, content: string) =>
    `<meta ${attr}="${key}" content="${escapeHtml(content)}"/>`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Rendezvous',
    url,
    description: t.seo_description,
    inLanguage: lang,
    image,
    applicationCategory: 'CommunicationApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and WebRTC',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    license: 'https://github.com/predatorray/rendezvous/blob/main/LICENSE',
    sameAs: 'https://github.com/predatorray/rendezvous',
  };

  return [
    `<title>${escapeHtml(t.seo_title)}</title>`,
    meta('name', 'description', t.seo_description),
    ...(noindex
      ? [meta('name', 'robots', 'noindex')]
      : [
          `<link rel="canonical" href="${url}"/>`,
          ...alternates(siteUrl).map(
            ([code, href]) =>
              `<link rel="alternate" hreflang="${code}" href="${href}"/>`
          ),
        ]),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', 'Rendezvous'),
    meta('property', 'og:title', t.seo_title),
    meta('property', 'og:description', t.seo_description),
    meta('property', 'og:url', url),
    meta('property', 'og:locale', OG_LOCALES[lang]),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', t.seo_title),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', t.seo_title),
    meta('name', 'twitter:description', t.seo_description),
    meta('name', 'twitter:image', image),
    `<script type="application/ld+json">${JSON.stringify(
      structuredData
    ).replace(/</g, '\\u003c')}</script>`,
  ].join('');
}

function renderBody(lang: SupportedLanguages): string {
  const html = renderToString(
    <LangContext.Provider value={{ lang, setLang: () => {} }}>
      <ThemeModeProvider>
        <MemoryRouter>
          <HomePage />
        </MemoryRouter>
      </ThemeModeProvider>
    </LangContext.Provider>
  );

  // Emotion puts each <style> right before the element it is for, which breaks
  // MUI's sibling selectors (`label + input`). Move them all to the front.
  const styles: string[] = [];
  const markup = html.replace(/<style data-emotion=.*?<\/style>/gs, (style) => {
    styles.push(style);
    return '';
  });
  return styles.join('') + markup;
}

/** Fill the built index.html with a language's head tags and home page. */
export function renderPage(
  template: string,
  lang: SupportedLanguages,
  options: SiteOptions
): string {
  const clearIfStale = CLEAR_IF_STALE.replace(
    '__ROOT__',
    String(lang === ROOT_LOCALE)
  );
  const replacements = [
    [HTML_LANG, `<html lang="${lang}">`],
    [TITLE_TAG, renderHead(lang, options)],
    [
      ROOT_TAG,
      `<div id="root">${renderBody(lang)}</div><script>${clearIfStale}</script>`,
    ],
  ];

  return replacements.reduce((html, [from, to]) => {
    const parts = html.split(from);
    if (parts.length !== 2) {
      throw new Error(`Expected exactly one ${from} in the built index.html`);
    }
    return parts.join(to);
  }, template);
}

export function renderSitemap(siteUrl: string): string {
  const links = alternates(siteUrl)
    .map(
      ([code, href]) =>
        `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}"/>`
    )
    .join('\n');
  const urls = SUPPORTED_LANGUAGES.map(
    (lang) =>
      `  <url>\n    <loc>${pageUrl(siteUrl, lang)}</loc>\n${links}\n  </url>`
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

/** Every file to write into the build directory, keyed by relative path. */
export function renderSite(
  template: string,
  options: SiteOptions
): Record<string, string> {
  const files: Record<string, string> = {};
  for (const lang of SUPPORTED_LANGUAGES) {
    const dir = localePath(lang).slice(localePath(ROOT_LOCALE).length);
    files[`${dir}index.html`] = renderPage(template, lang, options);
  }
  if (!options.noindex) files['sitemap.xml'] = renderSitemap(options.siteUrl);
  return files;
}
