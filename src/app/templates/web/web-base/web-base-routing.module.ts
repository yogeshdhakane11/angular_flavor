
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { WebBaseComponent } from './web-base.component';
import { HomeComponent } from '../home/home.component';

const routes: Routes = [
  {
    path: '',
    component: WebBaseComponent,
    children: [
      {
        // Add Web Home component here
        path: '',
        component: HomeComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WebBaseRoutingModule { }
