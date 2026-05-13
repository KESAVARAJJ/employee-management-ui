 import { Routes } from '@angular/router';

import { Login } from './components/login/login';

import { Dashboard } from './components/dashboard/dashboard';

import { EmployeeComponent } from './components/employee/employee';

export const routes: Routes = [

  {
    path: '',
    component: Login
  },

  {
    path: 'dashboard',
    component: Dashboard
  },

  {
    path: 'employees',
    component: EmployeeComponent
  }

];