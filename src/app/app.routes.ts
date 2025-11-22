import { Routes } from '@angular/router';

import { MainLayout } from './components/shared/layout/main-layout/main-layout';
import { Home } from './components/shared/home/home';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: Home },

      // Auth (load auth routes at children root so /login and /register work)
      {
        path: '',
        loadChildren: () => import('./components/auth/auth.routes').then(m => m.AUTH_ROUTES)
      },
{
  path: 'dashboard',
  loadChildren: () => import('./components/dashboard/dashboard.routes').then(m => m.DASHBOARD_ROUTES)
},
{
  path: 'admin',
  loadChildren: () => import('./components/admin/admin.routes').then(m => m.ADMIN_ROUTES)
},
    ]
  },
  { path: '**', redirectTo: '' }
];
