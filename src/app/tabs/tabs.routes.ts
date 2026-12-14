import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';
import { authGuard } from '../shared/guards/auth.guard';

/** Rutas del Tabs: tabs/home, tabs/branches y tabs/profile (protegidas por el Guard) */
export const TABS_ROUTES: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    canActivate: [authGuard],
    children: [
      { path: 'home', loadChildren: () => import('../home/home.module').then(m => m.HomeModule) },
      { path: 'branches', loadChildren: () => import('../branches/branches.module').then(m => m.BranchesModule) },
      { path: 'profile', loadChildren: () => import('../profile/profile.module').then(m => m.ProfileModule) },
      { path: '', redirectTo: 'home', pathMatch: 'full' }
    ]
  },
  { path: '', redirectTo: 'tabs/home', pathMatch: 'full' }
];
