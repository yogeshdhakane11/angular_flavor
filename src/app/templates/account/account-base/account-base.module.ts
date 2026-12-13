
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AccountBaseComponent } from './account-base.component';
import { AccountBaseRoutingModule } from './account-base-routing.module';
import { LoginComponent } from '../login/login.component';
import { RegisterComponent } from '../register/register.component';

@NgModule({
  declarations: [
    AccountBaseComponent,
    LoginComponent,
    RegisterComponent
  ],
  imports: [
    CommonModule,
    AccountBaseRoutingModule
  ]
})
export class AccountBaseModule { }
