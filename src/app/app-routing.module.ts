import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  // web
  {
    path: '',
    loadChildren: () =>
      import('./templates/web/web-base/web-base.module')
        .then(m => m.WebBaseModule)
  },
  // account
  {
    path: 'account',
    loadChildren: () =>
      import('./templates/account/account-base/account-base.module')
        .then(m => m.AccountBaseModule)
  },
  // dashboard
  {
    path: 'user-dashboard',
    loadChildren: () =>
      import('./templates/user-dashboard/dashboard-base/dashboard-base.module')
        .then(m => m.DashboardBaseModule)
  },
  // {
  //   path: '**',
  //   redirectTo: ''
  // }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
