import type { Signal } from '@angular/core';
import {
  createFixtureTransport,
  type AgentInput,
  type AgentTransport,
  type FixtureScript,
} from '@ng-agentic/core';
import type { Locale, Localized } from '../i18n/i18n';

export interface FixtureRoute {
  /** Bilingual matcher — must cover EN and ES phrasings of the question. */
  match: RegExp;
  script: Localized<FixtureScript>;
}

/**
 * Foundation of every demo transport: builds the script AT `run()` TIME, so it
 * can depend on the current locale and on live case data. This is also the
 * seam where a real SSE transport plugs in later (Phase 2): same interface,
 * different `run`.
 */
export function createDynamicFixtureTransport(
  buildScript: (input: AgentInput) => FixtureScript,
  defaultDelayMs = 40,
): AgentTransport {
  let active: AgentTransport | null = null;
  return {
    run(input) {
      active = createFixtureTransport(buildScript(input), { defaultDelayMs });
      return active.run(input);
    },
    respondToApproval(id, approved) {
      active?.respondToApproval?.(id, approved);
    },
  };
}

/**
 * Locale-aware fixture "router": picks a script by message content and replies
 * in the CURRENT language — switching locale affects the next answer, past
 * messages stay as they were (like a real conversation).
 */
export function createRoutedFixtureTransport(
  locale: Signal<Locale>,
  routes: FixtureRoute[],
  fallback: Localized<FixtureScript>,
): AgentTransport {
  return createDynamicFixtureTransport((input) => {
    const dict =
      routes.find((route) => route.match.test(input.message))?.script ??
      fallback;
    return dict[locale()];
  });
}

/** Single-script variant, still locale-aware, for non-chat surfaces. */
export function createLocalizedFixtureTransport(
  locale: Signal<Locale>,
  dict: Localized<FixtureScript>,
  defaultDelayMs?: number,
): AgentTransport {
  return createDynamicFixtureTransport(() => dict[locale()], defaultDelayMs);
}
