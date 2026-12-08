import { getRelativeLocaleUrl } from 'astro:i18n';
import en from './en.json';
import fa from './fa.json';

export type Copy = typeof en;

export const locales = ['en', 'fa'] as const;
export type Locale = typeof locales[number];

export const messages: Record<Locale, Copy> = { en, fa };
export const localeNames = { en: 'English', fa: 'فارسی' };

export const localeUrls = {
	en: getRelativeLocaleUrl('en'),
	fa: getRelativeLocaleUrl('fa'),
};
