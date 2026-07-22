import { computed, inject, type Signal } from '@angular/core';
import { LocaleService } from './locale.service';
import type { Localized } from './locale.model';

export { Locale, LOCALES } from './locale.model';
export type { Localized } from './locale.model';

/**
 * Inject a locale-reactive view over a dictionary.
 * Convention: assign it to a property named `text`, so templates read
 * naturally — `{{ text().title }}`.
 */
export function injectTexts<T>(dict: Localized<T>): Signal<T> {
  const locale = inject(LocaleService).locale;
  return computed(() => dict[locale()]);
}
