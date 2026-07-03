import type { Lang } from '../data/types'
import { ui, defaultLang, type UiKey } from './ui'

/** Resolve the active language from an Astro currentLocale value. */
export function toLang(locale: string | undefined): Lang {
  return locale === 'zh-cn' ? 'zh-cn' : defaultLang
}

/** Returns a translator bound to a language, falling back to English. */
export function useTranslations(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui[defaultLang][key]
  }
}

/** Path prefix for a language (default locale has no prefix). */
export function localePath(lang: Lang, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  return lang === defaultLang ? clean : `/${lang}${clean === '/' ? '' : clean}`
}
