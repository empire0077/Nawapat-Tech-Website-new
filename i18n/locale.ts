import type { Language } from './dictionaries';

export const SITE_URL = 'https://nawapat.tech';
export const LANGUAGES: Language[] = ['en', 'th'];
export const DEFAULT_LANGUAGE: Language = 'en';

/** English lives at the root (/ai/x), Thai under /th (/th/ai/x). */
export function langFromPath(pathname: string | null): Language {
  if (!pathname) return DEFAULT_LANGUAGE;
  return pathname === '/th' || pathname.startsWith('/th/') ? 'th' : 'en';
}

/** Remove the /th prefix: '/th/ai/x' -> '/ai/x', '/th' -> '/'. */
export function stripLocale(pathname: string): string {
  if (pathname === '/th') return '/';
  if (pathname.startsWith('/th/')) return pathname.slice(3);
  return pathname;
}

/**
 * Turn a language-neutral path into the path for `lang`.
 * Accepts '/', '/architect', '/ai/x', '/#advisory' and '#advisory'.
 */
export function localizePath(lang: Language, path: string): string {
  if (lang === 'en' || path.startsWith('#') || /^[a-z]+:/i.test(path)) return path;
  if (path === '/') return '/th';
  if (path.startsWith('/#')) return `/th${path.slice(1)}`;
  return `/th${path}`;
}

export function absoluteUrl(lang: Language, path: string): string {
  const localized = localizePath(lang, path);
  return `${SITE_URL}${localized === '/' ? '' : localized}`;
}
