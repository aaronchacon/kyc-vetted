import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideAgentic } from '@ng-agentic/core';

import { routes } from './app.routes';
import { BrandPreset } from './theme/brand.preset';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })),
    provideAgentic({ theme: { preset: BrandPreset } }),
  ],
};
