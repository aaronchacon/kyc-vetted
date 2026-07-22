/**
 * Locale model — dependency-free on purpose: both `i18n.ts` (injectTexts) and
 * `LocaleService` import from here, avoiding a runtime import cycle.
 */

/** Supported UI languages. Use these members — never raw 'en'/'es' literals. */
export const Locale = {
  English: 'en',
  Spanish: 'es',
} as const;
export type Locale = (typeof Locale)[keyof typeof Locale];

export const LOCALES: readonly Locale[] = Object.values(Locale);

/**
 * A value available in every supported locale. Define the English shape first
 * and type the dictionary as `Localized<typeof EN>` so the compiler enforces
 * that Spanish carries every key.
 */
export type Localized<T> = Record<Locale, T>;
