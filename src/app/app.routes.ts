import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/landing/landing').then((m) => m.LandingPage),
  },
  {
    path: 'onboarding',
    loadComponent: () => import('./features/onboarding/wizard/wizard').then((m) => m.WizardPage),
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./features/console/console-layout/console-layout').then((m) => m.ConsoleLayout),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/console/dashboard/dashboard').then((m) => m.DashboardPage),
      },
      {
        path: 'audit',
        loadComponent: () =>
          import('./features/console/audit-log/audit-log').then((m) => m.AuditLogPage),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
