import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./modules/auth/presentation/pages/login-page/login-page').then((m) => m.LoginPage),
  },
  {
    // Las rutas privadas (tabs/home, tabs/branches, tabs/profile) viven en tabs.routes.ts
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
];
