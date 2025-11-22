import { Routes } from '@angular/router';
import { Register } from './register/register';
import { Login } from './login/login';

import { Profile} from './profile/profile';
import { authGuard } from '../../guards/auth-guard';

export const AUTH_ROUTES: Routes = [

   { path: 'login', component: Login },
  { path: 'register', component: Register }, // ✅ Route unique
  {
    path: 'profile',
    component: Profile,
    canActivate: [authGuard]
  }
];
