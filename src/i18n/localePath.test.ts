import { localeFromPath, localePath, replaceLocaleInUrl } from './localePath';
import { detectDefaultLocale } from './translations';

// react-scripts types PUBLIC_URL as read-only.
const env = process.env as Record<string, string | undefined>;
const originalPublicUrl = env.PUBLIC_URL;

beforeEach(() => {
  env.PUBLIC_URL = '/rendezvous';
  localStorage.clear();
});

afterEach(() => {
  env.PUBLIC_URL = originalPublicUrl;
  window.history.replaceState(null, '', '/');
});

describe('localePath', () => {
  it('puts English at the root and other locales in a subdirectory', () => {
    expect(localePath('en')).toBe('/rendezvous/');
    expect(localePath('de')).toBe('/rendezvous/de/');
  });
});

describe('localeFromPath', () => {
  it('reads the locale after the base path', () => {
    expect(localeFromPath('/rendezvous/de/')).toBe('de');
    expect(localeFromPath('/rendezvous/de/index.html')).toBe('de');
  });

  it('returns undefined when the path names no locale', () => {
    expect(localeFromPath('/rendezvous/')).toBeUndefined();
    expect(localeFromPath('/rendezvous/index.html')).toBeUndefined();
    expect(localeFromPath('/de/')).toBeUndefined();
  });
});

describe('replaceLocaleInUrl', () => {
  it('swaps the locale, drops ?lang and keeps the in-app route', () => {
    window.history.replaceState(
      null,
      '',
      '/rendezvous/de/?lang=de&utm_source=x#/m/abcdef?name=A'
    );
    replaceLocaleInUrl('fr');
    const { pathname, search, hash } = window.location;
    expect(pathname + search + hash).toBe(
      '/rendezvous/fr/?utm_source=x#/m/abcdef?name=A'
    );
  });
});

describe('detectDefaultLocale', () => {
  it('prefers the URL path over the stored preference', () => {
    localStorage.setItem('rendezvous.lang', 'ja');
    window.history.replaceState(null, '', '/rendezvous/de/');
    expect(detectDefaultLocale()).toBe('de');
  });

  it('prefers ?lang over the URL path', () => {
    window.history.replaceState(null, '', '/rendezvous/de/?lang=ko');
    expect(detectDefaultLocale()).toBe('ko');
  });

  it('uses the stored preference at the site root', () => {
    localStorage.setItem('rendezvous.lang', 'ja');
    window.history.replaceState(null, '', '/rendezvous/');
    expect(detectDefaultLocale()).toBe('ja');
  });
});
