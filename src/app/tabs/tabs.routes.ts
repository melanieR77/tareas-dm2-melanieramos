import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';
import { authGuard } from '../shared/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      {
        path: 'home',
        loadChildren: () => import('../modules/home/home.routes').then((m) => m.HOME_ROUTES),
      },
      {
        path: 'branches',
        loadChildren: () =>
          import('../modules/branches/branches.routes').then((m) => m.BRANCHES_ROUTES),
      },
      {
        path: 'profile',
        loadChildren: () =>
          import('../modules/profile/profile.routes').then((m) => m.PROFILE_ROUTES),
      },
      { path: '', redirectTo: '/tabs/home', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: '/tabs/home', pathMatch: 'full' },
];
