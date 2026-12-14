import { Routes } from '@angular/router';
import { TABS_ROUTES } from './tabs/tabs.routes';

export const routes: Routes = [
  { path: 'login', loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule) },
  ...TABS_ROUTES,
  { path: '**', redirectTo: 'tabs/branches' }
];
