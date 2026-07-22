import type { Signal } from '@angular/core';
import { createFixtureTransport, type AgentTransport, type FixtureScript } from '@ng-agentic/core';
import type { Locale, Localized } from '../i18n/i18n';

export interface FixtureRoute {
  /** Bilingual matcher — must cover EN and ES phrasings of the question. */
  match: RegExp;
  script: Localized<FixtureScript>;
}

/**
 * Locale-aware fixture "router": picks a script by message content and replies
 * in the CURRENT language — switching locale affects the next answer, past
 * messages stay as they were (like a real conversation).
 *
 * This wrapper is also the seam where a real SSE transport plugs in later
 * (Phase 2): same interface, different `run`.
 */
export function createRoutedFixtureTransport(
  locale: Signal<Locale>,
  routes: FixtureRoute[],
  fallback: Localized<FixtureScript>,
): AgentTransport {
  let active: AgentTransport | null = null;
  return {
    run(input) {
      const dict = routes.find((route) => route.match.test(input.message))?.script ?? fallback;
      active = createFixtureTransport(dict[locale()], { defaultDelayMs: 40 });
      return active.run(input);
    },
    respondToApproval(id, approved) {
      active?.respondToApproval?.(id, approved);
    },
  };
}

/** Single-script variant, still locale-aware, for non-chat surfaces. */
export function createLocalizedFixtureTransport(
  locale: Signal<Locale>,
  dict: Localized<FixtureScript>,
  defaultDelayMs?: number,
): AgentTransport {
  let active: AgentTransport | null = null;
  return {
    run(input) {
      active = createFixtureTransport(dict[locale()], { defaultDelayMs });
      return active.run(input);
    },
    respondToApproval(id, approved) {
      active?.respondToApproval?.(id, approved);
    },
  };
}
