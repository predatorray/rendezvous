import { SupportedLanguages, supportLanguage } from './translations.type';

// Each locale has its own URL so search engines can index it: English lives at
// the site root and the others at /<lang>/ (see scripts/prerender.cjs).
export const ROOT_LOCALE: SupportedLanguages = 'en';

/** Path of a locale's home page, e.g. /rendezvous/ or /rendezvous/de/. */
export function localePath(lang: SupportedLanguages): string {
  const root = `${process.env.PUBLIC_URL || ''}/`;
  return lang === ROOT_LOCALE ? root : `${root}${lang}/`;
}

/** Locale named by a path, or undefined at the site root. */
export function localeFromPath(
  pathname: string
): SupportedLanguages | undefined {
  const root = localePath(ROOT_LOCALE);
  if (!pathname.startsWith(root)) return undefined;
  return supportLanguage(pathname.slice(root.length).split('/')[0]);
}

/**
 * Point the address bar at a locale's URL without reloading, so that a reload
 * keeps the language. The hash (the in-app route) is left alone.
 */
export function replaceLocaleInUrl(lang: SupportedLanguages): void {
  const params = new URLSearchParams(window.location.search);
  params.delete('lang');
  const search = params.toString();
  window.history.replaceState(
    window.history.state,
    '',
    localePath(lang) + (search ? `?${search}` : '') + window.location.hash
  );
}
